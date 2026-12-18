"use client";

import { notFound } from "next/navigation";

import { api } from "~/trpc/react";

/** The habit's name, looked up on the client; used when habits live in browser storage. */
export function HabitTitle({ id }: { id: number }) {
  const [habit] = api.habit.get.useSuspenseQuery({ id });
  if (!habit) notFound();
  return habit.name;
}
