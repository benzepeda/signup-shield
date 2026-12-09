import { createContext, type Context } from "./context.js";
import { DEFAULT_THRESHOLDS, DEFAULT_WEIGHTS } from "./defaults.js";
import { checkEmailDomain, mxFinding } from "./signals/email-mx.js";
import { SYNC_CHECKS } from "./signals/index.js";
import type {
  AssessOptions,
  AssessResult,
  RiskLevel,
  Signal,
  SignalId,
  SignupInput,
  Thresholds,
} from "./types.js";
import { VERSION } from "./version.js";

interface Collected {
  signals: Signal[];
  hard: boolean;
}

function weightOf(id: SignalId, options: AssessOptions): number {
  const custom = options.weights?.[id];
  const w = typeof custom === "number" && Number.isFinite(custom) ? custom : DEFAULT_WEIGHTS[id];
  return Math.max(0, Math.min(100, Math.round(w)));
}

function resolveThresholds(options: AssessOptions): Thresholds {
  const pick = (v: number | undefined, d: number) =>
    typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : d;
  const medium = pick(options.thresholds?.medium, DEFAULT_THRESHOLDS.medium);
  const high = pick(options.thresholds?.high, DEFAULT_THRESHOLDS.high);
  return { medium: Math.min(medium, high), high };
}

/** Map a score to a level with the given (or default) thresholds. */
export function levelFor(score: number, thresholds: Partial<Thresholds> = {}): RiskLevel {
  const t = resolveThresholds({ thresholds });
  if (score >= t.high) return "high";
  if (score >= t.medium) return "medium";
  return "low";
}

function runSync(ctx: Context, options: AssessOptions, disabled: ReadonlySet<SignalId>): Collected {
  const out: Collected = { signals: [], hard: false };
  for (const check of SYNC_CHECKS) {
    if (disabled.has(check.id)) continue;
    const finding = check.check(ctx);
    if (!finding) continue;
    if (finding.hard) out.hard = true;
    out.signals.push({
      id: check.id,
      weight: weightOf(check.id, options),
      description: finding.description,
      evidence: finding.evidence,
    });
  }
  return out;
}

function finish(collected: Collected, options: AssessOptions): AssessResult {
  const signals = [...collected.signals].sort((a, b) => b.weight - a.weight);
  const sum = signals.reduce((total, s) => total + s.weight, 0);
  const score = collected.hard ? 100 : Math.min(100, sum);
  const thresholds = resolveThresholds(options);
  const level: RiskLevel = collected.hard ? "high" : levelFor(score, thresholds);
  return { score, level, signals, version: VERSION };
}

/**
 * Score a sign-up. Synchronous, no network: everything except the MX lookup.
 *
 * Score = sum of the weights of the signals that fired, capped at 100.
 * Hard rules: a filled honeypot or a form sent in under 1 second give 100 / "high".
 */
export function assess(input: SignupInput, options: AssessOptions = {}): AssessResult {
  const ctx = createContext(input, options);
  const disabled = new Set(options.disable ?? []);
  return finish(runSync(ctx, options, disabled), options);
}

/**
 * Same as `assess`, plus an MX lookup of the email domain (`email-mx`).
 * When DNS is not available (browsers) or fails, `email-mx` is reported with
 * weight 0 and says the check was skipped. Never rejects.
 */
export async function assessAsync(
  input: SignupInput,
  options: AssessOptions = {},
): Promise<AssessResult> {
  const ctx = createContext(input, options);
  const disabled = new Set(options.disable ?? []);
  const collected = runSync(ctx, options, disabled);

  if (!disabled.has("email-mx") && ctx.email && ctx.checkEmail) {
    const lookup = options.mxLookup ?? ((email: string) => checkEmailDomain(email, options.mx));
    const result = await lookup(input.email).catch((error: unknown) => ({
      hasMx: null,
      reason: `lookup failed: ${String((error as Error)?.message ?? error).slice(0, 40)}`,
    }));
    const finding = mxFinding(result, ctx.email);
    if (finding) {
      collected.signals.push({
        id: "email-mx",
        weight: finding.skipped ? 0 : weightOf("email-mx", options),
        description: finding.description,
        evidence: finding.evidence,
      });
    }
  }
  return finish(collected, options);
}
