import type { CustomConnector, AppGroup } from "@/lib/floor/integrations";
import { CONNECTORS } from "@/lib/floor/integrations";
import type { Mission, Status } from "@/lib/floor/types";

export const ROLE_GROUPS: Record<string, AppGroup[]> = {
  scout: ["chat", "code", "files", "custom"],
  scribe: ["mail", "files", "custom"],
  watch: ["chat", "code", "phone"],
  forge: ["code", "files"],
  critic: ["code", "store", "sales"],
  warden: ["vault", "money", "phone"],
  night: ["mail", "chat"],
  switch: ["sales", "store", "money"],
};

export interface CallSpec {
  id: string;
  name: string;
  group: AppGroup;
  reported?: boolean;
}

const LINES: Record<AppGroup, (name: string) => string[]> = {
  mail: (name) => [
    `@${name} Drafted. Nothing sent.`,
    `@${name} Read the newest thread. Left the reply unsent.`,
    `@${name} Checked for a sign-in code. None was waiting.`,
  ],
  chat: (name) => [
    `@${name} Read the joined rooms. Reply left unposted.`,
    `@${name} Scanned the latest mentions. Nothing needed a post.`,
    `@${name} Drafted a reply in thread. It is still a draft.`,
  ],
  code: (name) => [
    `@${name} Read the open work. No write.`,
    `@${name} Looked at the newest change. Left it untouched.`,
    `@${name} Noted a failing check. Did not rerun it.`,
  ],
  files: (name) => [
    `@${name} Looked at the latest file. Nothing uploaded.`,
    `@${name} Opened the last shared item. Read only.`,
    `@${name} Found the file. Did not move it.`,
  ],
  store: (name) => [
    `@${name} Read orders and stock. Nothing changed.`,
    `@${name} Checked unfulfilled orders. No edit.`,
    `@${name} Looked at a listing. Left the price alone.`,
  ],
  money: (name) => [
    `@${name} Read what the signed-in user can see. No payment.`,
    `@${name} Opened the latest entry. Nothing posted.`,
    `@${name} Confirmed the books are readable. No transfer.`,
  ],
  sales: (name) => [
    `@${name} Read the open records. Nothing written.`,
    `@${name} Looked up one account. Did not update it.`,
    `@${name} Scanned new leads. Left them where they were.`,
  ],
  phone: (name) => [
    `@${name} Noted. The phone still needs its own Allow.`,
    `@${name} Asked the phone. Waiting on Allow.`,
    `@${name} Did not read the device. Allow is still off.`,
  ],
  vault: (name) => [
    `@${name} Asked before filling. Nothing autofilled.`,
    `@${name} A one-time code was available. It was not filled.`,
    `@${name} Login is saved. The floor did not submit it.`,
  ],
  custom: (name) => [
    `@${name} Hit the URL saved on this floor. Grok Bot did not see it.`,
    `@${name} The remote answered the drill. Nothing was forwarded.`,
    `@${name} Called the saved HTTPS connector. This floor only.`,
  ],
};

function pick(lines: string[], salt: number) {
  return lines[Math.abs(salt) % lines.length] ?? lines[0];
}

export function glanceLine(spec: CallSpec, salt = 0): string {
  if (spec.reported) {
    return pick(
      [
        `@${spec.name} Reported, not confirmed. The call stayed here.`,
        `@${spec.name} Still not on the changelog. No session opened.`,
      ],
      salt,
    );
  }
  return pick(LINES[spec.group](spec.name), salt);
}

export function resolveConnector(id: string, custom: CustomConnector[]): CallSpec | null {
  const known = CONNECTORS.find((item) => item.id === id);
  if (known) return { id: known.id, name: known.name, group: known.group, reported: known.reported };
  const extra = custom.find((item) => item.id === id);
  if (!extra) return null;
  return { id: extra.id, name: extra.name, group: "custom" };
}

export function parseMention(text: string, custom: CustomConnector[]): (CallSpec & { ask: string }) | null {
  const trimmed = text.trim();
  if (!trimmed.startsWith("@")) return null;
  const body = trimmed.slice(1);
  const names: CallSpec[] = [
    ...CONNECTORS.map((item) => ({ id: item.id, name: item.name, group: item.group, reported: item.reported })),
    ...custom.map((item) => ({ id: item.id, name: item.name, group: "custom" as const })),
  ].sort((a, b) => b.name.length - a.name.length);
  const lower = body.toLowerCase();
  const hit = names.find((item) => lower.startsWith(item.name.toLowerCase()));
  if (!hit) return null;
  const after = body.slice(hit.name.length);
  if (after.length > 0 && !/^\s/.test(after)) return null;
  return { ...hit, ask: after.trim().slice(0, 80) };
}

export function missionFor(spec: CallSpec, ask: string): Mission {
  if (spec.reported) {
    return {
      title: `@${spec.name}`,
      beats: [
        `@${spec.name} is in the press, not on the changelog.`,
        ask ? `The ask was: ${ask}` : "No ask attached.",
        `Stopped. This floor will not invent a live ${spec.name} session.`,
      ],
    };
  }
  return {
    title: `@${spec.name}`,
    beats: [
      ask ? `@${spec.name} Taking the ask: ${ask}` : `@${spec.name} Opening a read.`,
      spec.group === "phone"
        ? "Phone connectors each need Allow. This pass only notes the ask."
        : `Staying inside what a connected ${spec.name} can already see.`,
      glanceLine(spec, ask.length),
    ],
  };
}

const CALL_RANK: Record<Status, number> = { idle: 0, dream: 1, live: 2, hold: 9, fault: 9 };

export function pickCaller<T extends { id: string; name: string; roleId: string; status: Status }>(
  bots: T[],
  group: AppGroup,
): T | null {
  const ranked = bots.filter(
    (bot) => bot.status !== "hold" && bot.status !== "fault" && (ROLE_GROUPS[bot.roleId] ?? []).includes(group),
  );
  ranked.sort((a, b) => CALL_RANK[a.status] - CALL_RANK[b.status]);
  return ranked[0] ?? null;
}
