import type { GroupId } from "@/lib/floor/business";

export const REVIEW = {
  id: "review-q4-503",
  at: "12:05 AM ET, Dec 24",
  botId: "q4-tax-kit",
  result: "FAIL" as const,
  area: "Payment or delivery",
  detail: "Paid download 503",
};

export const CHAT_LIMIT =
  "This page cannot hold a live chat with the bots. The chat link opens that bot's own chat in the app. If the link does not open, open this bot from the sidebar.";

export const SOURCE_NOTE =
  "Stripe charges, checkout sessions, Vercel deploys, and the inbox are not connected, so Refresh cannot re-read them. Bot standings, schedules, reviews, and open issues live in files on the bots' computer, which this page cannot read. Affiliate earnings are not in those records. Revenue means Stripe only. The fail on this page is the latest review that was brought here.";

export function chatHref(agentId: string) {
  return `grokbot://app/v1/agent?id=${agentId}`;
}

export type DecisionKind = "hold" | "reassign" | "note" | "seen" | "add" | "archive";

export interface Decision {
  id: string;
  at: string;
  botId: string;
  kind: DecisionKind;
  text: string;
  by: "owner";
}

export interface AddedBot {
  id: string;
  agentId: string;
  name: string;
  group: GroupId;
}

export interface OpsData {
  v: 1;
  decisions: Decision[];
  hidden: string[];
  added: AddedBot[];
  seen: string[];
}

const KEY = "grok-floor-ops-v1";

export function emptyOps(): OpsData {
  return { v: 1, decisions: [], hidden: [], added: [], seen: [] };
}

export function loadOps(): OpsData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyOps();
    const parsed = JSON.parse(raw) as OpsData;
    if (parsed?.v !== 1 || !Array.isArray(parsed.decisions)) return emptyOps();
    return {
      v: 1,
      decisions: parsed.decisions,
      hidden: Array.isArray(parsed.hidden) ? parsed.hidden : [],
      added: Array.isArray(parsed.added) ? parsed.added : [],
      seen: Array.isArray(parsed.seen) ? parsed.seen : [],
    };
  } catch {
    return emptyOps();
  }
}

export function saveOps(data: OpsData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* private mode */
  }
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isAgentId(value: string) {
  return UUID.test(value.trim());
}

export function formatWhen(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/New_York",
    timeZoneName: "short",
  }).format(date);
}
