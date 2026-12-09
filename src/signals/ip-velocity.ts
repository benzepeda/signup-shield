import type { SignalCheck } from "./types.js";

/** Too many recent sign-ups from the same IP (your app keeps the counter). */
export const ipVelocity: SignalCheck = {
  id: "ip-velocity",
  check(ctx) {
    const count = ctx.input.recentSignupsFromIp;
    if (typeof count !== "number" || !Number.isFinite(count) || count <= ctx.maxSignupsPerIp)
      return null;
    return {
      description: "Many recent sign-ups from the same IP",
      evidence: `${count} recent sign-ups (limit ${ctx.maxSignupsPerIp})`,
    };
  },
};
