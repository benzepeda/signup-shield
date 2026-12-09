import { maskEmail, matchesDomain } from "../util.js";
import type { SignalCheck } from "./types.js";

/** The email domain is on the caller's own deny list (`options.denyDomains`). */
export const emailDenylist: SignalCheck = {
  id: "email-denylist",
  check(ctx) {
    if (!ctx.email || !ctx.checkEmail) return null;
    const hit = matchesDomain(ctx.email.domain, ctx.deny);
    if (!hit) return null;
    return {
      description: "Email domain is on your deny list",
      evidence: `${maskEmail(ctx.email)} (rule: ${hit})`,
    };
  },
};
