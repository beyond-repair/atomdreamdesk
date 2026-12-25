import { ACCOUNT_BOTS } from "@/lib/floor/business";
import type { Decision } from "@/lib/floor/ops";

export type TriggerKind = "mail" | "payment" | "review" | "handoff";
export type Capability = "read" | "draft" | "fix" | "review" | "decide" | "advertise";

export interface Step {
  id: string;
  botId: string;
  action: string;
  input: string;
  capability: Capability;
  topic: string;
}

export interface Workflow {
  id: string;
  name: string;
  trigger: TriggerKind;
  scope: string;
  steps: Step[];
  status: "editing" | "proposed";
  savedAt?: string;
}

export interface DryEvent {
  n: number;
  from: string;
  to: string;
  kind: "trigger" | "handoff" | "block" | "review";
  text: string;
}

export interface Evidence {
  bot: string;
  at: string;
  what: string;
}

export interface Skill {
  id: string;
  name: string;
  does: string;
  effect: string;
  status: "draft" | "accepted";
  evidence: Evidence[];
}

export const TRIGGERS: { id: TriggerKind; label: string }[] = [
  { id: "payment", label: "A payment or download fails" },
  { id: "mail", label: "Mail arrives" },
  { id: "review", label: "A review is requested" },
  { id: "handoff", label: "Another bot hands work over" },
];

export const CAPABILITIES: { id: Capability; label: string }[] = [
  { id: "read", label: "Read" },
  { id: "draft", label: "Draft" },
  { id: "fix", label: "Fix" },
  { id: "review", label: "Review" },
  { id: "decide", label: "Decide" },
  { id: "advertise", label: "Advertise" },
];

const FLEET_NOW =
  "Right now the paid download on Q4 Tax Kit returns 503. Stripe had 0 charges at 12:02 AM ET on Dec 24. Promo is not advertising. Work is supposed to start from an event, not a clock.";

export function botName(id: string) {
  return ACCOUNT_BOTS.find((bot) => bot.id === id)?.name ?? id;
}

export function blankStep(): Step {
  return {
    id: crypto.randomUUID(),
    botId: "bot-builder",
    action: "Fix the paid download",
    input: "The review fail and the product facts",
    capability: "fix",
    topic: "q4-tax-kit",
  };
}

export function blankWorkflow(): Workflow {
  return {
    id: crypto.randomUUID(),
    name: "Paid download fails",
    trigger: "payment",
    scope: "all",
    steps: [
      blankStep(),
      {
        id: crypto.randomUUID(),
        botId: "scrutinizer",
        action: "Review the fix before it goes out",
        input: "What Bot Builder changed",
        capability: "review",
        topic: "payments",
      },
    ],
    status: "editing",
  };
}

export function dryRun(workflow: Workflow): DryEvent[] {
  const events: DryEvent[] = [
    {
      n: 1,
      from: "Fleet",
      to: botName(workflow.steps[0]?.botId ?? "grok-bot"),
      kind: "trigger",
      text: `${TRIGGERS.find((item) => item.id === workflow.trigger)?.label ?? workflow.trigger}. Scope: ${workflow.scope === "all" ? "every product" : botName(workflow.scope)}. ${FLEET_NOW}`,
    },
  ];
  workflow.steps.forEach((step, index) => {
    const next = workflow.steps[index + 1];
    const from = botName(step.botId);
    const to = next ? botName(next.botId) : "Grok Bot";
    const productBot = ACCOUNT_BOTS.find((bot) => bot.id === step.botId)?.group === "product";
    if (step.capability === "advertise") {
      events.push({
        n: events.length + 1,
        from,
        to,
        kind: "block",
        text: `${from} would advertise ${step.topic || "every product"}. Blocked in this preview: the paid download still returns 503, so no ad goes out.`,
      });
      return;
    }
    if (productBot && step.capability === "fix") {
      events.push({
        n: events.length + 1,
        from,
        to: "Bot Builder",
        kind: "handoff",
        text: `${from} keeps the facts. The fix is handed to Bot Builder, not kept as a private developer for one product.`,
      });
    }
    events.push({
      n: events.length + 1,
      from,
      to,
      kind: step.capability === "review" ? "review" : "handoff",
      text:
        step.capability === "review"
          ? `${from} reviews ${step.input || step.topic}. A pass or fail is recorded. Nothing goes live from this preview.`
          : `${from} ${step.action || "acts"} using ${step.input || "the handoff"}. Topic: ${step.topic || "the open job"}. Then it goes to ${to}.`,
    });
  });
  events.push({
    n: events.length + 1,
    from: "Board",
    to: "Nobody",
    kind: "block",
    text: "Nothing ran. Saving this makes a proposal on the board. It does not start a bot.",
  });
  return events;
}

export function seedSkills(): Skill[] {
  return [
    {
      id: "skill-shared-fix",
      name: "One builder for a broken paid path",
      does: "When a paid download fails review, Bot Builder fixes it for that product. Promo does not advertise. No new developer is created.",
      effect: "The next 503 would go to Bot Builder, then Scrutinizer. Ads stay off until the file is delivered.",
      status: "draft",
      evidence: [
        {
          bot: "Q4 Tax Kit",
          at: "12:05 AM ET, Dec 24",
          what: "Review failed. Payment or delivery. Paid download 503.",
        },
        {
          bot: "Stripe",
          at: "12:02 AM ET, Dec 24",
          what: "0 charges. The failure is delivery, not a missing checkout.",
        },
      ],
    },
    {
      id: "skill-event-not-clock",
      name: "Start on the event, not the clock",
      does: "A bot wakes when mail, a payment notice, a review, or a handoff arrives. A saved hourly check is not work.",
      effect: "Hourly sweeps stay off. Inbox Watch still wakes when mail arrives at the business inbox.",
      status: "draft",
      evidence: [
        {
          bot: "Grok Bot",
          at: "2:30 PM ET, Dec 24",
          what: "The owner said work should start when something happens, using email as the example for every kind of work.",
        },
        {
          bot: "Inbox Watch",
          at: "2:31 PM ET, Dec 24",
          what: "The hourly inbox check was paused. The Gmail arrival watch stayed on.",
        },
      ],
    },
    {
      id: "skill-one-advertiser",
      name: "One advertiser for every product",
      does: "Promo & Products is the only advertiser. It covers every product that can take money, or none of them.",
      effect: "A product bot would not get its own ad bot. Today the effect is still no ads, because the paid download returns 503.",
      status: "draft",
      evidence: [
        {
          bot: "Promo & Products",
          at: "Dec 24",
          what: "It advertises products and does not own them. Nothing that can take a card has made a sale.",
        },
      ],
    },
  ];
}

export function learnFromDecisions(skills: Skill[], decisions: Decision[]): Skill[] {
  const holds = decisions.filter((item) => item.kind === "hold");
  if (holds.length === 0 || skills.some((skill) => skill.id === "skill-hold-download")) return skills;
  return [
    ...skills,
    {
      id: "skill-hold-download",
      name: "Hold a download that 503s",
      does: "When you hold a paid download, buyers are not sent to the broken file. The rest of the checkout stays as it is.",
      effect: "The next hold would be recorded the same way, and still would not deploy.",
      status: "draft",
      evidence: holds.slice(-3).map((item) => ({
        bot: botName(item.botId),
        at: item.at,
        what: item.text,
      })),
    },
  ];
}

const KEY = "grok-floor-build-v1";

interface BuildData {
  v: 1;
  workflows: Workflow[];
  skills: Skill[];
}

function empty(): BuildData {
  return { v: 1, workflows: [], skills: seedSkills() };
}

export function loadBuild(): BuildData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as BuildData;
    if (parsed?.v !== 1) return empty();
    return {
      v: 1,
      workflows: Array.isArray(parsed.workflows) ? parsed.workflows : [],
      skills: Array.isArray(parsed.skills) && parsed.skills.length > 0 ? parsed.skills : seedSkills(),
    };
  } catch {
    return empty();
  }
}

export function saveBuild(data: BuildData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* private mode */
  }
}
