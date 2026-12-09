import { describe, expect, it } from "vitest";
import { fired } from "../helpers.js";

describe("ip-velocity", () => {
  it("fires above maxSignupsPerIp", () => {
    const s = fired({ ip: "203.0.113.9", recentSignupsFromIp: 4 }, "ip-velocity");
    expect(s?.weight).toBe(25);
    expect(s?.evidence).toBe("4 recent sign-ups (limit 3)");
    expect(
      fired({ recentSignupsFromIp: 11 }, "ip-velocity", { maxSignupsPerIp: 10 }),
    ).toBeDefined();
  });

  it("does not fire at or under the limit", () => {
    expect(fired({ recentSignupsFromIp: 3 }, "ip-velocity")).toBeUndefined();
    expect(
      fired({ recentSignupsFromIp: 9 }, "ip-velocity", { maxSignupsPerIp: 10 }),
    ).toBeUndefined();
    expect(fired({ recentSignupsFromIp: Number.NaN }, "ip-velocity")).toBeUndefined();
    expect(fired({}, "ip-velocity")).toBeUndefined();
  });
});
