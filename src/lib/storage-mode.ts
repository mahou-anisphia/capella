/**
 * Where habits are stored. Shared by the server (which reads the cookie) and the client (which
 * writes it).
 *
 * - `server`: Postgres through DATABASE_URL, the default when it's configured.
 * - `local`: PGlite in this browser's IndexedDB; the server database is still checked so Settings
 *   can offer switching back.
 * - `local-only`: like `local`, but the server database is never contacted.
 */
export const STORAGE_PREFERENCES = ["server", "local", "local-only"] as const;
export type StoragePreference = (typeof STORAGE_PREFERENCES)[number];

export const STORAGE_COOKIE = "capella-storage";

/** What the app actually does on this request. `unreachable` asks the user before going local. */
export type DataMode = "server" | "local" | "unreachable";

export type DataSource = {
  /** DATABASE_URL is set. */
  configured: boolean;
  preference: StoragePreference;
  mode: DataMode;
};

export function parseStoragePreference(
  value: string | undefined,
): StoragePreference | undefined {
  return STORAGE_PREFERENCES.find((p) => p === value);
}

export function resolveDataSource(opts: {
  configured: boolean;
  /** The cookie value; undefined when it's missing or invalid. */
  preference: StoragePreference | undefined;
  /** Only consulted when the server database would be used. */
  reachable: boolean;
}): DataSource {
  const preference = opts.preference ?? (opts.configured ? "server" : "local");
  let mode: DataMode = "local";
  if (opts.configured && preference === "server") {
    mode = opts.reachable ? "server" : "unreachable";
  }
  return { configured: opts.configured, preference, mode };
}
