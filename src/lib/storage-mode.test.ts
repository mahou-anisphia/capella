import { describe, expect, it } from "vitest";

import { parseStoragePreference, resolveDataSource } from "./storage-mode";

describe("resolveDataSource", () => {
  it("uses the server by default when it's configured and reachable", () => {
    expect(
      resolveDataSource({
        configured: true,
        preference: undefined,
        reachable: true,
      }),
    ).toEqual({ configured: true, preference: "server", mode: "server" });
  });

  it("asks before going local when the server database is down", () => {
    expect(
      resolveDataSource({
        configured: true,
        preference: "server",
        reachable: false,
      }).mode,
    ).toBe("unreachable");
  });

  it("stays local when the user chose it, reachable or not", () => {
    for (const preference of ["local", "local-only"] as const) {
      expect(
        resolveDataSource({ configured: true, preference, reachable: true })
          .mode,
      ).toBe("local");
    }
  });

  it("goes local without DATABASE_URL, whatever the cookie says", () => {
    expect(
      resolveDataSource({
        configured: false,
        preference: undefined,
        reachable: false,
      }),
    ).toEqual({ configured: false, preference: "local", mode: "local" });
    expect(
      resolveDataSource({
        configured: false,
        preference: "server",
        reachable: false,
      }).mode,
    ).toBe("local");
  });
});

describe("parseStoragePreference", () => {
  it("rejects unknown cookie values", () => {
    expect(parseStoragePreference("local-only")).toBe("local-only");
    expect(parseStoragePreference("cloud")).toBeUndefined();
    expect(parseStoragePreference(undefined)).toBeUndefined();
  });
});
