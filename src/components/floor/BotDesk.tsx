import { useState } from "react";
import type { GroupId } from "@/lib/floor/business";
import { askFor } from "@/lib/floor/jobs";
import {
  CHAT_LIMIT,
  REVIEW,
  SOURCE_NOTE,
  chatHref,
  formatWhen,
  isAgentId,
  type Decision,
  type DecisionKind,
  type OpsData,
} from "@/lib/floor/ops";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

export interface DeskBot {
  id: string;
  agentId: string;
  name: string;
  worksWith: string;
  money: string;
  href?: string;
  doing: string;
}

type FeedFilter = "all" | "critical" | "bot";

export function BotDesk({
  bot,
  ops,
  onRecord,
  onOpen,
}: {
  bot: DeskBot;
  ops: OpsData;
  onRecord: (entry: { botId: string; kind: DecisionKind; text: string }, patch?: Partial<OpsData>) => void;
  onOpen: (id: string) => void;
}) {
  const reviewHere = bot.id === REVIEW.botId;
  const [draft, setDraft] = useState(askFor(bot.id));
  const [copied, setCopied] = useState("");
  const [filter, setFilter] = useState<FeedFilter>(reviewHere ? "critical" : "bot");
  const [armHide, setArmHide] = useState(false);
  const [adding, setAdding] = useState(false);
  const [addName, setAddName] = useState("");
  const [addId, setAddId] = useState("");
  const [addGroup, setAddGroup] = useState<GroupId>("product");
  const [addError, setAddError] = useState("");
  const unread = !ops.seen.includes(REVIEW.id);
  const mine = ops.decisions.filter((item) => item.botId === bot.id).slice().reverse();

  async function copy(value: string, key: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
    } catch {
      setCopied("");
    }
  }

  function record(kind: DecisionKind, text: string, patch?: Partial<OpsData>) {
    setFilter("bot");
    onRecord({ botId: bot.id, kind, text }, patch);
  }

  function addBot() {
    const name = addName.trim();
    const agentId = addId.trim();
    if (!name) {
      setAddError("Name the bot the way it appears in the app.");
      return;
    }
    if (!isAgentId(agentId)) {
      setAddError("Paste the bot id from the app. This page cannot create one.");
      return;
    }
    const id = `added-${agentId}`;
    onRecord(
      { botId: id, kind: "add", text: `Registered ${name} on this board only. The app bot was not created here.` },
      {
        added: [...ops.added.filter((item) => item.agentId !== agentId), { id, agentId, name, group: addGroup }],
        hidden: ops.hidden.filter((item) => item !== id),
      },
    );
    setAdding(false);
    setAddName("");
    setAddId("");
    setAddError("");
    onOpen(id);
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      {unread ? (
        <div className="rounded-md border border-flare/50 bg-flare/10 p-3">
          <p className="font-mono text-xs tracking-widest text-flare uppercase">Latest review · fail</p>
          <p className="mt-1 text-sm font-medium text-pretty">
            {REVIEW.area} · {REVIEW.detail}
          </p>
          <p className="mt-1 text-sm text-mute">{REVIEW.at}. Q4 Tax Kit. Stripe is still the only revenue record, and this page cannot re-read it.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button variant="primary" onClick={() => onOpen(REVIEW.botId)}>
              Open Q4 Tax Kit
            </Button>
            <Button
              variant="line"
              onClick={() =>
                onRecord(
                  {
                    botId: REVIEW.botId,
                    kind: "seen",
                    text: "Marked the 12:05 AM ET review as seen. The fail stays in the log.",
                  },
                  { seen: [...ops.seen, REVIEW.id] },
                )
              }
            >
              Mark seen
            </Button>
          </div>
        </div>
      ) : null}

      <div>
        <p className="font-mono text-xs tracking-widest text-mute uppercase">Talk to {bot.name}</p>
        <h2 className="mt-1 text-base font-medium">{bot.name}</h2>
        <p className="mt-2 text-sm text-pretty text-ink">{bot.doing}</p>
        <p className="mt-2 text-sm text-pretty text-mute">{bot.worksWith}</p>
        <p className="mt-2 text-sm text-pretty text-phosphor">{bot.money}</p>
        <p className="mt-2 text-sm text-pretty text-mute">{CHAT_LIMIT}</p>
        <p className="mt-2 truncate font-mono text-xs text-mute">{bot.agentId}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a
            href={chatHref(bot.agentId)}
            className="inline-flex h-11 items-center rounded-md bg-phosphor px-3 text-sm font-medium text-void"
          >
            Open chat
          </a>
          {bot.href ? (
            <a
              href={bot.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center rounded-md border border-line bg-panel px-3 text-sm font-medium text-ink"
            >
              Open site
            </a>
          ) : null}
          <Button variant="line" onClick={() => copy(bot.agentId, "id")}>
            {copied === "id" ? "Copied" : "Copy id"}
          </Button>
        </div>
      </div>

      <label className="flex flex-col gap-1">
        <span className="font-mono text-xs tracking-widest text-mute uppercase">Note for this bot</span>
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rows={5}
          placeholder="Write the one thing this bot should do. Then copy it into the chat."
          className="rounded-md border border-line bg-void px-3 py-2 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
        />
        <Button variant="line" disabled={!draft.trim()} onClick={() => copy(draft.trim(), "note")}>
          {copied === "note" ? "Copied" : "Copy note"}
        </Button>
      </label>

      {reviewHere ? (
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs tracking-widest text-mute uppercase">This needs a decision</p>
          <p className="text-sm text-pretty text-mute">
            Recorded here, under your name. Nothing is sent, deployed, or charged from this page.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="danger"
              onClick={() =>
                record(
                  "hold",
                  "Hold the paid download. Do not send a buyer to a 503. Leave the rest of the checkout alone until the file returns.",
                )
              }
            >
              Hold download
            </Button>
            <Button
              variant="line"
              onClick={() => {
                const text =
                  "Problem Fixer: Q4 Tax Kit's paid download returned 503 at 12:05 AM ET. The review already failed. Help that bot find the broken download. Do not deploy, and do not turn other products on.";
                setDraft(text);
                record("reassign", text);
                onOpen("problem-fixer");
              }}
            >
              Hand to Problem Fixer
            </Button>
          </div>
        </div>
      ) : null}

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs tracking-widest text-mute uppercase">Updates</p>
          <div className="flex gap-1">
            {(
              [
                ["all", "All"],
                ["critical", "Critical"],
                ["bot", "This bot"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={cn(
                  "h-11 rounded-md px-3 text-sm",
                  filter === id ? "bg-phosphor text-void" : "text-mute",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-2 flex flex-col gap-2">
          {filter !== "bot" ? (
            <li className="rounded-md border border-flare/40 px-3 py-2">
              <p className="font-mono text-xs text-flare uppercase">
                {REVIEW.result} · {REVIEW.at}
                {unread ? " · unread" : ""}
              </p>
              <p className="mt-1 text-sm text-pretty">
                {REVIEW.area}. {REVIEW.detail}.
              </p>
            </li>
          ) : null}
          {(filter === "critical" ? [] : filter === "bot" ? mine : ops.decisions.slice().reverse()).map((item) => (
            <FeedRow key={item.id} item={item} />
          ))}
          {filter === "bot" && mine.length === 0 ? (
            <li className="text-sm text-mute">No decision for {bot.name} yet.</li>
          ) : null}
        </ul>
        <p className="mt-3 text-sm text-pretty text-mute">{SOURCE_NOTE}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {armHide ? (
          <Button
            variant="danger"
            onClick={() =>
              onRecord(
                {
                  botId: bot.id,
                  kind: "archive",
                  text: `Hid ${bot.name} from this board. The bot in the app was not deleted. This log stays.`,
                },
                { hidden: ops.hidden.includes(bot.id) ? ops.hidden : [...ops.hidden, bot.id] },
              )
            }
          >
            Hide {bot.name}. The log stays.
          </Button>
        ) : (
          <Button variant="line" onClick={() => setArmHide(true)}>
            Hide from board
          </Button>
        )}
        <Button variant="line" onClick={() => setAdding((value) => !value)}>
          Add a bot
        </Button>
      </div>
      {armHide ? (
        <p className="text-sm text-pretty text-mute">
          Hiding only removes the card here. It does not delete the bot, and it does not erase the log. Press the red button to confirm.
        </p>
      ) : null}

      {adding ? (
        <form
          className="flex flex-col gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            addBot();
          }}
        >
          <p className="text-sm text-pretty text-mute">
            Paste a bot that already exists in the app. This registers it on the board. It does not create the bot.
          </p>
          <input
            value={addName}
            onChange={(event) => setAddName(event.target.value)}
            placeholder="Name"
            className="h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
          />
          <input
            value={addId}
            onChange={(event) => setAddId(event.target.value)}
            placeholder="Bot id"
            className="h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
          />
          <select
            value={addGroup}
            onChange={(event) => setAddGroup(event.target.value as GroupId)}
            className="h-11 rounded-md border border-line bg-void px-3 text-base text-ink"
          >
            <option value="product">Shop</option>
            <option value="shared">Shared</option>
            <option value="command">Command</option>
            <option value="governance">Governance</option>
          </select>
          {addError ? <p className="text-sm text-flare">{addError}</p> : null}
          <Button type="submit" variant="primary">
            Put it on the board
          </Button>
        </form>
      ) : null}
    </div>
  );
}

function FeedRow({ item }: { item: Decision }) {
  return (
    <li className="rounded-md border border-line px-3 py-2">
      <p className="font-mono text-xs text-mute uppercase">
        {item.kind} · {item.by} · {formatWhen(item.at)}
      </p>
      <p className="mt-1 text-sm text-pretty">{item.text}</p>
    </li>
  );
}
