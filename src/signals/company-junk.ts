import { JUNK_COMPANY_VALUES, JUNK_NAME_WORDS } from "../data/junk-words.js";
import { clip, fold } from "../util.js";
import { junkReason } from "./junk.js";
import type { SignalCheck } from "./types.js";

const VALUES: ReadonlySet<string> = new Set(JUNK_COMPANY_VALUES);
const WORDS: ReadonlySet<string> = new Set(JUNK_NAME_WORDS.filter((w) => w !== "admin"));

/** "Company", "test", "n/a", "asdf", a single letter... */
export const companyJunk: SignalCheck = {
  id: "company-junk",
  check(ctx) {
    const company = ctx.input.company;
    if (typeof company !== "string" || !company.trim()) return null;
    const normal = fold(company)
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
    const reason = VALUES.has(normal)
      ? "generic placeholder"
      : junkReason(company, { words: WORDS, digits: false, urls: false });
    if (!reason) return null;
    return {
      description: "Company name is generic or junk",
      evidence: `"${clip(company, 40)}" (${reason})`,
    };
  },
};
