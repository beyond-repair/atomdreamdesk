import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-CJs-wXql.mjs";
// node_modules/.nitro/vite/services/ssr/assets/whoami-DFFHaNNn.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var whoami_createServerFn_handler = createServerRpc({
	id: "ae2d442f94c97425c496602e35c9e56e42edf916662af3d32468d17d4f52bf1b",
	name: "whoami",
	filename: "src/lib/floor/whoami.ts"
}, (opts) => whoami.__executeServer(opts));
var whoami = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(whoami_createServerFn_handler, async ({ context }) => {
	const { getSql } = await import("./db-ClSWDvO6.mjs").then((n) => n.t).then((n) => n.t);
	const providers = (await (await getSql())`select "providerId" from "account" where "userId" = ${context.userId}`).map((row) => row.providerId);
	return {
		grok: providers.includes("grok-gate"),
		x: providers.includes("grok-x") || providers.includes("twitter"),
		google: providers.includes("grok-google") || providers.includes("google")
	};
});
export { whoami_createServerFn_handler };
