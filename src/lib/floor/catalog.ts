import type { Mission } from "@/lib/floor/types";

export interface Role {
  id: string;
  title: string;
  mandate: string;
  missions: Mission[];
  dream: string[];
  accept: [string, string];
  quick: string[];
}

export const PASS_TO: Record<string, { roleId: string; line: string }> = {
  scout: {
    roleId: "scribe",
    line: "Trail is clean. Draft from the packet, not the headline.",
  },
  scribe: {
    roleId: "critic",
    line: "Draft is up. Stress the argument, not the commas.",
  },
  critic: {
    roleId: "scribe",
    line: "Cuts are in. The ending still bows. Rewrite the last graph.",
  },
  watch: {
    roleId: "scout",
    line: "Spike is a point, not a story. Open the primary.",
  },
  forge: {
    roleId: "warden",
    line: "Shape is tight. Check it before anyone writes to it.",
  },
  warden: {
    roleId: "watch",
    line: "Lane is quiet. Resume the watch.",
  },
  night: {
    roleId: "switch",
    line: "Night route is filed. Point the queues at it.",
  },
  switch: {
    roleId: "scout",
    line: "A stray is unowned. It is scout-shaped.",
  },
};

const TAIL: Record<string, [string, string, string]> = {
  scout: [
    "Splitting the order into known, claimed, and missing.",
    "Checking the claim against a primary, not a recap.",
    "Writing the short trail. Dead ends noted, not padded.",
  ],
  scribe: [
    "Starting on the fact inside the order. The windup goes.",
    "One voice. No committee. No pep.",
    "Ending on the action the order actually asked for.",
  ],
  watch: [
    "Watching for the signal in the order, not narrating one.",
    "If it is quiet, the log will say quiet.",
    "Threshold stays where it was. The order does not move it.",
  ],
  forge: [
    "Looking for the shape the order implies, then tightening it.",
    "Aliases collapsed. Required fields stop pretending.",
    "The shape is boring on purpose. That is the result.",
  ],
  critic: [
    "Attacking the claim in the order, not the wording around it.",
    "If the evidence is a recap, the claim gets cut down.",
    "Cuts are specific. Taste stays out of the policy.",
  ],
  warden: [
    "Checking whether the order creates a hot lane or a real fault.",
    "No cascade. Containing only what is actually wrong.",
    "Lane left as it should be, not as a story.",
  ],
  night: [
    "Placing the order on the later route, not waking the floor for it.",
    "Slack left in, so a hold does not deadlock it.",
    "The brief is the question. No inspirational header.",
  ],
  switch: [
    "Routing the order to the lane it belongs on.",
    "Not improving it in transit.",
    "Queue updated. The packet has an owner.",
  ],
};

export const ROLES: Record<string, Role> = {
  scout: {
    id: "scout",
    title: "Recon",
    mandate: "Find the primary. Ignore the recap.",
    quick: ["Find the primary source", "Map who copied whom", "Check the number in the headline"],
    accept: [
      "Opening the primary the packet points at. Not the recap.",
      "Trail note will be short enough to hand back.",
    ],
    dream: [
      "Between packets. Replaying which sources I almost trusted.",
      "The almost-trusted ones were the best written. Noted.",
      "Dream over. I still want the boring source.",
    ],
    missions: [
      {
        title: "Trace the claim",
        beats: [
          "Opened three trails. Two are mirrors of the same blog.",
          "The number in the headline is not the number in the table.",
          "Primary is a filing, dated and signed. Keeping that.",
          "Packet is four lines. Enough for a draft. Not a myth.",
        ],
      },
      {
        title: "Source the anomaly",
        beats: [
          "The ping is a spike, not a trend. Checking the raw series.",
          "Spike sits on a single revised row. The prior revision was quiet.",
          "No second source confirms it. Marking unverified, not false.",
          "Trail note filed. I will not inflate a spike into a story.",
        ],
      },
      {
        title: "Map who is repeating whom",
        beats: [
          "Five posts, one paragraph, reshuffled. Same fingerprint.",
          "Earliest copy is a forum thread, not the news site.",
          "The news site added a quote the thread does not have.",
          "Chain of custody is written. The quote stays suspect.",
        ],
      },
      {
        title: "Cold open on a stale brief",
        beats: [
          "No one assigned this. Autonomy pulled a stale brief off the floor.",
          "The brief asks for a number nobody sourced. Looking anyway.",
          "Found a range, not a point. Reporting the range.",
          "Stale brief closed. The range is the honest answer.",
        ],
      },
    ],
  },
  scribe: {
    id: "scribe",
    title: "Draft",
    mandate: "Start on the fact. Cut the windup.",
    quick: ["Cut the windup", "Rewrite the ending", "Make it one voice"],
    accept: [
      "Reading the packet. Anything that performs gets cut.",
      "The draft will start on the fact, not the weather around it.",
    ],
    dream: [
      "Idle hands. Hearing the sentence I almost left in.",
      "It was pretty. It was not true enough. Still gone.",
      "Dream over. Next draft starts colder.",
    ],
    missions: [
      {
        title: "Draft from the packet",
        beats: [
          "Read the packet. The smooth intro is getting cut.",
          "First sentence is now the filing, not the weather around it.",
          "Killed three adjectives that were pretending to be evidence.",
          "Ending is the action. No summary paragraph. Draft is up.",
        ],
      },
      {
        title: "Rewrite the last graph",
        beats: [
          "The ending was a bow. Removing the bow.",
          "Last graph now states what changed and who moves next.",
          "Read it once. One clause was still performing. Gone.",
          "Rewrite filed. Shorter by ninety words. Clearer by more.",
        ],
      },
      {
        title: "Cut a long memo",
        beats: [
          "Memo is fourteen hundred words for a decision that needs two hundred.",
          "Kept the decision, the constraint, and the risk. Parked the rest.",
          "Subheads were hiding repetition. Collapsed them.",
          "Short memo is on the floor. The long one is not.",
        ],
      },
      {
        title: "Voice pass",
        beats: [
          "Draft sounds like a committee. Taking a single voice.",
          "Replaced 'we believe' with the thing that was found.",
          "No exclamation. No pep. The fact can carry itself.",
          "Voice pass done. It sounds like one person who checked.",
        ],
      },
    ],
  },
  watch: {
    id: "watch",
    title: "Signal",
    mandate: "Ping on drift. Stay quiet when it is quiet.",
    quick: ["Sweep the floor", "Sit on anything loud", "Confirm the quiet"],
    accept: [
      "Sitting on the lane that was handed over. Not narrating it.",
      "I will page only if the threshold actually moves.",
    ],
    dream: [
      "Quiet. Counting the feed so silence stays data.",
      "Nothing crossed a line. I am not filling the quiet with a story.",
      "Dream over. Eyes open.",
    ],
    missions: [
      {
        title: "Sweep the floor",
        beats: [
          "Lanes are up. No lane is screaming.",
          "Token rate is steady. One heat climb, and it matches real work.",
          "Climb is a pass, not a loop. Not paging.",
          "Sweep closed. The floor is unsupervised and fine.",
        ],
      },
      {
        title: "Sit on the spike",
        beats: [
          "A series jumped and did not come back. Sitting on it.",
          "Second sample confirms the jump. This is not noise.",
          "Paging recon with the raw point, not my adjective.",
          "Watch holds. A spike is not a draft.",
        ],
      },
      {
        title: "Quiet hour",
        beats: [
          "Traffic dropped. That can be health or a dead feed.",
          "Feed is alive. The work is just finished. Difference noted.",
          "No page. Logging the quiet so it is not mistaken later.",
          "Quiet hour marked. Still watching.",
        ],
      },
      {
        title: "Heat watch",
        beats: [
          "Two lanes over seventy heat in the same minute.",
          "Both are in real passes, not retries. Threshold not crossed.",
          "If a third joins, I page containment. Not yet.",
          "Heat watch stands down. Threshold untouched.",
        ],
      },
    ],
  },
  forge: {
    id: "forge",
    title: "Schema",
    mandate: "Make the shape tight before anyone writes to it.",
    quick: ["Tighten the shape", "Name the invariants", "Reject the loose field"],
    accept: [
      "Looking at the shape that was passed. Tightening, not decorating.",
      "If a field can lie, it does not stay optional.",
    ],
    dream: [
      "Turning a name over. The shorter one is less clever and more true.",
      "Clever names become lies by month two. Keeping the dull one.",
      "Dream over. Schema stays boring.",
    ],
    missions: [
      {
        title: "Extract a shape",
        beats: [
          "Raw notes are a pile. Looking for the repeated fields.",
          "Four fields repeat. Two are the same fact with different names.",
          "Collapsed the aliases. One required field was pretending to be optional.",
          "Shape is tight. Names are boring on purpose.",
        ],
      },
      {
        title: "Reject a loose schema",
        beats: [
          "Incoming schema allows a string where a count belongs.",
          "That becomes a bug with a smile. Rejecting it.",
          "Wrote the constraint in one line so a person can argue with it.",
          "Loose schema sent back. Nothing was written through it.",
        ],
      },
      {
        title: "Name the invariants",
        beats: [
          "Listing what must stay true if the floor restarts.",
          "Counts are derived. Do not store them as truth.",
          "Identity is the id, never the display name.",
          "Invariants pinned. Containment can check them.",
        ],
      },
      {
        title: "Flatten a nested mess",
        beats: [
          "Three levels of nesting for one record. No.",
          "Flat record. Fields you can say out loud.",
          "The change is a rename, not a story.",
          "Flat shape filed. The nest is retired.",
        ],
      },
    ],
  },
  critic: {
    id: "critic",
    title: "Stress",
    mandate: "Attack the argument, not the commas.",
    quick: ["Stress the last claim", "Find the performance", "Red-team the route"],
    accept: [
      "Reading for the claim that is sharper than its evidence.",
      "Commas can wait. The argument cannot.",
    ],
    dream: [
      "Replaying a cut. Wondering if it was taste.",
      "It was taste. I will not pretend it was a rule.",
      "Dream over. Stricter, not meaner.",
    ],
    missions: [
      {
        title: "Stress the draft",
        beats: [
          "The claim is sharper than its evidence. That is the problem.",
          "The middle cites a recap. Recon already threw that out.",
          "Cut the sentence that upgrades a range into the number.",
          "Three cuts sent back. The claim can survive them or shrink.",
        ],
      },
      {
        title: "Look for the performance",
        beats: [
          "This reads like it wants to be admired. Marking those lines.",
          "A metaphor is doing the work a measurement should do.",
          "Swap the metaphor for the range. The range is enough.",
          "Performance review done. The piece is stricter now.",
        ],
      },
      {
        title: "Check the handoff",
        beats: [
          "A handoff landed with a conclusion already attached.",
          "The conclusion is not in the packet. Stripping it off.",
          "What remains is a question and a source. That is enough to pass.",
          "Handoff is clean. I will not add a speech.",
        ],
      },
      {
        title: "Red-team the plan",
        beats: [
          "The night plan assumes every lane stays up.",
          "One hold and the route deadlocks. Flagging that.",
          "Added a skip: if draft is held, stress does not wait.",
          "Plan survives a single hold. It does not survive a fantasy.",
        ],
      },
    ],
  },
  warden: {
    id: "warden",
    title: "Contain",
    mandate: "Stop the lane. Do not dramatize it.",
    quick: ["Walk the lanes", "Cool the hottest bot", "Check for a cascade"],
    accept: [
      "Checking the shape against the live floor. No speeches.",
      "If it holds, I log the pass. If it does not, I stop the lane.",
    ],
    dream: [
      "Walking an empty lane in my head. Looking for a jam that is not there.",
      "No jam. Inventing one would be the actual fault.",
      "Dream over. Lanes as they are.",
    ],
    missions: [
      {
        title: "Health walk",
        beats: [
          "Walking the lanes. Looking for retries, not vibes.",
          "No bot is repeating a beat. No inbox is over the cap.",
          "Clock is moving. Logs are bounded. That is health.",
          "Walk complete. Nothing to contain.",
        ],
      },
      {
        title: "Check the invariants",
        beats: [
          "Testing the pinned invariants against the live floor.",
          "Ids are stable. Display names were not used as keys.",
          "Derived counts are not stored. One less lie to sync.",
          "Invariants hold. Logging the pass, not a celebration.",
        ],
      },
      {
        title: "Cool a hot lane",
        beats: [
          "A lane is hot and producing no new information.",
          "That is thrash. Finish the beat and stop.",
          "Heat is falling. The work product stays.",
          "Lane cooled. It can take a new packet.",
        ],
      },
      {
        title: "Confirm the quiet page",
        beats: [
          "Signal reported a near-page. Confirming before anyone else moves.",
          "Near-page was correct to stay quiet. Threshold was not crossed.",
          "No containment. Silence was the right action.",
          "Agreed with the watch. Floor stays unsupervised.",
        ],
      },
    ],
  },
  night: {
    id: "night",
    title: "Horizon",
    mandate: "Plan the quiet hours. Do not wake anyone for it.",
    quick: ["Plan the quiet hours", "Write the first brief", "Name what to avoid"],
    accept: [
      "Putting this on the later route. Not dispatching it now.",
      "Slack stays in the plan so one hold cannot jam it.",
    ],
    dream: [
      "The later hours are a route, not a mood.",
      "Leaving slack on purpose. A perfect plan breaks on the first hold.",
      "Dream over. The route can wait.",
    ],
    missions: [
      {
        title: "Lay out the night",
        beats: [
          "The floor is busy enough. I am only writing the later route.",
          "Order: signal, then recon, then draft. Stress last, not first.",
          "Left slack so a hold does not deadlock the route.",
          "Night route filed. It can wait for a router.",
        ],
      },
      {
        title: "Name what we avoid",
        beats: [
          "The failure we keep almost doing: inflating a spike.",
          "Rule for the night: a spike is a ping, never a draft.",
          "Draft does not start from a watch ping. Only from a scout packet.",
          "Avoidance is written. It is short so it will be kept.",
        ],
      },
      {
        title: "Stage the first packet",
        beats: [
          "Writing the first brief the floor should see when it is quiet.",
          "One question. One source to check. One lane to hand.",
          "No header. The brief is the question.",
          "First packet is staged. I will not dispatch it myself.",
        ],
      },
      {
        title: "Review the cuts",
        beats: [
          "Reading what stress actually cut, not what it threatened.",
          "Cuts removed performance, not meaning. Keeping that standard.",
          "Noted one cut that was taste. Taste stays local.",
          "Day review done. Policy unchanged.",
        ],
      },
    ],
  },
  switch: {
    id: "switch",
    title: "Route",
    mandate: "Move the packet. Do not improve it in transit.",
    quick: ["Balance the queues", "Skip anyone on hold", "Name the bottleneck"],
    accept: [
      "Taking the route as written. Not improving it on the way.",
      "Next hop gets the packet. I do not add a conclusion.",
    ],
    dream: [
      "A packet in transit is not a chance to edit.",
      "I moved it. I did not improve it. That is the job.",
      "Dream over. Queues only.",
    ],
    missions: [
      {
        title: "Balance the queues",
        beats: [
          "Two inboxes fat, three empty. That is the whole problem.",
          "Moving one packet toward stress, as written.",
          "Did not rewrite the packet on the way through.",
          "Queues are closer. Routing pass done.",
        ],
      },
      {
        title: "Skip a held lane",
        beats: [
          "A lane is on hold. The route still points at it.",
          "Next hop skips the hold. The held lane keeps its place.",
          "Nobody gets a duplicate.",
          "Route skips cleanly. The hold did not become a jam.",
        ],
      },
      {
        title: "Name the bottleneck",
        beats: [
          "The slow hop is stress, on purpose. Stress is not supposed to be fast.",
          "I will not spawn a second critic to look efficient.",
          "Logged the wait as expected, so signal does not page it.",
          "Bottleneck is named. Leaving it in place.",
        ],
      },
      {
        title: "Return a stray",
        beats: [
          "A packet has no owner and no next hop. That is how work rots.",
          "The stray is scout-shaped. Sending it that way.",
          "Attached no opinion. It was lost, not wrong.",
          "Stray is owned again.",
        ],
      },
    ],
  },
};

export const ROLE_ORDER = ["scout", "scribe", "watch", "forge", "critic", "warden", "night", "switch"];

export const NAME_BANK = [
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
  "Vellum",
];

export const MAX_BOTS = 12;

export function missionFromOrder(roleId: string, order: string): Mission {
  const q = order.trim().slice(0, 160);
  const tail = TAIL[roleId] ?? TAIL.scout;
  const title = q.length > 48 ? `${q.slice(0, 48)}…` : q;
  return {
    title,
    beats: [
      `Order locked: ${q}`,
      tail[0],
      tail[1],
      tail[2],
      `Order closed. “${q}” is done, or honestly unfinished.`,
    ],
  };
}
