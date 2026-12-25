export type AppGroup =
  | "mail"
  | "chat"
  | "code"
  | "files"
  | "store"
  | "money"
  | "sales"
  | "phone"
  | "vault"
  | "custom";

export interface Connector {
  id: string;
  name: string;
  group: AppGroup;
  does: string;
  since: string;
  reported?: boolean;
  bots: string[];
}

export const APP_GROUPS: { id: AppGroup | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "mail", label: "Mail" },
  { id: "chat", label: "Chat" },
  { id: "code", label: "Code" },
  { id: "files", label: "Files" },
  { id: "store", label: "Store" },
  { id: "money", label: "Money" },
  { id: "sales", label: "Sales" },
  { id: "phone", label: "Phone" },
  { id: "vault", label: "Vault" },
  { id: "custom", label: "Custom" },
];

/** Bots visible in the picker shot. The list was cut off under Inbox Watch. */
export const PICKER_BOTS = [
  "Grok Bot",
  "Promo & Products",
  "Bot Builder",
  "Problem Fixer",
  "Approver",
  "Shopify Merch",
  "DeFi Scanner",
  "EmailPicks",
  "Assistant",
  "Supervisor",
  "StackPicks",
  "OneRealPhoto",
  "Business Brain",
  "Q4 Tax Kit",
  "ShipSmoke",
  "Inbox Watch",
];

/**
 * Catalog confirmed in the Grok Bot changelog, plus a few reported in the press
 * and marked `reported`. Affinities are a fit for the bots in the picker, not
 * a read of which apps are actually signed in.
 */
export const CONNECTORS: Connector[] = [
  { id: "gmail", name: "Gmail", group: "mail", since: "Sep 2026", does: "Draft, attach files, and send only after you review. Can read a sign-in code.", bots: ["EmailPicks", "Inbox Watch", "Assistant", "Approver", "Q4 Tax Kit"] },
  { id: "outlook", name: "Outlook", group: "mail", since: "Sep 2026", does: "Send from your Outlook account after you review the draft.", bots: ["EmailPicks", "Inbox Watch", "Assistant"] },
  { id: "slack", name: "Slack", group: "chat", since: "Sep 2026", does: "Read joined channels, draft a reply, and post an approval card in a thread.", bots: ["Approver", "Supervisor", "Assistant", "Inbox Watch"] },
  { id: "teams", name: "Microsoft Teams", group: "chat", since: "Aug 2026", does: "Start a routine from a Teams message.", bots: ["Supervisor", "Assistant"] },
  { id: "x", name: "X", group: "chat", since: "Oct 2026", does: "DMs, bookmarks, home timeline, and who liked a post. Public search works without connecting.", bots: ["Promo & Products", "DeFi Scanner", "Grok Bot"] },
  { id: "github", name: "GitHub", group: "code", since: "Aug 2026", does: "Watch a pull request, review a multi-file diff, and work with releases, tags, and labels.", bots: ["Bot Builder", "Problem Fixer", "StackPicks", "ShipSmoke", "Supervisor"] },
  { id: "gitlab", name: "GitLab", group: "code", since: "Sep 2026", does: "Repository access when a bot needs a GitLab remote.", bots: ["Bot Builder", "ShipSmoke"] },
  { id: "bitbucket", name: "Bitbucket", group: "code", since: "Sep 2026", does: "Repository access when the code lives on Bitbucket.", bots: ["Bot Builder"] },
  { id: "azure", name: "Azure DevOps", group: "code", since: "Sep 2026", does: "Repository access for Azure DevOps projects.", bots: ["Bot Builder", "Supervisor"] },
  { id: "cursor", name: "Cursor", group: "code", since: "Aug 2026", does: "Open a Cloud Agent run in Cursor or on the web.", bots: ["Bot Builder", "Problem Fixer"] },
  { id: "linear", name: "Linear", group: "code", since: "Aug 2026", does: "Start a routine from a Linear issue.", bots: ["Bot Builder", "Problem Fixer", "Supervisor"] },
  { id: "sentry", name: "Sentry", group: "code", since: "Aug 2026", does: "Start a routine from a Sentry alert.", bots: ["Problem Fixer", "StackPicks", "ShipSmoke"] },
  { id: "pagerduty", name: "PagerDuty", group: "code", since: "Aug 2026", does: "Start a routine from a PagerDuty incident.", bots: ["Problem Fixer", "Supervisor"] },
  { id: "vercel", name: "Vercel", group: "code", since: "Oct 2026", does: "See which teams it can reach, and prompt to reconnect when access is refused.", bots: ["StackPicks", "ShipSmoke"] },
  { id: "drive", name: "Google Drive", group: "files", since: "Sep 2026", does: "Upload files the bot produced.", bots: ["Assistant", "OneRealPhoto", "Q4 Tax Kit", "Business Brain"] },
  { id: "onedrive", name: "OneDrive", group: "files", since: "Sep 2026", does: "Upload files into OneDrive.", bots: ["Assistant", "Q4 Tax Kit"] },
  { id: "notion", name: "Notion", group: "files", since: "Sep 2026", does: "Link previews with real titles, and drop an interactive card in chat.", bots: ["Business Brain", "Assistant", "Supervisor"] },
  { id: "figma", name: "Figma", group: "files", since: "Oct 2026", does: "Interactive cards in chat for a file the bot is looking at.", bots: ["OneRealPhoto", "Promo & Products"] },
  { id: "canva", name: "Canva", group: "files", since: "Oct 2026", does: "Interactive cards in chat for a design.", bots: ["Promo & Products", "Shopify Merch", "OneRealPhoto"] },
  { id: "shopify", name: "Shopify", group: "store", since: "Oct 2026", does: "Check orders, track inventory, and keep product listings current.", bots: ["Shopify Merch", "Promo & Products"] },
  { id: "stripe", name: "Stripe Link", group: "store", since: "Aug 2026", does: "Request a purchase with an Allow or Deny card, and pay from a saved Link wallet.", bots: ["Shopify Merch", "Approver"] },
  { id: "qbo", name: "QuickBooks Online", group: "money", since: "Oct 2026", does: "Read the books the signed-in QuickBooks user can already see.", bots: ["Q4 Tax Kit", "Business Brain"] },
  { id: "xero", name: "Xero", group: "money", since: "Oct 2026", does: "Local books plugin for a Xero file.", bots: ["Q4 Tax Kit", "Business Brain"] },
  { id: "xmoney", name: "X Money", group: "money", since: "Oct 2026", does: "Pay for something from X Money.", bots: ["Approver", "Grok Bot"] },
  { id: "coinbase", name: "Coinbase", group: "money", since: "Oct 2026", reported: true, does: "Reported in the press. Not on the changelog when it was last checked.", bots: ["DeFi Scanner"] },
  { id: "zoho", name: "Zoho CRM", group: "sales", since: "Oct 2026", does: "CRM access, with a choice of regional data center.", bots: ["Business Brain", "Promo & Products"] },
  { id: "salesforce", name: "Salesforce", group: "sales", since: "Dec 2026", does: "Beta, through Salesforce’s own MCP server.", bots: ["Business Brain", "Supervisor"] },
  { id: "messages", name: "Messages", group: "phone", since: "Oct 2026", does: "Phone messages, each with its own Allow. iMessage is not included.", bots: ["Assistant", "Inbox Watch"] },
  { id: "calendar", name: "Calendar", group: "phone", since: "Oct 2026", does: "Read and write the phone calendar after you allow it.", bots: ["Assistant", "Supervisor", "Approver"] },
  { id: "contacts", name: "Contacts", group: "phone", since: "Oct 2026", does: "Look up a contact on the phone after you allow it.", bots: ["Assistant", "EmailPicks"] },
  { id: "reminders", name: "Reminders", group: "phone", since: "Oct 2026", does: "Read and set reminders on the phone.", bots: ["Assistant", "Supervisor"] },
  { id: "location", name: "Location", group: "phone", since: "Oct 2026", does: "Use the phone location after a separate Allow.", bots: ["Assistant"] },
  { id: "home", name: "Home", group: "phone", since: "Oct 2026", does: "Home controls on the phone, behind their own Allow.", bots: ["Assistant"] },
  { id: "1password", name: "1Password", group: "vault", since: "Sep 2026", does: "Sign in with a saved login, asking first unless autofill is on, and fill a one-time code.", bots: ["Grok Bot", "Problem Fixer"] },
];

export interface CustomConnector {
  id: string;
  name: string;
  url: string;
}

export const APPS_KEY = "grok-floor-apps-v1";
