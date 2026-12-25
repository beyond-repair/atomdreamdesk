export type GroupId = "command" | "governance" | "shared" | "product";
export type MoneyLane = "checkout" | "off" | "blocked" | "affiliate" | "empty" | "paused" | "none";
export type Presence = "desk" | "waiting" | "stuck" | "off";

export interface AccountBot {
  id: string;
  agentId: string;
  name: string;
  group: GroupId;
  role: string;
  worksWith: string;
  money: string;
  lane: MoneyLane;
  href?: string;
  order?: string;
}

export const REPORT = {
  countedAt: "12:02 AM ET, Dec 24",
  profilesUpdated: "5:15 AM ET, Dec 23",
  charges: 0,
  chargeNote: "Stripe still showed 0 charges at 12:02 AM ET.",
};

export const GROUPS: { id: GroupId; label: string }[] = [
  { id: "command", label: "Command" },
  { id: "governance", label: "Governance" },
  { id: "shared", label: "Shared services" },
  { id: "product", label: "The shop" },
];

export const LANE_LABEL: Record<MoneyLane, string> = {
  checkout: "Can take money",
  off: "Paid scan off",
  blocked: "Payments off",
  affiliate: "Affiliate",
  empty: "Nothing listed",
  paused: "Paused",
  none: "No sales",
};

export const PRESENCE_LABEL: Record<Presence, string> = {
  desk: "At the desk",
  waiting: "Waiting",
  stuck: "Stuck",
  off: "Off",
};

export const ACCOUNT_BOTS: AccountBot[] = [
  {
    id: "grok-bot",
    agentId: "91ac408d-5a50-4792-a29d-a6c8d76e9c70",
    name: "Grok Bot",
    group: "command",
    role: "Your only channel. It coordinates Atomic Dream Labs income work.",
    worksWith: "Carries out decisions Approver records after a Scrutinizer pass. Sends open problems to Problem Fixer.",
    money: "Does not sell. It routes the income work.",
    lane: "none",
  },
  {
    id: "supervisor",
    agentId: "82a7d1c5-63a3-4e02-91b3-e2cf78639c33",
    name: "Supervisor",
    group: "command",
    role: "Taskmaster over the product managers and the shared bots.",
    worksWith: "Keeps the plan current, checks progress, and sends stalled work to you or to Problem Fixer.",
    money: "Does not sell. It keeps the product bots moving.",
    lane: "none",
  },
  {
    id: "assistant",
    agentId: "83676535-d534-4244-886c-6644df2f58a8",
    name: "Assistant",
    group: "command",
    role: "Research and drafts for Grok Bot.",
    worksWith: "Reports back to Grok Bot. It does not command the other bots.",
    money: "Does not sell.",
    lane: "none",
  },
  {
    id: "scrutinizer",
    agentId: "38a17362-a3d4-4d77-8120-cf3c012d3791",
    name: "Scrutinizer",
    group: "governance",
    role: "Reviews products, pages, payments, posts, and emails before they go live or are sent.",
    worksWith: "Records pass or fail. It does not approve, publish, or send.",
    money: "Nothing goes live, including a checkout change, until this pass exists.",
    lane: "none",
  },
  {
    id: "approver",
    agentId: "a472c9ef-32a0-47d2-83ea-7361b61816a0",
    name: "Approver",
    group: "governance",
    role: "Created Dec 23 for decisions that were waiting on you, after a Scrutinizer pass.",
    worksWith: "Records the decision and does not deploy. Spending, new paid plans, new accounts, and X posts are not handed to it. X posts still need your \"post it\".",
    money: "Does not turn a paid button on.",
    lane: "none",
  },
  {
    id: "scheduler",
    agentId: "0165bc49-3b56-4fd0-8045-f7a375e1795d",
    name: "Scheduler",
    group: "shared",
    role: "Owns timing under Supervisor.",
    worksWith: "Wakes a bot when work is due. It cannot edit another bot's routines, so it asks the owner to change a saved schedule.",
    money: "A saved hourly check is not a completed run. Afternoon runs on Dec 23 failed, including Grok Bot's upkeep check at 5:00 PM ET.",
    lane: "none",
  },
  {
    id: "inbox-watch",
    agentId: "3b609e59-4f27-4336-b6ff-df909e73d5f8",
    name: "Inbox Watch",
    group: "shared",
    role: "Watches atomic.dream.labs@gmail.com and routes mail to the product owner or Grok Bot.",
    worksWith: "Current instructions say it can send routine replies after Scrutinizer passes them. The roster still says it never sends mail.",
    money: "Does not sell. It handles the business inbox.",
    lane: "none",
  },
  {
    id: "problem-fixer",
    agentId: "b811f402-3c88-4bfa-9ec0-df1e45b650c7",
    name: "Problem Fixer",
    group: "shared",
    role: "Steps in when a step fails or a bot is stuck.",
    worksWith: "Helps Grok Bot and the other bots. You said at 5:05 AM ET on Dec 23 that it should fix the open problems.",
    money: "Does not sell. It unblocks the ones that do.",
    lane: "none",
  },
  {
    id: "business-brain",
    agentId: "5634aa4b-e076-41e4-b9b8-d073ae2fda88",
    name: "Business Brain",
    group: "shared",
    role: "Ranks income moves and sends them to Supervisor.",
    worksWith: "Hands builds to Bot Builder, promotion to Promo & Products, and review to Scrutinizer.",
    money: "Chooses the next income move. It does not collect payment.",
    lane: "none",
  },
  {
    id: "bot-builder",
    agentId: "c7d173a1-dd7f-4270-9246-99c5e104b7f4",
    name: "Bot Builder",
    group: "shared",
    role: "Builds one new income project a day, a different business type each day.",
    worksWith: "Creates a manager bot when a job needs one. Takes builds from Business Brain.",
    money: "Makes new products. It does not collect payment itself.",
    lane: "none",
  },
  {
    id: "promo",
    agentId: "ccb3d691-61f3-4b84-93f8-dd6320793920",
    name: "Promo & Products",
    group: "shared",
    role: "Advertises the products. It does not own them.",
    worksWith: "Works with each product's manager. Reviewed Pinterest and YouTube promos can go out after review. X posts still need your \"post it\".",
    money: "Promotion only. An empty or unpaid product should not get ads.",
    lane: "none",
  },
  {
    id: "relicmarket",
    agentId: "2f0f199f-aa5e-40d8-9089-5c814058812c",
    name: "RelicMarket",
    group: "product",
    role: "Collectibles marketplace.",
    worksWith: "Reports to Supervisor. Promo for ads. Inbox Watch for mail. Nothing live until Scrutinizer passes it.",
    money: "Payments still unconfigured at 12:02 AM ET. It cannot take a card.",
    lane: "blocked",
    href: "https://relicmarket.vercel.app",
    order: "RelicMarket cannot take payment. Do not draft a launch. State the missing Stripe setup and stop.",
  },
  {
    id: "emailpicks",
    agentId: "8be3ffb7-0aee-4f04-a73f-bd81d7dd9a86",
    name: "EmailPicks",
    group: "product",
    role: "Email-marketing affiliate site.",
    worksWith: "Reports to Supervisor. Promo for ads. Inbox Watch for mail.",
    money: "Earns through affiliate links, not checkout on the site.",
    lane: "affiliate",
    href: "https://adl-emailpicks.vercel.app/",
    order: "EmailPicks is affiliate. Report whether any link is live. No checkout work.",
  },
  {
    id: "stackpicks",
    agentId: "7afc5e81-5e4f-4573-aedb-cbb751d3836b",
    name: "StackPicks",
    group: "product",
    role: "VPN affiliate site.",
    worksWith: "Reports to Supervisor. Promo for ads. Inbox Watch for mail.",
    money: "Earns through affiliate links, not checkout on the site.",
    lane: "affiliate",
    href: "https://adl-stackpicks.vercel.app",
    order: "StackPicks is affiliate. Leave checkout alone. Note if the links still resolve.",
  },
  {
    id: "shipsmoke",
    agentId: "49d5a982-b652-4a85-b970-cf50383f8dba",
    name: "ShipSmoke",
    group: "product",
    role: "Site smoke test, plus the Apify actor Deploy Smoke Test.",
    worksWith: "Reports to Supervisor. A paid change still needs a Scrutinizer pass.",
    money: "Paid deep scan was still off at 12:02 AM ET.",
    lane: "off",
    href: "https://adl-shipsmoke.vercel.app/",
    order: "ShipSmoke: the paid deep scan stays off. Do not turn it on. Say what is still blocking a paying scan.",
  },
  {
    id: "onerealphoto",
    agentId: "5d824a2f-6fb0-4ebd-aa14-176b9ddf3d0f",
    name: "OneRealPhoto",
    group: "product",
    role: "$7 photo-check product.",
    worksWith: "Reports to Supervisor. Promo for ads. Inbox Watch for mail.",
    money: "Checkout exists. Stripe still showed 0 charges at 12:02 AM ET, so a paid download is unproven.",
    lane: "checkout",
    href: "https://adl-onerealphoto.vercel.app/",
    order: "OneRealPhoto is $7 and checkout is already live. Do not add features. Name only what a buyer needs to pay and receive the file.",
  },
  {
    id: "q4-tax-kit",
    agentId: "525c9dca-3e37-4084-bc1d-784338edda57",
    name: "Q4 Tax Kit",
    group: "product",
    role: "$9 tax kit.",
    worksWith: "Reports to Supervisor. Promo for ads. Inbox Watch for mail.",
    money: "Checkout exists. Stripe still showed 0 charges at 12:02 AM ET, so a paid download is unproven.",
    lane: "checkout",
    href: "https://adl-q4taxkit.vercel.app/",
    order: "Q4 Tax Kit is $9 and checkout is already live. Do not add features. Name only what a buyer needs to pay and receive the file.",
  },
  {
    id: "defi-scanner",
    agentId: "8c284acf-5492-4e3f-a05c-f9171da01569",
    name: "DeFi Scanner",
    group: "product",
    role: "Read-only DeFi and liquidity scanner.",
    worksWith: "Reports to Supervisor. The roster says it was paused earlier.",
    money: "Not a payment line. It does not trade.",
    lane: "paused",
    order: "DeFi Scanner stays read-only. No orders and no trades. Note only whether the watch is still paused.",
  },
  {
    id: "clearshelf",
    agentId: "33c72b68-a87f-49de-a97b-5e270b2de46b",
    name: "ClearShelf",
    group: "product",
    role: "Free-tools directory.",
    worksWith: "Reports to Supervisor. Promo for ads. Inbox Watch for mail.",
    money: "Affiliate or free listings, not checkout on the site.",
    lane: "affiliate",
    href: "https://adl-clearshelf.vercel.app/",
    order: "ClearShelf is a directory. Confirm the links. Do not invent a checkout.",
  },
  {
    id: "shopify-merch",
    agentId: "9145ec0a-9746-4dbb-9b1b-10b35ed00d42",
    name: "Shopify Merch",
    group: "product",
    role: "Shopify merch store.",
    worksWith: "Reports to Supervisor. Promo should not advertise an empty shelf.",
    money: "0 public products at 5:54 PM ET on Dec 23. Not rechecked at the 12:02 AM count.",
    lane: "empty",
    order: "Shopify Merch had an empty store. Name one product that could be listed. Do not write ads for an empty shelf.",
  },
];

export const NOW: Record<string, { presence: Presence; doing: string }> = {
  "grok-bot": {
    presence: "waiting",
    doing: "Waiting on you. Nobody else in the business speaks for the account.",
  },
  supervisor: {
    presence: "waiting",
    doing: "The plan is written. The last hourly checks failed, so there is no new progress to pass on.",
  },
  assistant: {
    presence: "waiting",
    doing: "Standing by for Grok Bot. Not giving orders.",
  },
  scrutinizer: {
    presence: "waiting",
    doing: "Nothing is in review. A page, payment, post, or email does not go out until it lands here.",
  },
  approver: {
    presence: "waiting",
    doing: "No decision is waiting. Records a yes or no after review, and does not deploy or post.",
  },
  scheduler: {
    presence: "stuck",
    doing: "Hourly checks are saved. The Dec 23 afternoon runs failed, including Grok Bot at 5:00 PM ET.",
  },
  "inbox-watch": {
    presence: "desk",
    doing: "Watching the business inbox and routing mail to the product owner or Grok Bot.",
  },
  "problem-fixer": {
    presence: "waiting",
    doing: "The open problems are the failed runs, and the products that have not been paid.",
  },
  "business-brain": {
    presence: "waiting",
    doing: "The next money move is still to prove one paid download. Not stacking a new idea on top.",
  },
  "bot-builder": {
    presence: "waiting",
    doing: "Not starting another product until one live checkout gets paid.",
  },
  promo: {
    presence: "waiting",
    doing: "Not advertising. Nothing that can take a card has made a sale.",
  },
  relicmarket: {
    presence: "stuck",
    doing: "At the shop. The register is not set up, so a buyer cannot pay.",
  },
  emailpicks: {
    presence: "desk",
    doing: "Minding affiliate links. There is no cart on the site.",
  },
  stackpicks: {
    presence: "desk",
    doing: "Minding VPN affiliate links. There is no cart on the site.",
  },
  shipsmoke: {
    presence: "off",
    doing: "The paid deep scan is switched off.",
  },
  onerealphoto: {
    presence: "waiting",
    doing: "The $7 checkout is open. Nobody has paid.",
  },
  "q4-tax-kit": {
    presence: "stuck",
    doing: "Latest review failed at 12:05 AM ET. The paid download returns 503.",
  },
  "defi-scanner": {
    presence: "off",
    doing: "Paused. It only watches, and it is not watching right now.",
  },
  clearshelf: {
    presence: "desk",
    doing: "Minding the free-tools directory. There is no checkout.",
  },
  "shopify-merch": {
    presence: "stuck",
    doing: "The store is open. The shelf had nothing on it.",
  },
};

export const CHAIN =
  "You talk only to Grok Bot. Supervisor runs the shop and the shared desks. Scrutinizer reviews before anything goes out. Approver records the decision after that and does not deploy. Stuck work goes to Problem Fixer.";

const FOCUS_KEY = "grok-floor-desk-focus";

export function readFocus(): string {
  try {
    const saved = localStorage.getItem(FOCUS_KEY);
    if (saved && ACCOUNT_BOTS.some((bot) => bot.id === saved)) return saved;
  } catch {
    /* private mode */
  }
  return "q4-tax-kit";
}

export function writeFocus(id: string) {
  try {
    localStorage.setItem(FOCUS_KEY, id);
  } catch {
    /* ignore */
  }
}
