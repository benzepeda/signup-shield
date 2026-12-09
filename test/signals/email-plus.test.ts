import { describe, expect, it } from "vitest";
import { fired } from "../helpers.js";

describe("email-plus", () => {
  it("fires for +aliases", () => {
    const s = fired({ email: "ana+shop@example.com" }, "email-plus");
    expect(s?.weight).toBe(5);
    expect(s?.evidence).toBe('a***@example.com (tag "+shop")');
  });

  it("does not fire without a plus", () => {
    expect(fired({ email: "ana.shop@example.com" }, "email-plus")).toBeUndefined();
  });
});
