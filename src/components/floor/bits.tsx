import { ROLES } from "@/lib/floor/catalog";
import { cn } from "@/lib/cn";
import { clamp } from "@/lib/floor/format";
import type { LogKind, Status } from "@/lib/floor/types";

export const STATUS_LABEL: Record<Status, string> = {
  live: "Live",
  dream: "Dream",
  idle: "Idle",
  hold: "Hold",
  fault: "Fault",
};

export function roleTitle(roleId: string) {
  return ROLES[roleId]?.title ?? "Lane";
}

export function roleMandate(roleId: string) {
  return ROLES[roleId]?.mandate ?? "";
}

export function StatusMark({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        "inline-block size-2 shrink-0 rounded-full",
        status === "live" && "bg-phosphor pulse-live",
        status === "dream" && "bg-phosphor/50",
        status === "idle" && "bg-mute",
        status === "hold" && "bg-mute",
        status === "fault" && "bg-flare pulse-live",
      )}
      aria-hidden
    />
  );
}

export function HeatMeter({ value }: { value: number }) {
  const cells = 8;
  const hot = value >= 80;
  const filled = Math.round((clamp(value) / 100) * cells);
  return (
    <div className="flex gap-1" aria-label={`Heat ${Math.round(value)}`}>
      {Array.from({ length: cells }, (_, index) => (
        <span
          key={index}
          className={cn("h-2 w-2 rounded-sm", index < filled ? (hot ? "bg-flare" : "bg-phosphor") : "bg-raised")}
        />
      ))}
    </div>
  );
}

export function Progress({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      className="h-1 overflow-hidden rounded-full bg-raised"
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="h-full bg-phosphor" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function logColor(kind: LogKind) {
  if (kind === "done" || kind === "order") return "text-phosphor";
  if (kind === "alert") return "text-flare";
  return "text-ink";
}
