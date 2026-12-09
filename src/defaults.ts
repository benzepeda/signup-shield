import type { SignalId, Thresholds } from "./types.js";

/** Points each signal adds when it fires. Override any of them with `options.weights`. */
export const DEFAULT_WEIGHTS: Readonly<Record<SignalId, number>> = Object.freeze({
  "email-invalid": 40,
  "email-denylist": 100,
  "email-disposable": 40,
  "email-mx": 30,
  "email-random": 20,
  "email-typo": 10,
  "email-plus": 5,
  "name-junk": 25,
  "name-equals-email": 10,
  "company-junk": 15,
  "phone-invalid": 15,
  "country-mismatch": 20,
  "hosting-asn": 25,
  "user-agent": 15,
  "too-fast": 30,
  honeypot: 100,
  "ip-velocity": 25,
});

export const SIGNAL_IDS = Object.freeze(Object.keys(DEFAULT_WEIGHTS) as SignalId[]);

export const DEFAULT_THRESHOLDS: Readonly<Thresholds> = Object.freeze({ medium: 30, high: 60 });

export const DEFAULT_MIN_FILL_MS = 3000;
export const DEFAULT_MAX_SIGNUPS_PER_IP = 3;

/** Anything faster than this is treated as automation regardless of weights. */
export const HARD_MIN_FILL_MS = 1000;
