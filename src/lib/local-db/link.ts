import { unstable_localLink } from "@trpc/client";
import SuperJSON from "superjson";

import { appRouter } from "~/server/api/root";
import { type Database } from "~/server/db/types";
import { LOCAL_DATA_DIR, openLocalDatabase } from "./database";

let database: Promise<Database> | undefined;

function getDatabase() {
  database ??= openLocalDatabase(LOCAL_DATA_DIR).catch((error: unknown) => {
    // Let the next call try again instead of caching the failure.
    database = undefined;
    throw error;
  });
  return database;
}

/** Runs the app's own routers in the browser against PGlite, with no HTTP round trip. */
export function createLocalLink() {
  return unstable_localLink({
    router: appRouter,
    transformer: SuperJSON,
    createContext: async () => ({
      db: await getDatabase(),
      headers: new Headers(),
    }),
  });
}
