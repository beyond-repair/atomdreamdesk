import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { progressOf } from "@/lib/floor/format";
import { useFloor } from "@/lib/floor/store";
import type { Status } from "@/lib/floor/types";
import { Progress, StatusMark, roleTitle, STATUS_LABEL } from "@/components/floor/bits";

const FILTERS: { id: "all" | "live" | "idle" | "hold"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "live", label: "Live" },
  { id: "idle", label: "Idle" },
  { id: "hold", label: "Hold" },
];

function matches(status: Status, filter: (typeof FILTERS)[number]["id"]) {
  if (filter === "all") return true;
  if (filter === "live") return status === "live" || status === "dream";
  if (filter === "idle") return status === "idle";
  return status === "hold" || status === "fault";
}

export function Roster({ className }: { className?: string }) {
  const bots = useFloor((state) => state.bots);
  const selectedId = useFloor((state) => state.selectedId);
  const select = useFloor((state) => state.select);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bots.filter((bot) => {
      if (!matches(bot.status, filter)) return false;
      if (!q) return true;
      return (
        bot.name.toLowerCase().includes(q) ||
        roleTitle(bot.roleId).toLowerCase().includes(q) ||
        bot.missionTitle.toLowerCase().includes(q)
      );
    });
  }, [bots, filter, query]);

  return (
    <aside className={cn("min-h-0 flex-col bg-panel", className)}>
      <div className="flex flex-col gap-3 border-b border-line p-3">
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs tracking-widest text-mute uppercase">Roster</p>
          <p className="font-mono text-xs text-mute tabular-nums">{bots.length}</p>
        </div>
        <label className="relative block">
          <span className="sr-only">Search bots</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-mute" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the floor"
            className="h-11 w-full rounded-md border border-line bg-void pr-3 pl-10 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
          />
        </label>
        <div className="grid grid-cols-4 gap-1">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                "h-11 rounded-md text-xs font-medium",
                filter === item.id ? "bg-phosphor text-void" : "bg-raised text-mute hover:text-ink",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {visible.length === 0 ? (
          <p className="p-4 text-sm text-mute">Nothing in this slice of the floor.</p>
        ) : (
          <ul>
            {visible.map((bot) => {
              const selected = bot.id === selectedId;
              return (
                <li key={bot.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => select(bot.id)}
                    className={cn(
                      "relative flex w-full flex-col gap-2 px-3 py-3 text-left hover:bg-raised",
                      selected && "bg-raised",
                    )}
                  >
                    <span className={cn("absolute inset-y-0 left-0 w-0.5", selected ? "bg-phosphor" : "bg-transparent")} />
                    <span className="flex items-center gap-2">
                      <StatusMark status={bot.status} />
                      <span className="min-w-0 flex-1 truncate font-medium">{bot.name}</span>
                      <span
                        className={cn(
                          "font-mono text-xs tracking-wide uppercase",
                          bot.status === "fault" ? "text-flare" : "text-mute",
                        )}
                      >
                        {STATUS_LABEL[bot.status]}
                      </span>
                    </span>
                    <span className="truncate pl-4 text-sm text-mute">
                      {roleTitle(bot.roleId)} · {bot.missionTitle}
                    </span>
                    <span className="pl-4">
                      <Progress value={progressOf(bot)} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
