import { DISPOSABLE_DOMAINS } from "./data/disposable-domains.js";
import { HOSTING_ASNS } from "./data/hosting-asns.js";
import { DEFAULT_MAX_SIGNUPS_PER_IP, DEFAULT_MIN_FILL_MS } from "./defaults.js";
import type { AssessOptions, SignupInput } from "./types.js";
import { domainSet, matchesDomain, parseAsn, parseEmail, type ParsedEmail } from "./util.js";

/** Everything a signal needs, computed once per assessment. */
export interface Context {
  input: SignupInput;
  /** Parsed email, or null when the address is malformed. */
  email: ParsedEmail | null;
  /** False when the domain is in `allowDomains`: email signals stay quiet. */
  checkEmail: boolean;
  disposableExtra: ReadonlySet<string>;
  deny: ReadonlySet<string>;
  hostingAsns: ReadonlyMap<number, string>;
  minFillMs: number;
  maxSignupsPerIp: number;
  now: () => number;
}

const registry = new Set<string>(DISPOSABLE_DOMAINS);

/** Add disposable domains for every later call in this process. Returns how many were new. */
export function addDisposableDomains(domains: readonly string[]): number {
  let added = 0;
  for (const d of domainSet(domains)) {
    if (!registry.has(d)) {
      registry.add(d);
      added++;
    }
  }
  return added;
}

/** True when the domain (or a parent domain) is a known disposable one. */
export function isDisposableDomain(domain: string, extra?: ReadonlySet<string>): boolean {
  const clean = domain.trim().toLowerCase().replace(/\.$/, "");
  return (
    matchesDomain(clean, registry) !== null || (!!extra && matchesDomain(clean, extra) !== null)
  );
}

function positive(value: number | undefined, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : fallback;
}

export function createContext(input: SignupInput, options: AssessOptions): Context {
  const email = parseEmail(input?.email);
  const allow = domainSet(options.allowDomains);
  const checkEmail = !(email && matchesDomain(email.domain, allow));

  let hostingAsns: ReadonlyMap<number, string> = HOSTING_ASNS;
  if (options.extraHostingAsns?.length) {
    const merged = new Map(HOSTING_ASNS);
    for (const raw of options.extraHostingAsns) {
      const asn = parseAsn(raw);
      if (!Number.isNaN(asn) && !merged.has(asn)) merged.set(asn, "custom list");
    }
    hostingAsns = merged;
  }

  return {
    input: input ?? ({ email: "" } as SignupInput),
    email,
    checkEmail,
    disposableExtra: domainSet(options.extraDisposableDomains),
    deny: domainSet(options.denyDomains),
    hostingAsns,
    minFillMs: positive(options.minFillMs, DEFAULT_MIN_FILL_MS),
    maxSignupsPerIp: positive(options.maxSignupsPerIp, DEFAULT_MAX_SIGNUPS_PER_IP),
    now: options.now ?? Date.now,
  };
}
