import { p as require_jsx_runtime, u as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as signIn } from "./client-LM-FwMph.mjs";
import { t as GROK_PROVIDERS } from "./server-lTBVg7Wq.mjs";
import { d as useSettledUser } from "./Account-BSNW4z2L.mjs";
// node_modules/.nitro/vite/services/ssr/assets/login-vazclr0f.js
var import_jsx_runtime = require_jsx_runtime();
var ORDER = ["grok-x", "grok-google"];
function Login() {
	const { user, isPending } = useSettledUser();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-dvh place-items-center bg-void p-6 text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 w-full max-w-sm animate-pulse rounded-md bg-raised" })
	});
	if (user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/" });
	const providers = [...GROK_PROVIDERS].sort((a, b) => ORDER.indexOf(a.providerId) - ORDER.indexOf(b.providerId));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-dvh place-items-center bg-void p-6 text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex w-full max-w-sm flex-col gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-widest text-mute uppercase",
					children: "Grok Floor"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-2xl font-medium text-balance",
					children: "Sign in"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-pretty text-mute",
					children: "Use X, or the Google login on your Grok account. If you opened this from Grok, that account is already on and you will not see this page."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-pretty text-mute",
					children: "This tells the floor who you are. It does not hand over X posting keys. Those stay in Grok Bot."
				})
			] }), providers.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => signIn(provider.providerId, { callbackURL: "/" }),
				className: provider.providerId === "grok-x" ? "h-11 rounded-md bg-phosphor px-3 text-sm font-medium text-void" : "h-11 rounded-md border border-line bg-panel px-3 text-sm font-medium text-ink",
				children: ["Continue with ", provider.label]
			}, provider.providerId))]
		})
	});
}
export { Login as component };
