import { describe, expect, it } from "vitest";
import { fired } from "../helpers.js";

describe("email-denylist", () => {
  it("fires for a denied domain and its subdomains", () => {
    const opts = { denyDomains: ["@Example.net", ""] };
    const tld = { denyDomains: ["net"] }; // parent domains match too
    expect(fired({ email: "bo@example.net" }, "email-denylist", opts)?.evidence).toBe(
      "b***@example.net (rule: example.net)",
    );
    expect(fired({ email: "bo@example.net" }, "email-denylist", tld)).toBeDefined();
  });

  it("does not fire for other domains or allowed ones", () => {
    expect(
      fired({ email: "bo@example.org" }, "email-denylist", { denyDomains: ["example.net"] }),
    ).toBeUndefined();
    expect(
      fired({ email: "bo@example.net" }, "email-denylist", {
        denyDomains: ["example.net"],
        allowDomains: ["example.net"],
      }),
    ).toBeUndefined();
  });
});
