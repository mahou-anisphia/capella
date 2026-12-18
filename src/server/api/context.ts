import "server-only";

import { TRPCError } from "@trpc/server";

import { type TRPCContext } from "~/server/api/trpc";
import { db } from "~/server/db";
import { type Database } from "~/server/db/types";

/** Stands in for a missing database so procedures fail clearly while `health.ping` still works. */
const noDatabase = new Proxy({} as Database, {
  get(_target, prop) {
    // Promise and inspection probes aren't uses of the database.
    if (typeof prop === "symbol" || prop === "then") return undefined;
    throw new TRPCError({
      code: "PRECONDITION_FAILED",
      message: "No server database is configured.",
    });
  },
});

/**
 * Context for procedures served by this server (HTTP and React Server Components). The browser
 * builds its own context around PGlite; see `~/lib/local-db`.
 */
export const createTRPCContext = async (opts: {
  headers: Headers;
}): Promise<TRPCContext> => {
  return {
    db: db ?? noDatabase,
    ...opts,
  };
};
