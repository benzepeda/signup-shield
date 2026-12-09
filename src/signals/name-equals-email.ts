import { clip, fold } from "../util.js";
import type { SignalCheck } from "./types.js";

const compact = (s: string) => fold(s).replace(/[^\p{L}\p{N}]/gu, "");

/**
 * The name field holds exactly the part before "@" ("jsmith84" / jsmith84@...).
 * Only single-word names count: "Juan Pérez" with juanperez@... is normal and does not fire.
 */
export const nameEqualsEmail: SignalCheck = {
  id: "name-equals-email",
  check(ctx) {
    const name = ctx.input.name?.trim();
    if (!name || !ctx.email || /\s/.test(name)) return null;
    const a = compact(name);
    if (a.length < 3 || a !== compact(ctx.email.base)) return null;
    return {
      description: "Name is just the email's local part",
      evidence: `"${clip(name, 30)}"`,
    };
  },
};
