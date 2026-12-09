import { clip } from "../util.js";
import type { SignalCheck } from "./types.js";

/** The email is missing or cannot be a real address. */
export const emailInvalid: SignalCheck = {
  id: "email-invalid",
  check(ctx) {
    if (ctx.email) return null;
    const raw = typeof ctx.input.email === "string" ? ctx.input.email : "";
    const shown = raw.includes("@") ? `***${raw.slice(raw.lastIndexOf("@"))}` : raw;
    return {
      description: "Email address is missing or malformed",
      evidence: raw.trim() ? clip(shown, 40) : "(empty)",
    };
  },
};
