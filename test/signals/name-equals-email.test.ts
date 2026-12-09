import { describe, expect, it } from "vitest";
import { fired } from "../helpers.js";

describe("name-equals-email", () => {
  it("fires when the name is the local part", () => {
    expect(
      fired({ email: "jsmith84@example.com", name: "jsmith84" }, "name-equals-email")?.weight,
    ).toBe(10);
    expect(
      fired({ email: "ana.garcia+x@example.com", name: "ana_garcia" }, "name-equals-email"),
    ).toBeDefined();
  });

  it("does not fire for normal full names or short names", () => {
    expect(
      fired({ email: "juanperez@example.com", name: "Juan Pérez" }, "name-equals-email"),
    ).toBeUndefined();
    expect(fired({ email: "jo@example.com", name: "jo" }, "name-equals-email")).toBeUndefined();
    expect(
      fired({ email: "ana@example.com", name: "Beatriz" }, "name-equals-email"),
    ).toBeUndefined();
    expect(fired({ email: "broken", name: "broken" }, "name-equals-email")).toBeUndefined();
    expect(fired({ email: "ana@example.com" }, "name-equals-email")).toBeUndefined();
  });
});
