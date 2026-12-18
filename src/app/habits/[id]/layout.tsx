import { ChevronLeftIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { Skeleton } from "~/components/ui/skeleton";
import { parseId } from "~/lib/route-params";
import { serverDataEnabled } from "~/server/data-source";
import { api } from "~/trpc/server";
import { HabitNav } from "./_components/habit-nav";
import { HabitTitle } from "./_components/habit-title";

export default async function HabitLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const id = parseId((await params).id);
  if (!id) notFound();

  let heading: React.ReactNode;
  if (await serverDataEnabled()) {
    const habit = await api.habit.get({ id });
    if (!habit) notFound();
    heading = <HabitHeading>{habit.name}</HabitHeading>;
  } else {
    // Browser storage: only the client can look the habit up.
    heading = (
      <Suspense fallback={<Skeleton className="h-7 w-40" />}>
        <HabitHeading>
          <HabitTitle id={id} />
        </HabitHeading>
      </Suspense>
    );
  }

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
        {heading}
      </div>
      <HabitNav id={id} />
      {children}
    </div>
  );
}

function HabitHeading({ children }: { children: React.ReactNode }) {
  return <h1 className="text-xl font-semibold tracking-tight">{children}</h1>;
}
