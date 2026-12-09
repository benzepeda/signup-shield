import { describe, expect, it } from "vitest";
import { randomnessReason } from "../../src/signals/email-random.js";
import { fired } from "../helpers.js";

describe("email-random", () => {
  it.each([
    ["user839201", "5+ digits in a row"],
    ["xkcdtrwqz", "no vowels"],
    ["averyveryverylongaddressname", "long with no separators"],
    ["ka7x2q9m4z", "high entropy letter/digit mix"],
  ])("flags %s (%s)", (local, reason) => {
    expect(randomnessReason(local)).toBe(reason);
  });

  it("flags long consonant runs", () => {
    expect(randomnessReason("qa.bcdfghjkx")).toBe("long run of consonants");
  });

  it("fires through assess with masked evidence", () => {
    const s = fired({ email: "qzx8812345@example.com" }, "email-random");
    expect(s?.evidence).toBe("q***@example.com (5+ digits in a row)");
  });

  it.each([
    "ana.garcia",
    "jsmith84",
    "nguyen.thi.minh",
    "oluwaseun_adeyemi",
    "zhangwei1990",
    "brzeczyszczykiewicz",
    "info",
    "mx",
    "a1b2",
  ])("leaves %s alone", (local) => {
    expect(randomnessReason(local)).toBeNull();
  });

  it("ignores the +tag", () => {
    expect(fired({ email: "ana+839201234@example.com" }, "email-random")).toBeUndefined();
  });
});
