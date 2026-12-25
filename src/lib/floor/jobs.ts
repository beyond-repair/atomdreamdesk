export const LANES = [
  {
    id: "bot-builder",
    name: "Bot Builder",
    job: "Builds and fixes any product. Not one product.",
    covers: "Every shop. The open fix is Q4 Tax Kit's paid download.",
  },
  {
    id: "promo",
    name: "Promo & Products",
    job: "Advertises every product that can actually be bought.",
    covers: "All products. None today, until the paid download returns the file.",
  },
  {
    id: "problem-fixer",
    name: "Problem Fixer",
    job: "Unblocks any bot that is stuck.",
    covers: "Any desk. Today that is the 503 on Q4 Tax Kit.",
  },
  {
    id: "scrutinizer",
    name: "Scrutinizer",
    job: "Reviews any change before it goes out.",
    covers: "Every product, post, payment, and email.",
  },
  {
    id: "inbox-watch",
    name: "Inbox Watch",
    job: "Reads the business mail for every product.",
    covers: "The one business inbox.",
  },
];

export const TODAY = {
  title: "A buyer who paid gets a 503, not the file.",
  why: "One builder fixes it. One advertiser waits. Nobody gets a private staff.",
  hands: [
    {
      botId: "q4-tax-kit",
      label: "Tell Q4 Tax Kit the fact",
      order:
        "Your paid download returns 503. A buyer who paid must get the file. Say what was broken. Do not hire a new bot. Do not touch other products.",
    },
    {
      botId: "bot-builder",
      label: "Give the fix to Bot Builder",
      order:
        "You build for every product, not one. The open fix is Q4 Tax Kit: the paid download returns 503. Make a paid buyer get the file. Do not start a new product.",
    },
    {
      botId: "problem-fixer",
      label: "If the fix is stuck",
      order:
        "Help whichever bot is stuck on Q4 Tax Kit's paid download 503. You cover every desk. Do not deploy anything else.",
    },
  ],
};

const WAIT = "No private job. Specialists cover every product. The only open fail is the paid download 503.";

const ASKS: Record<string, string> = {
  "q4-tax-kit": TODAY.hands[0].order,
  "bot-builder": TODAY.hands[1].order,
  "problem-fixer": TODAY.hands[2].order,
  promo:
    "You advertise every product, not one. Do not advertise today. The paid download still returns 503.",
  scrutinizer: "You review every product. Do not review anything new until the paid download returns the file.",
  approver: "No decision is waiting. Do not approve a new product, a post, or a spend.",
  "grok-bot": "One builder and one advertiser cover every product. Today the only job is the paid download 503.",
  supervisor: "Assign work to a specialist, not to a new bot per product. The only open job is the paid download 503.",
  "business-brain": "Rank across the whole business. Do not invent a new product while the paid download returns 503.",
  scheduler: "Wake the specialist who owns the job. Do not treat a saved hourly check as a finished run.",
  "inbox-watch": "Route mail for every product to the product owner or Grok Bot.",
  assistant: "Help Grok Bot. Do not command the other bots.",
  shipsmoke: "You own the facts for ShipSmoke. The paid scan stays off. A fix goes to Bot Builder, not a new bot.",
  relicmarket: "You own the facts. Payments are not set up. Do not hire a developer for this shop alone.",
  "shopify-merch": "You own the facts. The shelf was empty. Do not hire an advertiser for this shop alone.",
  "defi-scanner": "Stay paused. Do not trade.",
  emailpicks: "You own the affiliate facts. Promo covers ads for every product, including this one, when ads are allowed.",
  stackpicks: "You own the affiliate facts. Promo covers ads for every product.",
  clearshelf: "You own the directory facts. Do not add a checkout.",
  onerealphoto: "You own the $7 product. Do not take a new job until Q4 Tax Kit's paid download returns the file.",
};

export function askFor(id: string) {
  return ASKS[id] ?? WAIT;
}

export const NOT_TODAY = [
  "One builder covers every product. Do not make a developer per shop.",
  "One advertiser covers every product. None get an ad today.",
  "Product bots keep the facts. They do not each hire staff.",
  "ShipSmoke stays off. RelicMarket cannot charge. Shopify had an empty shelf.",
];
