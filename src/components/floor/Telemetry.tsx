import { useState } from "react";
import { cn } from "@/lib/cn";
import { compact } from "@/lib/floor/format";
import { useFloor } from "@/lib/floor/store";
import { Button } from "@/components/ui/button";
import { Throughput } from "@/components/floor/Throughput";

export function Telemetry({ className }: { className?: string }) {
  const bots = useFloor((state) => state.bots);
  const events = useFloor((state) => state.events);
  const series = useFloor((state) => state.series);
  const fleetAutonomy = useFloor((state) => state.fleetAutonomy);
  const wake = useFloor((state) => state.wake);
  const reset = useFloor((state) => state.reset);
  const [arm, setArm] = useState(false);

  const tasks = bots.reduce((sum, bot) => sum + bot.tasks, 0);
  const tokens = bots.reduce((sum, bot) => sum + bot.tokens, 0);
  const heat = bots.length ? Math.round(bots.reduce((sum, bot) => sum + bot.heat, 0) / bots.length) : 0;
  const idle = bots.filter((bot) => bot.status === "idle").length;
  const names = new Map(bots.map((bot) => [bot.id, bot.name]));
  const traffic = [...events].reverse().slice(0, 6);

  return (
    <aside className={cn("min-h-0 flex-col gap-4 overflow-y-auto bg-panel p-4", className)}>
      <div>
        <p className="font-mono text-xs tracking-widest text-mute uppercase">Floor</p>
        <p className="mt-1 text-sm text-pretty text-mute">
          {fleetAutonomy
            ? "Autonomy is on. They pick the next packet when one ends."
            : "Autonomy is off. They finish the open beat, then wait."}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Tile label="Tasks" value={String(tasks)} />
        <Tile label="Tokens" value={compact(tokens)} />
        <Tile label="Avg heat" value={String(heat)} />
        <Tile label="Idle" value={String(idle)} />
      </div>
      <div>
        <p className="mb-2 font-mono text-xs tracking-widest text-mute uppercase">Throughput</p>
        <Throughput series={series} />
      </div>
      <div>
        <p className="mb-2 font-mono text-xs tracking-widest text-mute uppercase">Passes</p>
        {traffic.length === 0 ? (
          <p className="text-sm text-mute">No handoffs yet. They will start passing work.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {traffic.map((event) => {
              const from = names.get(event.fromId) ?? "Floor";
              const to = event.toId ? names.get(event.toId) : null;
              return (
                <li key={event.id} className="text-sm">
                  <p className="font-mono text-xs text-phosphor">
                    {from}
                    {to ? ` → ${to}` : ""}
                  </p>
                  <p className="text-pretty text-ink">{event.text}</p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <Button variant="primary" disabled={idle === 0} onClick={() => wake()}>
        {idle === 0 ? "No one idle" : `Wake ${idle} idle`}
      </Button>
      <Button
        variant="ghost"
        onClick={() => {
          if (!arm) {
            setArm(true);
            return;
          }
          reset();
          setArm(false);
        }}
      >
        {arm ? "Confirm reset" : "Reset floor"}
      </Button>
    </aside>
  );
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-void px-3 py-3">
      <p className="font-mono text-lg text-ink tabular-nums">{value}</p>
      <p className="font-mono text-xs tracking-widest text-mute uppercase">{label}</p>
    </div>
  );
}
