import "server-only";

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import { env } from "~/env";
import * as schema from "./schema";

/**
 * Cache the database connection in development. This avoids creating a new connection on every HMR
 * update.
 */
const globalForDb = globalThis as unknown as {
  conn: postgres.Sql | undefined;
};

function connect(url: string) {
  // A short connect timeout so an unreachable database is reported quickly, not after 30 s.
  const conn = globalForDb.conn ?? postgres(url, { connect_timeout: 5 });
  if (env.NODE_ENV !== "production") globalForDb.conn = conn;
  return drizzle(conn, { schema });
}

/** The server database, or null when DATABASE_URL isn't set (the app then runs in the browser). */
export const db = env.DATABASE_URL ? connect(env.DATABASE_URL) : null;
