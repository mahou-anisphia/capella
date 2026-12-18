import { ChevronLeftIcon } from "lucide-react";
import { type Metadata } from "next";
import Link from "next/link";

import { getDataSource, isServerDatabaseReachable } from "~/server/data-source";
import { StorageSetting } from "./_components/storage-setting";
import { ThemeSetting } from "./_components/theme-setting";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const { configured, preference } = await getDataSource();
  // Checked even in browser storage, so the panel can say whether switching back would work.
  const serverReachable =
    configured && preference !== "local-only"
      ? await isServerDatabaseReachable()
      : null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground -ml-1 flex w-fit items-center gap-0.5 text-sm"
        >
          <ChevronLeftIcon className="size-4" />
          All habits
        </Link>
        <h1 className="text-xl font-semibold tracking-tight">Settings</h1>
      </div>
      <StorageSetting serverReachable={serverReachable} />
      <ThemeSetting />
    </div>
  );
}
