import { HARD_MIN_FILL_MS } from "../defaults.js";
import { toMillis } from "../util.js";
import type { SignalCheck } from "./types.js";

const secs = (ms: number) => `${(ms / 1000).toFixed(1)} s`;

/** The form was submitted faster than a person can fill it. Under 1 s is a hard rule. */
export const tooFast: SignalCheck = {
  id: "too-fast",
  check(ctx) {
    const start = toMillis(ctx.input.formStartedAt);
    if (Number.isNaN(start)) return null;
    const end = ctx.input.submittedAt === undefined ? ctx.now() : toMillis(ctx.input.submittedAt);
    if (Number.isNaN(end)) return null;
    const elapsed = end - start;
    if (elapsed < 0) {
      return {
        description: "Form timing is impossible (sent before it started)",
        evidence: secs(elapsed),
      };
    }
    if (elapsed >= ctx.minFillMs) return null;
    const hard = elapsed < HARD_MIN_FILL_MS;
    return {
      description: hard
        ? "Form submitted in under one second"
        : "Form submitted faster than a person types",
      evidence: `filled in ${secs(elapsed)} (minimum ${secs(ctx.minFillMs)})`,
      hard,
    };
  },
};
