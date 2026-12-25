import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const destDir = join(process.cwd(), ".vercel/output/functions/__server.func/_libs");
const srcDir = join(process.cwd(), "node_modules/@electric-sql/pglite/dist");
if (!existsSync(destDir)) {
  console.log("[pglite] no server bundle yet, skip");
  process.exit(0);
}
mkdirSync(destDir, { recursive: true });
for (const name of ["pglite.data", "pglite.wasm", "initdb.wasm"]) {
  const from = join(srcDir, name);
  if (!existsSync(from)) {
    console.error(`[pglite] missing ${from}`);
    process.exit(1);
  }
  copyFileSync(from, join(destDir, name));
}
console.log("[pglite] copied data and wasm next to the server bundle");
