import { describe, expect, it } from "vitest";
import { userAgentProblem } from "../../src/index.js";
import { CHROME_UA, fired } from "../helpers.js";

describe("user-agent", () => {
  it.each([
    ["", "empty"],
    ["curl/8.4.0", "HTTP tool"],
    ["python-requests/2.31.0", "HTTP tool"],
    ["Go-http-client/2.0", "HTTP tool"],
    ["Wget/1.21.4", "HTTP tool"],
    [
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 HeadlessChrome/120.0.6099.71 Safari/537.36",
      "headless",
    ],
    [
      "Mozilla/5.0 (Unknown; Linux x86_64) AppleWebKit/538.1 (KHTML, like Gecko) PhantomJS/2.1.1 Safari/538.1",
      "headless",
    ],
    ["Mozilla/5.0 (compatible; ExampleBot/1.0; +https://example.com/bot)", "crawler"],
    ["Mozilla/5.0", "too short"],
    [
      "Mozilla/5.0 (Windows NT 10.0; iPhone; CPU iPhone OS 17_0) Safari/605.1.15",
      "two operating systems",
    ],
    [
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0; Android 14) AppleWebKit/605.1.15",
      "two operating systems",
    ],
    ["Mozilla/4.0 (compatible; MSIE 6.0; Windows NT 5.1)", "obsolete"],
    ["Chrome/131.0.6778.86 (Windows NT 10.0; Win64; x64) Safari/537.36", "Mozilla/5.0 prefix"],
  ])("flags %j", (ua, reason) => {
    expect(userAgentProblem(ua)).toContain(reason);
  });

  it.each([
    CHROME_UA,
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
    "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.6778.86 Mobile Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 14.5; rv:133.0) Gecko/20100101 Firefox/133.0",
    "Mozilla/5.0 (Linux; Android 10; CUBOT X30) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.6099.71 Mobile Safari/537.36",
  ])("accepts a normal browser", (ua) => {
    expect(userAgentProblem(ua)).toBeNull();
  });

  it("fires through assess only when a user agent was passed", () => {
    expect(fired({ userAgent: "  " }, "user-agent")?.evidence).toBe("(empty)");
    expect(fired({ userAgent: "curl/8.4.0" }, "user-agent")?.evidence).toBe(
      '"curl/8.4.0" (HTTP tool or script)',
    );
    expect(fired({}, "user-agent")).toBeUndefined();
    expect(fired({ userAgent: CHROME_UA }, "user-agent")).toBeUndefined();
  });
});
