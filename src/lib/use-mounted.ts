import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => undefined;

/** False during the server render and hydration, true once running in the browser. */
export function useMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
