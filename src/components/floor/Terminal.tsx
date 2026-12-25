import { useEffect, useId, useRef, useState } from "react";
import { ROLES } from "@/lib/floor/catalog";
import { cn } from "@/lib/cn";
import { compact, formatClock, formatSpan, progressOf } from "@/lib/floor/format";
import { useFloor } from "@/lib/floor/store";
import { Button } from "@/components/ui/button";
import { HeatMeter, Progress, STATUS_LABEL, logColor, roleMandate, roleTitle, StatusMark } from "@/components/floor/bits";

export function Terminal({ className }: { className?: string }) {
  const bots = useFloor((state) => state.bots);
  const selectedId = useFloor((state) => state.selectedId);
  const clock = useFloor((state) => state.clock);
  const dispatch = useFloor((state) => state.dispatch);
  const holdToggle = useFloor((state) => state.holdToggle);
  const toggleAutonomy = useFloor((state) => state.toggleAutonomy);
  const trip = useFloor((state) => state.trip);
  const clearFault = useFloor((state) => state.clearFault);
  const retire = useFloor((state) => state.retire);
  const bot = bots.find((item) => item.id === selectedId) ?? null;
  const orderId = useId();
  const [order, setOrder] = useState("");
  const [arm, setArm] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const stick = useRef(true);

  useEffect(() => {
    setArm(false);
    setOrder("");
  }, [bot?.id]);

  useEffect(() => {
    const el = logRef.current;
    if (!el || !stick.current) return;
    el.scrollTop = el.scrollHeight;
  }, [bot?.log.length, bot?.id]);

  if (!bot) {
    return (
      <section className={cn("flex min-h-0 flex-col items-start justify-center gap-2 bg-panel p-6", className)}>
        <h2 className="text-lg font-medium">No lane selected</h2>
        <p className="max-w-sm text-sm text-pretty text-mute">
          Spawn a bot. It will take a mission on its own. You can still hand it an order.
        </p>
      </section>
    );
  }

  const quick = ROLES[bot.roleId]?.quick ?? [];
  const lastIndex = bot.log.length - 1;

  function send(text: string) {
    const next = text.trim();
    if (!next) return;
    dispatch(bot!.id, next);
    setOrder("");
  }

  return (
    <section className={cn("flex min-h-0 flex-col bg-panel", className)}>
      <header className="flex flex-col gap-3 border-b border-line p-3">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <StatusMark status={bot.status} />
              <h2 className="truncate text-lg font-medium">{bot.name}</h2>
              <span className="font-mono text-xs tracking-widest text-mute uppercase">{STATUS_LABEL[bot.status]}</span>
            </div>
            <p className="mt-1 text-sm text-mute">
              {roleTitle(bot.roleId)} · {roleMandate(bot.roleId)}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-xs text-mute">Up</p>
            <p className="font-mono text-sm tabular-nums">{formatSpan(clock - bot.born)}</p>
          </div>
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between gap-3">
            <p className="min-w-0 truncate text-sm">{bot.missionTitle}</p>
            <p className="shrink-0 font-mono text-xs text-mute tabular-nums">{Math.round(progressOf(bot))}%</p>
          </div>
          <Progress value={progressOf(bot)} />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs tracking-widest text-mute uppercase">Heat</span>
            <HeatMeter value={bot.heat} />
          </div>
          <p className="font-mono text-xs text-mute tabular-nums">Load {Math.round(bot.load)}</p>
          <p className="font-mono text-xs text-mute tabular-nums">{bot.tasks} tasks</p>
          <p className="font-mono text-xs text-mute tabular-nums">{compact(bot.tokens)} tok</p>
          <p className="font-mono text-xs text-mute tabular-nums">{bot.orders} orders</p>
        </div>
      </header>
      <div
        ref={logRef}
        onScroll={(event) => {
          const el = event.currentTarget;
          stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
        }}
        className="min-h-0 flex-1 overflow-y-auto px-3 py-3"
      >
        {bot.status === "fault" && (
          <p className="mb-3 rounded-md border border-flare/40 bg-void px-3 py-2 text-sm text-flare">
            Lane is faulted. Clear it, or dispatch a job to pull {bot.name} out. If Sable is up and free, containment starts on its own.
          </p>
        )}
        <ol className="flex flex-col gap-2">
          {bot.log.map((entry, index) => (
            <li key={entry.id} className={cn("grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3", index === lastIndex && "log-in")}>
              <time className="pt-0.5 font-mono text-xs text-mute tabular-nums">{formatClock(entry.clock)}</time>
              <p className={cn("font-mono text-sm leading-relaxed break-words", logColor(entry.kind))}>{entry.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <footer className="flex flex-col gap-2 border-t border-line p-3">
        <div className="flex gap-2 overflow-x-auto">
          {quick.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => send(item)}
              className="h-11 shrink-0 rounded-md border border-line px-3 text-xs text-ink hover:border-phosphor"
            >
              {item}
            </button>
          ))}
        </div>
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            send(order);
          }}
        >
          <label className="sr-only" htmlFor={orderId}>
            Order {bot.name}
          </label>
          <input
            id={orderId}
            value={order}
            onChange={(event) => setOrder(event.target.value)}
            placeholder={bot.status === "fault" ? `Pull ${bot.name} out with an order` : `Order ${bot.name}, or @Shopify …`}
            autoComplete="off"
            className="h-11 min-w-0 flex-1 rounded-md border border-line bg-void px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
          />
          <Button type="submit" variant="primary" disabled={!order.trim()}>
            Dispatch
          </Button>
        </form>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Button variant="line" disabled={bot.status === "fault"} onClick={() => holdToggle(bot.id)}>
            {bot.status === "hold" ? "Release" : "Hold"}
          </Button>
          <Button variant="line" aria-pressed={bot.autonomy} onClick={() => toggleAutonomy(bot.id)}>
            {bot.autonomy ? "Auto on" : "Auto off"}
          </Button>
          {bot.status === "fault" ? (
            <Button variant="danger" onClick={() => clearFault(bot.id)}>
              Clear fault
            </Button>
          ) : (
            <Button variant="danger" onClick={() => trip(bot.id)}>
              Trip
            </Button>
          )}
          <Button
            variant="ghost"
            onClick={() => {
              if (!arm) {
                setArm(true);
                return;
              }
              retire(bot.id);
            }}
          >
            {arm ? "Confirm retire" : "Retire"}
          </Button>
        </div>
      </footer>
    </section>
  );
}
