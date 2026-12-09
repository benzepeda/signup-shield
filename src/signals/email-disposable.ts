import { isDisposableDomain } from "../context.js";
import { maskEmail } from "../util.js";
import type { SignalCheck } from "./types.js";

/** The email belongs to a throw-away inbox service. */
export const emailDisposable: SignalCheck = {
  id: "email-disposable",
  check(ctx) {
    if (!ctx.email || !ctx.checkEmail) return null;
    if (!isDisposableDomain(ctx.email.domain, ctx.disposableExtra)) return null;
    return {
      description: "Email uses a disposable / temporary inbox domain",
      evidence: maskEmail(ctx.email),
    };
  },
};
