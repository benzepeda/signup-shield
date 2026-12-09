import { clip } from "../util.js";
import type { SignalCheck } from "./types.js";

/** A hidden field that only bots fill in. Any value is a hard rule. */
export const honeypot: SignalCheck = {
  id: "honeypot",
  check(ctx) {
    const value = ctx.input.honeypot;
    if (value === undefined || value === null || String(value).trim() === "") return null;
    return {
      description: "Hidden trap field was filled in",
      evidence: `"${clip(String(value), 20)}"`,
      hard: true,
    };
  },
};
