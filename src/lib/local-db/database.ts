import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";

import * as schema from "~/server/db/schema";
import { type Database } from "~/server/db/types";
import { localMigrations } from "./migrations.generated";

/** IndexedDB location of the browser database. */
export const LOCAL_DATA_DIR = "idb://capella";

/**
 * Applies the drizzle-kit migrations that this browser database hasn't run yet. The bookkeeping
 * table only exists here; the server's migrations are run by drizzle-kit as usual.
 */
export async function applyLocalMigrations(client: PGlite) {
  await client.exec(
    `CREATE TABLE IF NOT EXISTS "capella_local_migration" ("tag" text PRIMARY KEY, "appliedAt" timestamp with time zone DEFAULT now() NOT NULL)`,
  );
  const { rows } = await client.query<{ tag: string }>(
    `SELECT "tag" FROM "capella_local_migration"`,
  );
  const applied = new Set(rows.map((row) => row.tag));

  for (const migration of localMigrations) {
    if (applied.has(migration.tag)) continue;
    await client.transaction(async (tx) => {
      for (const statement of migration.statements) await tx.exec(statement);
      await tx.query(
        `INSERT INTO "capella_local_migration" ("tag") VALUES ($1)`,
        [migration.tag],
      );
    });
  }
}

/** Opens (or creates) a PGlite database with the Capella schema. In-memory when `dataDir` is omitted. */
export async function openLocalDatabase(dataDir?: string): Promise<Database> {
  const client = await PGlite.create(dataDir);
  await applyLocalMigrations(client);
  return drizzle({ client, schema });
}
