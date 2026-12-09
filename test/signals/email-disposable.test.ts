import { describe, expect, it } from "vitest";
import { addDisposableDomains, DISPOSABLE_DOMAINS, isDisposableDomain } from "../../src/index.js";
import { at, fired } from "../helpers.js";

describe("email-disposable", () => {
  it("fires for bundled disposable domains, masking the address", () => {
    const s = fired({ email: at("john", "mailinator.com") }, "email-disposable");
    expect(s?.weight).toBe(40);
    expect(s?.evidence).toBe("j***@mailinator.com");
    expect(fired({ email: at("x", "inbox.yopmail.com") }, "email-disposable")).toBeDefined();
  });

  it("does not fire for normal domains", () => {
    expect(fired({ email: "ana@example.com" }, "email-disposable")).toBeUndefined();
    expect(fired({ email: at("ana", "gmail.com") }, "email-disposable")).toBeUndefined();
  });

  it("accepts extra domains per call and globally", () => {
    expect(
      fired({ email: "a@example.org" }, "email-disposable", {
        extraDisposableDomains: ["example.org"],
      }),
    ).toBeDefined();
    expect(isDisposableDomain("burner.example.net")).toBe(false);
    expect(
      addDisposableDomains(["Burner.example.net", "burner.example.net", "mailinator.com"]),
    ).toBe(1);
    expect(isDisposableDomain("burner.example.net.")).toBe(true);
  });

  it("allowDomains wins", () => {
    expect(
      fired({ email: at("john", "mailinator.com") }, "email-disposable", {
        allowDomains: ["mailinator.com"],
      }),
    ).toBeUndefined();
  });

  it("bundled list is sorted, lower-case and has no example domains", () => {
    expect([...DISPOSABLE_DOMAINS].sort()).toEqual(DISPOSABLE_DOMAINS);
    for (const d of DISPOSABLE_DOMAINS) {
      expect(d).toBe(d.toLowerCase());
      expect(d.startsWith("example.")).toBe(false);
    }
  });
});
