"use client";

import { type LucideIcon } from "lucide-react";

import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";

/** Single-choice pill, styled like the habit page tabs. */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  disabled,
}: {
  label: string;
  options: readonly { value: T; label: string; Icon: LucideIcon }[];
  /** Undefined selects nothing (e.g. before the stored value is known). */
  value: T | undefined;
  onChange: (value: T) => void;
  disabled?: boolean;
}) {
  return (
    <ToggleGroup
      aria-label={label}
      spacing={1}
      disabled={disabled}
      className="bg-muted rounded-full p-1"
      value={value ? [value] : []}
      onValueChange={(next) => {
        // A toggle group lets the active item be pressed off; keep one option chosen.
        const picked = options.find((o) => o.value === next[0]);
        if (picked) onChange(picked.value);
      }}
    >
      {options.map(({ value: optionValue, label: optionLabel, Icon }) => (
        <ToggleGroupItem
          key={optionValue}
          value={optionValue}
          className="text-muted-foreground hover:text-foreground aria-pressed:bg-card aria-pressed:text-foreground rounded-full px-3 hover:bg-transparent aria-pressed:shadow-sm"
        >
          <Icon />
          {optionLabel}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
