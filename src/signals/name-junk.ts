import { JUNK_NAME_WORDS } from "../data/junk-words.js";
import { clip } from "../util.js";
import { junkReason } from "./junk.js";
import type { SignalCheck } from "./types.js";

const WORDS: ReadonlySet<string> = new Set(JUNK_NAME_WORDS);

/** Test or keyboard-mash names: "test", "asdf", "aaa", "123", "x", URLs. */
export const nameJunk: SignalCheck = {
  id: "name-junk",
  check(ctx) {
    const name = ctx.input.name;
    if (typeof name !== "string") return null;
    const reason = junkReason(name, { words: WORDS, digits: true, urls: true });
    if (!reason) return null;
    return {
      description: "Name looks like a test or junk value",
      evidence: `"${clip(name, 40)}" (${reason})`,
    };
  },
};
