import type { Context } from "../context.js";
import type { SignalId } from "../types.js";

/** What a check reports when it fires. */
export interface Finding {
  description: string;
  evidence: string;
  /** Hard rule: forces score 100 and level "high" whatever the weights. */
  hard?: boolean;
}

/** A synchronous check. One per file in this folder. */
export interface SignalCheck {
  id: SignalId;
  check(ctx: Context): Finding | null;
}
