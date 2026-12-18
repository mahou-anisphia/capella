"use client";

import { Suspense } from "react";

import { Skeleton } from "~/components/ui/skeleton";
import { useMounted } from "~/lib/use-mounted";
import { useDataSource } from "./data-source-provider";
import { ServerUnreachable } from "./server-unreachable";

/**
 * Renders the page for the storage in use. Server storage renders as before. Browser storage
 * only exists on the client, so the page waits for hydration. An unreachable server database
 * asks before switching.
 */
export function DataGate({ children }: { children: React.ReactNode }) {
  const { mode } = useDataSource();
  const mounted = useMounted();

  if (mode === "server") return children;
  if (mode === "unreachable") return <ServerUnreachable />;

  const fallback = <Skeleton className="h-96 w-full rounded-xl" />;
  if (!mounted) return fallback;
  return <Suspense fallback={fallback}>{children}</Suspense>;
}
