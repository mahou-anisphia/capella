"use client";

import { HouseIcon, SettingsIcon, SparklesIcon } from "lucide-react";
import Link from "next/link";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";

/** The "Capella" wordmark doubles as the app menu, which keeps settings out of sight. */
export function AppMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="focus-visible:ring-ring/50 font-heading flex items-center gap-2 rounded-full px-1 text-xl font-bold tracking-tight outline-none focus-visible:ring-3">
        <SparklesIcon className="text-accent size-5" aria-hidden />
        Capella
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-40">
        <DropdownMenuItem render={<Link href="/" />}>
          <HouseIcon />
          All habits
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/settings" />}>
          <SettingsIcon />
          Settings
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
