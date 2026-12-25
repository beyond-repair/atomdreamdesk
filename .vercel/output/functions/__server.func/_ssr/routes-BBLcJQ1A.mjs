import { o as __toESM } from "../_runtime.mjs";
import { a as Hammer, i as Library, n as Plug, o as Blocks, s as Activity } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as PICKER_BOTS, c as pickCaller, i as CONNECTORS, l as useApps, n as AccountCard, o as ROLES, r as AccountChip, s as formatClock, t as APP_GROUPS, u as useFloor } from "./Account-BSNW4z2L.mjs";
import { p as require_jsx_runtime, qt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BBLcJQ1A.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var styles = cva("inline-flex items-center justify-center gap-2 rounded-md font-sans font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-40", {
	variants: {
		variant: {
			primary: "bg-phosphor text-void hover:bg-phosphor/90",
			ghost: "bg-transparent text-ink hover:bg-raised",
			line: "border border-line bg-panel text-ink hover:border-phosphor",
			danger: "border border-flare/50 bg-transparent text-flare hover:bg-flare/10"
		},
		size: {
			md: "h-11 px-3 text-sm",
			icon: "size-11"
		}
	},
	defaultVariants: {
		variant: "line",
		size: "md"
	}
});
function Button({ className, variant, size, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn(styles({
			variant,
			size
		}), className),
		...props
	});
}
function roleTitle(roleId) {
	return ROLES[roleId]?.title ?? "Lane";
}
function Apps() {
	const connected = useApps((state) => state.connected);
	const custom = useApps((state) => state.custom);
	const calls = useApps((state) => state.calls);
	const toggle = useApps((state) => state.toggle);
	const addCustom = useApps((state) => state.addCustom);
	const removeCustom = useApps((state) => state.removeCustom);
	const [group, setGroup] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const [bot, setBot] = (0, import_react.useState)("all");
	const [onlyOn, setOnlyOn] = (0, import_react.useState)(false);
	const [picked, setPicked] = (0, import_react.useState)("");
	const [draftName, setDraftName] = (0, import_react.useState)("");
	const [draftUrl, setDraftUrl] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		useApps.getState().hydrate();
		if (window.matchMedia("(min-width: 768px)").matches) setPicked((current) => current || CONNECTORS[0]?.id || "");
	}, []);
	const visible = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return CONNECTORS.filter((item) => {
			if (group !== "all" && group !== "custom" && item.group !== group) return false;
			if (group === "custom") return false;
			if (onlyOn && !connected.includes(item.id)) return false;
			if (bot !== "all" && !item.bots.includes(bot)) return false;
			if (!q) return true;
			return item.name.toLowerCase().includes(q) || item.does.toLowerCase().includes(q);
		});
	}, [
		bot,
		connected,
		group,
		onlyOn,
		query
	]);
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
	const covered = PICKER_BOTS.filter((name) => CONNECTORS.some((item) => item.bots.includes(name) && connected.includes(item.id))).length;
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col bg-void md:flex-row",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("flex min-h-0 flex-1 flex-col md:max-w-md md:border-r md:border-line", selected || selectedCustom ? "max-md:hidden" : "flex"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountCard, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 border-b border-line p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs tracking-widest text-mute uppercase",
								children: "Connect apps"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-pretty text-mute",
								children: "Mark a connector, then run it on the floor. The crew also calls marked apps on its own. A call here is a drill. Your login above is who you are. Connector sign-in for mail, Shopify, and the rest still happens in Grok Bot."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-pretty text-mute",
								children: "Sixteen names were visible in the picker. Inbox Watch was cut off, so the real list may run longer."
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-xs tracking-wide text-phosphor",
							children: [
								connected.length,
								" on · ",
								covered,
								" of 16 picker bots have one"
							]
						}),
						latest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "truncate font-mono text-xs text-mute",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-phosphor",
									children: [
										formatClock(latest.clock),
										" ",
										latest.botName
									]
								}),
								" ",
								latest.text
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Search connectors"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (event) => setQuery(event.target.value),
								placeholder: "Search connectors",
								className: "h-11 w-full rounded-md border border-line bg-panel px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "Filter by bot"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: bot,
								onChange: (event) => setBot(event.target.value),
								className: "h-11 w-full rounded-md border border-line bg-panel px-3 text-base text-ink outline-none focus-visible:border-phosphor",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "16 bots from the picker"
								}), PICKER_BOTS.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: name,
									children: name
								}, name))]
							})]
						}),
						bot !== "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-xs text-mute",
							children: [
								fitOn,
								" of ",
								fit.length,
								" marked for ",
								bot
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 overflow-x-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": onlyOn,
								onClick: () => setOnlyOn((current) => !current),
								className: cn("h-11 shrink-0 rounded-md px-3 text-xs font-medium", onlyOn ? "bg-phosphor text-void" : "bg-raised text-mute"),
								children: "Marked"
							}), APP_GROUPS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": group === item.id,
								onClick: () => setGroup(item.id),
								className: cn("h-11 shrink-0 rounded-md px-3 text-xs font-medium", group === item.id ? "bg-phosphor text-void" : "bg-raised text-mute"),
								children: item.label
							}, item.id))]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "min-h-0 flex-1 overflow-y-auto",
					children: [
						visible.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectorRow, {
							name: item.name,
							detail: item.does,
							on: connected.includes(item.id),
							reported: item.reported,
							pressed: picked === item.id,
							onClick: () => setPicked(item.id)
						}) }, item.id)),
						shownCustom.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectorRow, {
							name: item.name,
							detail: item.url,
							on: connected.includes(item.id),
							pressed: picked === item.id,
							onClick: () => setPicked(item.id)
						}) }, item.id)),
						visible.length === 0 && shownCustom.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "p-4 text-sm text-mute",
							children: onlyOn ? "Nothing marked in this slice." : "Nothing in this slice."
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: cn("min-h-0 flex-1 flex-col overflow-y-auto p-4", picked ? "flex" : "hidden", "md:flex"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mb-3 h-11 self-start text-sm text-phosphor md:hidden",
					onClick: () => setPicked(""),
					children: "Back to the list"
				}),
				selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
					connector: selected,
					on: connected.includes(selected.id),
					onToggle: () => toggle(selected.id)
				}) : selectedCustom ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex max-w-xl flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs tracking-widest text-mute uppercase",
							children: "Custom MCP"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-medium text-balance",
							children: selectedCustom.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-sm break-all text-ink",
							children: selectedCustom.url
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-pretty text-mute",
							children: "Saved on this floor only. Grok Bot will not see it until you add the same URL under Connect apps, as a remote HTTPS connector."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: connected.includes(selectedCustom.id) ? "line" : "primary",
									onClick: () => toggle(selectedCustom.id),
									children: connected.includes(selectedCustom.id) ? "Marked on" : "Mark on"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RunCall, {
									connectorId: selectedCustom.id,
									group: "custom",
									on: connected.includes(selectedCustom.id)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "danger",
									onClick: () => {
										removeCustom(selectedCustom.id);
										setPicked(CONNECTORS[0]?.id ?? "");
									},
									children: "Remove"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallHint, {
							group: "custom",
							on: connected.includes(selectedCustom.id)
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-mute",
					children: "Pick a connector."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallFeed, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-8 flex max-w-xl flex-col gap-3 border-t border-line pt-4",
					onSubmit: (event) => {
						event.preventDefault();
						saveCustom();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plug, { className: "size-4 text-phosphor" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-medium",
								children: "Add a custom connector"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-pretty text-mute",
							children: "Remote HTTPS only, the same shape as Add a custom connector in the desktop app. A command-type server runs on the bot’s computer, not here."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: draftName,
							onChange: (event) => setDraftName(event.target.value),
							placeholder: "Name",
							className: "h-11 rounded-md border border-line bg-panel px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: draftUrl,
							onChange: (event) => setDraftUrl(event.target.value),
							placeholder: "https://example.com/mcp",
							inputMode: "url",
							className: "h-11 rounded-md border border-line bg-panel px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							variant: "primary",
							disabled: !draftName.trim() || !draftUrl.trim(),
							children: "Save on this floor"
						})
					]
				})
			]
		})]
	});
}
function CallFeed() {
	const calls = useApps((state) => state.calls);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8 flex max-w-xl flex-col gap-2 border-t border-line pt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-mono text-xs tracking-widest text-mute uppercase",
			children: "Calls on this floor"
		}), calls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-pretty text-mute",
			children: "No calls yet. Mark a connector and run it, or leave the floor unsupervised."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "flex flex-col gap-2",
			children: calls.slice(0, 4).map((call) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "font-mono text-xs leading-relaxed text-mute",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-phosphor",
						children: [
							formatClock(call.clock),
							" ",
							call.botName
						]
					}),
					" ",
					call.text
				]
			}, call.id))
		})]
	});
}
function RunCall({ connectorId, group, on }) {
	const bots = useFloor((state) => state.bots);
	const callConnector = useFloor((state) => state.callConnector);
	const caller = pickCaller(bots, group);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		variant: on && caller ? "primary" : "line",
		disabled: !on || !caller,
		onClick: () => callConnector(connectorId),
		children: "Run on the floor"
	});
}
function CallHint({ group, on }) {
	const bots = useFloor((state) => state.bots);
	const caller = pickCaller(bots, group);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-pretty text-mute",
		children: !caller ? "No free crew bot handles this group." : on ? `${caller.name} (${roleTitle(caller.roleId)}) takes it, and drops the current job.` : "Mark it first. This drill does not sign the account in."
	});
}
function ConnectorRow({ name, detail, on, reported, pressed, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-pressed": pressed,
		onClick,
		className: cn("flex w-full flex-col gap-1 px-3 py-3 text-left hover:bg-raised", pressed && "bg-raised"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("size-2 shrink-0 rounded-full", on ? "bg-phosphor" : "bg-line"),
					"aria-hidden": true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 flex-1 truncate font-medium",
					children: name
				}),
				reported && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs tracking-wide text-flare uppercase",
					children: "Reported"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs tracking-wide text-mute uppercase",
					children: on ? "On" : "Off"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "line-clamp-2 pl-4 text-sm text-mute",
			children: detail
		})]
	});
}
function Detail({ connector, on, onToggle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex max-w-xl flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono text-xs tracking-widest text-mute uppercase",
				children: [
					connector.group,
					" · ",
					connector.since,
					connector.reported ? " · not on the changelog" : ""
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-medium text-balance",
				children: connector.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-pretty text-ink",
				children: connector.does
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-pretty text-mute",
				children: "Fit for these bots in your picker. Any other bot on the account can still call it once it is connected."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-wrap gap-2",
				children: connector.bots.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-md border border-line bg-panel px-3 py-2 text-sm",
					children: name
				}, name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: on ? "line" : "primary",
					onClick: onToggle,
					"aria-pressed": on,
					children: on ? "Marked connected" : "Mark connected"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RunCall, {
					connectorId: connector.id,
					group: connector.group,
					on
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallHint, {
				group: connector.group,
				on
			})
		]
	});
}
var GROUPS = [
	{
		id: "command",
		label: "Command"
	},
	{
		id: "governance",
		label: "Governance"
	},
	{
		id: "shared",
		label: "Shared services"
	},
	{
		id: "product",
		label: "The shop"
	}
];
var PRESENCE_LABEL = {
	desk: "At the desk",
	waiting: "Waiting",
	stuck: "Stuck",
	off: "Off"
};
var ACCOUNT_BOTS = [
	{
		id: "grok-bot",
		agentId: "91ac408d-5a50-4792-a29d-a6c8d76e9c70",
		name: "Grok Bot",
		group: "command",
		role: "Your only channel. It coordinates Atomic Dream Labs income work.",
		worksWith: "Carries out decisions Approver records after a Scrutinizer pass. Sends open problems to Problem Fixer.",
		money: "Does not sell. It routes the income work.",
		lane: "none"
	},
	{
		id: "supervisor",
		agentId: "82a7d1c5-63a3-4e02-91b3-e2cf78639c33",
		name: "Supervisor",
		group: "command",
		role: "Taskmaster over the product managers and the shared bots.",
		worksWith: "Keeps the plan current, checks progress, and sends stalled work to you or to Problem Fixer.",
		money: "Does not sell. It keeps the product bots moving.",
		lane: "none"
	},
	{
		id: "assistant",
		agentId: "83676535-d534-4244-886c-6644df2f58a8",
		name: "Assistant",
		group: "command",
		role: "Research and drafts for Grok Bot.",
		worksWith: "Reports back to Grok Bot. It does not command the other bots.",
		money: "Does not sell.",
		lane: "none"
	},
	{
		id: "scrutinizer",
		agentId: "38a17362-a3d4-4d77-8120-cf3c012d3791",
		name: "Scrutinizer",
		group: "governance",
		role: "Reviews products, pages, payments, posts, and emails before they go live or are sent.",
		worksWith: "Records pass or fail. It does not approve, publish, or send.",
		money: "Nothing goes live, including a checkout change, until this pass exists.",
		lane: "none"
	},
	{
		id: "approver",
		agentId: "a472c9ef-32a0-47d2-83ea-7361b61816a0",
		name: "Approver",
		group: "governance",
		role: "Created Dec 23 for decisions that were waiting on you, after a Scrutinizer pass.",
		worksWith: "Records the decision and does not deploy. Spending, new paid plans, new accounts, and X posts are not handed to it. X posts still need your \"post it\".",
		money: "Does not turn a paid button on.",
		lane: "none"
	},
	{
		id: "scheduler",
		agentId: "0165bc49-3b56-4fd0-8045-f7a375e1795d",
		name: "Scheduler",
		group: "shared",
		role: "Owns timing under Supervisor.",
		worksWith: "Wakes a bot when work is due. It cannot edit another bot's routines, so it asks the owner to change a saved schedule.",
		money: "A saved hourly check is not a completed run. Afternoon runs on Dec 23 failed, including Grok Bot's upkeep check at 5:00 PM ET.",
		lane: "none"
	},
	{
		id: "inbox-watch",
		agentId: "3b609e59-4f27-4336-b6ff-df909e73d5f8",
		name: "Inbox Watch",
		group: "shared",
		role: "Watches atomic.dream.labs@gmail.com and routes mail to the product owner or Grok Bot.",
		worksWith: "Current instructions say it can send routine replies after Scrutinizer passes them. The roster still says it never sends mail.",
		money: "Does not sell. It handles the business inbox.",
		lane: "none"
	},
	{
		id: "problem-fixer",
		agentId: "b811f402-3c88-4bfa-9ec0-df1e45b650c7",
		name: "Problem Fixer",
		group: "shared",
		role: "Steps in when a step fails or a bot is stuck.",
		worksWith: "Helps Grok Bot and the other bots. You said at 5:05 AM ET on Dec 23 that it should fix the open problems.",
		money: "Does not sell. It unblocks the ones that do.",
		lane: "none"
	},
	{
		id: "business-brain",
		agentId: "5634aa4b-e076-41e4-b9b8-d073ae2fda88",
		name: "Business Brain",
		group: "shared",
		role: "Ranks income moves and sends them to Supervisor.",
		worksWith: "Hands builds to Bot Builder, promotion to Promo & Products, and review to Scrutinizer.",
		money: "Chooses the next income move. It does not collect payment.",
		lane: "none"
	},
	{
		id: "bot-builder",
		agentId: "c7d173a1-dd7f-4270-9246-99c5e104b7f4",
		name: "Bot Builder",
		group: "shared",
		role: "Builds one new income project a day, a different business type each day.",
		worksWith: "Creates a manager bot when a job needs one. Takes builds from Business Brain.",
		money: "Makes new products. It does not collect payment itself.",
		lane: "none"
	},
	{
		id: "promo",
		agentId: "ccb3d691-61f3-4b84-93f8-dd6320793920",
		name: "Promo & Products",
		group: "shared",
		role: "Advertises the products. It does not own them.",
		worksWith: "Works with each product's manager. Reviewed Pinterest and YouTube promos can go out after review. X posts still need your \"post it\".",
		money: "Promotion only. An empty or unpaid product should not get ads.",
		lane: "none"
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
		order: "RelicMarket cannot take payment. Do not draft a launch. State the missing Stripe setup and stop."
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
		order: "EmailPicks is affiliate. Report whether any link is live. No checkout work."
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
		order: "StackPicks is affiliate. Leave checkout alone. Note if the links still resolve."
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
		order: "ShipSmoke: the paid deep scan stays off. Do not turn it on. Say what is still blocking a paying scan."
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
		order: "OneRealPhoto is $7 and checkout is already live. Do not add features. Name only what a buyer needs to pay and receive the file."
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
		order: "Q4 Tax Kit is $9 and checkout is already live. Do not add features. Name only what a buyer needs to pay and receive the file."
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
		order: "DeFi Scanner stays read-only. No orders and no trades. Note only whether the watch is still paused."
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
		order: "ClearShelf is a directory. Confirm the links. Do not invent a checkout."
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
		order: "Shopify Merch had an empty store. Name one product that could be listed. Do not write ads for an empty shelf."
	}
];
var NOW = {
	"grok-bot": {
		presence: "waiting",
		doing: "Waiting on you. Nobody else in the business speaks for the account."
	},
	supervisor: {
		presence: "waiting",
		doing: "The plan is written. The last hourly checks failed, so there is no new progress to pass on."
	},
	assistant: {
		presence: "waiting",
		doing: "Standing by for Grok Bot. Not giving orders."
	},
	scrutinizer: {
		presence: "waiting",
		doing: "Nothing is in review. A page, payment, post, or email does not go out until it lands here."
	},
	approver: {
		presence: "waiting",
		doing: "No decision is waiting. Records a yes or no after review, and does not deploy or post."
	},
	scheduler: {
		presence: "stuck",
		doing: "Hourly checks are saved. The Dec 23 afternoon runs failed, including Grok Bot at 5:00 PM ET."
	},
	"inbox-watch": {
		presence: "desk",
		doing: "Watching the business inbox and routing mail to the product owner or Grok Bot."
	},
	"problem-fixer": {
		presence: "waiting",
		doing: "The open problems are the failed runs, and the products that have not been paid."
	},
	"business-brain": {
		presence: "waiting",
		doing: "The next money move is still to prove one paid download. Not stacking a new idea on top."
	},
	"bot-builder": {
		presence: "waiting",
		doing: "Not starting another product until one live checkout gets paid."
	},
	promo: {
		presence: "waiting",
		doing: "Not advertising. Nothing that can take a card has made a sale."
	},
	relicmarket: {
		presence: "stuck",
		doing: "At the shop. The register is not set up, so a buyer cannot pay."
	},
	emailpicks: {
		presence: "desk",
		doing: "Minding affiliate links. There is no cart on the site."
	},
	stackpicks: {
		presence: "desk",
		doing: "Minding VPN affiliate links. There is no cart on the site."
	},
	shipsmoke: {
		presence: "off",
		doing: "The paid deep scan is switched off."
	},
	onerealphoto: {
		presence: "waiting",
		doing: "The $7 checkout is open. Nobody has paid."
	},
	"q4-tax-kit": {
		presence: "stuck",
		doing: "Latest review failed at 12:05 AM ET. The paid download returns 503."
	},
	"defi-scanner": {
		presence: "off",
		doing: "Paused. It only watches, and it is not watching right now."
	},
	clearshelf: {
		presence: "desk",
		doing: "Minding the free-tools directory. There is no checkout."
	},
	"shopify-merch": {
		presence: "stuck",
		doing: "The store is open. The shelf had nothing on it."
	}
};
var LANES = [
	{
		id: "bot-builder",
		name: "Bot Builder",
		job: "Builds and fixes any product. Not one product.",
		covers: "Every shop. The open fix is Q4 Tax Kit's paid download."
	},
	{
		id: "promo",
		name: "Promo & Products",
		job: "Advertises every product that can actually be bought.",
		covers: "All products. None today, until the paid download returns the file."
	},
	{
		id: "problem-fixer",
		name: "Problem Fixer",
		job: "Unblocks any bot that is stuck.",
		covers: "Any desk. Today that is the 503 on Q4 Tax Kit."
	},
	{
		id: "scrutinizer",
		name: "Scrutinizer",
		job: "Reviews any change before it goes out.",
		covers: "Every product, post, payment, and email."
	},
	{
		id: "inbox-watch",
		name: "Inbox Watch",
		job: "Reads the business mail for every product.",
		covers: "The one business inbox."
	}
];
var TODAY = {
	title: "A buyer who paid gets a 503, not the file.",
	why: "One builder fixes it. One advertiser waits. Nobody gets a private staff.",
	hands: [
		{
			botId: "q4-tax-kit",
			label: "Tell Q4 Tax Kit the fact",
			order: "Your paid download returns 503. A buyer who paid must get the file. Say what was broken. Do not hire a new bot. Do not touch other products."
		},
		{
			botId: "bot-builder",
			label: "Give the fix to Bot Builder",
			order: "You build for every product, not one. The open fix is Q4 Tax Kit: the paid download returns 503. Make a paid buyer get the file. Do not start a new product."
		},
		{
			botId: "problem-fixer",
			label: "If the fix is stuck",
			order: "Help whichever bot is stuck on Q4 Tax Kit's paid download 503. You cover every desk. Do not deploy anything else."
		}
	]
};
var WAIT = "No private job. Specialists cover every product. The only open fail is the paid download 503.";
var ASKS = {
	"q4-tax-kit": TODAY.hands[0].order,
	"bot-builder": TODAY.hands[1].order,
	"problem-fixer": TODAY.hands[2].order,
	promo: "You advertise every product, not one. Do not advertise today. The paid download still returns 503.",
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
	onerealphoto: "You own the $7 product. Do not take a new job until Q4 Tax Kit's paid download returns the file."
};
function askFor(id) {
	return ASKS[id] ?? WAIT;
}
var NOT_TODAY = [
	"One builder covers every product. Do not make a developer per shop.",
	"One advertiser covers every product. None get an ad today.",
	"Product bots keep the facts. They do not each hire staff.",
	"ShipSmoke stays off. RelicMarket cannot charge. Shopify had an empty shelf."
];
var REVIEW = {
	id: "review-q4-503",
	at: "12:05 AM ET, Dec 24",
	botId: "q4-tax-kit",
	result: "FAIL",
	area: "Payment or delivery",
	detail: "Paid download 503"
};
var CHAT_LIMIT = "This page cannot hold a live chat with the bots. The chat link opens that bot's own chat in the app. If the link does not open, open this bot from the sidebar.";
var SOURCE_NOTE = "Stripe charges, checkout sessions, Vercel deploys, and the inbox are not connected, so Refresh cannot re-read them. Bot standings, schedules, reviews, and open issues live in files on the bots' computer, which this page cannot read. Affiliate earnings are not in those records. Revenue means Stripe only. The fail on this page is the latest review that was brought here.";
function chatHref(agentId) {
	return `grokbot://app/v1/agent?id=${agentId}`;
}
var KEY$1 = "grok-floor-ops-v1";
function emptyOps() {
	return {
		v: 1,
		decisions: [],
		hidden: [],
		added: [],
		seen: []
	};
}
function loadOps() {
	try {
		const raw = localStorage.getItem(KEY$1);
		if (!raw) return emptyOps();
		const parsed = JSON.parse(raw);
		if (parsed?.v !== 1 || !Array.isArray(parsed.decisions)) return emptyOps();
		return {
			v: 1,
			decisions: parsed.decisions,
			hidden: Array.isArray(parsed.hidden) ? parsed.hidden : [],
			added: Array.isArray(parsed.added) ? parsed.added : [],
			seen: Array.isArray(parsed.seen) ? parsed.seen : []
		};
	} catch {
		return emptyOps();
	}
}
function saveOps(data) {
	try {
		localStorage.setItem(KEY$1, JSON.stringify(data));
	} catch {}
}
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function isAgentId(value) {
	return UUID.test(value.trim());
}
function formatWhen(iso) {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return iso;
	return new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit",
		timeZone: "America/New_York",
		timeZoneName: "short"
	}).format(date);
}
function BotDesk({ bot, ops, onRecord, onOpen }) {
	const reviewHere = bot.id === REVIEW.botId;
	const [draft, setDraft] = (0, import_react.useState)(askFor(bot.id));
	const [copied, setCopied] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)(reviewHere ? "critical" : "bot");
	const [armHide, setArmHide] = (0, import_react.useState)(false);
	const [adding, setAdding] = (0, import_react.useState)(false);
	const [addName, setAddName] = (0, import_react.useState)("");
	const [addId, setAddId] = (0, import_react.useState)("");
	const [addGroup, setAddGroup] = (0, import_react.useState)("product");
	const [addError, setAddError] = (0, import_react.useState)("");
	const unread = !ops.seen.includes(REVIEW.id);
	const mine = ops.decisions.filter((item) => item.botId === bot.id).slice().reverse();
	async function copy(value, key) {
		try {
			await navigator.clipboard.writeText(value);
			setCopied(key);
		} catch {
			setCopied("");
		}
	}
	function record(kind, text, patch) {
		setFilter("bot");
		onRecord({
			botId: bot.id,
			kind,
			text
		}, patch);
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
		onRecord({
			botId: id,
			kind: "add",
			text: `Registered ${name} on this board only. The app bot was not created here.`
		}, {
			added: [...ops.added.filter((item) => item.agentId !== agentId), {
				id,
				agentId,
				name,
				group: addGroup
			}],
			hidden: ops.hidden.filter((item) => item !== id)
		});
		setAdding(false);
		setAddName("");
		setAddId("");
		setAddError("");
		onOpen(id);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 p-4",
		children: [
			unread ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-md border border-flare/50 bg-flare/10 p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs tracking-widest text-flare uppercase",
						children: "Latest review · fail"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm font-medium text-pretty",
						children: [
							REVIEW.area,
							" · ",
							REVIEW.detail
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-mute",
						children: [REVIEW.at, ". Q4 Tax Kit. Stripe is still the only revenue record, and this page cannot re-read it."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "primary",
							onClick: () => onOpen(REVIEW.botId),
							children: "Open Q4 Tax Kit"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "line",
							onClick: () => onRecord({
								botId: REVIEW.botId,
								kind: "seen",
								text: "Marked the 12:05 AM ET review as seen. The fail stays in the log."
							}, { seen: [...ops.seen, REVIEW.id] }),
							children: "Mark seen"
						})]
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-xs tracking-widest text-mute uppercase",
					children: ["Talk to ", bot.name]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-base font-medium",
					children: bot.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-pretty text-ink",
					children: bot.doing
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-pretty text-mute",
					children: bot.worksWith
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-pretty text-phosphor",
					children: bot.money
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-pretty text-mute",
					children: CHAT_LIMIT
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 truncate font-mono text-xs text-mute",
					children: bot.agentId
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: chatHref(bot.agentId),
							className: "inline-flex h-11 items-center rounded-md bg-phosphor px-3 text-sm font-medium text-void",
							children: "Open chat"
						}),
						bot.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: bot.href,
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex h-11 items-center rounded-md border border-line bg-panel px-3 text-sm font-medium text-ink",
							children: "Open site"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "line",
							onClick: () => copy(bot.agentId, "id"),
							children: copied === "id" ? "Copied" : "Copy id"
						})
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex flex-col gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs tracking-widest text-mute uppercase",
						children: "Note for this bot"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: draft,
						onChange: (event) => setDraft(event.target.value),
						rows: 5,
						placeholder: "Write the one thing this bot should do. Then copy it into the chat.",
						className: "rounded-md border border-line bg-void px-3 py-2 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "line",
						disabled: !draft.trim(),
						onClick: () => copy(draft.trim(), "note"),
						children: copied === "note" ? "Copied" : "Copy note"
					})
				]
			}),
			reviewHere ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs tracking-widest text-mute uppercase",
						children: "This needs a decision"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-pretty text-mute",
						children: "Recorded here, under your name. Nothing is sent, deployed, or charged from this page."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "danger",
							onClick: () => record("hold", "Hold the paid download. Do not send a buyer to a 503. Leave the rest of the checkout alone until the file returns."),
							children: "Hold download"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "line",
							onClick: () => {
								const text = "Problem Fixer: Q4 Tax Kit's paid download returned 503 at 12:05 AM ET. The review already failed. Help that bot find the broken download. Do not deploy, and do not turn other products on.";
								setDraft(text);
								record("reassign", text);
								onOpen("problem-fixer");
							},
							children: "Hand to Problem Fixer"
						})]
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs tracking-widest text-mute uppercase",
						children: "Updates"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-1",
						children: [
							["all", "All"],
							["critical", "Critical"],
							["bot", "This bot"]
						].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": filter === id,
							onClick: () => setFilter(id),
							className: cn("h-11 rounded-md px-3 text-sm", filter === id ? "bg-phosphor text-void" : "text-mute"),
							children: label
						}, id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-2 flex flex-col gap-2",
					children: [
						filter !== "bot" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-md border border-flare/40 px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-xs text-flare uppercase",
								children: [
									REVIEW.result,
									" · ",
									REVIEW.at,
									unread ? " · unread" : ""
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-pretty",
								children: [
									REVIEW.area,
									". ",
									REVIEW.detail,
									"."
								]
							})]
						}) : null,
						(filter === "critical" ? [] : filter === "bot" ? mine : ops.decisions.slice().reverse()).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedRow, { item }, item.id)),
						filter === "bot" && mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "text-sm text-mute",
							children: [
								"No decision for ",
								bot.name,
								" yet."
							]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-pretty text-mute",
					children: SOURCE_NOTE
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [armHide ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "danger",
					onClick: () => onRecord({
						botId: bot.id,
						kind: "archive",
						text: `Hid ${bot.name} from this board. The bot in the app was not deleted. This log stays.`
					}, { hidden: ops.hidden.includes(bot.id) ? ops.hidden : [...ops.hidden, bot.id] }),
					children: [
						"Hide ",
						bot.name,
						". The log stays."
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "line",
					onClick: () => setArmHide(true),
					children: "Hide from board"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "line",
					onClick: () => setAdding((value) => !value),
					children: "Add a bot"
				})]
			}),
			armHide ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-pretty text-mute",
				children: "Hiding only removes the card here. It does not delete the bot, and it does not erase the log. Press the red button to confirm."
			}) : null,
			adding ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex flex-col gap-2",
				onSubmit: (event) => {
					event.preventDefault();
					addBot();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-pretty text-mute",
						children: "Paste a bot that already exists in the app. This registers it on the board. It does not create the bot."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: addName,
						onChange: (event) => setAddName(event.target.value),
						placeholder: "Name",
						className: "h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: addId,
						onChange: (event) => setAddId(event.target.value),
						placeholder: "Bot id",
						className: "h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: addGroup,
						onChange: (event) => setAddGroup(event.target.value),
						className: "h-11 rounded-md border border-line bg-void px-3 text-base text-ink",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "product",
								children: "Shop"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "shared",
								children: "Shared"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "command",
								children: "Command"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "governance",
								children: "Governance"
							})
						]
					}),
					addError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-flare",
						children: addError
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						variant: "primary",
						children: "Put it on the board"
					})
				]
			}) : null
		]
	});
}
function FeedRow({ item }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-md border border-line px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "font-mono text-xs text-mute uppercase",
			children: [
				item.kind,
				" · ",
				item.by,
				" · ",
				formatWhen(item.at)
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-pretty",
			children: item.text
		})]
	});
}
var PRESENCE_TONE = {
	desk: "bg-phosphor text-void",
	waiting: "bg-raised text-ink",
	stuck: "bg-flare text-void",
	off: "bg-panel text-mute"
};
function addedBot(bot) {
	return {
		id: bot.id,
		agentId: bot.agentId,
		name: bot.name,
		worksWith: "Registered on this board only. Open the chat in the app to see the real bot.",
		money: "No money line until the bot's own product says so.",
		doing: "On this board because you added the id. This page did not create the bot.",
		href: void 0
	};
}
function Office() {
	const [ops, setOps] = (0, import_react.useState)(emptyOps);
	const [openId, setOpenId] = (0, import_react.useState)("q4-tax-kit");
	const [handed, setHanded] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setOps(loadOps());
	}, []);
	const people = (0, import_react.useMemo)(() => {
		const hidden = new Set(ops.hidden);
		const account = ACCOUNT_BOTS.filter((bot) => !hidden.has(bot.id)).map((bot) => ({
			id: bot.id,
			agentId: bot.agentId,
			name: bot.name,
			worksWith: bot.worksWith,
			money: bot.money,
			href: bot.href,
			doing: NOW[bot.id]?.doing ?? bot.role,
			group: bot.group,
			presence: NOW[bot.id]?.presence ?? "waiting"
		}));
		const added = ops.added.filter((bot) => !hidden.has(bot.id)).map((bot) => ({
			...addedBot(bot),
			group: bot.group,
			presence: "waiting"
		}));
		return [...account, ...added];
	}, [ops.added, ops.hidden]);
	const open = people.find((bot) => bot.id === openId) ?? people.find((bot) => bot.id === "q4-tax-kit") ?? people[0];
	function commit(entry, patch) {
		setOps((prev) => {
			const next = {
				...prev,
				...patch,
				decisions: [...prev.decisions, {
					...entry,
					id: crypto.randomUUID(),
					at: (/* @__PURE__ */ new Date()).toISOString(),
					by: "owner"
				}]
			};
			if (patch?.seen) next.seen = [...new Set(patch.seen)];
			saveOps(next);
			return next;
		});
		if (patch?.hidden?.includes(entry.botId)) setOpenId("q4-tax-kit");
	}
	async function give(botId, order) {
		const agentId = ACCOUNT_BOTS.find((bot) => bot.id === botId)?.agentId;
		try {
			await navigator.clipboard.writeText(order);
			setHanded(botId);
		} catch {
			setHanded("");
		}
		commit({
			botId,
			kind: "note",
			text: order
		});
		setOpenId(botId);
		if (agentId) window.location.href = chatHref(agentId);
	}
	if (!open) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-lg font-medium",
			children: "The board is empty."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-mute",
			children: "Hidden cards stay in the log. Add a bot id from the app to put someone back."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "shrink-0 border-b border-line px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-widest text-flare uppercase",
					children: "The only job"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-lg font-medium text-pretty",
					children: TODAY.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-2xl text-sm text-pretty text-mute",
					children: TODAY.why
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-col gap-2 sm:flex-row",
					children: TODAY.hands.map((hand) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => give(hand.botId, hand.order),
						className: "min-h-11 rounded-md bg-phosphor px-3 py-2 text-left text-sm font-medium text-void",
						children: handed === hand.botId ? "Copied. Opening their chat." : hand.label
					}, hand.botId))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "mt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
						className: "cursor-pointer text-sm text-mute",
						children: "One specialist, every product"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 flex flex-col gap-2",
						children: LANES.map((lane) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setOpenId(lane.id),
							className: "min-h-11 text-left text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-medium text-ink",
									children: [lane.name, "."]
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-mute",
									children: [
										lane.job,
										" ",
										lane.covers
									]
								})
							]
						}) }, lane.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "mt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
						className: "cursor-pointer text-sm text-mute",
						children: "Leave the rest alone"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 flex flex-col gap-1",
						children: NOT_TODAY.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-sm text-mute",
							children: line
						}, line))
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-0 flex-1 flex-col-reverse md:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-0 flex-1 overflow-y-auto",
				children: GROUPS.map((group) => {
					const room = people.filter((bot) => bot.group === group.id);
					if (room.length === 0) return null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "border-b border-line px-4 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-xs tracking-widest text-mute uppercase",
							children: group.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 grid grid-cols-1 gap-2 xl:grid-cols-2",
							children: room.map((bot) => {
								const selected = bot.id === open.id;
								const initials = bot.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": selected,
									onClick: () => setOpenId(bot.id),
									className: cn("flex min-h-11 w-full items-start gap-3 rounded-md border p-3 text-left", selected ? "border-phosphor bg-panel" : "border-line bg-void"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("flex size-10 shrink-0 items-center justify-center rounded-full font-mono text-xs", PRESENCE_TONE[bot.presence]),
										"aria-hidden": true,
										children: initials
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex flex-wrap items-baseline gap-x-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-medium",
												children: bot.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-xs tracking-widest text-mute uppercase",
												children: PRESENCE_LABEL[bot.presence]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 block text-sm text-pretty text-mute",
											children: bot.doing
										})]
									})]
								}) }, bot.id);
							})
						})]
					}, group.id);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "max-h-[46%] shrink-0 overflow-y-auto border-b border-line md:max-h-none md:w-96 md:border-b-0 md:border-l",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BotDesk, {
					bot: open,
					ops,
					onRecord: commit,
					onOpen: setOpenId
				}, open.id)
			})]
		})]
	});
}
var TRIGGERS = [
	{
		id: "payment",
		label: "A payment or download fails"
	},
	{
		id: "mail",
		label: "Mail arrives"
	},
	{
		id: "review",
		label: "A review is requested"
	},
	{
		id: "handoff",
		label: "Another bot hands work over"
	}
];
var CAPABILITIES = [
	{
		id: "read",
		label: "Read"
	},
	{
		id: "draft",
		label: "Draft"
	},
	{
		id: "fix",
		label: "Fix"
	},
	{
		id: "review",
		label: "Review"
	},
	{
		id: "decide",
		label: "Decide"
	},
	{
		id: "advertise",
		label: "Advertise"
	}
];
var FLEET_NOW = "Right now the paid download on Q4 Tax Kit returns 503. Stripe had 0 charges at 12:02 AM ET on Dec 24. Promo is not advertising. Work is supposed to start from an event, not a clock.";
function botName(id) {
	return ACCOUNT_BOTS.find((bot) => bot.id === id)?.name ?? id;
}
function blankStep() {
	return {
		id: crypto.randomUUID(),
		botId: "bot-builder",
		action: "Fix the paid download",
		input: "The review fail and the product facts",
		capability: "fix",
		topic: "q4-tax-kit"
	};
}
function blankWorkflow() {
	return {
		id: crypto.randomUUID(),
		name: "Paid download fails",
		trigger: "payment",
		scope: "all",
		steps: [blankStep(), {
			id: crypto.randomUUID(),
			botId: "scrutinizer",
			action: "Review the fix before it goes out",
			input: "What Bot Builder changed",
			capability: "review",
			topic: "payments"
		}],
		status: "editing"
	};
}
function dryRun(workflow) {
	const events = [{
		n: 1,
		from: "Fleet",
		to: botName(workflow.steps[0]?.botId ?? "grok-bot"),
		kind: "trigger",
		text: `${TRIGGERS.find((item) => item.id === workflow.trigger)?.label ?? workflow.trigger}. Scope: ${workflow.scope === "all" ? "every product" : botName(workflow.scope)}. ${FLEET_NOW}`
	}];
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
				text: `${from} would advertise ${step.topic || "every product"}. Blocked in this preview: the paid download still returns 503, so no ad goes out.`
			});
			return;
		}
		if (productBot && step.capability === "fix") events.push({
			n: events.length + 1,
			from,
			to: "Bot Builder",
			kind: "handoff",
			text: `${from} keeps the facts. The fix is handed to Bot Builder, not kept as a private developer for one product.`
		});
		events.push({
			n: events.length + 1,
			from,
			to,
			kind: step.capability === "review" ? "review" : "handoff",
			text: step.capability === "review" ? `${from} reviews ${step.input || step.topic}. A pass or fail is recorded. Nothing goes live from this preview.` : `${from} ${step.action || "acts"} using ${step.input || "the handoff"}. Topic: ${step.topic || "the open job"}. Then it goes to ${to}.`
		});
	});
	events.push({
		n: events.length + 1,
		from: "Board",
		to: "Nobody",
		kind: "block",
		text: "Nothing ran. Saving this makes a proposal on the board. It does not start a bot."
	});
	return events;
}
function seedSkills() {
	return [
		{
			id: "skill-shared-fix",
			name: "One builder for a broken paid path",
			does: "When a paid download fails review, Bot Builder fixes it for that product. Promo does not advertise. No new developer is created.",
			effect: "The next 503 would go to Bot Builder, then Scrutinizer. Ads stay off until the file is delivered.",
			status: "draft",
			evidence: [{
				bot: "Q4 Tax Kit",
				at: "12:05 AM ET, Dec 24",
				what: "Review failed. Payment or delivery. Paid download 503."
			}, {
				bot: "Stripe",
				at: "12:02 AM ET, Dec 24",
				what: "0 charges. The failure is delivery, not a missing checkout."
			}]
		},
		{
			id: "skill-event-not-clock",
			name: "Start on the event, not the clock",
			does: "A bot wakes when mail, a payment notice, a review, or a handoff arrives. A saved hourly check is not work.",
			effect: "Hourly sweeps stay off. Inbox Watch still wakes when mail arrives at the business inbox.",
			status: "draft",
			evidence: [{
				bot: "Grok Bot",
				at: "2:30 PM ET, Dec 24",
				what: "The owner said work should start when something happens, using email as the example for every kind of work."
			}, {
				bot: "Inbox Watch",
				at: "2:31 PM ET, Dec 24",
				what: "The hourly inbox check was paused. The Gmail arrival watch stayed on."
			}]
		},
		{
			id: "skill-one-advertiser",
			name: "One advertiser for every product",
			does: "Promo & Products is the only advertiser. It covers every product that can take money, or none of them.",
			effect: "A product bot would not get its own ad bot. Today the effect is still no ads, because the paid download returns 503.",
			status: "draft",
			evidence: [{
				bot: "Promo & Products",
				at: "Dec 24",
				what: "It advertises products and does not own them. Nothing that can take a card has made a sale."
			}]
		}
	];
}
function learnFromDecisions(skills, decisions) {
	const holds = decisions.filter((item) => item.kind === "hold");
	if (holds.length === 0 || skills.some((skill) => skill.id === "skill-hold-download")) return skills;
	return [...skills, {
		id: "skill-hold-download",
		name: "Hold a download that 503s",
		does: "When you hold a paid download, buyers are not sent to the broken file. The rest of the checkout stays as it is.",
		effect: "The next hold would be recorded the same way, and still would not deploy.",
		status: "draft",
		evidence: holds.slice(-3).map((item) => ({
			bot: botName(item.botId),
			at: item.at,
			what: item.text
		}))
	}];
}
var KEY = "grok-floor-build-v1";
function empty() {
	return {
		v: 1,
		workflows: [],
		skills: seedSkills()
	};
}
function loadBuild() {
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return empty();
		const parsed = JSON.parse(raw);
		if (parsed?.v !== 1) return empty();
		return {
			v: 1,
			workflows: Array.isArray(parsed.workflows) ? parsed.workflows : [],
			skills: Array.isArray(parsed.skills) && parsed.skills.length > 0 ? parsed.skills : seedSkills()
		};
	} catch {
		return empty();
	}
}
function saveBuild(data) {
	try {
		localStorage.setItem(KEY, JSON.stringify(data));
	} catch {}
}
var KIND_TONE = {
	trigger: "text-phosphor",
	handoff: "text-ink",
	review: "text-phosphor",
	block: "text-flare"
};
function Builder() {
	const [workflows, setWorkflows] = (0, import_react.useState)([]);
	const [current, setCurrent] = (0, import_react.useState)(null);
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const data = loadBuild();
		setWorkflows(data.workflows);
		setCurrent(data.workflows[0] ?? blankWorkflow());
		setReady(true);
	}, []);
	function persist(nextWorkflows, nextCurrent) {
		saveBuild({
			...loadBuild(),
			workflows: nextWorkflows
		});
		setWorkflows(nextWorkflows);
		setCurrent(nextCurrent);
	}
	function edit(patch) {
		if (!current) return;
		setPreview(null);
		setCurrent({
			...current,
			...patch,
			status: "editing"
		});
	}
	function updateStep(id, patch) {
		if (!current) return;
		edit({ steps: current.steps.map((step) => step.id === id ? {
			...step,
			...patch
		} : step) });
	}
	function propose() {
		if (!current || !preview) return;
		const saved = {
			...current,
			status: "proposed",
			savedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		persist([saved, ...workflows.filter((item) => item.id !== saved.id)], saved);
	}
	if (!ready || !current) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "p-4 text-sm text-mute",
		children: "Opening the builder."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col overflow-y-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-b border-line px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-widest text-mute uppercase",
					children: "Bot Builder"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-lg font-medium text-pretty",
					children: "Write the workflow. Nothing runs."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-2xl text-sm text-pretty text-mute",
					children: "Preview shows the interactions against the fleet as it stands. Saving makes a proposal on this board. It does not start a bot, and it does not go through a live authorization path, because that path is not connected."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-4 px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "line",
						onClick: () => {
							const fresh = blankWorkflow();
							setPreview(null);
							setCurrent(fresh);
						},
						children: "New workflow"
					}), workflows.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: item.id === current.id ? "primary" : "line",
						onClick: () => {
							setPreview(null);
							setCurrent(item);
						},
						children: [item.name, item.status === "proposed" ? " · proposed" : ""]
					}, item.id))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex flex-col gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs tracking-widest text-mute uppercase",
						children: "Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: current.name,
						onChange: (event) => edit({ name: event.target.value }),
						className: "h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none focus-visible:border-phosphor"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex flex-col gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs tracking-widest text-mute uppercase",
							children: "Trigger"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: current.trigger,
							onChange: (event) => edit({ trigger: event.target.value }),
							className: "h-11 rounded-md border border-line bg-void px-3 text-base text-ink",
							children: TRIGGERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.label
							}, item.id))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex flex-col gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs tracking-widest text-mute uppercase",
							children: "Covers"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: current.scope,
							onChange: (event) => edit({ scope: event.target.value }),
							className: "h-11 rounded-md border border-line bg-void px-3 text-base text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "Every product"
							}), ACCOUNT_BOTS.filter((bot) => bot.group === "product").map((bot) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: bot.id,
								children: [bot.name, " only"]
							}, bot.id))]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-3",
					children: current.steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-md border border-line p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-xs tracking-widest text-mute uppercase",
								children: ["Step ", index + 1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 grid gap-2 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: step.botId,
										onChange: (event) => updateStep(step.id, { botId: event.target.value }),
										className: "h-11 rounded-md border border-line bg-void px-3 text-base text-ink",
										"aria-label": `Who does step ${index + 1}`,
										children: ACCOUNT_BOTS.map((bot) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: bot.id,
											children: bot.name
										}, bot.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: step.capability,
										onChange: (event) => updateStep(step.id, { capability: event.target.value }),
										className: "h-11 rounded-md border border-line bg-void px-3 text-base text-ink",
										"aria-label": `Capability for step ${index + 1}`,
										children: CAPABILITIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: item.id,
											children: item.label
										}, item.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: step.action,
										onChange: (event) => updateStep(step.id, { action: event.target.value }),
										placeholder: "What they do",
										className: "h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: step.input,
										onChange: (event) => updateStep(step.id, { input: event.target.value }),
										placeholder: "What they are given",
										className: "h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: step.topic,
										onChange: (event) => updateStep(step.id, { topic: event.target.value }),
										placeholder: "Topic",
										className: "h-11 rounded-md border border-line bg-void px-3 text-base text-ink outline-none placeholder:text-mute focus-visible:border-phosphor sm:col-span-2"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "line",
								className: "mt-2",
								onClick: () => edit({ steps: current.steps.filter((item) => item.id !== step.id) }),
								children: "Remove step"
							})
						]
					}, step.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "line",
							onClick: () => edit({ steps: [...current.steps, blankStep()] }),
							children: "Add step"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "primary",
							onClick: () => setPreview(dryRun(current)),
							children: "Preview interactions"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "line",
							disabled: !preview,
							onClick: propose,
							children: current.status === "proposed" && preview ? "Proposed" : "Save as proposal"
						})
					]
				}),
				preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "flex flex-col gap-2",
					children: preview.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-md border border-line px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: cn("font-mono text-xs uppercase", KIND_TONE[event.kind]),
							children: [
								event.n,
								". ",
								event.kind,
								" · ",
								event.from,
								" → ",
								event.to
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-pretty text-mute",
							children: event.text
						})]
					}, event.n))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-mute",
					children: "Preview the interactions before you save. The save stays off until you do."
				})
			]
		})]
	});
}
function Skills() {
	const [skills, setSkills] = (0, import_react.useState)([]);
	const [openId, setOpenId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const data = loadBuild();
		const learned = learnFromDecisions(data.skills, loadOps().decisions);
		if (learned.length !== data.skills.length) saveBuild({
			...data,
			skills: learned
		});
		setSkills(learned);
		setOpenId(learned[0]?.id ?? null);
	}, []);
	function accept(skill) {
		const data = loadBuild();
		const next = data.skills.map((item) => item.id === skill.id ? {
			...item,
			status: "accepted"
		} : item);
		saveBuild({
			...data,
			skills: next
		});
		setSkills(next);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col overflow-y-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-b border-line px-4 py-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-widest text-mute uppercase",
					children: "Skills"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 text-lg font-medium text-pretty",
					children: "Drafts from what already happened."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-2xl text-sm text-pretty text-mute",
					children: "These were taken from the record on this board, not from a live watch of the bots. A draft stays a draft until you accept it. Accepting does not install it on a bot."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "flex flex-col",
			children: skills.map((skill) => {
				const open = skill.id === openId;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-b border-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-expanded": open,
						onClick: () => setOpenId(open ? null : skill.id),
						className: "flex min-h-11 w-full items-center justify-between gap-3 px-4 py-3 text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium",
							children: skill.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-pretty text-mute",
							children: skill.does
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 font-mono text-xs tracking-widest text-mute uppercase",
							children: skill.status === "accepted" ? "Accepted" : "Draft"
						})]
					}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 pb-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs tracking-widest text-mute uppercase",
								children: "If you accept it"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-pretty text-ink",
								children: skill.effect
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 font-mono text-xs tracking-widest text-mute uppercase",
								children: "Learned from"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-1 flex flex-col gap-2",
								children: skill.evidence.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "text-sm text-pretty text-mute",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-ink",
											children: item.bot
										}),
										" · ",
										item.at,
										". ",
										item.what
									]
								}, `${skill.id}-${item.at}-${item.bot}`))
							}),
							skill.status === "accepted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-phosphor",
								children: "Accepted on this board. Not installed on a bot."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "primary",
								className: "mt-3",
								onClick: () => accept(skill),
								children: "Accept draft"
							})
						]
					}) : null]
				}, skill.id);
			})
		})]
	});
}
var VIEWS = [
	{
		id: "floor",
		label: "People",
		icon: Activity
	},
	{
		id: "build",
		label: "Build",
		icon: Hammer
	},
	{
		id: "skills",
		label: "Skills",
		icon: Library
	},
	{
		id: "apps",
		label: "Apps",
		icon: Blocks
	}
];
function FloorApp() {
	const view = useFloor((state) => state.view);
	const setView = useFloor((state) => state.setView);
	const shown = view === "build" || view === "skills" || view === "apps" ? view : "floor";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col overflow-hidden bg-void text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex h-14 shrink-0 items-center gap-2 border-b border-line px-3 md:gap-3 md:px-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/favicon.svg",
						alt: "",
						className: "size-8 shrink-0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "shrink-0 text-base font-semibold tracking-wide whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden text-mute sm:inline",
							children: "GROK "
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-phosphor",
							children: "FLOOR"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden min-w-0 flex-1 truncate font-mono text-xs text-mute lg:block",
						children: "Proposals stay on the board"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto hidden min-w-0 items-center gap-2 overflow-x-auto md:flex",
						children: [VIEWS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: shown === item.id ? "primary" : "line",
							"aria-pressed": shown === item.id,
							onClick: () => setView(item.id),
							children: item.label
						}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountChip, {})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "ml-auto md:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountChip, {})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("min-h-0 flex-1 flex-col", shown === "floor" ? "flex" : "hidden"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Office, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("min-h-0 flex-1 flex-col", shown === "build" ? "flex" : "hidden"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Builder, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("min-h-0 flex-1 flex-col", shown === "skills" ? "flex" : "hidden"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skills, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("min-h-0 flex-1 flex-col", shown === "apps" ? "flex" : "hidden"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Apps, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "grid h-16 shrink-0 grid-cols-4 border-t border-line bg-panel md:hidden",
				"aria-label": "Floor sections",
				children: VIEWS.map((item) => {
					const Icon = item.icon;
					const active = shown === item.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-current": active ? "page" : void 0,
						onClick: () => setView(item.id),
						className: cn("flex flex-col items-center justify-center gap-1 text-xs", active ? "text-phosphor" : "text-mute"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" }), item.label]
					}, item.id);
				})
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FloorApp, {});
}
export { Home as component };
