import { useState } from "react";
import { ACCOUNT_BOTS, CHAIN, GROUPS, LANE_LABEL, REPORT, readFocus, writeFocus, type MoneyLane } from "@/lib/floor/business";
import { cn } from "@/lib/cn";
import { useFloor } from "@/lib/floor/store";
import { Button } from "@/components/ui/button";

const LANE_TONE: Record<MoneyLane, string> = {
  checkout: "border-phosphor/50 text-phosphor",
  off: "border-flare/50 text-flare",
  blocked: "border-flare/50 text-flare",
  affiliate: "border-line text-ink",
  empty: "border-line text-mute",
  paused: "border-line text-mute",
  none: "border-line text-mute",
};

export function Desk() {
  const floorBots = useFloor((state) => state.bots);
  const selectedId = useFloor((state) => state.selectedId);
  const dispatch = useFloor((state) => state.dispatch);
  const setView = useFloor((state) => state.setView);
  const [openId, setOpenId] = useState(readFocus);
  const [copied, setCopied] = useState("");
  const open = ACCOUNT_BOTS.find((bot) => bot.id === openId) ?? ACCOUNT_BOTS[0];
  const floorBot = floorBots.find((bot) => bot.id === selectedId) ?? floorBots[0];

  function choose(id: string) {
    setOpenId(id);
    writeFocus(id);
    setCopied("");
  }

  async function copyId(agentId: string) {
    try {
      await navigator.clipboard.writeText(agentId);
      setCopied(agentId);
    } catch {
      setCopied("");
    }
  }

  function handOff() {
    if (!floorBot || !open.order) return;
    dispatch(floorBot.id, open.order);
    setView("deck");
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      <div className="border-b border-line px-4 py-4">
        <p className="font-mono text-xs tracking-widest text-mute uppercase">Account roster</p>
        <h2 className="mt-1 text-lg font-medium text-pretty">20 bots. Nothing collected.</h2>
        <p className="mt-2 max-w-2xl text-sm text-pretty text-mute">
          Counted from the profile folders at {REPORT.countedAt}. All 20 profiles were updated at {REPORT.profilesUpdated}.{" "}
          {REPORT.chargeNote} This desk does not open the bots. The names on the floor are a local crew, not these 20.
        </p>
        <p className="mt-3 max-w-2xl text-sm text-pretty text-ink">{CHAIN}</p>
        <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <Stat label="Bots" value="20" />
          <Stat label="Charges" value="0" />
          <Stat label="Not a bot" value="Coinbase" />
        </dl>
        <p className="mt-2 text-sm text-pretty text-mute">
          Coinbase Trader is named in Supervisor's plan. It has no bot folder and no saved routine.
        </p>
      </div>

      {GROUPS.map((group) => (
        <section key={group.id} className="border-b border-line">
          <h3 className="px-4 pt-4 pb-2 font-mono text-xs tracking-widest text-mute uppercase">{group.label}</h3>
          <ul>
            {ACCOUNT_BOTS.filter((bot) => bot.group === group.id).map((bot) => {
              const selected = bot.id === open.id;
              return (
                <li key={bot.id} className="border-t border-line">
                  <button
                    type="button"
                    aria-expanded={selected}
                    onClick={() => choose(bot.id)}
                    className="flex min-h-11 w-full items-center justify-between gap-3 px-4 py-3 text-left"
                  >
                    <span className="text-sm font-medium">{bot.name}</span>
                    <span className={cn("shrink-0 rounded-md border px-2 py-0.5 font-mono text-xs uppercase", LANE_TONE[bot.lane])}>
                      {LANE_LABEL[bot.lane]}
                    </span>
                  </button>
                  {selected ? (
                    <div className="px-4 pb-4">
                      <p className="text-sm text-pretty text-ink">{bot.role}</p>
                      <p className="mt-2 text-sm text-pretty text-mute">{bot.worksWith}</p>
                      <p className="mt-2 text-sm text-pretty text-phosphor">{bot.money}</p>
                      <p className="mt-2 truncate font-mono text-xs text-mute">{bot.agentId}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button variant="line" onClick={() => copyId(bot.agentId)}>
                          {copied === bot.agentId ? "Copied" : "Copy id"}
                        </Button>
                        {bot.href ? (
                          <a
                            href={bot.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-11 items-center rounded-md border border-line bg-panel px-3 text-sm font-medium text-ink"
                          >
                            Open site
                          </a>
                        ) : null}
                        {bot.order ? (
                          <Button variant="primary" onClick={handOff} disabled={!floorBot}>
                            Hand to {floorBot?.name ?? "the floor"}
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-panel px-3 py-2">
      <dt className="font-mono text-xs tracking-widest text-mute uppercase">{label}</dt>
      <dd className="mt-1 font-mono text-lg text-ink">{value}</dd>
    </div>
  );
}
