import { useEffect, useState } from "react";
import { ACCOUNT_BOTS } from "@/lib/floor/business";
import {
  CAPABILITIES,
  TRIGGERS,
  blankStep,
  blankWorkflow,
  dryRun,
  loadBuild,
  saveBuild,
  type Capability,
  type DryEvent,
  type TriggerKind,
  type Workflow,
} from "@/lib/floor/workflows";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

const KIND_TONE: Record<DryEvent["kind"], string> = {
  trigger: "text-phosphor",
  handoff: "text-ink",
  review: "text-phosphor",
  block: "text-flare",
};

export function Builder() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [current, setCurrent] = useState<Workflow | null>(null);
  const [preview, setPreview] = useState<DryEvent[] | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const data = loadBuild();
    setWorkflows(data.workflows);
    setCurrent(data.workflows[0] ?? blankWorkflow());
    setReady(true);
  }, []);

  function persist(nextWorkflows: Workflow[], nextCurrent: Workflow) {
    const data = loadBuild();
    saveBuild({ ...data, workflows: nextWorkflows });
    setWorkflows(nextWorkflows);
    setCurrent(nextCurrent);
  }

  function edit(patch: Partial<Workflow>) {
    if (!current) return;
    setPreview(null);
    setCurrent({ ...current, ...patch, status: "editing" });
  }

  function updateStep(id: string, patch: Partial<Workflow["steps"][number]>) {
    if (!current) return;
    edit({ steps: current.steps.map((step) => (step.id === id ? { ...step, ...patch } : step)) });
  }

  function propose() {
    if (!current || !preview) return;
    const saved: Workflow = { ...current, status: "proposed", savedAt: new Date().toISOString() };
    const next = [saved, ...workflows.filter((item) => item.id !== saved.id)];
    persist(next, saved);
  }

  if (!ready || !current) {
    return <p className="p-4 text-sm text-mute">Opening the builder.</p>;
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      <div className="border-b border-line px-4 py-4">
        <p className="font-mono text-xs tracking-widest text-mute uppercase">Bot Builder</p>
        <h2 className="mt-1 text-lg font-medium text-pretty">Write the workflow. Nothing runs.</h2>
        <p className="mt-2 max-w-2xl text-sm text-pretty text-mute">
          Preview shows the interactions against the fleet as it stands. Saving makes a proposal on this board. It does
          not start a bot, and it does not go through a live authorization path, because that path is not connected.
        </p>
      </div>

      <div className="flex flex-col gap-4 px-4 py-4">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="line"
            onClick={() => {
              const fresh = blankWorkflow();
              setPreview(null);
              setCurrent(fresh);
            }}
          >
            New workflow
          </Button>
          {workflows.map((item) => (
            <Button key={item.id} variant={item.id === current.id ? "primary" : "line"} onClick={() => { setPreview(null); setCurrent(item); }}>
              {item.name}
              {item.status === "proposed" ? " · proposed" : ""}
            </Button>
          ))}
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs tracking-widest text-mute uppercase">Name</span>
          <input
            value={current.name}
            onChange={(event) => edit({ name: event.target.value })}
            className="h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none focus-visible:border-phosphor"
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="font-mono text-xs tracking-widest text-mute uppercase">Trigger</span>
            <select
              value={current.trigger}
              onChange={(event) => edit({ trigger: event.target.value as TriggerKind })}
              className="h-11 rounded-md border border-line bg-void px-3 text-base text-ink"
            >
              {TRIGGERS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-mono text-xs tracking-widest text-mute uppercase">Covers</span>
            <select
              value={current.scope}
              onChange={(event) => edit({ scope: event.target.value })}
              className="h-11 rounded-md border border-line bg-void px-3 text-base text-ink"
            >
              <option value="all">Every product</option>
              {ACCOUNT_BOTS.filter((bot) => bot.group === "product").map((bot) => (
                <option key={bot.id} value={bot.id}>
                  {bot.name} only
                </option>
              ))}
            </select>
          </label>
        </div>

        <ul className="flex flex-col gap-3">
          {current.steps.map((step, index) => (
            <li key={step.id} className="rounded-md border border-line p-3">
              <p className="font-mono text-xs tracking-widest text-mute uppercase">Step {index + 1}</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <select
                  value={step.botId}
                  onChange={(event) => updateStep(step.id, { botId: event.target.value })}
                  className="h-11 rounded-md border border-line bg-void px-3 text-base text-ink"
                  aria-label={`Who does step ${index + 1}`}
                >
                  {ACCOUNT_BOTS.map((bot) => (
                    <option key={bot.id} value={bot.id}>
                      {bot.name}
                    </option>
                  ))}
                </select>
                <select
                  value={step.capability}
                  onChange={(event) => updateStep(step.id, { capability: event.target.value as Capability })}
                  className="h-11 rounded-md border border-line bg-void px-3 text-base text-ink"
                  aria-label={`Capability for step ${index + 1}`}
                >
                  {CAPABILITIES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
                <input
                  value={step.action}
                  onChange={(event) => updateStep(step.id, { action: event.target.value })}
                  placeholder="What they do"
                  className="h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
                />
                <input
                  value={step.input}
                  onChange={(event) => updateStep(step.id, { input: event.target.value })}
                  placeholder="What they are given"
                  className="h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
                />
                <input
                  value={step.topic}
                  onChange={(event) => updateStep(step.id, { topic: event.target.value })}
                  placeholder="Topic"
                  className="h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor sm:col-span-2"
                />
              </div>
              <Button
                variant="line"
                className="mt-2"
                onClick={() => edit({ steps: current.steps.filter((item) => item.id !== step.id) })}
              >
                Remove step
              </Button>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          <Button variant="line" onClick={() => edit({ steps: [...current.steps, blankStep()] })}>
            Add step
          </Button>
          <Button
            variant="primary"
            onClick={() => setPreview(dryRun(current))}
          >
            Preview interactions
          </Button>
          <Button variant="line" disabled={!preview} onClick={propose}>
            {current.status === "proposed" && preview ? "Proposed" : "Save as proposal"}
          </Button>
        </div>

        {preview ? (
          <ol className="flex flex-col gap-2">
            {preview.map((event) => (
              <li key={event.n} className="rounded-md border border-line px-3 py-2">
                <p className={cn("font-mono text-xs uppercase", KIND_TONE[event.kind])}>
                  {event.n}. {event.kind} · {event.from} → {event.to}
                </p>
                <p className="mt-1 text-sm text-pretty text-mute">{event.text}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm text-mute">Preview the interactions before you save. The save stays off until you do.</p>
        )}
      </div>
    </div>
  );
}
