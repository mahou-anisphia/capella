"use client";

import { CloudIcon, HardDriveIcon } from "lucide-react";

import {
  setStoragePreference,
  useDataSource,
} from "~/components/data-source/data-source-provider";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "~/components/ui/field";
import { Switch } from "~/components/ui/switch";
import { SegmentedControl } from "./segmented-control";

const OPTIONS = [
  { value: "server", label: "Server", Icon: CloudIcon },
  { value: "local", label: "This browser", Icon: HardDriveIcon },
] as const;

/** `serverReachable` is null when the server database wasn't checked. */
export function StorageSetting({
  serverReachable,
}: {
  serverReachable: boolean | null;
}) {
  const { configured, preference } = useDataSource();

  return (
    <section className="bg-card ring-border shadow-surface flex flex-col gap-3 rounded-xl p-4 ring-1">
      <div className="flex flex-col gap-0.5">
        <h2 className="text-base font-semibold">Storage</h2>
        <p className="text-muted-foreground text-xs">
          {configured
            ? "Server and browser habits are kept separately. Switching doesn't copy them."
            : "Habits are saved in this browser. Set DATABASE_URL on the server to keep them in its database instead."}
        </p>
      </div>

      {configured && (
        <>
          <div className="flex flex-col gap-1.5">
            <SegmentedControl
              label="Where habits are saved"
              options={OPTIONS}
              value={preference === "server" ? "server" : "local"}
              disabled={preference === "local-only"}
              onChange={(next) => {
                if (next !== preference) setStoragePreference(next);
              }}
            />
            <p className="text-muted-foreground text-xs">
              {serverReachable === null
                ? "Online is off, so the server database isn't checked."
                : serverReachable
                  ? "Server database: connected."
                  : "Server database: not responding."}
            </p>
          </div>

          <Field
            orientation="horizontal"
            className="border-border border-t pt-3"
          >
            <FieldContent>
              <FieldLabel htmlFor="storage-offline-only">
                Turn off online
              </FieldLabel>
              <FieldDescription>
                Keep everything in this browser and never contact the server
                database.
              </FieldDescription>
            </FieldContent>
            <Switch
              id="storage-offline-only"
              checked={preference === "local-only"}
              onCheckedChange={(checked) =>
                setStoragePreference(checked ? "local-only" : "local")
              }
            />
          </Field>
        </>
      )}
    </section>
  );
}
