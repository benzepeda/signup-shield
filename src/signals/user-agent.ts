import { clip } from "../util.js";
import type { SignalCheck } from "./types.js";

const TOOL_RE =
  /\b(curl|wget|python-requests|python-urllib|aiohttp|httpx|go-http-client|java\/|libwww-perl|okhttp\/[0-2]\.|node-fetch|axios|undici|postmanruntime|insomnia|httpie|scrapy|guzzlehttp|ruby|apache-httpclient)\b/i;
const HEADLESS_RE =
  /(headlesschrome|headless|phantomjs|slimerjs|selenium|webdriver|puppeteer|playwright|electron\/.*\bcypress)/i;
/** "SomethingBot/1.0" or a standalone "bot" word; not phone brands that merely end in "bot". */
const CRAWLER_RE = /(bot|crawler|spider)\/|\b(bot|crawler|spider)\b/i;

/** Why a user agent looks wrong, or null. */
export function userAgentProblem(ua: string): string | null {
  const value = ua.trim();
  if (!value) return "empty";
  if (HEADLESS_RE.test(value)) return "headless or automated browser";
  if (TOOL_RE.test(value)) return "HTTP tool or script";
  if (CRAWLER_RE.test(value)) return "crawler";
  if (value.length < 20) return "too short for a browser";
  if (/windows nt/i.test(value) && /(iphone|ipad|android)/i.test(value))
    return "claims two operating systems";
  if (/(iphone|ipad)/i.test(value) && /android/i.test(value)) return "claims two operating systems";
  if (/msie [2-8]\./i.test(value)) return "obsolete browser";
  if (/(chrome|firefox|safari|edg)\//i.test(value) && !/^mozilla\/5\.0/i.test(value)) {
    return "browser name without the standard Mozilla/5.0 prefix";
  }
  return null;
}

/** Empty, scripted (curl, python-requests...), headless or self-contradicting user agent. */
export const userAgent: SignalCheck = {
  id: "user-agent",
  check(ctx) {
    const ua = ctx.input.userAgent;
    if (typeof ua !== "string") return null;
    const problem = userAgentProblem(ua);
    if (!problem) return null;
    return {
      description: "User agent is missing, scripted or inconsistent",
      evidence: ua.trim() ? `"${clip(ua, 50)}" (${problem})` : "(empty)",
    };
  },
};
