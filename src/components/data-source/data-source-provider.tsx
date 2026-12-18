"use client";

import { createContext, useContext } from "react";

import {
  STORAGE_COOKIE,
  type DataSource,
  type StoragePreference,
} from "~/lib/storage-mode";

const DataSourceContext = createContext<DataSource | null>(null);

/** Hands the server's view of the storage (DATABASE_URL, cookie, ping) to client components. */
export function DataSourceProvider({
  value,
  children,
}: {
  value: DataSource;
  children: React.ReactNode;
}) {
  return (
    <DataSourceContext.Provider value={value}>
      {children}
    </DataSourceContext.Provider>
  );
}

export function useDataSource() {
  const value = useContext(DataSourceContext);
  if (!value) throw new Error("useDataSource needs a <DataSourceProvider>");
  return value;
}

/**
 * Saves the choice and reloads, so the server and the tRPC client both start over in the new
 * storage. Habit ids differ between the two, so a habit page goes back to the list.
 */
export function setStoragePreference(preference: StoragePreference) {
  document.cookie = `${STORAGE_COOKIE}=${preference}; path=/; max-age=31536000; samesite=lax`;
  const { pathname, href } = window.location;
  window.location.assign(pathname.startsWith("/habits/") ? "/" : href);
}
