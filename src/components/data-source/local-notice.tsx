"use client";

import { HardDriveIcon, XIcon } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

import { Button } from "~/components/ui/button";

const DISMISSED_KEY = "capella-local-notice-dismissed";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

/** Tells the user, until they dismiss it, that without a server database habits live here only. */
export function LocalNotice() {
  const dismissedEarlier = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(DISMISSED_KEY) === "1",
    () => true, // Hidden on the server; it shows after hydration if not dismissed.
  );
  const [dismissedNow, setDismissedNow] = useState(false);
  if (dismissedEarlier || dismissedNow) return null;

  return (
    <div
      role="status"
      className="bg-card ring-border mb-4 flex items-start gap-3 rounded-xl px-4 py-3 text-sm ring-1"
    >
      <HardDriveIcon
        className="text-muted-foreground mt-0.5 size-4 shrink-0"
        aria-hidden
      />
      <p className="text-muted-foreground flex-1">
        No server database is set up, so your habits are saved in this browser
        only. Clearing site data removes them.
      </p>
      <Button
        variant="ghost"
        size="icon-sm"
        className="-my-1 -mr-2 rounded-full"
        aria-label="Dismiss"
        onClick={() => {
          localStorage.setItem(DISMISSED_KEY, "1");
          setDismissedNow(true);
        }}
      >
        <XIcon />
      </Button>
    </div>
  );
}
