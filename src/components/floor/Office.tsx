import { useEffect, useMemo, useState } from "react";
import { ACCOUNT_BOTS, GROUPS, NOW, PRESENCE_LABEL, type Presence } from "@/lib/floor/business";
import { NOT_TODAY, LANES, TODAY } from "@/lib/floor/jobs";
import { chatHref, emptyOps, loadOps, saveOps, type AddedBot, type DecisionKind, type OpsData } from "@/lib/floor/ops";
import { cn } from "@/lib/cn";
import { BotDesk, type DeskBot } from "@/components/floor/BotDesk";

const PRESENCE_TONE: Record<Presence, string> = {
  desk: "bg-phosphor text-void",
  waiting: "bg-raised text-ink",
  stuck: "bg-flare text-void",
  off: "bg-panel text-mute",
};

function addedBot(bot: AddedBot): DeskBot {
  return {
    id: bot.id,
    agentId: bot.agentId,
    name: bot.name,
    worksWith: "Registered on this board only. Open the chat in the app to see the real bot.",
    money: "No money line until the bot's own product says so.",
    doing: "On this board because you added the id. This page did not create the bot.",
    href: undefined,
  };
}

type Person = DeskBot & { group: (typeof GROUPS)[number]["id"]; presence: Presence };

export function Office() {
  const [ops, setOps] = useState<OpsData>(emptyOps);
  const [openId, setOpenId] = useState("q4-tax-kit");
  const [handed, setHanded] = useState("");

  useEffect(() => {
    setOps(loadOps());
  }, []);

  const people = useMemo(() => {
    const hidden = new Set(ops.hidden);
    const account: Person[] = ACCOUNT_BOTS.filter((bot) => !hidden.has(bot.id)).map((bot) => ({
      id: bot.id,
      agentId: bot.agentId,
      name: bot.name,
      worksWith: bot.worksWith,
      money: bot.money,
      href: bot.href,
      doing: NOW[bot.id]?.doing ?? bot.role,
      group: bot.group,
      presence: NOW[bot.id]?.presence ?? "waiting",
    }));
    const added: Person[] = ops.added
      .filter((bot) => !hidden.has(bot.id))
      .map((bot) => ({ ...addedBot(bot), group: bot.group, presence: "waiting" }));
    return [...account, ...added];
  }, [ops.added, ops.hidden]);

  const open = people.find((bot) => bot.id === openId) ?? people.find((bot) => bot.id === "q4-tax-kit") ?? people[0];

  function commit(entry: { botId: string; kind: DecisionKind; text: string }, patch?: Partial<OpsData>) {
    setOps((prev) => {
      const next: OpsData = {
        ...prev,
        ...patch,
        decisions: [
          ...prev.decisions,
          { ...entry, id: crypto.randomUUID(), at: new Date().toISOString(), by: "owner" },
        ],
      };
      if (patch?.seen) next.seen = [...new Set(patch.seen)];
      saveOps(next);
      return next;
    });
    if (patch?.hidden?.includes(entry.botId)) setOpenId("q4-tax-kit");
  }

  async function give(botId: string, order: string) {
    const agentId = ACCOUNT_BOTS.find((bot) => bot.id === botId)?.agentId;
    try {
      await navigator.clipboard.writeText(order);
      setHanded(botId);
    } catch {
      setHanded("");
    }
    commit({ botId, kind: "note", text: order });
    setOpenId(botId);
    if (agentId) window.location.href = chatHref(agentId);
  }

  if (!open) {
    return (
      <div className="p-4">
        <h2 className="text-lg font-medium">The board is empty.</h2>
        <p className="mt-2 text-sm text-mute">Hidden cards stay in the log. Add a bot id from the app to put someone back.</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <section className="shrink-0 border-b border-line px-4 py-4">
        <p className="font-mono text-xs tracking-widest text-flare uppercase">The only job</p>
        <h2 className="mt-1 text-lg font-medium text-pretty">{TODAY.title}</h2>
        <p className="mt-2 max-w-2xl text-sm text-pretty text-mute">{TODAY.why}</p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          {TODAY.hands.map((hand) => (
            <button
              key={hand.botId}
              type="button"
              onClick={() => give(hand.botId, hand.order)}
              className="min-h-11 rounded-md bg-phosphor px-3 py-2 text-left text-sm font-medium text-void"
            >
              {handed === hand.botId ? "Copied. Opening their chat." : hand.label}
            </button>
          ))}
        </div>
        <details className="mt-3">
          <summary className="cursor-pointer text-sm text-mute">One specialist, every product</summary>
          <ul className="mt-2 flex flex-col gap-2">
            {LANES.map((lane) => (
              <li key={lane.id}>
                <button type="button" onClick={() => setOpenId(lane.id)} className="min-h-11 text-left text-sm">
                  <span className="font-medium text-ink">{lane.name}.</span>{" "}
                  <span className="text-mute">{lane.job} {lane.covers}</span>
                </button>
              </li>
            ))}
          </ul>
        </details>
        <details className="mt-2">
          <summary className="cursor-pointer text-sm text-mute">Leave the rest alone</summary>
          <ul className="mt-2 flex flex-col gap-1">
            {NOT_TODAY.map((line) => (
              <li key={line} className="text-sm text-mute">
                {line}
              </li>
            ))}
          </ul>
        </details>
      </section>
      <div className="flex min-h-0 flex-1 flex-col-reverse md:flex-row">
        <div className="min-h-0 flex-1 overflow-y-auto">
        {GROUPS.map((group) => {
          const room = people.filter((bot) => bot.group === group.id);
          if (room.length === 0) return null;
          return (
            <section key={group.id} className="border-b border-line px-4 py-4">
              <h3 className="font-mono text-xs tracking-widest text-mute uppercase">{group.label}</h3>
              <ul className="mt-3 grid grid-cols-1 gap-2 xl:grid-cols-2">
                {room.map((bot) => {
                  const selected = bot.id === open.id;
                  const initials = bot.name
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")
                    .toUpperCase();
                  return (
                    <li key={bot.id}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setOpenId(bot.id)}
                        className={cn(
                          "flex min-h-11 w-full items-start gap-3 rounded-md border p-3 text-left",
                          selected ? "border-phosphor bg-panel" : "border-line bg-void",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-10 shrink-0 items-center justify-center rounded-full font-mono text-xs",
                            PRESENCE_TONE[bot.presence],
                          )}
                          aria-hidden
                        >
                          {initials}
                        </span>
                        <span className="min-w-0">
                          <span className="flex flex-wrap items-baseline gap-x-2">
                            <span className="text-sm font-medium">{bot.name}</span>
                            <span className="font-mono text-xs tracking-widest text-mute uppercase">
                              {PRESENCE_LABEL[bot.presence]}
                            </span>
                          </span>
                          <span className="mt-1 block text-sm text-pretty text-mute">{bot.doing}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
        </div>
      <aside className="max-h-[46%] shrink-0 overflow-y-auto border-b border-line md:max-h-none md:w-96 md:border-b-0 md:border-l">
        <BotDesk key={open.id} bot={open} ops={ops} onRecord={commit} onOpen={setOpenId} />
      </aside>
      </div>
    </div>
  );
}
