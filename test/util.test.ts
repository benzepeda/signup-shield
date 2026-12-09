import { describe, expect, it } from "vitest";
import { clip, entropy, fold, matchesDomain, parseAsn, parseEmail, toMillis } from "../src/util.js";

describe("util", () => {
  it("parses emails", () => {
    expect(parseEmail(" Ana+Tag@Example.COM ")).toEqual({
      local: "ana+tag",
      base: "ana",
      tag: "tag",
      domain: "example.com",
    });
    expect(parseEmail("a@b@example.com")).toBeNull();
    expect(parseEmail(`${"a".repeat(65)}@example.com`)).toBeNull();
    expect(parseEmail(".a@example.com")).toBeNull();
    expect(parseEmail(null)).toBeNull();
  });

  it("clips, folds and computes entropy", () => {
    expect(clip("a\nb", 10)).toBe("a b");
    expect(clip("abcdefghij", 5)).toBe("abcd…");
    expect(fold("Ñúñez")).toBe("nunez");
    expect(entropy("")).toBe(0);
    expect(entropy("aaaa")).toBe(0);
    expect(entropy("abcd")).toBe(2);
  });

  it("matches parent domains", () => {
    const set = new Set(["example.com"]);
    expect(matchesDomain("a.b.example.com", set)).toBe("example.com");
    expect(matchesDomain("example.org", set)).toBeNull();
    expect(matchesDomain("example.com", new Set())).toBeNull();
  });

  it("parses numbers", () => {
    expect(toMillis(new Date(5))).toBe(5);
    expect(toMillis(7)).toBe(7);
    expect(toMillis("7")).toBeNaN();
    expect(parseAsn("AS 64500")).toBe(64500);
    expect(parseAsn(1.5)).toBeNaN();
    expect(parseAsn(null)).toBeNaN();
  });
});
