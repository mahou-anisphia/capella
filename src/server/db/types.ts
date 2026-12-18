import { type ExtractTablesWithRelations } from "drizzle-orm";
import { type PgDatabase, type PgQueryResultHKT } from "drizzle-orm/pg-core";

import type * as schema from "./schema";

/**
 * Any Postgres database holding the Capella schema: the server's (postgres-js) or the browser's
 * (PGlite). Routers only ever see this type, so the same procedures run against either one.
 */
export type Database = PgDatabase<
  PgQueryResultHKT,
  typeof schema,
  ExtractTablesWithRelations<typeof schema>
>;
