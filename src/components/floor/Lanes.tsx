import { compact, formatSpan, progressOf } from "@/lib/floor/format";
import { useFloor } from "@/lib/floor/store";
import { Progress, StatusMark, roleTitle, STATUS_LABEL } from "@/components/floor/bits";

export function Lanes() {
  const bots = useFloor((state) => state.bots);
  const clock = useFloor((state) => state.clock);
  const select = useFloor((state) => state.select);
  const tasks = bots.reduce((sum, bot) => sum + bot.tasks, 0);
  const tokens = bots.reduce((sum, bot) => sum + bot.tokens, 0);
  const live = bots.filter((bot) => bot.status === "live" || bot.status === "dream").length;

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Working" value={String(live)} />
        <Stat label="Tasks" value={String(tasks)} />
        <Stat label="Tokens" value={compact(tokens)} />
      </div>
      {bots.length === 0 ? (
        <p className="rounded-md border border-line bg-panel p-4 text-sm text-mute">
          The floor is dark. Spawn a bot. It will pick up work on its own.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {bots.map((bot) => {
            const last = bot.log[bot.log.length - 1];
            return (
              <li key={bot.id}>
                <button
                  type="button"
                  onClick={() => select(bot.id)}
                  className="flex w-full flex-col gap-2 rounded-md border border-line bg-panel p-3 text-left hover:border-phosphor"
                >
                  <span className="flex items-center gap-2">
                    <StatusMark status={bot.status} />
                    <span className="min-w-0 flex-1 truncate font-medium">{bot.name}</span>
                    <span className="font-mono text-xs tracking-wide text-mute uppercase">{STATUS_LABEL[bot.status]}</span>
                  </span>
                  <span className="truncate text-sm text-mute">
                    {roleTitle(bot.roleId)} · {bot.missionTitle}
                  </span>
                  <Progress value={progressOf(bot)} />
                  <span className="line-clamp-2 text-sm text-ink">{last?.text ?? "Waiting for a first beat."}</span>
                  <span className="font-mono text-xs text-mute tabular-nums">up {formatSpan(clock - bot.born)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-panel px-2 py-3 text-center">
      <p className="font-mono text-lg text-phosphor tabular-nums">{value}</p>
      <p className="font-mono text-xs tracking-widest text-mute uppercase">{label}</p>
    </div>
  );
}
