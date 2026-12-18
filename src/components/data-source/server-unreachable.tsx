"use client";

import { CloudOffIcon } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "~/components/ui/alert-dialog";
import { Button } from "~/components/ui/button";
import { setStoragePreference } from "./data-source-provider";

/** Shown instead of the page when the server database doesn't answer. */
export function ServerUnreachable() {
  const goOffline = () => setStoragePreference("local");

  return (
    <>
      <div className="bg-card ring-border shadow-surface flex flex-col items-center gap-4 rounded-xl px-6 py-12 text-center ring-1">
        <CloudOffIcon className="text-accent size-10" aria-hidden />
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-semibold">
            Can&apos;t reach the database
          </h1>
          <p className="text-muted-foreground text-sm">
            Your habits on the server are safe. Try again in a moment, or keep
            going offline in this browser.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            variant="outline"
            className="h-10 rounded-full px-5"
            onClick={() => window.location.reload()}
          >
            Try again
          </Button>
          <Button className="h-10 rounded-full px-5" onClick={goOffline}>
            Use offline mode
          </Button>
        </div>
      </div>

      <AlertDialog defaultOpen>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Switch to offline mode?</AlertDialogTitle>
            <AlertDialogDescription>
              The server&apos;s database isn&apos;t answering. Offline mode
              saves habits in this browser instead. They stay separate from the
              server&apos;s habits, and you can switch back in Settings.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-full">
              Not now
            </AlertDialogCancel>
            <AlertDialogAction className="rounded-full" onClick={goOffline}>
              Go offline
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
