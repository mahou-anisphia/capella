import "server-only";

import { sql } from "drizzle-orm";
import { cookies } from "next/headers";
import { cache } from "react";

import {
  parseStoragePreference,
  resolveDataSource,
  STORAGE_COOKIE,
} from "~/lib/storage-mode";
import { db } from "~/server/db";

/** How long a reachability result is reused, so page loads don't each wait on a ping. */
const REACHABILITY_TTL_MS = 10_000;
let lastCheck: { at: number; reachable: Promise<boolean> } | undefined;

export function isServerDatabaseReachable(): Promise<boolean> {
  if (!db) return Promise.resolve(false);
  const now = Date.now();
  if (lastCheck && now - lastCheck.at < REACHABILITY_TTL_MS) {
    return lastCheck.reachable;
  }
  const reachable = db.execute(sql`select 1`).then(
    () => true,
    () => false,
  );
  lastCheck = { at: now, reachable };
  return reachable;
}

/** The storage in use for this request, from DATABASE_URL, the cookie and a database ping. */
export const getDataSource = cache(async () => {
  const configured = db !== null;
  const preference = parseStoragePreference(
    (await cookies()).get(STORAGE_COOKIE)?.value,
  );
  const usesServer = configured && (preference ?? "server") === "server";
  return resolveDataSource({
    configured,
    preference,
    reachable: usesServer && (await isServerDatabaseReachable()),
  });
});

/**
 * Whether Server Components may load data. In browser storage the data only exists on the client,
 * so pages skip their prefetch and client components fetch through PGlite instead.
 */
export async function serverDataEnabled() {
  return (await getDataSource()).mode === "server";
}
