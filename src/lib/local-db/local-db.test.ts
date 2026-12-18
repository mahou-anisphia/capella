import { readMigrationFiles } from "drizzle-orm/migrator";
import { beforeAll, describe, expect, it } from "vitest";

import { todayInAppZone } from "~/lib/dates";
import { createCaller } from "~/server/api/root";
import { openLocalDatabase } from "./database";
import { localMigrations } from "./migrations.generated";

describe("bundled migrations", () => {
  it("match drizzle/ (run `pnpm db:bundle-local` if this fails)", () => {
    const fromDisk = readMigrationFiles({ migrationsFolder: "drizzle" });
    expect(localMigrations.map((m) => m.statements)).toEqual(
      fromDisk.map((m) => m.sql.map((s) => s.trim()).filter(Boolean)),
    );
  });
});

describe("routers on PGlite", () => {
  let api: ReturnType<typeof createCaller>;

  beforeAll(async () => {
    const db = await openLocalDatabase();
    api = createCaller({ db, headers: new Headers() });
  });

  it("creates a habit, checks in today and derives stats", async () => {
    const today = todayInAppZone();
    const { id } = await api.habit.create({
      name: "Read",
      startDate: today,
      target: 5,
    });
    await api.checkIn.today({ habitId: id });
    await api.checkIn.today({ habitId: id }); // second tap is a no-op

    const checkIns = await api.checkIn.list({ habitId: id });
    expect(checkIns).toHaveLength(1);
    expect(checkIns[0]?.date).toBe(today);

    const [habit] = await api.habit.list();
    expect(habit?.name).toBe("Read");
    expect(habit?.targets).toHaveLength(1);
  });

  it("keeps the unique-violation handling of the server", async () => {
    const today = todayInAppZone();
    const { id } = await api.habit.create({
      name: "Walk",
      startDate: "2026-01-01",
      target: 3,
    });
    await api.checkIn.sync({
      habitId: id,
      add: ["2026-01-02", today],
      remove: [],
    });
    const [, older] = await api.checkIn.list({ habitId: id });

    await expect(
      api.checkIn.update({ id: older!.id, date: today, note: "" }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
  });
});
