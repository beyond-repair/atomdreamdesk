import { create } from "zustand";
import {
  MAX_BOTS,
  NAME_BANK,
  PASS_TO,
  ROLES,
  missionFromOrder,
} from "@/lib/floor/catalog";
import { clamp } from "@/lib/floor/format";
import { useApps } from "@/lib/floor/apps-store";
import { glanceLine, missionFor, parseMention, pickCaller, resolveConnector } from "@/lib/floor/calls";
import type {
  Bot,
  FloorData,
  FloorEvent,
  LogKind,
  Mission,
  MobileView,
  Status,
} from "@/lib/floor/types";

const KEY = "grok-floor-v1";
export const SEED_CLOCK = 48210;

const STATUSES: Status[] = ["live", "idle", "dream", "hold", "fault"];

interface IdGen {
  take: () => string;
  seq: number;
}

function makeIds(start: number): IdGen {
  let seq = start;
  return {
    take() {
      seq += 1;
      return `L${seq}`;
    },
    get seq() {
      return seq;
    },
  };
}

function phase(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) h = (h + id.charCodeAt(i) * (i + 3)) % 97;
  return h;
}

function cloneBot(bot: Bot): Bot {
  return {
    ...bot,
    beats: bot.beats.slice(),
    inbox: bot.inbox.map((mission) => ({ title: mission.title, beats: mission.beats.slice() })),
    log: bot.log.slice(),
  };
}

function pushLog(bot: Bot, kind: LogKind, text: string, clock: number, ids: IdGen) {
  bot.log = [...bot.log, { id: ids.take(), clock, kind, text }].slice(-40);
  bot.tokens += 24 + text.length;
}

function withEvent(
  events: FloorEvent[],
  fromId: string,
  toId: string | null,
  text: string,
  clock: number,
  ids: IdGen,
) {
  return [...events, { id: ids.take(), clock, fromId, toId, text }].slice(-30);
}

function begin(bot: Bot, mission: Mission, clock: number, ids: IdGen, kind: LogKind) {
  bot.status = "live";
  bot.missionTitle = mission.title;
  bot.beats = mission.beats.slice();
  bot.beat = 1;
  bot.dreamBeat = 0;
  bot.heat = clamp(bot.heat + 5);
  bot.load = clamp(46 + bot.heat * 0.22);
  const text = mission.beats[0] ?? mission.title;
  pushLog(bot, kind, text, clock, ids);
}

function park(bot: Bot) {
  bot.status = "idle";
  bot.missionTitle = "Standing by";
  bot.beats = [];
  bot.beat = 0;
  bot.load = clamp(Math.min(bot.load, 16));
  bot.heat = clamp(bot.heat - 2);
}

function pickMission(bot: Bot, clock: number): Mission {
  const role = ROLES[bot.roleId] ?? ROLES.scout;
  const list = role.missions;
  let idx = Math.abs(phase(bot.id) + clock + bot.tasks) % list.length;
  if (list[idx]?.title === bot.missionTitle) idx = (idx + 1) % list.length;
  return list[idx] ?? list[0];
}

function takeNext(bot: Bot, clock: number, ids: IdGen, fleetAutonomy: boolean, opened: Set<string>) {
  if (!(bot.autonomy && fleetAutonomy)) {
    park(bot);
    return;
  }
  const queued = bot.inbox.shift();
  if (queued) {
    begin(bot, queued, clock, ids, "handoff");
    opened.add(bot.id);
    return;
  }
  if ((bot.tasks + phase(bot.id)) % 5 === 0) {
    bot.status = "dream";
    bot.missionTitle = "Between packets";
    bot.beats = [];
    bot.beat = 0;
    bot.dreamBeat = 0;
    bot.load = 18;
    bot.heat = clamp(bot.heat - 4);
    return;
  }
  begin(bot, pickMission(bot, clock), clock, ids, "act");
  opened.add(bot.id);
}

function handoff(
  bot: Bot,
  bots: Bot[],
  events: FloorEvent[],
  clock: number,
  ids: IdGen,
  opened: Set<string>,
  fleetAutonomy: boolean,
) {
  const spec = PASS_TO[bot.roleId];
  if (!spec) return events;
  const role = ROLES[spec.roleId];
  const partner = bots.find((other) => other.roleId === spec.roleId && other.id !== bot.id);
  if (!partner || !role) {
    pushLog(bot, "handoff", `No ${role?.title ?? "partner"} on the floor. Packet stays here.`, clock, ids);
    return events;
  }
  let next = withEvent(events, bot.id, partner.id, spec.line, clock, ids);
  if (partner.status === "hold" || partner.status === "fault") {
    pushLog(bot, "handoff", `${partner.name} cannot take it. Packet stays in the log.`, clock, ids);
    return next;
  }
  const mission: Mission = {
    title: `From ${bot.name}`,
    beats: [spec.line, role.accept[0], role.accept[1], `Handoff from ${bot.name} closed.`],
  };
  pushLog(bot, "handoff", `Passed to ${partner.name}.`, clock, ids);
  const busy = partner.status === "live" || opened.has(partner.id);
  if (busy || partner.inbox.length > 0 || !partner.autonomy || !fleetAutonomy) {
    if (partner.inbox.length >= 3) {
      pushLog(bot, "handoff", `${partner.name}'s inbox is full. Dropped the pass.`, clock, ids);
      return next;
    }
    partner.inbox = [...partner.inbox, mission];
    pushLog(partner, "handoff", `${bot.name} left a packet: ${spec.line}`, clock, ids);
    return next;
  }
  begin(partner, mission, clock, ids, "handoff");
  opened.add(partner.id);
  return next;
}

function complete(
  bot: Bot,
  bots: Bot[],
  events: FloorEvent[],
  clock: number,
  ids: IdGen,
  fleetAutonomy: boolean,
  opened: Set<string>,
) {
  const title = bot.missionTitle;
  bot.tasks += 1;
  bot.heat = clamp(bot.heat - 6);
  pushLog(bot, "done", `Closed “${title}”.`, clock, ids);
  let next = events;
  if (title.startsWith("Contain")) {
    const cleared = bots.filter((other) => other.status === "fault");
    for (const other of cleared) {
      other.status = "idle";
      other.missionTitle = "Standing by";
      other.beats = [];
      other.beat = 0;
      other.heat = 24;
      other.load = 14;
      pushLog(other, "done", `${bot.name} cleared the fault. Lane is open.`, clock, ids);
    }
    if (cleared[0]) {
      next = withEvent(next, bot.id, cleared[0].id, `Restored ${cleared.map((b) => b.name).join(", ")}.`, clock, ids);
    }
  } else if ((bot.tasks + phase(bot.id)) % 3 === 0) {
    next = handoff(bot, bots, next, clock, ids, opened, fleetAutonomy);
  }
  takeNext(bot, clock, ids, fleetAutonomy, opened);
  return next;
}

function advance(bot: Bot, bots: Bot[], events: FloorEvent[], clock: number, ids: IdGen, fleet: boolean, opened: Set<string>) {
  if (opened.has(bot.id)) return events;
  if ((clock + phase(bot.id)) % bot.stride !== 0) {
    bot.heat = clamp(bot.heat - 1);
    return events;
  }
  if (bot.status === "fault") {
    bot.heat = clamp(Math.max(bot.heat, 84));
    bot.load = 10;
    return events;
  }
  if (bot.status === "hold") {
    bot.heat = clamp(bot.heat - 2);
    bot.load = clamp(bot.load - 5);
    return events;
  }
  if (bot.status === "dream") {
    const lines = (ROLES[bot.roleId] ?? ROLES.scout).dream;
    if (bot.dreamBeat < lines.length) {
      pushLog(bot, "think", lines[bot.dreamBeat] ?? "Still between packets.", clock, ids);
      bot.dreamBeat += 1;
      bot.heat = clamp(bot.heat - 1);
      bot.load = 20;
      if (bot.dreamBeat >= lines.length) takeNext(bot, clock, ids, fleet, opened);
      return events;
    }
    takeNext(bot, clock, ids, fleet, opened);
    return events;
  }
  if (bot.status === "idle") {
    bot.heat = clamp(bot.heat - 1);
    bot.load = clamp(bot.load - 4);
    if (bot.autonomy && fleet) takeNext(bot, clock, ids, fleet, opened);
    return events;
  }
  if (bot.beat < bot.beats.length) {
    const text = bot.beats[bot.beat] ?? "";
    const kind: LogKind = text.startsWith("Order") ? "order" : "think";
    pushLog(bot, kind, text, clock, ids);
    bot.beat += 1;
    bot.heat = clamp(bot.heat + 3);
    bot.load = clamp(38 + bot.heat * 0.4);
    bot.tokens += 60;
    if (bot.beat >= bot.beats.length) return complete(bot, bots, events, clock, ids, fleet, opened);
    return events;
  }
  return complete(bot, bots, events, clock, ids, fleet, opened);
}

function containFaults(bots: Bot[], events: FloorEvent[], clock: number, ids: IdGen, fleet: boolean) {
  if (!fleet) return events;
  const faults = bots.filter((bot) => bot.status === "fault");
  if (faults.length === 0) return events;
  const warden = bots.find(
    (bot) =>
      bot.roleId === "warden" &&
      bot.autonomy &&
      bot.status !== "hold" &&
      bot.status !== "fault" &&
      !bot.missionTitle.startsWith("Contain"),
  );
  if (!warden) return events;
  const names = faults.map((bot) => bot.name).join(", ");
  begin(
    warden,
    {
      title: `Contain ${names}`,
      beats: [
        `Fault on ${names}. Isolating ${faults.length === 1 ? "the lane" : "the lanes"}.`,
        "Stride stopped. Checking whether the fault spread.",
        "It did not spread. The cause is local.",
        `Restoring ${names}. ${faults.length === 1 ? "That lane" : "Those lanes"} can take work again.`,
      ],
    },
    clock,
    ids,
    "alert",
  );
  return withEvent(events, warden.id, faults[0]?.id ?? null, `Containing ${names}.`, clock, ids);
}

function applyWeave(data: FloorData): { data: FloorData; call: { clock: number; botId: string; botName: string; connectorId: string; connectorName: string; text: string } | null } {
  const apps = useApps.getState();
  if (!apps.ready || !data.fleetAutonomy || apps.connected.length === 0 || data.clock % 16 !== 0) {
    return { data, call: null };
  }
  const slot = apps.connected[Math.floor(data.clock / 16) % apps.connected.length];
  const spec = resolveConnector(slot, apps.custom);
  if (!spec) return { data, call: null };
  const caller = pickCaller(data.bots, spec.group);
  if (!caller) return { data, call: null };
  const ids = makeIds(data.seq);
  const text = glanceLine(spec, data.clock);
  pushLog(caller, "act", text, data.clock, ids);
  return {
    data: { ...data, events: withEvent(data.events, caller.id, null, text, data.clock, ids), seq: ids.seq },
    call: { clock: data.clock, botId: caller.id, botName: caller.name, connectorId: spec.id, connectorName: spec.name, text },
  };
}

function step(data: FloorData): FloorData {
  const clock = data.clock + 1;
  const ids = makeIds(data.seq);
  const opened = new Set<string>();
  const bots = data.bots.map(cloneBot);
  let events = data.events;
  for (const bot of bots) {
    events = advance(bot, bots, events, clock, ids, data.fleetAutonomy, opened);
  }
  events = containFaults(bots, events, clock, ids, data.fleetAutonomy);
  const live = bots.filter((bot) => bot.status === "live" || bot.status === "dream").length;
  const heat = bots.reduce((sum, bot) => sum + bot.heat, 0) / Math.max(1, bots.length);
  const sample = Math.round(live * 14 + heat * 0.3);
  return {
    ...data,
    bots,
    events,
    clock,
    seq: ids.seq,
    series: [...data.series, sample].slice(-32),
  };
}

function isStatus(value: unknown): value is Status {
  return typeof value === "string" && STATUSES.includes(value as Status);
}

function sanitizeBot(input: Partial<Bot> | null): Bot | null {
  if (!input || typeof input.id !== "string" || typeof input.name !== "string") return null;
  if (!ROLES[input.roleId ?? ""]) return null;
  return {
    id: input.id,
    name: input.name.slice(0, 24),
    roleId: input.roleId ?? "scout",
    status: isStatus(input.status) ? input.status : "idle",
    resume: isStatus(input.resume) ? input.resume : "live",
    autonomy: input.autonomy !== false,
    heat: clamp(Number(input.heat) || 0),
    load: clamp(Number(input.load) || 0),
    tasks: Math.max(0, Number(input.tasks) || 0),
    tokens: Math.max(0, Number(input.tokens) || 0),
    orders: Math.max(0, Number(input.orders) || 0),
    born: Number(input.born) || 0,
    missionTitle: String(input.missionTitle || "Standing by"),
    beats: Array.isArray(input.beats) ? input.beats.filter((beat) => typeof beat === "string") : [],
    beat: Math.max(0, Number(input.beat) || 0),
    dreamBeat: Math.max(0, Number(input.dreamBeat) || 0),
    inbox: Array.isArray(input.inbox)
      ? input.inbox
          .filter((mission) => mission && typeof mission.title === "string" && Array.isArray(mission.beats))
          .slice(0, 3)
      : [],
    log: Array.isArray(input.log)
      ? input.log
          .filter((line) => line && typeof line.text === "string" && typeof line.id === "string")
          .slice(-40)
      : [],
    stride: 1,
  };
}

function line(id: string, clock: number, kind: LogKind, text: string) {
  return { id, clock, kind, text };
}

function primed(opts: {
  id: string;
  name: string;
  roleId: string;
  mission: number;
  emitted: number;
  tasks: number;
  tokens: number;
  heat: number;
  load: number;
  born: number;
  status?: Status;
  dreamEmitted?: number;
}): Bot {
  const role = ROLES[opts.roleId] ?? ROLES.scout;
  const mission = role.missions[opts.mission] ?? role.missions[0];
  const log = [];
  let cursor = SEED_CLOCK - 90;
  if (opts.status === "dream") {
    log.push(line(`${opts.id}-done`, cursor, "done", `Closed “${mission.title}”.`));
    cursor += 24;
    const dreamEmitted = opts.dreamEmitted ?? 0;
    for (let i = 0; i < dreamEmitted; i += 1) {
      log.push(line(`${opts.id}-d${i}`, cursor, "think", role.dream[i] ?? "Between packets."));
      cursor += 24;
    }
    return {
      id: opts.id,
      name: opts.name,
      roleId: opts.roleId,
      status: "dream",
      resume: "dream",
      autonomy: true,
      heat: opts.heat,
      load: opts.load,
      tasks: opts.tasks,
      tokens: opts.tokens,
      orders: 0,
      born: opts.born,
      missionTitle: "Between packets",
      beats: [],
      beat: 0,
      dreamBeat: dreamEmitted,
      inbox: [],
      log,
      stride: 1,
    };
  }
  const emitted = Math.min(opts.emitted, mission.beats.length);
  for (let i = 0; i < emitted; i += 1) {
    log.push(line(`${opts.id}-b${i}`, cursor, i === 0 ? "act" : "think", mission.beats[i] ?? ""));
    cursor += 22;
  }
  return {
    id: opts.id,
    name: opts.name,
    roleId: opts.roleId,
    status: "live",
    resume: "live",
    autonomy: true,
    heat: opts.heat,
    load: opts.load,
    tasks: opts.tasks,
    tokens: opts.tokens,
    orders: 0,
    born: opts.born,
    missionTitle: mission.title,
    beats: mission.beats.slice(),
    beat: emitted,
    dreamBeat: 0,
    inbox: [],
    log,
    stride: 1,
  };
}

export function buildSeed(): FloorData {
  const bots = [
    primed({ id: "aether", name: "Aether", roleId: "scout", mission: 0, emitted: 2, tasks: 14, tokens: 18420, heat: 46, load: 62, born: 39600 }),
    primed({ id: "kiln", name: "Kiln", roleId: "scribe", mission: 0, emitted: 1, tasks: 11, tokens: 22140, heat: 54, load: 68, born: 40200 }),
    primed({ id: "meridian", name: "Meridian", roleId: "watch", mission: 0, emitted: 2, tasks: 22, tokens: 9800, heat: 28, load: 40, born: 36000 }),
    primed({ id: "quarry", name: "Quarry", roleId: "forge", mission: 0, emitted: 0, tasks: 9, tokens: 15440, heat: 36, load: 22, born: 41000, status: "dream", dreamEmitted: 1 }),
    primed({ id: "lumen", name: "Lumen", roleId: "critic", mission: 0, emitted: 2, tasks: 8, tokens: 13220, heat: 48, load: 58, born: 41800 }),
    primed({ id: "sable", name: "Sable", roleId: "warden", mission: 0, emitted: 1, tasks: 6, tokens: 6420, heat: 22, load: 34, born: 43000 }),
  ];
  const events: FloorEvent[] = [
    { id: "e1", clock: 47040, fromId: "aether", toId: "kiln", text: "Trail is clean. Draft from the packet, not the headline." },
    { id: "e2", clock: 47480, fromId: "kiln", toId: "lumen", text: "Draft is up. Stress the argument, not the commas." },
    { id: "e3", clock: 47820, fromId: "meridian", toId: "aether", text: "Spike is a point, not a story. Open the primary." },
    { id: "e4", clock: 48100, fromId: "quarry", toId: "sable", text: "Shape is tight. Check it before anyone writes to it." },
  ];
  const series = Array.from({ length: 32 }, (_, i) => Math.round(72 + 16 * Math.sin(i / 3) + 7 * Math.sin(i / 1.7)));
  return {
    v: 1,
    bots,
    events,
    selectedId: "aether",
    fleetAutonomy: true,
    clock: SEED_CLOCK,
    seq: 800,
    series,
  };
}

function snapshot(data: FloorData): FloorData {
  return {
    v: 1,
    bots: data.bots,
    events: data.events,
    selectedId: data.selectedId,
    fleetAutonomy: data.fleetAutonomy,
    clock: data.clock,
    seq: data.seq,
    series: data.series,
  };
}

function save(data: FloorData) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(snapshot(data)));
  } catch {
    /* quota or private mode */
  }
}

function load(): FloorData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FloorData>;
    if (parsed.v !== 1 || !Array.isArray(parsed.bots)) return null;
    const bots = parsed.bots.map((bot) => sanitizeBot(bot)).filter((bot): bot is Bot => bot !== null);
    if (bots.length === 0) return null;
    const selectedId = bots.some((bot) => bot.id === parsed.selectedId) ? String(parsed.selectedId) : bots[0].id;
    return {
      v: 1,
      bots,
      events: Array.isArray(parsed.events) ? parsed.events.slice(-30) : [],
      selectedId,
      fleetAutonomy: parsed.fleetAutonomy !== false,
      clock: Number(parsed.clock) || SEED_CLOCK,
      seq: Number(parsed.seq) || 800,
      series: Array.isArray(parsed.series) && parsed.series.length > 4 ? parsed.series.slice(-32) : buildSeed().series,
    };
  } catch {
    return null;
  }
}

function freshName(bots: Bot[], requested: string) {
  const trimmed = requested.trim().slice(0, 16);
  const base =
    trimmed ||
    NAME_BANK.find((name) => !bots.some((bot) => bot.name.toLowerCase() === name.toLowerCase())) ||
    "Lane";
  if (!bots.some((bot) => bot.name.toLowerCase() === base.toLowerCase())) return base;
  for (let i = 2; i < 40; i += 1) {
    const candidate = `${base} ${i}`;
    if (!bots.some((bot) => bot.name.toLowerCase() === candidate.toLowerCase())) return candidate;
  }
  return `${base} ${bots.length + 2}`;
}

interface FloorState extends FloorData {
  view: MobileView;
  spawnOpen: boolean;
  tick: () => void;
  select: (id: string) => void;
  setView: (view: MobileView) => void;
  setSpawnOpen: (open: boolean) => void;
  toggleFleet: () => void;
  toggleAutonomy: (id: string) => void;
  holdToggle: (id: string) => void;
  trip: (id: string) => void;
  clearFault: (id: string) => void;
  dispatch: (id: string, order: string) => void;
  spawn: (roleId: string, name: string) => void;
  retire: (id: string) => void;
  wake: () => void;
  reset: () => void;
  callConnector: (connectorId: string) => void;
}

function commit(data: FloorData, extra?: Partial<FloorState>, persist = true): Partial<FloorState> {
  if (persist) save(data);
  return { ...snapshot(data), ...extra };
}

const seed = buildSeed();

export const useFloor = create<FloorState>((set, get) => ({
  ...seed,
  view: "floor",
  spawnOpen: false,
  tick: () => {
    let pending: { clock: number; botId: string; botName: string; connectorId: string; connectorName: string; text: string } | null = null;
    set((state) => {
      const stepped = step(state);
      const woven = applyWeave(stepped);
      pending = woven.call;
      if (woven.data.clock % 4 === 0) save(woven.data);
      return woven.data;
    });
    if (pending) useApps.getState().recordCall(pending);
  },
  select: (id) => set({ selectedId: id, view: "deck" }),
  setView: (view) => set({ view }),
  setSpawnOpen: (spawnOpen) => set({ spawnOpen }),
  toggleFleet: () => {
    const state = get();
    const next = { ...snapshot(state), fleetAutonomy: !state.fleetAutonomy };
    set(commit(next));
  },
  toggleAutonomy: (id) => {
    const state = get();
    const bots = state.bots.map((bot) => (bot.id === id ? { ...cloneBot(bot), autonomy: !bot.autonomy } : bot));
    set(commit({ ...snapshot(state), bots }));
  },
  holdToggle: (id) => {
    const state = get();
    const ids = makeIds(state.seq);
    const bots = state.bots.map(cloneBot);
    const bot = bots.find((item) => item.id === id);
    if (!bot || bot.status === "fault") return;
    if (bot.status === "hold") {
      const back = bot.resume === "dream" || bot.resume === "live" ? bot.resume : "idle";
      bot.status = back === "live" && bot.beats.length === 0 ? "idle" : back;
      pushLog(bot, "act", "Released. Picking the lane back up.", state.clock, ids);
    } else {
      bot.resume = bot.status;
      bot.status = "hold";
      pushLog(bot, "alert", "Held by the operator.", state.clock, ids);
    }
    set(commit({ ...snapshot(state), bots, seq: ids.seq }));
  },
  trip: (id) => {
    const state = get();
    const ids = makeIds(state.seq);
    const bots = state.bots.map(cloneBot);
    const bot = bots.find((item) => item.id === id);
    if (!bot || bot.status === "fault") return;
    bot.status = "fault";
    bot.missionTitle = "Faulted";
    bot.heat = 96;
    bot.load = 12;
    pushLog(bot, "alert", "Operator tripped a fault. Lane is holding.", state.clock, ids);
    const events = withEvent(state.events, bot.id, null, `${bot.name} faulted.`, state.clock, ids);
    set(commit({ ...snapshot(state), bots, events, seq: ids.seq }));
  },
  clearFault: (id) => {
    const state = get();
    const ids = makeIds(state.seq);
    const bots = state.bots.map(cloneBot);
    const bot = bots.find((item) => item.id === id);
    if (!bot || bot.status !== "fault") return;
    bot.status = "idle";
    bot.missionTitle = "Standing by";
    bot.beats = [];
    bot.beat = 0;
    bot.heat = 24;
    bot.load = 14;
    pushLog(bot, "done", "Fault cleared by the operator. Lane is open.", state.clock, ids);
    set(commit({ ...snapshot(state), bots, seq: ids.seq }));
  },
  dispatch: (id, order) => {
    const text = order.trim();
    if (!text) return;
    const state = get();
    const apps = useApps.getState();
    const mention = parseMention(text, apps.custom);
    const ids = makeIds(state.seq);
    const bots = state.bots.map(cloneBot);
    const bot = bots.find((item) => item.id === id);
    if (!bot) return;
    let call: { clock: number; botId: string; botName: string; connectorId: string; connectorName: string; text: string } | null = null;
    if (mention && !apps.connected.includes(mention.id)) {
      begin(
        bot,
        {
          title: `@${mention.name}`,
          beats: [`@${mention.name} is not marked on this floor.`, "Nothing was sent. Mark it in Apps, then call again."],
        },
        state.clock,
        ids,
        "order",
      );
    } else if (mention) {
      const mission = missionFor(mention, mention.ask);
      begin(bot, mission, state.clock, ids, "order");
      call = {
        clock: state.clock,
        botId: bot.id,
        botName: bot.name,
        connectorId: mention.id,
        connectorName: mention.name,
        text: mission.beats[0] ?? mention.name,
      };
    } else {
      begin(bot, missionFromOrder(bot.roleId, text), state.clock, ids, "order");
    }
    bot.orders += 1;
    const summary = mention ? `${bot.name} called @${mention.name}.` : `Took an order: ${text.slice(0, 80)}`;
    const events = withEvent(state.events, bot.id, null, summary, state.clock, ids);
    set(commit({ ...snapshot(state), bots, events, seq: ids.seq, selectedId: bot.id }));
    if (call) useApps.getState().recordCall(call);
  },
  spawn: (roleId, name) => {
    const state = get();
    if (state.bots.length >= MAX_BOTS || !ROLES[roleId]) return;
    const ids = makeIds(state.seq);
    const bots = state.bots.map(cloneBot);
    const botName = freshName(bots, name);
    const bot: Bot = {
      id: `b${ids.take()}`,
      name: botName,
      roleId,
      status: "idle",
      resume: "live",
      autonomy: true,
      heat: 18,
      load: 12,
      tasks: 0,
      tokens: 0,
      orders: 0,
      born: state.clock,
      missionTitle: "Standing by",
      beats: [],
      beat: 0,
      dreamBeat: 0,
      inbox: [],
      log: [],
      stride: 1,
    };
    const mission = pickMission(bot, state.clock);
    begin(bot, mission, state.clock, ids, "act");
    bots.push(bot);
    const events = withEvent(state.events, bot.id, null, `${bot.name} came online as ${ROLES[roleId].title}.`, state.clock, ids);
    set(
      commit(
        { ...snapshot(state), bots, events, seq: ids.seq, selectedId: bot.id },
        { view: "deck", spawnOpen: false },
      ),
    );
  },
  retire: (id) => {
    const state = get();
    const bots = state.bots.filter((bot) => bot.id !== id);
    const selectedId = state.selectedId === id ? (bots[0]?.id ?? "") : state.selectedId;
    const ids = makeIds(state.seq);
    const gone = state.bots.find((bot) => bot.id === id);
    const events = gone
      ? withEvent(state.events, gone.id, null, `${gone.name} left the floor.`, state.clock, ids)
      : state.events;
    set(commit({ ...snapshot(state), bots, events, seq: ids.seq, selectedId }));
  },
  wake: () => {
    const state = get();
    const ids = makeIds(state.seq);
    const bots = state.bots.map(cloneBot);
    for (const bot of bots) {
      if (bot.status !== "idle") continue;
      const queued = bot.inbox.shift();
      begin(bot, queued ?? pickMission(bot, state.clock), state.clock, ids, queued ? "handoff" : "act");
    }
    set(commit({ ...snapshot(state), bots, seq: ids.seq }));
  },
  reset: () => {
    const next = buildSeed();
    if (typeof window !== "undefined") localStorage.removeItem(KEY);
    set({ ...next, view: "floor", spawnOpen: false });
  },
  callConnector: (connectorId) => {
    const apps = useApps.getState();
    const spec = resolveConnector(connectorId, apps.custom);
    if (!spec || !apps.connected.includes(connectorId)) return;
    const state = get();
    const ids = makeIds(state.seq);
    const bots = state.bots.map(cloneBot);
    const caller = pickCaller(bots, spec.group);
    if (!caller) return;
    const mission = missionFor(spec, "");
    begin(caller, mission, state.clock, ids, "order");
    caller.orders += 1;
    const events = withEvent(state.events, caller.id, null, `${caller.name} called @${spec.name}.`, state.clock, ids);
    set(
      commit({ ...snapshot(state), bots, events, seq: ids.seq, selectedId: caller.id }, { view: "deck" }),
    );
    useApps.getState().recordCall({
      clock: state.clock,
      botId: caller.id,
      botName: caller.name,
      connectorId: spec.id,
      connectorName: spec.name,
      text: mission.beats[0] ?? spec.name,
    });
  },
}));

let timer: number | null = null;

export function startFloor() {
  if (timer != null || typeof window === "undefined") return;
  useApps.getState().hydrate();
  const saved = load();
  if (saved) useFloor.setState(saved);
  timer = window.setInterval(() => {
    useFloor.getState().tick();
  }, 1500);
}

export function stopFloor() {
  if (timer == null) return;
  window.clearInterval(timer);
  timer = null;
}
