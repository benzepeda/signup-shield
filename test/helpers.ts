import { assess } from "../src/index.js";
import type { AssessOptions, AssessResult, SignalId, SignupInput } from "../src/index.js";

export const CHROME_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.6778.86 Safari/537.36";

/**
 * Build an address at a non-example domain at run time. The repository keeps
 * literal addresses on example.com/.org/.net only; signals that depend on the
 * domain (disposable, typo) need the real domain names.
 */
export const at = (local: string, domain: string): string => `${local}@${domain}`;

export function run(input: Partial<SignupInput>, options?: AssessOptions): AssessResult {
  return assess({ email: "ana.garcia@example.com", ...input }, options);
}

export function fired(input: Partial<SignupInput>, id: SignalId, options?: AssessOptions) {
  return run(input, options).signals.find((s) => s.id === id);
}
