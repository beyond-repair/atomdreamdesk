import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";

export interface AccountLinks {
  grok: boolean;
  x: boolean;
  google: boolean;
}

export const whoami = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<AccountLinks> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ providerId: string }>`select "providerId" from "account" where "userId" = ${context.userId}`;
    const providers = rows.map((row) => row.providerId);
    return {
      grok: providers.includes("grok-gate"),
      x: providers.includes("grok-x") || providers.includes("twitter"),
      google: providers.includes("grok-google") || providers.includes("google"),
    };
  });
