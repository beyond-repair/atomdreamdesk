import { o as __toESM } from "../_runtime.mjs";
import { d as useNavigate, p as require_jsx_runtime, qt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as LogIn } from "../_libs/lucide-react.mjs";
import { i as signOut, t as authClient } from "./client-LM-FwMph.mjs";
import { a as hasGateSessionMarker } from "./server-lTBVg7Wq.mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-CJs-wXql.mjs";
import { t as create } from "../_libs/zustand.mjs";
// node_modules/.nitro/vite/services/ssr/assets/Account-BSNW4z2L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PASS_TO = {
	scout: {
		roleId: "scribe",
		line: "Trail is clean. Draft from the packet, not the headline."
	},
	scribe: {
		roleId: "critic",
		line: "Draft is up. Stress the argument, not the commas."
	},
	critic: {
		roleId: "scribe",
		line: "Cuts are in. The ending still bows. Rewrite the last graph."
	},
	watch: {
		roleId: "scout",
		line: "Spike is a point, not a story. Open the primary."
	},
	forge: {
		roleId: "warden",
		line: "Shape is tight. Check it before anyone writes to it."
	},
	warden: {
		roleId: "watch",
		line: "Lane is quiet. Resume the watch."
	},
	night: {
		roleId: "switch",
		line: "Night route is filed. Point the queues at it."
	},
	switch: {
		roleId: "scout",
		line: "A stray is unowned. It is scout-shaped."
	}
};
var TAIL = {
	scout: [
		"Splitting the order into known, claimed, and missing.",
		"Checking the claim against a primary, not a recap.",
		"Writing the short trail. Dead ends noted, not padded."
	],
	scribe: [
		"Starting on the fact inside the order. The windup goes.",
		"One voice. No committee. No pep.",
		"Ending on the action the order actually asked for."
	],
	watch: [
		"Watching for the signal in the order, not narrating one.",
		"If it is quiet, the log will say quiet.",
		"Threshold stays where it was. The order does not move it."
	],
	forge: [
		"Looking for the shape the order implies, then tightening it.",
		"Aliases collapsed. Required fields stop pretending.",
		"The shape is boring on purpose. That is the result."
	],
	critic: [
		"Attacking the claim in the order, not the wording around it.",
		"If the evidence is a recap, the claim gets cut down.",
		"Cuts are specific. Taste stays out of the policy."
	],
	warden: [
		"Checking whether the order creates a hot lane or a real fault.",
		"No cascade. Containing only what is actually wrong.",
		"Lane left as it should be, not as a story."
	],
	night: [
		"Placing the order on the later route, not waking the floor for it.",
		"Slack left in, so a hold does not deadlock it.",
		"The brief is the question. No inspirational header."
	],
	switch: [
		"Routing the order to the lane it belongs on.",
		"Not improving it in transit.",
		"Queue updated. The packet has an owner."
	]
};
var ROLES = {
	scout: {
		id: "scout",
		title: "Recon",
		mandate: "Find the primary. Ignore the recap.",
		quick: [
			"Find the primary source",
			"Map who copied whom",
			"Check the number in the headline"
		],
		accept: ["Opening the primary the packet points at. Not the recap.", "Trail note will be short enough to hand back."],
		dream: [
			"Between packets. Replaying which sources I almost trusted.",
			"The almost-trusted ones were the best written. Noted.",
			"Dream over. I still want the boring source."
		],
		missions: [
			{
				title: "Trace the claim",
				beats: [
					"Opened three trails. Two are mirrors of the same blog.",
					"The number in the headline is not the number in the table.",
					"Primary is a filing, dated and signed. Keeping that.",
					"Packet is four lines. Enough for a draft. Not a myth."
				]
			},
			{
				title: "Source the anomaly",
				beats: [
					"The ping is a spike, not a trend. Checking the raw series.",
					"Spike sits on a single revised row. The prior revision was quiet.",
					"No second source confirms it. Marking unverified, not false.",
					"Trail note filed. I will not inflate a spike into a story."
				]
			},
			{
				title: "Map who is repeating whom",
				beats: [
					"Five posts, one paragraph, reshuffled. Same fingerprint.",
					"Earliest copy is a forum thread, not the news site.",
					"The news site added a quote the thread does not have.",
					"Chain of custody is written. The quote stays suspect."
				]
			},
			{
				title: "Cold open on a stale brief",
				beats: [
					"No one assigned this. Autonomy pulled a stale brief off the floor.",
					"The brief asks for a number nobody sourced. Looking anyway.",
					"Found a range, not a point. Reporting the range.",
					"Stale brief closed. The range is the honest answer."
				]
			}
		]
	},
	scribe: {
		id: "scribe",
		title: "Draft",
		mandate: "Start on the fact. Cut the windup.",
		quick: [
			"Cut the windup",
			"Rewrite the ending",
			"Make it one voice"
		],
		accept: ["Reading the packet. Anything that performs gets cut.", "The draft will start on the fact, not the weather around it."],
		dream: [
			"Idle hands. Hearing the sentence I almost left in.",
			"It was pretty. It was not true enough. Still gone.",
			"Dream over. Next draft starts colder."
		],
		missions: [
			{
				title: "Draft from the packet",
				beats: [
					"Read the packet. The smooth intro is getting cut.",
					"First sentence is now the filing, not the weather around it.",
					"Killed three adjectives that were pretending to be evidence.",
					"Ending is the action. No summary paragraph. Draft is up."
				]
			},
			{
				title: "Rewrite the last graph",
				beats: [
					"The ending was a bow. Removing the bow.",
					"Last graph now states what changed and who moves next.",
					"Read it once. One clause was still performing. Gone.",
					"Rewrite filed. Shorter by ninety words. Clearer by more."
				]
			},
			{
				title: "Cut a long memo",
				beats: [
					"Memo is fourteen hundred words for a decision that needs two hundred.",
					"Kept the decision, the constraint, and the risk. Parked the rest.",
					"Subheads were hiding repetition. Collapsed them.",
					"Short memo is on the floor. The long one is not."
				]
			},
			{
				title: "Voice pass",
				beats: [
					"Draft sounds like a committee. Taking a single voice.",
					"Replaced 'we believe' with the thing that was found.",
					"No exclamation. No pep. The fact can carry itself.",
					"Voice pass done. It sounds like one person who checked."
				]
			}
		]
	},
	watch: {
		id: "watch",
		title: "Signal",
		mandate: "Ping on drift. Stay quiet when it is quiet.",
		quick: [
			"Sweep the floor",
			"Sit on anything loud",
			"Confirm the quiet"
		],
		accept: ["Sitting on the lane that was handed over. Not narrating it.", "I will page only if the threshold actually moves."],
		dream: [
			"Quiet. Counting the feed so silence stays data.",
			"Nothing crossed a line. I am not filling the quiet with a story.",
			"Dream over. Eyes open."
		],
		missions: [
			{
				title: "Sweep the floor",
				beats: [
					"Lanes are up. No lane is screaming.",
					"Token rate is steady. One heat climb, and it matches real work.",
					"Climb is a pass, not a loop. Not paging.",
					"Sweep closed. The floor is unsupervised and fine."
				]
			},
			{
				title: "Sit on the spike",
				beats: [
					"A series jumped and did not come back. Sitting on it.",
					"Second sample confirms the jump. This is not noise.",
					"Paging recon with the raw point, not my adjective.",
					"Watch holds. A spike is not a draft."
				]
			},
			{
				title: "Quiet hour",
				beats: [
					"Traffic dropped. That can be health or a dead feed.",
					"Feed is alive. The work is just finished. Difference noted.",
					"No page. Logging the quiet so it is not mistaken later.",
					"Quiet hour marked. Still watching."
				]
			},
			{
				title: "Heat watch",
				beats: [
					"Two lanes over seventy heat in the same minute.",
					"Both are in real passes, not retries. Threshold not crossed.",
					"If a third joins, I page containment. Not yet.",
					"Heat watch stands down. Threshold untouched."
				]
			}
		]
	},
	forge: {
		id: "forge",
		title: "Schema",
		mandate: "Make the shape tight before anyone writes to it.",
		quick: [
			"Tighten the shape",
			"Name the invariants",
			"Reject the loose field"
		],
		accept: ["Looking at the shape that was passed. Tightening, not decorating.", "If a field can lie, it does not stay optional."],
		dream: [
			"Turning a name over. The shorter one is less clever and more true.",
			"Clever names become lies by month two. Keeping the dull one.",
			"Dream over. Schema stays boring."
		],
		missions: [
			{
				title: "Extract a shape",
				beats: [
					"Raw notes are a pile. Looking for the repeated fields.",
					"Four fields repeat. Two are the same fact with different names.",
					"Collapsed the aliases. One required field was pretending to be optional.",
					"Shape is tight. Names are boring on purpose."
				]
			},
			{
				title: "Reject a loose schema",
				beats: [
					"Incoming schema allows a string where a count belongs.",
					"That becomes a bug with a smile. Rejecting it.",
					"Wrote the constraint in one line so a person can argue with it.",
					"Loose schema sent back. Nothing was written through it."
				]
			},
			{
				title: "Name the invariants",
				beats: [
					"Listing what must stay true if the floor restarts.",
					"Counts are derived. Do not store them as truth.",
					"Identity is the id, never the display name.",
					"Invariants pinned. Containment can check them."
				]
			},
			{
				title: "Flatten a nested mess",
				beats: [
					"Three levels of nesting for one record. No.",
					"Flat record. Fields you can say out loud.",
					"The change is a rename, not a story.",
					"Flat shape filed. The nest is retired."
				]
			}
		]
	},
	critic: {
		id: "critic",
		title: "Stress",
		mandate: "Attack the argument, not the commas.",
		quick: [
			"Stress the last claim",
			"Find the performance",
			"Red-team the route"
		],
		accept: ["Reading for the claim that is sharper than its evidence.", "Commas can wait. The argument cannot."],
		dream: [
			"Replaying a cut. Wondering if it was taste.",
			"It was taste. I will not pretend it was a rule.",
			"Dream over. Stricter, not meaner."
		],
		missions: [
			{
				title: "Stress the draft",
				beats: [
					"The claim is sharper than its evidence. That is the problem.",
					"The middle cites a recap. Recon already threw that out.",
					"Cut the sentence that upgrades a range into the number.",
					"Three cuts sent back. The claim can survive them or shrink."
				]
			},
			{
				title: "Look for the performance",
				beats: [
					"This reads like it wants to be admired. Marking those lines.",
					"A metaphor is doing the work a measurement should do.",
					"Swap the metaphor for the range. The range is enough.",
					"Performance review done. The piece is stricter now."
				]
			},
			{
				title: "Check the handoff",
				beats: [
					"A handoff landed with a conclusion already attached.",
					"The conclusion is not in the packet. Stripping it off.",
					"What remains is a question and a source. That is enough to pass.",
					"Handoff is clean. I will not add a speech."
				]
			},
			{
				title: "Red-team the plan",
				beats: [
					"The night plan assumes every lane stays up.",
					"One hold and the route deadlocks. Flagging that.",
					"Added a skip: if draft is held, stress does not wait.",
					"Plan survives a single hold. It does not survive a fantasy."
				]
			}
		]
	},
	warden: {
		id: "warden",
		title: "Contain",
		mandate: "Stop the lane. Do not dramatize it.",
		quick: [
			"Walk the lanes",
			"Cool the hottest bot",
			"Check for a cascade"
		],
		accept: ["Checking the shape against the live floor. No speeches.", "If it holds, I log the pass. If it does not, I stop the lane."],
		dream: [
			"Walking an empty lane in my head. Looking for a jam that is not there.",
			"No jam. Inventing one would be the actual fault.",
			"Dream over. Lanes as they are."
		],
		missions: [
			{
				title: "Health walk",
				beats: [
					"Walking the lanes. Looking for retries, not vibes.",
					"No bot is repeating a beat. No inbox is over the cap.",
					"Clock is moving. Logs are bounded. That is health.",
					"Walk complete. Nothing to contain."
				]
			},
			{
				title: "Check the invariants",
				beats: [
					"Testing the pinned invariants against the live floor.",
					"Ids are stable. Display names were not used as keys.",
					"Derived counts are not stored. One less lie to sync.",
					"Invariants hold. Logging the pass, not a celebration."
				]
			},
			{
				title: "Cool a hot lane",
				beats: [
					"A lane is hot and producing no new information.",
					"That is thrash. Finish the beat and stop.",
					"Heat is falling. The work product stays.",
					"Lane cooled. It can take a new packet."
				]
			},
			{
				title: "Confirm the quiet page",
				beats: [
					"Signal reported a near-page. Confirming before anyone else moves.",
					"Near-page was correct to stay quiet. Threshold was not crossed.",
					"No containment. Silence was the right action.",
					"Agreed with the watch. Floor stays unsupervised."
				]
			}
		]
	},
	night: {
		id: "night",
		title: "Horizon",
		mandate: "Plan the quiet hours. Do not wake anyone for it.",
		quick: [
			"Plan the quiet hours",
			"Write the first brief",
			"Name what to avoid"
		],
		accept: ["Putting this on the later route. Not dispatching it now.", "Slack stays in the plan so one hold cannot jam it."],
		dream: [
			"The later hours are a route, not a mood.",
			"Leaving slack on purpose. A perfect plan breaks on the first hold.",
			"Dream over. The route can wait."
		],
		missions: [
			{
				title: "Lay out the night",
				beats: [
					"The floor is busy enough. I am only writing the later route.",
					"Order: signal, then recon, then draft. Stress last, not first.",
					"Left slack so a hold does not deadlock the route.",
					"Night route filed. It can wait for a router."
				]
			},
			{
				title: "Name what we avoid",
				beats: [
					"The failure we keep almost doing: inflating a spike.",
					"Rule for the night: a spike is a ping, never a draft.",
					"Draft does not start from a watch ping. Only from a scout packet.",
					"Avoidance is written. It is short so it will be kept."
				]
			},
			{
				title: "Stage the first packet",
				beats: [
					"Writing the first brief the floor should see when it is quiet.",
					"One question. One source to check. One lane to hand.",
					"No header. The brief is the question.",
					"First packet is staged. I will not dispatch it myself."
				]
			},
			{
				title: "Review the cuts",
				beats: [
					"Reading what stress actually cut, not what it threatened.",
					"Cuts removed performance, not meaning. Keeping that standard.",
					"Noted one cut that was taste. Taste stays local.",
					"Day review done. Policy unchanged."
				]
			}
		]
	},
	switch: {
		id: "switch",
		title: "Route",
		mandate: "Move the packet. Do not improve it in transit.",
		quick: [
			"Balance the queues",
			"Skip anyone on hold",
			"Name the bottleneck"
		],
		accept: ["Taking the route as written. Not improving it on the way.", "Next hop gets the packet. I do not add a conclusion."],
		dream: [
			"A packet in transit is not a chance to edit.",
			"I moved it. I did not improve it. That is the job.",
			"Dream over. Queues only."
		],
		missions: [
			{
				title: "Balance the queues",
				beats: [
					"Two inboxes fat, three empty. That is the whole problem.",
					"Moving one packet toward stress, as written.",
					"Did not rewrite the packet on the way through.",
					"Queues are closer. Routing pass done."
				]
			},
			{
				title: "Skip a held lane",
				beats: [
					"A lane is on hold. The route still points at it.",
					"Next hop skips the hold. The held lane keeps its place.",
					"Nobody gets a duplicate.",
					"Route skips cleanly. The hold did not become a jam."
				]
			},
			{
				title: "Name the bottleneck",
				beats: [
					"The slow hop is stress, on purpose. Stress is not supposed to be fast.",
					"I will not spawn a second critic to look efficient.",
					"Logged the wait as expected, so signal does not page it.",
					"Bottleneck is named. Leaving it in place."
				]
			},
			{
				title: "Return a stray",
				beats: [
					"A packet has no owner and no next hop. That is how work rots.",
					"The stray is scout-shaped. Sending it that way.",
					"Attached no opinion. It was lost, not wrong.",
					"Stray is owned again."
				]
			}
		]
	}
};
var NAME_BANK = [
	"Brine",
	"Cinder",
	"Halo",
	"Nock",
	"Piper",
	"Rook",
	"Talon",
	"Umber",
	"Wisp",
	"Yarrow",
	"Zephyr",
	"Drift",
	"Ion",
	"Kite",
	"Moth",
	"Pylon",
	"Quill",
	"Ridge",
	"Slate",
	"Vellum"
];
function missionFromOrder(roleId, order) {
	const q = order.trim().slice(0, 160);
	const tail = TAIL[roleId] ?? TAIL.scout;
	return {
		title: q.length > 48 ? `${q.slice(0, 48)}…` : q,
		beats: [
			`Order locked: ${q}`,
			tail[0],
			tail[1],
			tail[2],
			`Order closed. “${q}” is done, or honestly unfinished.`
		]
	};
}
function clamp(n, min = 0, max = 100) {
	return Math.max(min, Math.min(max, n));
}
function formatClock(seconds) {
	const s = (Math.floor(seconds) % 86400 + 86400) % 86400;
	return [
		Math.floor(s / 3600),
		Math.floor(s % 3600 / 60),
		s % 60
	].map((part) => String(part).padStart(2, "0")).join(":");
}
var APP_GROUPS = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "mail",
		label: "Mail"
	},
	{
		id: "chat",
		label: "Chat"
	},
	{
		id: "code",
		label: "Code"
	},
	{
		id: "files",
		label: "Files"
	},
	{
		id: "store",
		label: "Store"
	},
	{
		id: "money",
		label: "Money"
	},
	{
		id: "sales",
		label: "Sales"
	},
	{
		id: "phone",
		label: "Phone"
	},
	{
		id: "vault",
		label: "Vault"
	},
	{
		id: "custom",
		label: "Custom"
	}
];
/** Bots visible in the picker shot. The list was cut off under Inbox Watch. */
var PICKER_BOTS = [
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
	"Inbox Watch"
];
/**
* Catalog confirmed in the Grok Bot changelog, plus a few reported in the press
* and marked `reported`. Affinities are a fit for the bots in the picker, not
* a read of which apps are actually signed in.
*/
var CONNECTORS = [
	{
		id: "gmail",
		name: "Gmail",
		group: "mail",
		since: "Sep 2026",
		does: "Draft, attach files, and send only after you review. Can read a sign-in code.",
		bots: [
			"EmailPicks",
			"Inbox Watch",
			"Assistant",
			"Approver",
			"Q4 Tax Kit"
		]
	},
	{
		id: "outlook",
		name: "Outlook",
		group: "mail",
		since: "Sep 2026",
		does: "Send from your Outlook account after you review the draft.",
		bots: [
			"EmailPicks",
			"Inbox Watch",
			"Assistant"
		]
	},
	{
		id: "slack",
		name: "Slack",
		group: "chat",
		since: "Sep 2026",
		does: "Read joined channels, draft a reply, and post an approval card in a thread.",
		bots: [
			"Approver",
			"Supervisor",
			"Assistant",
			"Inbox Watch"
		]
	},
	{
		id: "teams",
		name: "Microsoft Teams",
		group: "chat",
		since: "Aug 2026",
		does: "Start a routine from a Teams message.",
		bots: ["Supervisor", "Assistant"]
	},
	{
		id: "x",
		name: "X",
		group: "chat",
		since: "Oct 2026",
		does: "DMs, bookmarks, home timeline, and who liked a post. Public search works without connecting.",
		bots: [
			"Promo & Products",
			"DeFi Scanner",
			"Grok Bot"
		]
	},
	{
		id: "github",
		name: "GitHub",
		group: "code",
		since: "Aug 2026",
		does: "Watch a pull request, review a multi-file diff, and work with releases, tags, and labels.",
		bots: [
			"Bot Builder",
			"Problem Fixer",
			"StackPicks",
			"ShipSmoke",
			"Supervisor"
		]
	},
	{
		id: "gitlab",
		name: "GitLab",
		group: "code",
		since: "Sep 2026",
		does: "Repository access when a bot needs a GitLab remote.",
		bots: ["Bot Builder", "ShipSmoke"]
	},
	{
		id: "bitbucket",
		name: "Bitbucket",
		group: "code",
		since: "Sep 2026",
		does: "Repository access when the code lives on Bitbucket.",
		bots: ["Bot Builder"]
	},
	{
		id: "azure",
		name: "Azure DevOps",
		group: "code",
		since: "Sep 2026",
		does: "Repository access for Azure DevOps projects.",
		bots: ["Bot Builder", "Supervisor"]
	},
	{
		id: "cursor",
		name: "Cursor",
		group: "code",
		since: "Aug 2026",
		does: "Open a Cloud Agent run in Cursor or on the web.",
		bots: ["Bot Builder", "Problem Fixer"]
	},
	{
		id: "linear",
		name: "Linear",
		group: "code",
		since: "Aug 2026",
		does: "Start a routine from a Linear issue.",
		bots: [
			"Bot Builder",
			"Problem Fixer",
			"Supervisor"
		]
	},
	{
		id: "sentry",
		name: "Sentry",
		group: "code",
		since: "Aug 2026",
		does: "Start a routine from a Sentry alert.",
		bots: [
			"Problem Fixer",
			"StackPicks",
			"ShipSmoke"
		]
	},
	{
		id: "pagerduty",
		name: "PagerDuty",
		group: "code",
		since: "Aug 2026",
		does: "Start a routine from a PagerDuty incident.",
		bots: ["Problem Fixer", "Supervisor"]
	},
	{
		id: "vercel",
		name: "Vercel",
		group: "code",
		since: "Oct 2026",
		does: "See which teams it can reach, and prompt to reconnect when access is refused.",
		bots: ["StackPicks", "ShipSmoke"]
	},
	{
		id: "drive",
		name: "Google Drive",
		group: "files",
		since: "Sep 2026",
		does: "Upload files the bot produced.",
		bots: [
			"Assistant",
			"OneRealPhoto",
			"Q4 Tax Kit",
			"Business Brain"
		]
	},
	{
		id: "onedrive",
		name: "OneDrive",
		group: "files",
		since: "Sep 2026",
		does: "Upload files into OneDrive.",
		bots: ["Assistant", "Q4 Tax Kit"]
	},
	{
		id: "notion",
		name: "Notion",
		group: "files",
		since: "Sep 2026",
		does: "Link previews with real titles, and drop an interactive card in chat.",
		bots: [
			"Business Brain",
			"Assistant",
			"Supervisor"
		]
	},
	{
		id: "figma",
		name: "Figma",
		group: "files",
		since: "Oct 2026",
		does: "Interactive cards in chat for a file the bot is looking at.",
		bots: ["OneRealPhoto", "Promo & Products"]
	},
	{
		id: "canva",
		name: "Canva",
		group: "files",
		since: "Oct 2026",
		does: "Interactive cards in chat for a design.",
		bots: [
			"Promo & Products",
			"Shopify Merch",
			"OneRealPhoto"
		]
	},
	{
		id: "shopify",
		name: "Shopify",
		group: "store",
		since: "Oct 2026",
		does: "Check orders, track inventory, and keep product listings current.",
		bots: ["Shopify Merch", "Promo & Products"]
	},
	{
		id: "stripe",
		name: "Stripe Link",
		group: "store",
		since: "Aug 2026",
		does: "Request a purchase with an Allow or Deny card, and pay from a saved Link wallet.",
		bots: ["Shopify Merch", "Approver"]
	},
	{
		id: "qbo",
		name: "QuickBooks Online",
		group: "money",
		since: "Oct 2026",
		does: "Read the books the signed-in QuickBooks user can already see.",
		bots: ["Q4 Tax Kit", "Business Brain"]
	},
	{
		id: "xero",
		name: "Xero",
		group: "money",
		since: "Oct 2026",
		does: "Local books plugin for a Xero file.",
		bots: ["Q4 Tax Kit", "Business Brain"]
	},
	{
		id: "xmoney",
		name: "X Money",
		group: "money",
		since: "Oct 2026",
		does: "Pay for something from X Money.",
		bots: ["Approver", "Grok Bot"]
	},
	{
		id: "coinbase",
		name: "Coinbase",
		group: "money",
		since: "Oct 2026",
		reported: true,
		does: "Reported in the press. Not on the changelog when it was last checked.",
		bots: ["DeFi Scanner"]
	},
	{
		id: "zoho",
		name: "Zoho CRM",
		group: "sales",
		since: "Oct 2026",
		does: "CRM access, with a choice of regional data center.",
		bots: ["Business Brain", "Promo & Products"]
	},
	{
		id: "salesforce",
		name: "Salesforce",
		group: "sales",
		since: "Dec 2026",
		does: "Beta, through Salesforce’s own MCP server.",
		bots: ["Business Brain", "Supervisor"]
	},
	{
		id: "messages",
		name: "Messages",
		group: "phone",
		since: "Oct 2026",
		does: "Phone messages, each with its own Allow. iMessage is not included.",
		bots: ["Assistant", "Inbox Watch"]
	},
	{
		id: "calendar",
		name: "Calendar",
		group: "phone",
		since: "Oct 2026",
		does: "Read and write the phone calendar after you allow it.",
		bots: [
			"Assistant",
			"Supervisor",
			"Approver"
		]
	},
	{
		id: "contacts",
		name: "Contacts",
		group: "phone",
		since: "Oct 2026",
		does: "Look up a contact on the phone after you allow it.",
		bots: ["Assistant", "EmailPicks"]
	},
	{
		id: "reminders",
		name: "Reminders",
		group: "phone",
		since: "Oct 2026",
		does: "Read and set reminders on the phone.",
		bots: ["Assistant", "Supervisor"]
	},
	{
		id: "location",
		name: "Location",
		group: "phone",
		since: "Oct 2026",
		does: "Use the phone location after a separate Allow.",
		bots: ["Assistant"]
	},
	{
		id: "home",
		name: "Home",
		group: "phone",
		since: "Oct 2026",
		does: "Home controls on the phone, behind their own Allow.",
		bots: ["Assistant"]
	},
	{
		id: "1password",
		name: "1Password",
		group: "vault",
		since: "Sep 2026",
		does: "Sign in with a saved login, asking first unless autofill is on, and fill a one-time code.",
		bots: ["Grok Bot", "Problem Fixer"]
	}
];
var APPS_KEY = "grok-floor-apps-v1";
function persist(data) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(APPS_KEY, JSON.stringify(data));
	} catch {}
}
function load() {
	if (typeof window === "undefined") return {
		connected: [],
		custom: [],
		calls: []
	};
	try {
		const raw = localStorage.getItem(APPS_KEY);
		if (!raw) return {
			connected: [],
			custom: [],
			calls: []
		};
		const parsed = JSON.parse(raw);
		return {
			connected: Array.isArray(parsed.connected) ? parsed.connected.filter((id) => typeof id === "string") : [],
			custom: Array.isArray(parsed.custom) ? parsed.custom.filter((item) => item && typeof item.id === "string" && typeof item.name === "string" && typeof item.url === "string") : [],
			calls: Array.isArray(parsed.calls) ? parsed.calls.filter((item) => item && typeof item.id === "string" && typeof item.text === "string" && typeof item.botName === "string" && typeof item.connectorId === "string").slice(0, 12) : []
		};
	} catch {
		return {
			connected: [],
			custom: [],
			calls: []
		};
	}
}
var useApps = create((set, get) => ({
	connected: [],
	custom: [],
	calls: [],
	ready: false,
	hydrate: () => {
		if (get().ready) return;
		set({
			...load(),
			ready: true
		});
	},
	toggle: (id) => {
		const state = get();
		const next = {
			connected: state.connected.includes(id) ? state.connected.filter((item) => item !== id) : [...state.connected, id],
			custom: state.custom,
			calls: state.calls
		};
		persist(next);
		set(next);
	},
	addCustom: (name, url) => {
		const cleanName = name.trim().slice(0, 40);
		const cleanUrl = url.trim().slice(0, 180);
		if (!cleanName || !cleanUrl) return null;
		const state = get();
		const id = `custom-${state.calls.length}-${cleanName.length}-${state.custom.length}-${Math.floor(performance.now())}`;
		const custom = [...state.custom, {
			id,
			name: cleanName,
			url: cleanUrl
		}];
		const next = {
			connected: [...state.connected, id],
			custom,
			calls: state.calls
		};
		persist(next);
		set(next);
		return id;
	},
	removeCustom: (id) => {
		const state = get();
		const next = {
			connected: state.connected.filter((item) => item !== id),
			custom: state.custom.filter((item) => item.id !== id),
			calls: state.calls
		};
		persist(next);
		set(next);
	},
	recordCall: (call) => {
		const state = get();
		const entry = {
			...call,
			id: `c${call.clock}-${call.connectorId}`
		};
		const calls = [entry, ...state.calls.filter((item) => item.id !== entry.id)].slice(0, 12);
		persist({
			connected: state.connected,
			custom: state.custom,
			calls
		});
		set({ calls });
	}
}));
var ROLE_GROUPS = {
	scout: [
		"chat",
		"code",
		"files",
		"custom"
	],
	scribe: [
		"mail",
		"files",
		"custom"
	],
	watch: [
		"chat",
		"code",
		"phone"
	],
	forge: ["code", "files"],
	critic: [
		"code",
		"store",
		"sales"
	],
	warden: [
		"vault",
		"money",
		"phone"
	],
	night: ["mail", "chat"],
	switch: [
		"sales",
		"store",
		"money"
	]
};
var LINES = {
	mail: (name) => [
		`@${name} Drafted. Nothing sent.`,
		`@${name} Read the newest thread. Left the reply unsent.`,
		`@${name} Checked for a sign-in code. None was waiting.`
	],
	chat: (name) => [
		`@${name} Read the joined rooms. Reply left unposted.`,
		`@${name} Scanned the latest mentions. Nothing needed a post.`,
		`@${name} Drafted a reply in thread. It is still a draft.`
	],
	code: (name) => [
		`@${name} Read the open work. No write.`,
		`@${name} Looked at the newest change. Left it untouched.`,
		`@${name} Noted a failing check. Did not rerun it.`
	],
	files: (name) => [
		`@${name} Looked at the latest file. Nothing uploaded.`,
		`@${name} Opened the last shared item. Read only.`,
		`@${name} Found the file. Did not move it.`
	],
	store: (name) => [
		`@${name} Read orders and stock. Nothing changed.`,
		`@${name} Checked unfulfilled orders. No edit.`,
		`@${name} Looked at a listing. Left the price alone.`
	],
	money: (name) => [
		`@${name} Read what the signed-in user can see. No payment.`,
		`@${name} Opened the latest entry. Nothing posted.`,
		`@${name} Confirmed the books are readable. No transfer.`
	],
	sales: (name) => [
		`@${name} Read the open records. Nothing written.`,
		`@${name} Looked up one account. Did not update it.`,
		`@${name} Scanned new leads. Left them where they were.`
	],
	phone: (name) => [
		`@${name} Noted. The phone still needs its own Allow.`,
		`@${name} Asked the phone. Waiting on Allow.`,
		`@${name} Did not read the device. Allow is still off.`
	],
	vault: (name) => [
		`@${name} Asked before filling. Nothing autofilled.`,
		`@${name} A one-time code was available. It was not filled.`,
		`@${name} Login is saved. The floor did not submit it.`
	],
	custom: (name) => [
		`@${name} Hit the URL saved on this floor. Grok Bot did not see it.`,
		`@${name} The remote answered the drill. Nothing was forwarded.`,
		`@${name} Called the saved HTTPS connector. This floor only.`
	]
};
function pick(lines, salt) {
	return lines[Math.abs(salt) % lines.length] ?? lines[0];
}
function glanceLine(spec, salt = 0) {
	if (spec.reported) return pick([`@${spec.name} Reported, not confirmed. The call stayed here.`, `@${spec.name} Still not on the changelog. No session opened.`], salt);
	return pick(LINES[spec.group](spec.name), salt);
}
function resolveConnector(id, custom) {
	const known = CONNECTORS.find((item) => item.id === id);
	if (known) return {
		id: known.id,
		name: known.name,
		group: known.group,
		reported: known.reported
	};
	const extra = custom.find((item) => item.id === id);
	if (!extra) return null;
	return {
		id: extra.id,
		name: extra.name,
		group: "custom"
	};
}
function parseMention(text, custom) {
	const trimmed = text.trim();
	if (!trimmed.startsWith("@")) return null;
	const body = trimmed.slice(1);
	const names = [...CONNECTORS.map((item) => ({
		id: item.id,
		name: item.name,
		group: item.group,
		reported: item.reported
	})), ...custom.map((item) => ({
		id: item.id,
		name: item.name,
		group: "custom"
	}))].sort((a, b) => b.name.length - a.name.length);
	const lower = body.toLowerCase();
	const hit = names.find((item) => lower.startsWith(item.name.toLowerCase()));
	if (!hit) return null;
	const after = body.slice(hit.name.length);
	if (after.length > 0 && !/^\s/.test(after)) return null;
	return {
		...hit,
		ask: after.trim().slice(0, 80)
	};
}
function missionFor(spec, ask) {
	if (spec.reported) return {
		title: `@${spec.name}`,
		beats: [
			`@${spec.name} is in the press, not on the changelog.`,
			ask ? `The ask was: ${ask}` : "No ask attached.",
			`Stopped. This floor will not invent a live ${spec.name} session.`
		]
	};
	return {
		title: `@${spec.name}`,
		beats: [
			ask ? `@${spec.name} Taking the ask: ${ask}` : `@${spec.name} Opening a read.`,
			spec.group === "phone" ? "Phone connectors each need Allow. This pass only notes the ask." : `Staying inside what a connected ${spec.name} can already see.`,
			glanceLine(spec, ask.length)
		]
	};
}
var CALL_RANK = {
	idle: 0,
	dream: 1,
	live: 2,
	hold: 9,
	fault: 9
};
function pickCaller(bots, group) {
	const ranked = bots.filter((bot) => bot.status !== "hold" && bot.status !== "fault" && (ROLE_GROUPS[bot.roleId] ?? []).includes(group));
	ranked.sort((a, b) => CALL_RANK[a.status] - CALL_RANK[b.status]);
	return ranked[0] ?? null;
}
var KEY = "grok-floor-v1";
var SEED_CLOCK = 48210;
function makeIds(start) {
	let seq = start;
	return {
		take() {
			seq += 1;
			return `L${seq}`;
		},
		get seq() {
			return seq;
		}
	};
}
function phase(id) {
	let h = 0;
	for (let i = 0; i < id.length; i += 1) h = (h + id.charCodeAt(i) * (i + 3)) % 97;
	return h;
}
function cloneBot(bot) {
	return {
		...bot,
		beats: bot.beats.slice(),
		inbox: bot.inbox.map((mission) => ({
			title: mission.title,
			beats: mission.beats.slice()
		})),
		log: bot.log.slice()
	};
}
function pushLog(bot, kind, text, clock, ids) {
	bot.log = [...bot.log, {
		id: ids.take(),
		clock,
		kind,
		text
	}].slice(-40);
	bot.tokens += 24 + text.length;
}
function withEvent(events, fromId, toId, text, clock, ids) {
	return [...events, {
		id: ids.take(),
		clock,
		fromId,
		toId,
		text
	}].slice(-30);
}
function begin(bot, mission, clock, ids, kind) {
	bot.status = "live";
	bot.missionTitle = mission.title;
	bot.beats = mission.beats.slice();
	bot.beat = 1;
	bot.dreamBeat = 0;
	bot.heat = clamp(bot.heat + 5);
	bot.load = clamp(46 + bot.heat * .22);
	pushLog(bot, kind, mission.beats[0] ?? mission.title, clock, ids);
}
function park(bot) {
	bot.status = "idle";
	bot.missionTitle = "Standing by";
	bot.beats = [];
	bot.beat = 0;
	bot.load = clamp(Math.min(bot.load, 16));
	bot.heat = clamp(bot.heat - 2);
}
function pickMission(bot, clock) {
	const list = (ROLES[bot.roleId] ?? ROLES.scout).missions;
	let idx = Math.abs(phase(bot.id) + clock + bot.tasks) % list.length;
	if (list[idx]?.title === bot.missionTitle) idx = (idx + 1) % list.length;
	return list[idx] ?? list[0];
}
function takeNext(bot, clock, ids, fleetAutonomy, opened) {
	if (!(bot.autonomy && fleetAutonomy)) {
		park(bot);
		return;
	}
	const queued = bot.inbox.shift();
	if (queued) {
		begin(bot, queued, clock, ids, "handoff");
		opened.add(bot.id);
		return;
	}
	if ((bot.tasks + phase(bot.id)) % 5 === 0) {
		bot.status = "dream";
		bot.missionTitle = "Between packets";
		bot.beats = [];
		bot.beat = 0;
		bot.dreamBeat = 0;
		bot.load = 18;
		bot.heat = clamp(bot.heat - 4);
		return;
	}
	begin(bot, pickMission(bot, clock), clock, ids, "act");
	opened.add(bot.id);
}
function handoff(bot, bots, events, clock, ids, opened, fleetAutonomy) {
	const spec = PASS_TO[bot.roleId];
	if (!spec) return events;
	const role = ROLES[spec.roleId];
	const partner = bots.find((other) => other.roleId === spec.roleId && other.id !== bot.id);
	if (!partner || !role) {
		pushLog(bot, "handoff", `No ${role?.title ?? "partner"} on the floor. Packet stays here.`, clock, ids);
		return events;
	}
	let next = withEvent(events, bot.id, partner.id, spec.line, clock, ids);
	if (partner.status === "hold" || partner.status === "fault") {
		pushLog(bot, "handoff", `${partner.name} cannot take it. Packet stays in the log.`, clock, ids);
		return next;
	}
	const mission = {
		title: `From ${bot.name}`,
		beats: [
			spec.line,
			role.accept[0],
			role.accept[1],
			`Handoff from ${bot.name} closed.`
		]
	};
	pushLog(bot, "handoff", `Passed to ${partner.name}.`, clock, ids);
	if (partner.status === "live" || opened.has(partner.id) || partner.inbox.length > 0 || !partner.autonomy || !fleetAutonomy) {
		if (partner.inbox.length >= 3) {
			pushLog(bot, "handoff", `${partner.name}'s inbox is full. Dropped the pass.`, clock, ids);
			return next;
		}
		partner.inbox = [...partner.inbox, mission];
		pushLog(partner, "handoff", `${bot.name} left a packet: ${spec.line}`, clock, ids);
		return next;
	}
	begin(partner, mission, clock, ids, "handoff");
	opened.add(partner.id);
	return next;
}
function complete(bot, bots, events, clock, ids, fleetAutonomy, opened) {
	const title = bot.missionTitle;
	bot.tasks += 1;
	bot.heat = clamp(bot.heat - 6);
	pushLog(bot, "done", `Closed “${title}”.`, clock, ids);
	let next = events;
	if (title.startsWith("Contain")) {
		const cleared = bots.filter((other) => other.status === "fault");
		for (const other of cleared) {
			other.status = "idle";
			other.missionTitle = "Standing by";
			other.beats = [];
			other.beat = 0;
			other.heat = 24;
			other.load = 14;
			pushLog(other, "done", `${bot.name} cleared the fault. Lane is open.`, clock, ids);
		}
		if (cleared[0]) next = withEvent(next, bot.id, cleared[0].id, `Restored ${cleared.map((b) => b.name).join(", ")}.`, clock, ids);
	} else if ((bot.tasks + phase(bot.id)) % 3 === 0) next = handoff(bot, bots, next, clock, ids, opened, fleetAutonomy);
	takeNext(bot, clock, ids, fleetAutonomy, opened);
	return next;
}
function advance(bot, bots, events, clock, ids, fleet, opened) {
	if (opened.has(bot.id)) return events;
	if ((clock + phase(bot.id)) % bot.stride !== 0) {
		bot.heat = clamp(bot.heat - 1);
		return events;
	}
	if (bot.status === "fault") {
		bot.heat = clamp(Math.max(bot.heat, 84));
		bot.load = 10;
		return events;
	}
	if (bot.status === "hold") {
		bot.heat = clamp(bot.heat - 2);
		bot.load = clamp(bot.load - 5);
		return events;
	}
	if (bot.status === "dream") {
		const lines = (ROLES[bot.roleId] ?? ROLES.scout).dream;
		if (bot.dreamBeat < lines.length) {
			pushLog(bot, "think", lines[bot.dreamBeat] ?? "Still between packets.", clock, ids);
			bot.dreamBeat += 1;
			bot.heat = clamp(bot.heat - 1);
			bot.load = 20;
			if (bot.dreamBeat >= lines.length) takeNext(bot, clock, ids, fleet, opened);
			return events;
		}
		takeNext(bot, clock, ids, fleet, opened);
		return events;
	}
	if (bot.status === "idle") {
		bot.heat = clamp(bot.heat - 1);
		bot.load = clamp(bot.load - 4);
		if (bot.autonomy && fleet) takeNext(bot, clock, ids, fleet, opened);
		return events;
	}
	if (bot.beat < bot.beats.length) {
		const text = bot.beats[bot.beat] ?? "";
		pushLog(bot, text.startsWith("Order") ? "order" : "think", text, clock, ids);
		bot.beat += 1;
		bot.heat = clamp(bot.heat + 3);
		bot.load = clamp(38 + bot.heat * .4);
		bot.tokens += 60;
		if (bot.beat >= bot.beats.length) return complete(bot, bots, events, clock, ids, fleet, opened);
		return events;
	}
	return complete(bot, bots, events, clock, ids, fleet, opened);
}
function containFaults(bots, events, clock, ids, fleet) {
	if (!fleet) return events;
	const faults = bots.filter((bot) => bot.status === "fault");
	if (faults.length === 0) return events;
	const warden = bots.find((bot) => bot.roleId === "warden" && bot.autonomy && bot.status !== "hold" && bot.status !== "fault" && !bot.missionTitle.startsWith("Contain"));
	if (!warden) return events;
	const names = faults.map((bot) => bot.name).join(", ");
	begin(warden, {
		title: `Contain ${names}`,
		beats: [
			`Fault on ${names}. Isolating ${faults.length === 1 ? "the lane" : "the lanes"}.`,
			"Stride stopped. Checking whether the fault spread.",
			"It did not spread. The cause is local.",
			`Restoring ${names}. ${faults.length === 1 ? "That lane" : "Those lanes"} can take work again.`
		]
	}, clock, ids, "alert");
	return withEvent(events, warden.id, faults[0]?.id ?? null, `Containing ${names}.`, clock, ids);
}
function applyWeave(data) {
	const apps = useApps.getState();
	if (!apps.ready || !data.fleetAutonomy || apps.connected.length === 0 || data.clock % 16 !== 0) return {
		data,
		call: null
	};
	const spec = resolveConnector(apps.connected[Math.floor(data.clock / 16) % apps.connected.length], apps.custom);
	if (!spec) return {
		data,
		call: null
	};
	const caller = pickCaller(data.bots, spec.group);
	if (!caller) return {
		data,
		call: null
	};
	const ids = makeIds(data.seq);
	const text = glanceLine(spec, data.clock);
	pushLog(caller, "act", text, data.clock, ids);
	return {
		data: {
			...data,
			events: withEvent(data.events, caller.id, null, text, data.clock, ids),
			seq: ids.seq
		},
		call: {
			clock: data.clock,
			botId: caller.id,
			botName: caller.name,
			connectorId: spec.id,
			connectorName: spec.name,
			text
		}
	};
}
function step(data) {
	const clock = data.clock + 1;
	const ids = makeIds(data.seq);
	const opened = /* @__PURE__ */ new Set();
	const bots = data.bots.map(cloneBot);
	let events = data.events;
	for (const bot of bots) events = advance(bot, bots, events, clock, ids, data.fleetAutonomy, opened);
	events = containFaults(bots, events, clock, ids, data.fleetAutonomy);
	const live = bots.filter((bot) => bot.status === "live" || bot.status === "dream").length;
	const heat = bots.reduce((sum, bot) => sum + bot.heat, 0) / Math.max(1, bots.length);
	const sample = Math.round(live * 14 + heat * .3);
	return {
		...data,
		bots,
		events,
		clock,
		seq: ids.seq,
		series: [...data.series, sample].slice(-32)
	};
}
function line(id, clock, kind, text) {
	return {
		id,
		clock,
		kind,
		text
	};
}
function primed(opts) {
	const role = ROLES[opts.roleId] ?? ROLES.scout;
	const mission = role.missions[opts.mission] ?? role.missions[0];
	const log = [];
	let cursor = 48120;
	if (opts.status === "dream") {
		log.push(line(`${opts.id}-done`, cursor, "done", `Closed “${mission.title}”.`));
		cursor += 24;
		const dreamEmitted = opts.dreamEmitted ?? 0;
		for (let i = 0; i < dreamEmitted; i += 1) {
			log.push(line(`${opts.id}-d${i}`, cursor, "think", role.dream[i] ?? "Between packets."));
			cursor += 24;
		}
		return {
			id: opts.id,
			name: opts.name,
			roleId: opts.roleId,
			status: "dream",
			resume: "dream",
			autonomy: true,
			heat: opts.heat,
			load: opts.load,
			tasks: opts.tasks,
			tokens: opts.tokens,
			orders: 0,
			born: opts.born,
			missionTitle: "Between packets",
			beats: [],
			beat: 0,
			dreamBeat: dreamEmitted,
			inbox: [],
			log,
			stride: 1
		};
	}
	const emitted = Math.min(opts.emitted, mission.beats.length);
	for (let i = 0; i < emitted; i += 1) {
		log.push(line(`${opts.id}-b${i}`, cursor, i === 0 ? "act" : "think", mission.beats[i] ?? ""));
		cursor += 22;
	}
	return {
		id: opts.id,
		name: opts.name,
		roleId: opts.roleId,
		status: "live",
		resume: "live",
		autonomy: true,
		heat: opts.heat,
		load: opts.load,
		tasks: opts.tasks,
		tokens: opts.tokens,
		orders: 0,
		born: opts.born,
		missionTitle: mission.title,
		beats: mission.beats.slice(),
		beat: emitted,
		dreamBeat: 0,
		inbox: [],
		log,
		stride: 1
	};
}
function buildSeed() {
	return {
		v: 1,
		bots: [
			primed({
				id: "aether",
				name: "Aether",
				roleId: "scout",
				mission: 0,
				emitted: 2,
				tasks: 14,
				tokens: 18420,
				heat: 46,
				load: 62,
				born: 39600
			}),
			primed({
				id: "kiln",
				name: "Kiln",
				roleId: "scribe",
				mission: 0,
				emitted: 1,
				tasks: 11,
				tokens: 22140,
				heat: 54,
				load: 68,
				born: 40200
			}),
			primed({
				id: "meridian",
				name: "Meridian",
				roleId: "watch",
				mission: 0,
				emitted: 2,
				tasks: 22,
				tokens: 9800,
				heat: 28,
				load: 40,
				born: 36e3
			}),
			primed({
				id: "quarry",
				name: "Quarry",
				roleId: "forge",
				mission: 0,
				emitted: 0,
				tasks: 9,
				tokens: 15440,
				heat: 36,
				load: 22,
				born: 41e3,
				status: "dream",
				dreamEmitted: 1
			}),
			primed({
				id: "lumen",
				name: "Lumen",
				roleId: "critic",
				mission: 0,
				emitted: 2,
				tasks: 8,
				tokens: 13220,
				heat: 48,
				load: 58,
				born: 41800
			}),
			primed({
				id: "sable",
				name: "Sable",
				roleId: "warden",
				mission: 0,
				emitted: 1,
				tasks: 6,
				tokens: 6420,
				heat: 22,
				load: 34,
				born: 43e3
			})
		],
		events: [
			{
				id: "e1",
				clock: 47040,
				fromId: "aether",
				toId: "kiln",
				text: "Trail is clean. Draft from the packet, not the headline."
			},
			{
				id: "e2",
				clock: 47480,
				fromId: "kiln",
				toId: "lumen",
				text: "Draft is up. Stress the argument, not the commas."
			},
			{
				id: "e3",
				clock: 47820,
				fromId: "meridian",
				toId: "aether",
				text: "Spike is a point, not a story. Open the primary."
			},
			{
				id: "e4",
				clock: 48100,
				fromId: "quarry",
				toId: "sable",
				text: "Shape is tight. Check it before anyone writes to it."
			}
		],
		selectedId: "aether",
		fleetAutonomy: true,
		clock: SEED_CLOCK,
		seq: 800,
		series: Array.from({ length: 32 }, (_, i) => Math.round(72 + 16 * Math.sin(i / 3) + 7 * Math.sin(i / 1.7)))
	};
}
function snapshot(data) {
	return {
		v: 1,
		bots: data.bots,
		events: data.events,
		selectedId: data.selectedId,
		fleetAutonomy: data.fleetAutonomy,
		clock: data.clock,
		seq: data.seq,
		series: data.series
	};
}
function save(data) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(KEY, JSON.stringify(snapshot(data)));
	} catch {}
}
function freshName(bots, requested) {
	const base = requested.trim().slice(0, 16) || NAME_BANK.find((name) => !bots.some((bot) => bot.name.toLowerCase() === name.toLowerCase())) || "Lane";
	if (!bots.some((bot) => bot.name.toLowerCase() === base.toLowerCase())) return base;
	for (let i = 2; i < 40; i += 1) {
		const candidate = `${base} ${i}`;
		if (!bots.some((bot) => bot.name.toLowerCase() === candidate.toLowerCase())) return candidate;
	}
	return `${base} ${bots.length + 2}`;
}
function commit(data, extra, persist = true) {
	if (persist) save(data);
	return {
		...snapshot(data),
		...extra
	};
}
var seed = buildSeed();
var useFloor = create((set, get) => ({
	...seed,
	view: "floor",
	spawnOpen: false,
	tick: () => {
		let pending = null;
		set((state) => {
			const woven = applyWeave(step(state));
			pending = woven.call;
			if (woven.data.clock % 4 === 0) save(woven.data);
			return woven.data;
		});
		if (pending) useApps.getState().recordCall(pending);
	},
	select: (id) => set({
		selectedId: id,
		view: "deck"
	}),
	setView: (view) => set({ view }),
	setSpawnOpen: (spawnOpen) => set({ spawnOpen }),
	toggleFleet: () => {
		const state = get();
		set(commit({
			...snapshot(state),
			fleetAutonomy: !state.fleetAutonomy
		}));
	},
	toggleAutonomy: (id) => {
		const state = get();
		const bots = state.bots.map((bot) => bot.id === id ? {
			...cloneBot(bot),
			autonomy: !bot.autonomy
		} : bot);
		set(commit({
			...snapshot(state),
			bots
		}));
	},
	holdToggle: (id) => {
		const state = get();
		const ids = makeIds(state.seq);
		const bots = state.bots.map(cloneBot);
		const bot = bots.find((item) => item.id === id);
		if (!bot || bot.status === "fault") return;
		if (bot.status === "hold") {
			const back = bot.resume === "dream" || bot.resume === "live" ? bot.resume : "idle";
			bot.status = back === "live" && bot.beats.length === 0 ? "idle" : back;
			pushLog(bot, "act", "Released. Picking the lane back up.", state.clock, ids);
		} else {
			bot.resume = bot.status;
			bot.status = "hold";
			pushLog(bot, "alert", "Held by the operator.", state.clock, ids);
		}
		set(commit({
			...snapshot(state),
			bots,
			seq: ids.seq
		}));
	},
	trip: (id) => {
		const state = get();
		const ids = makeIds(state.seq);
		const bots = state.bots.map(cloneBot);
		const bot = bots.find((item) => item.id === id);
		if (!bot || bot.status === "fault") return;
		bot.status = "fault";
		bot.missionTitle = "Faulted";
		bot.heat = 96;
		bot.load = 12;
		pushLog(bot, "alert", "Operator tripped a fault. Lane is holding.", state.clock, ids);
		const events = withEvent(state.events, bot.id, null, `${bot.name} faulted.`, state.clock, ids);
		set(commit({
			...snapshot(state),
			bots,
			events,
			seq: ids.seq
		}));
	},
	clearFault: (id) => {
		const state = get();
		const ids = makeIds(state.seq);
		const bots = state.bots.map(cloneBot);
		const bot = bots.find((item) => item.id === id);
		if (!bot || bot.status !== "fault") return;
		bot.status = "idle";
		bot.missionTitle = "Standing by";
		bot.beats = [];
		bot.beat = 0;
		bot.heat = 24;
		bot.load = 14;
		pushLog(bot, "done", "Fault cleared by the operator. Lane is open.", state.clock, ids);
		set(commit({
			...snapshot(state),
			bots,
			seq: ids.seq
		}));
	},
	dispatch: (id, order) => {
		const text = order.trim();
		if (!text) return;
		const state = get();
		const apps = useApps.getState();
		const mention = parseMention(text, apps.custom);
		const ids = makeIds(state.seq);
		const bots = state.bots.map(cloneBot);
		const bot = bots.find((item) => item.id === id);
		if (!bot) return;
		let call = null;
		if (mention && !apps.connected.includes(mention.id)) begin(bot, {
			title: `@${mention.name}`,
			beats: [`@${mention.name} is not marked on this floor.`, "Nothing was sent. Mark it in Apps, then call again."]
		}, state.clock, ids, "order");
		else if (mention) {
			const mission = missionFor(mention, mention.ask);
			begin(bot, mission, state.clock, ids, "order");
			call = {
				clock: state.clock,
				botId: bot.id,
				botName: bot.name,
				connectorId: mention.id,
				connectorName: mention.name,
				text: mission.beats[0] ?? mention.name
			};
		} else begin(bot, missionFromOrder(bot.roleId, text), state.clock, ids, "order");
		bot.orders += 1;
		const summary = mention ? `${bot.name} called @${mention.name}.` : `Took an order: ${text.slice(0, 80)}`;
		const events = withEvent(state.events, bot.id, null, summary, state.clock, ids);
		set(commit({
			...snapshot(state),
			bots,
			events,
			seq: ids.seq,
			selectedId: bot.id
		}));
		if (call) useApps.getState().recordCall(call);
	},
	spawn: (roleId, name) => {
		const state = get();
		if (state.bots.length >= 12 || !ROLES[roleId]) return;
		const ids = makeIds(state.seq);
		const bots = state.bots.map(cloneBot);
		const botName = freshName(bots, name);
		const bot = {
			id: `b${ids.take()}`,
			name: botName,
			roleId,
			status: "idle",
			resume: "live",
			autonomy: true,
			heat: 18,
			load: 12,
			tasks: 0,
			tokens: 0,
			orders: 0,
			born: state.clock,
			missionTitle: "Standing by",
			beats: [],
			beat: 0,
			dreamBeat: 0,
			inbox: [],
			log: [],
			stride: 1
		};
		begin(bot, pickMission(bot, state.clock), state.clock, ids, "act");
		bots.push(bot);
		const events = withEvent(state.events, bot.id, null, `${bot.name} came online as ${ROLES[roleId].title}.`, state.clock, ids);
		set(commit({
			...snapshot(state),
			bots,
			events,
			seq: ids.seq,
			selectedId: bot.id
		}, {
			view: "deck",
			spawnOpen: false
		}));
	},
	retire: (id) => {
		const state = get();
		const bots = state.bots.filter((bot) => bot.id !== id);
		const selectedId = state.selectedId === id ? bots[0]?.id ?? "" : state.selectedId;
		const ids = makeIds(state.seq);
		const gone = state.bots.find((bot) => bot.id === id);
		const events = gone ? withEvent(state.events, gone.id, null, `${gone.name} left the floor.`, state.clock, ids) : state.events;
		set(commit({
			...snapshot(state),
			bots,
			events,
			seq: ids.seq,
			selectedId
		}));
	},
	wake: () => {
		const state = get();
		const ids = makeIds(state.seq);
		const bots = state.bots.map(cloneBot);
		for (const bot of bots) {
			if (bot.status !== "idle") continue;
			const queued = bot.inbox.shift();
			begin(bot, queued ?? pickMission(bot, state.clock), state.clock, ids, queued ? "handoff" : "act");
		}
		set(commit({
			...snapshot(state),
			bots,
			seq: ids.seq
		}));
	},
	reset: () => {
		const next = buildSeed();
		if (typeof window !== "undefined") localStorage.removeItem(KEY);
		set({
			...next,
			view: "floor",
			spawnOpen: false
		});
	},
	callConnector: (connectorId) => {
		const apps = useApps.getState();
		const spec = resolveConnector(connectorId, apps.custom);
		if (!spec || !apps.connected.includes(connectorId)) return;
		const state = get();
		const ids = makeIds(state.seq);
		const bots = state.bots.map(cloneBot);
		const caller = pickCaller(bots, spec.group);
		if (!caller) return;
		const mission = missionFor(spec, "");
		begin(caller, mission, state.clock, ids, "order");
		caller.orders += 1;
		const events = withEvent(state.events, caller.id, null, `${caller.name} called @${spec.name}.`, state.clock, ids);
		set(commit({
			...snapshot(state),
			bots,
			events,
			seq: ids.seq,
			selectedId: caller.id
		}, { view: "deck" }));
		useApps.getState().recordCall({
			clock: state.clock,
			botId: caller.id,
			botName: caller.name,
			connectorId: spec.id,
			connectorName: spec.name,
			text: mission.beats[0] ?? spec.name
		});
	}
}));
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	return useSessionUserState();
}
function useSessionUserState() {
	const { data, isPending } = authClient.useSession();
	const id = data?.user.id;
	const displayName = data?.user.name ?? null;
	const primaryEmail = data?.user.email ?? null;
	const profileImageUrl = data?.user.image ?? null;
	const user = (0, import_react.useMemo)(() => id ? {
		id,
		displayName,
		primaryEmail,
		profileImageUrl,
		isDevFallback: false
	} : null, [
		id,
		displayName,
		primaryEmail,
		profileImageUrl
	]);
	return (0, import_react.useMemo)(() => ({
		user,
		isPending
	}), [user, isPending]);
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var whoami = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("ae2d442f94c97425c496602e35c9e56e42edf916662af3d32468d17d4f52bf1b"));
function useSettledUser() {
	const state = useCurrentUserState();
	const [settled, setSettled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setSettled(true);
	}, []);
	if (!settled) return {
		user: null,
		isPending: true
	};
	return state;
}
function AccountChip() {
	const { user, isPending } = useSettledUser();
	const setView = useFloor((state) => state.setView);
	const navigate = useNavigate();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "size-11 shrink-0 animate-pulse rounded-md bg-raised",
		"aria-hidden": true
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": "Sign in",
		onClick: () => navigate({ to: "/login" }),
		className: "inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-line text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "size-4" })
	});
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		onClick: () => setView("apps"),
		className: "inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-phosphor text-sm font-medium text-phosphor",
		children: user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: user.profileImageUrl,
			alt: "",
			className: "size-full object-cover"
		}) : label.charAt(0).toUpperCase()
	});
}
function AccountCard() {
	const { user, isPending } = useSettledUser();
	const navigate = useNavigate();
	const [links, setLinks] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!user) return;
		let stop = false;
		whoami().then((value) => {
			if (!stop) setLinks(value);
		}).catch(() => {
			if (!stop) setLinks(null);
		});
		return () => {
			stop = true;
		};
	}, [user?.id]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-2 border-b border-line p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-mono text-xs tracking-widest text-mute uppercase",
			children: "Account"
		}), isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 animate-pulse rounded-md bg-raised" }) : user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-pretty text-mute",
			children: [
				links?.grok ? "This session is your Grok login, the same account Grok Bot uses." : links?.x ? "This session is your X login." : "You are signed in.",
				" ",
				links?.x ? "X identity is on." : "X is not this session.",
				" Posting keys stay in Grok Bot."
			]
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-pretty text-mute",
			children: "Sign in with X, or with the Google login on your Grok account. Opened from Grok, that account is already used and this stays hidden."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => navigate({ to: "/login" }),
			className: "inline-flex h-11 items-center justify-center rounded-md bg-phosphor px-3 text-sm font-medium text-void",
			children: "Sign in"
		})] })]
	});
}
export { PICKER_BOTS as a, pickCaller as c, useSettledUser as d, CONNECTORS as i, useApps as l, AccountCard as n, ROLES as o, AccountChip as r, formatClock as s, APP_GROUPS as t, useFloor as u };
