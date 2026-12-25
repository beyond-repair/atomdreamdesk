import { cn } from "@/lib/cn";
import { initials, slot } from "@/lib/floor/format";
import { useFloor } from "@/lib/floor/store";
import { StatusMark } from "@/components/floor/bits";

export function Constellation({ className }: { className?: string }) {
  const bots = useFloor((state) => state.bots);
  const events = useFloor((state) => state.events);
  const selectedId = useFloor((state) => state.selectedId);
  const fleetAutonomy = useFloor((state) => state.fleetAutonomy);
  const select = useFloor((state) => state.select);

  const points = bots.map((bot, index) => ({ bot, ...slot(index, bots.length) }));
  const byId = new Map(points.map((point) => [point.bot.id, point]));
  const seen = new Set<string>();
  const links: { x1: number; y1: number; x2: number; y2: number; key: string }[] = [];
  for (let index = events.length - 1; index >= 0 && links.length < 8; index -= 1) {
    const event = events[index];
    if (!event?.toId) continue;
    const key = `${event.fromId}>${event.toId}`;
    if (seen.has(key)) continue;
    const from = byId.get(event.fromId);
    const to = byId.get(event.toId);
    if (!from || !to) continue;
    seen.add(key);
    links.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y, key });
  }

  const live = bots.filter((bot) => bot.status === "live" || bot.status === "dream").length;
  const word = !fleetAutonomy ? "Manual" : live === 0 ? "Quiet" : "Unsupervised";

  return (
    <div className={cn("constellation-grid relative min-h-72", className)}>
      <div className="pointer-events-none absolute top-3 left-4 z-20">
        <p className="font-mono text-xs tracking-widest text-mute uppercase">{word}</p>
        <p className="font-mono text-3xl leading-none text-phosphor tabular-nums">{live}</p>
      </div>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <ellipse cx="50" cy="52" rx="36" ry="34" fill="none" stroke="var(--color-line)" strokeWidth="0.35" />
        {links.map((link, index) => (
          <line
            key={link.key}
            x1={link.x1}
            y1={link.y1}
            x2={link.x2}
            y2={link.y2}
            stroke="var(--color-phosphor)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
            strokeOpacity={0.28 + (index / Math.max(1, links.length)) * 0.5}
          />
        ))}
      </svg>
      {points.map(({ bot, x, y }) => {
        const selected = bot.id === selectedId;
        return (
          <button
            key={bot.id}
            type="button"
            aria-pressed={selected}
            aria-label={`${bot.name}, ${bot.missionTitle}`}
            onClick={() => select(bot.id)}
            className="absolute z-10 flex w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <span
              className={cn(
                "grid size-12 place-items-center rounded-full font-mono text-sm font-medium",
                selected ? "bg-phosphor text-void" : "bg-raised text-ink",
                bot.status === "fault" ? "ring-2 ring-flare" : selected ? "ring-2 ring-phosphor" : "ring-1 ring-line",
                bot.status === "live" && !selected && "ring-1 ring-phosphor",
              )}
            >
              {initials(bot.name)}
            </span>
            <span className="flex max-w-full items-center gap-1">
              <StatusMark status={bot.status} />
              <span className="truncate text-xs font-medium">{bot.name}</span>
            </span>
          </button>
        );
      })}
      {bots.length === 0 && (
        <p className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-mute">
          The floor is dark. Spawn a bot and it will start without you.
        </p>
      )}
    </div>
  );
}
