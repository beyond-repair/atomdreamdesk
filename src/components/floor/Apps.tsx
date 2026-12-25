import { useEffect, useMemo, useState } from "react";
import { Plug } from "lucide-react";
import { cn } from "@/lib/cn";
import { useApps } from "@/lib/floor/apps-store";
import { pickCaller } from "@/lib/floor/calls";
import {
  APP_GROUPS,
  CONNECTORS,
  PICKER_BOTS,
  type AppGroup,
  type Connector,
} from "@/lib/floor/integrations";
import { formatClock } from "@/lib/floor/format";
import { useFloor } from "@/lib/floor/store";
import { Button } from "@/components/ui/button";
import { AccountCard } from "@/components/floor/Account";
import { roleTitle } from "@/components/floor/bits";

export function Apps() {
  const connected = useApps((state) => state.connected);
  const custom = useApps((state) => state.custom);
  const calls = useApps((state) => state.calls);
  const toggle = useApps((state) => state.toggle);
  const addCustom = useApps((state) => state.addCustom);
  const removeCustom = useApps((state) => state.removeCustom);
  const [group, setGroup] = useState<AppGroup | "all">("all");
  const [query, setQuery] = useState("");
  const [bot, setBot] = useState("all");
  const [onlyOn, setOnlyOn] = useState(false);
  const [picked, setPicked] = useState("");
  const [draftName, setDraftName] = useState("");
  const [draftUrl, setDraftUrl] = useState("");

  useEffect(() => {
    useApps.getState().hydrate();
    if (window.matchMedia("(min-width: 768px)").matches) {
      setPicked((current) => current || CONNECTORS[0]?.id || "");
    }
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CONNECTORS.filter((item) => {
      if (group !== "all" && group !== "custom" && item.group !== group) return false;
      if (group === "custom") return false;
      if (onlyOn && !connected.includes(item.id)) return false;
      if (bot !== "all" && !item.bots.includes(bot)) return false;
      if (!q) return true;
      return item.name.toLowerCase().includes(q) || item.does.toLowerCase().includes(q);
    });
  }, [bot, connected, group, onlyOn, query]);

  const shownCustom = custom.filter((item) => {
    if (group !== "all" && group !== "custom") return false;
    if (onlyOn && !connected.includes(item.id)) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return item.name.toLowerCase().includes(q) || item.url.toLowerCase().includes(q);
  });

  const selected = CONNECTORS.find((item) => item.id === picked) ?? null;
  const selectedCustom = custom.find((item) => item.id === picked) ?? null;
  const latest = calls[0];
  const covered = PICKER_BOTS.filter((name) =>
    CONNECTORS.some((item) => item.bots.includes(name) && connected.includes(item.id)),
  ).length;
  const fit = bot === "all" ? [] : CONNECTORS.filter((item) => item.bots.includes(bot));
  const fitOn = fit.filter((item) => connected.includes(item.id)).length;

  function saveCustom() {
    const id = addCustom(draftName, draftUrl);
    if (!id) return;
    setPicked(id);
    setDraftName("");
    setDraftUrl("");
    setGroup("custom");
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-void md:flex-row">
      <div className={cn("flex min-h-0 flex-1 flex-col md:max-w-md md:border-r md:border-line", selected || selectedCustom ? "max-md:hidden" : "flex")}>
        <AccountCard />
        <div className="flex flex-col gap-3 border-b border-line p-3">
          <div>
            <p className="font-mono text-xs tracking-widest text-mute uppercase">Connect apps</p>
            <p className="mt-1 text-sm text-pretty text-mute">
              Mark a connector, then run it on the floor. The crew also calls marked apps on its own. A call here is a drill. Your login above is who you are. Connector sign-in for mail, Shopify, and the rest still happens in Grok Bot.
            </p>
            <p className="text-sm text-pretty text-mute">
              Sixteen names were visible in the picker. Inbox Watch was cut off, so the real list may run longer.
            </p>
          </div>
          <p className="font-mono text-xs tracking-wide text-phosphor">
            {connected.length} on · {covered} of 16 picker bots have one
          </p>
          {latest && (
            <p className="truncate font-mono text-xs text-mute" aria-live="polite">
              <span className="text-phosphor">
                {formatClock(latest.clock)} {latest.botName}
              </span>{" "}
              {latest.text}
            </p>
          )}
          <label className="block">
            <span className="sr-only">Search connectors</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search connectors"
              className="h-11 w-full rounded-md border border-line bg-panel px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
            />
          </label>
          <label className="block">
            <span className="sr-only">Filter by bot</span>
            <select
              value={bot}
              onChange={(event) => setBot(event.target.value)}
              className="h-11 w-full rounded-md border border-line bg-panel px-3 text-base text-ink outline-none focus-visible:border-phosphor"
            >
              <option value="all">16 bots from the picker</option>
              {PICKER_BOTS.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          {bot !== "all" && (
            <p className="font-mono text-xs text-mute">
              {fitOn} of {fit.length} marked for {bot}
            </p>
          )}
          <div className="flex gap-2 overflow-x-auto">
            <button
              type="button"
              aria-pressed={onlyOn}
              onClick={() => setOnlyOn((current) => !current)}
              className={cn("h-11 shrink-0 rounded-md px-3 text-xs font-medium", onlyOn ? "bg-phosphor text-void" : "bg-raised text-mute")}
            >
              Marked
            </button>
            {APP_GROUPS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={group === item.id}
                onClick={() => setGroup(item.id)}
                className={cn(
                  "h-11 shrink-0 rounded-md px-3 text-xs font-medium",
                  group === item.id ? "bg-phosphor text-void" : "bg-raised text-mute",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <ul className="min-h-0 flex-1 overflow-y-auto">
          {visible.map((item) => (
            <li key={item.id}>
              <ConnectorRow
                name={item.name}
                detail={item.does}
                on={connected.includes(item.id)}
                reported={item.reported}
                pressed={picked === item.id}
                onClick={() => setPicked(item.id)}
              />
            </li>
          ))}
          {shownCustom.map((item) => (
            <li key={item.id}>
              <ConnectorRow
                name={item.name}
                detail={item.url}
                on={connected.includes(item.id)}
                pressed={picked === item.id}
                onClick={() => setPicked(item.id)}
              />
            </li>
          ))}
          {visible.length === 0 && shownCustom.length === 0 && (
            <li className="p-4 text-sm text-mute">{onlyOn ? "Nothing marked in this slice." : "Nothing in this slice."}</li>
          )}
        </ul>
      </div>
      <section className={cn("min-h-0 flex-1 flex-col overflow-y-auto p-4", picked ? "flex" : "hidden", "md:flex")}>
        <button type="button" className="mb-3 h-11 self-start text-sm text-phosphor md:hidden" onClick={() => setPicked("")}>
          Back to the list
        </button>
        {selected ? (
          <Detail connector={selected} on={connected.includes(selected.id)} onToggle={() => toggle(selected.id)} />
        ) : selectedCustom ? (
          <div className="flex max-w-xl flex-col gap-4">
            <p className="font-mono text-xs tracking-widest text-mute uppercase">Custom MCP</p>
            <h2 className="text-2xl font-medium text-balance">{selectedCustom.name}</h2>
            <p className="font-mono text-sm break-all text-ink">{selectedCustom.url}</p>
            <p className="text-sm text-pretty text-mute">
              Saved on this floor only. Grok Bot will not see it until you add the same URL under Connect apps, as a remote HTTPS connector.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant={connected.includes(selectedCustom.id) ? "line" : "primary"} onClick={() => toggle(selectedCustom.id)}>
                {connected.includes(selectedCustom.id) ? "Marked on" : "Mark on"}
              </Button>
              <RunCall connectorId={selectedCustom.id} group="custom" on={connected.includes(selectedCustom.id)} />
              <Button
                variant="danger"
                onClick={() => {
                  removeCustom(selectedCustom.id);
                  setPicked(CONNECTORS[0]?.id ?? "");
                }}
              >
                Remove
              </Button>
            </div>
            <CallHint group="custom" on={connected.includes(selectedCustom.id)} />
          </div>
        ) : (
          <p className="text-sm text-mute">Pick a connector.</p>
        )}
        <CallFeed />
        <form
          className="mt-8 flex max-w-xl flex-col gap-3 border-t border-line pt-4"
          onSubmit={(event) => {
            event.preventDefault();
            saveCustom();
          }}
        >
          <div className="flex items-center gap-2">
            <Plug className="size-4 text-phosphor" />
            <h3 className="text-base font-medium">Add a custom connector</h3>
          </div>
          <p className="text-sm text-pretty text-mute">
            Remote HTTPS only, the same shape as Add a custom connector in the desktop app. A command-type server runs on the bot’s computer, not here.
          </p>
          <input
            value={draftName}
            onChange={(event) => setDraftName(event.target.value)}
            placeholder="Name"
            className="h-11 rounded-md border border-line bg-panel px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
          />
          <input
            value={draftUrl}
            onChange={(event) => setDraftUrl(event.target.value)}
            placeholder="https://example.com/mcp"
            inputMode="url"
            className="h-11 rounded-md border border-line bg-panel px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
          />
          <Button type="submit" variant="primary" disabled={!draftName.trim() || !draftUrl.trim()}>
            Save on this floor
          </Button>
        </form>
      </section>
    </div>
  );
}

function CallFeed() {
  const calls = useApps((state) => state.calls);
  return (
    <div className="mt-8 flex max-w-xl flex-col gap-2 border-t border-line pt-4">
      <h3 className="font-mono text-xs tracking-widest text-mute uppercase">Calls on this floor</h3>
      {calls.length === 0 ? (
        <p className="text-sm text-pretty text-mute">No calls yet. Mark a connector and run it, or leave the floor unsupervised.</p>
      ) : (
        <ol className="flex flex-col gap-2">
          {calls.slice(0, 4).map((call) => (
            <li key={call.id} className="font-mono text-xs leading-relaxed text-mute">
              <span className="text-phosphor">
                {formatClock(call.clock)} {call.botName}
              </span>{" "}
              {call.text}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function RunCall({ connectorId, group, on }: { connectorId: string; group: AppGroup; on: boolean }) {
  const bots = useFloor((state) => state.bots);
  const callConnector = useFloor((state) => state.callConnector);
  const caller = pickCaller(bots, group);
  return (
    <Button variant={on && caller ? "primary" : "line"} disabled={!on || !caller} onClick={() => callConnector(connectorId)}>
      Run on the floor
    </Button>
  );
}

function CallHint({ group, on }: { group: AppGroup; on: boolean }) {
  const bots = useFloor((state) => state.bots);
  const caller = pickCaller(bots, group);
  return (
    <p className="text-sm text-pretty text-mute">
      {!caller
        ? "No free crew bot handles this group."
        : on
          ? `${caller.name} (${roleTitle(caller.roleId)}) takes it, and drops the current job.`
          : "Mark it first. This drill does not sign the account in."}
    </p>
  );
}

function ConnectorRow({
  name,
  detail,
  on,
  reported,
  pressed,
  onClick,
}: {
  name: string;
  detail: string;
  on: boolean;
  reported?: boolean;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn("flex w-full flex-col gap-1 px-3 py-3 text-left hover:bg-raised", pressed && "bg-raised")}
    >
      <span className="flex items-center gap-2">
        <span className={cn("size-2 shrink-0 rounded-full", on ? "bg-phosphor" : "bg-line")} aria-hidden />
        <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
        {reported && <span className="font-mono text-xs tracking-wide text-flare uppercase">Reported</span>}
        <span className="font-mono text-xs tracking-wide text-mute uppercase">{on ? "On" : "Off"}</span>
      </span>
      <span className="line-clamp-2 pl-4 text-sm text-mute">{detail}</span>
    </button>
  );
}

function Detail({ connector, on, onToggle }: { connector: Connector; on: boolean; onToggle: () => void }) {
  return (
    <div className="flex max-w-xl flex-col gap-4">
      <p className="font-mono text-xs tracking-widest text-mute uppercase">
        {connector.group} · {connector.since}
        {connector.reported ? " · not on the changelog" : ""}
      </p>
      <h2 className="text-2xl font-medium text-balance">{connector.name}</h2>
      <p className="text-pretty text-ink">{connector.does}</p>
      <p className="text-sm text-pretty text-mute">
        Fit for these bots in your picker. Any other bot on the account can still call it once it is connected.
      </p>
      <ul className="flex flex-wrap gap-2">
        {connector.bots.map((name) => (
          <li key={name} className="rounded-md border border-line bg-panel px-3 py-2 text-sm">
            {name}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        <Button variant={on ? "line" : "primary"} onClick={onToggle} aria-pressed={on}>
          {on ? "Marked connected" : "Mark connected"}
        </Button>
        <RunCall connectorId={connector.id} group={connector.group} on={on} />
      </div>
      <CallHint group={connector.group} on={on} />
    </div>
  );
}
