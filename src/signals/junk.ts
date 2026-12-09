import { KEYBOARD_ROWS } from "../data/junk-words.js";
import { fold } from "../util.js";

const URL_RE =
  /(?:https?:\/\/|www\.|\.(?:com|net|org|ru|xyz|top|io|info|biz|online|site|click|link|shop)\b)/i;
/** Scripts where one character is a whole syllable or word: the single-letter rule does not apply. */
const LOGOGRAPHIC_RE = /[\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}\p{sc=Hangul}\p{sc=Yi}]/u;

const KEY_RUNS: ReadonlySet<string> = (() => {
  const runs = new Set<string>();
  for (const row of KEYBOARD_ROWS) {
    for (const line of [row, [...row].reverse().join("")]) {
      for (let i = 0; i + 5 <= line.length; i++) runs.add(line.slice(i, i + 5));
    }
  }
  return runs;
})();

export interface JunkRules {
  /** Placeholder words, compared against whole words. */
  words: ReadonlySet<string>;
  /** Treat 3+ digits as junk (names) or allow them (companies like "3M"). */
  digits: boolean;
  /** Treat URLs as junk (names) or allow them (companies like "Booking.com"). */
  urls: boolean;
}

function hasKeyboardRun(compact: string): boolean {
  for (let i = 0; i + 5 <= compact.length; i++) {
    if (KEY_RUNS.has(compact.slice(i, i + 5))) return true;
  }
  return false;
}

/** Why a free-text name looks like junk, or null. Shared by name-junk and company-junk. */
export function junkReason(value: string, rules: JunkRules): string | null {
  const folded = fold(value).trim();
  if (!folded) return null;
  if (rules.urls && (URL_RE.test(folded) || folded.includes("@"))) return "contains a URL or email";
  const letters = folded.match(/\p{L}/gu) ?? [];
  const digits = folded.match(/\p{N}/gu) ?? [];
  if (letters.length === 0) return digits.length > 0 ? "only digits" : "no letters";
  if (letters.length === 1 && digits.length === 0 && !LOGOGRAPHIC_RE.test(folded)) {
    return "a single letter";
  }
  if (rules.digits && digits.length >= 3) return "contains a number";
  if (/(\p{L})\1\1/u.test(folded)) return "same letter 3+ times in a row";
  const tokens = folded.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const word = tokens.find((t) => rules.words.has(t));
  if (word) return `placeholder word "${word}"`;
  if (hasKeyboardRun(folded.replace(/[^\p{L}\p{N}]+/gu, ""))) return "keyboard sequence";
  return null;
}
