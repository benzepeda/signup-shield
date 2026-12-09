import { clip, maskEmail } from "../util.js";
import type { SignalCheck } from "./types.js";

/** "name+anything@domain": legitimate, but also an easy way to create many accounts. */
export const emailPlus: SignalCheck = {
  id: "email-plus",
  check(ctx) {
    if (!ctx.email || !ctx.checkEmail || !ctx.email.local.includes("+")) return null;
    return {
      description: "Email uses a +alias, which makes repeat sign-ups trivial",
      evidence: `${maskEmail(ctx.email)} (tag "+${clip(ctx.email.tag, 12)}")`,
    };
  },
};
