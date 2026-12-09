/** Small helpers shared by the signals. No runtime dependencies, no I/O. */

export interface ParsedEmail {
  /** Local part as typed, lower-cased. */
  local: string;
  /** Local part without a "+tag". */
  base: string;
  /** The "+tag" (without "+") or "" when there is none. */
  tag: string;
  /** Domain, lower-cased, without a trailing dot. */
  domain: string;
}

const LOCAL_RE = /^[^\s@"(),:;<>[\]\\]+$/;
const DOMAIN_RE = /^(?=.{3,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;

/** Light syntax check; returns null when the address cannot possibly be valid. */
export function parseEmail(raw: unknown): ParsedEmail | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim();
  const at = email.lastIndexOf("@");
  if (at <= 0 || at === email.length - 1) return null;
  const local = email.slice(0, at).toLowerCase();
  const domain = email
    .slice(at + 1)
    .toLowerCase()
    .replace(/\.$/, "");
  if (local.length > 64 || !LOCAL_RE.test(local)) return null;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return null;
  if (!DOMAIN_RE.test(domain)) return null;
  const plus = local.indexOf("+");
  const base = plus === -1 ? local : local.slice(0, plus);
  const tag = plus === -1 ? "" : local.slice(plus + 1);
  return { local, base, tag, domain };
}

/** "jane.doe@example.com" -> "j***@example.com". Never prints the full address. */
export function maskEmail(email: ParsedEmail): string {
  return `${email.local.charAt(0)}***@${email.domain}`;
}

/** Shorten a value for evidence so results stay small and log-safe. */
export function clip(value: string, max = 60): string {
  const flat = value.replace(/[\r\n\t]+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
}

/** Lower-case and remove accents: "José Ñúñez" -> "jose nunez". */
export function fold(value: string): string {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
}

/** Normalise a list of domains for lookups. */
export function domainSet(domains: readonly string[] | undefined): Set<string> {
  const set = new Set<string>();
  for (const d of domains ?? []) {
    const clean = String(d).trim().toLowerCase().replace(/^@/, "").replace(/\.$/, "");
    if (clean) set.add(clean);
  }
  return set;
}

/** True when `domain` or one of its parent domains is in `set`. */
export function matchesDomain(domain: string, set: ReadonlySet<string>): string | null {
  if (set.size === 0) return null;
  let current = domain;
  for (;;) {
    if (set.has(current)) return current;
    const dot = current.indexOf(".");
    if (dot === -1) return null;
    current = current.slice(dot + 1);
  }
}

/** Shannon entropy in bits per character. */
export function entropy(value: string): number {
  if (!value) return 0;
  const counts = new Map<string, number>();
  for (const ch of value) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  let bits = 0;
  const len = [...value].length;
  for (const n of counts.values()) {
    const p = n / len;
    bits -= p * Math.log2(p);
  }
  return bits;
}

/** Milliseconds from a number or Date; NaN when unusable. */
export function toMillis(value: unknown): number {
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;
  return Number.NaN;
}

/** "AS16509", "as16509", 16509 -> 16509; NaN when unusable. */
export function parseAsn(value: unknown): number {
  if (typeof value === "number") return Number.isInteger(value) && value > 0 ? value : Number.NaN;
  if (typeof value !== "string") return Number.NaN;
  const match = /^\s*(?:as)?\s*(\d{1,10})\s*$/i.exec(value);
  return match ? Number(match[1]) : Number.NaN;
}
