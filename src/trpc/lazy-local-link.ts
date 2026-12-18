import {
  TRPCClientError,
  type OperationLink,
  type TRPCLink,
} from "@trpc/client";
import { observable } from "@trpc/server/observable";

import { type AppRouter } from "~/server/api/root";

/**
 * Terminating link for browser storage. PGlite and the routers are several megabytes, so they're
 * only downloaded the first time a procedure runs in browser mode.
 */
export const lazyLocalLink: TRPCLink<AppRouter> = (runtime) => {
  let link: Promise<OperationLink<AppRouter>> | undefined;

  return (opts) =>
    observable((observer) => {
      let cancelled = false;
      let unsubscribe: (() => void) | undefined;

      link ??= import("~/lib/local-db/link").then(({ createLocalLink }) =>
        createLocalLink()(runtime),
      );
      link.then(
        (run) => {
          if (cancelled) return;
          const subscription = run(opts).subscribe(observer);
          unsubscribe = () => subscription.unsubscribe();
        },
        (cause: unknown) => {
          link = undefined;
          observer.error(
            TRPCClientError.from(
              cause instanceof Error ? cause : new Error(String(cause)),
            ),
          );
        },
      );

      return () => {
        cancelled = true;
        unsubscribe?.();
      };
    });
};
