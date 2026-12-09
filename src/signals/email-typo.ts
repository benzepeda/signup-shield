import { TYPO_DOMAINS, TYPO_TLDS } from "../data/typo-domains.js";
import { maskEmail } from "../util.js";
import type { SignalCheck } from "./types.js";

/** Suggest the domain the user probably meant, or null. */
export function suggestDomain(domain: string): string | null {
  const direct = TYPO_DOMAINS.get(domain);
  if (direct) return direct;
  const dot = domain.lastIndexOf(".");
  const tld = TYPO_TLDS.get(domain.slice(dot + 1));
  return tld ? `${domain.slice(0, dot)}.${tld}` : null;
}

/** A misspelled big provider ("gmial.com") or ".com" ending ("example.con"). */
export const emailTypo: SignalCheck = {
  id: "email-typo",
  check(ctx) {
    if (!ctx.email || !ctx.checkEmail) return null;
    const fix = suggestDomain(ctx.email.domain);
    if (!fix) return null;
    return {
      description: "Email domain looks like a typo of a common domain",
      evidence: `${maskEmail(ctx.email)} (did you mean ${fix}?)`,
    };
  },
};
