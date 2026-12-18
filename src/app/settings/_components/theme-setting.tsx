"use client";

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { useMounted } from "~/lib/use-mounted";
import { SegmentedControl } from "./segmented-control";

const OPTIONS = [
  { value: "light", label: "Light", Icon: SunIcon },
  { value: "dark", label: "Dark", Icon: MoonIcon },
  { value: "system", label: "System", Icon: MonitorIcon },
] as const;

type Theme = (typeof OPTIONS)[number]["value"];

export function ThemeSetting() {
  const { theme, setTheme } = useTheme();
  // The stored theme is only known in the browser, so nothing is selected on the server render.
  const mounted = useMounted();
  const current = OPTIONS.find((o) => o.value === theme)?.value;

  return (
    <section className="bg-card ring-border shadow-surface flex flex-col gap-3 rounded-xl p-4 ring-1">
      <div className="flex flex-col gap-0.5">
        <h2 className="text-base font-semibold">Appearance</h2>
        <p className="text-muted-foreground text-xs">
          System follows your device&apos;s light or dark setting.
        </p>
      </div>
      <SegmentedControl<Theme>
        label="Theme"
        options={OPTIONS}
        value={mounted ? current : undefined}
        onChange={setTheme}
      />
    </section>
  );
}
