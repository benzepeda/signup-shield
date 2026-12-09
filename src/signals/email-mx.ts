import type { CheckEmailDomainOptions, MxCheckResult, MxRecord, MxResolver } from "../types.js";
import { clip, maskEmail, parseEmail, type ParsedEmail } from "../util.js";
import type { Finding } from "./types.js";

/** Providers that always accept mail: no need to ask DNS about them. */
const KNOWN_MAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "msn.com",
  "yahoo.com",
  "ymail.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "gmx.com",
  "gmx.de",
  "web.de",
  "mail.ru",
  "yandex.ru",
  "qq.com",
  "163.com",
  "naver.com",
  "zoho.com",
]);

const NOT_FOUND = new Set(["ENOTFOUND", "ENODATA", "NotFound", "NXDOMAIN"]);
const DEFAULT_TIMEOUT_MS = 3000;

interface DenoLike {
  resolveDns?: (
    name: string,
    type: "MX",
  ) => Promise<Array<{ preference: number; exchange: string }>>;
}

/** The runtime's MX resolver: Deno, then node:dns (Node, Bun). Null in browsers. */
async function runtimeResolver(): Promise<MxResolver | null> {
  const deno = (globalThis as { Deno?: DenoLike }).Deno;
  if (deno?.resolveDns) {
    const resolveDns = deno.resolveDns.bind(deno);
    return async (domain) =>
      (await resolveDns(domain, "MX")).map((r) => ({
        exchange: r.exchange,
        priority: r.preference,
      }));
  }
  try {
    const dns = await import("node:dns");
    if (typeof dns.promises?.resolveMx !== "function") return null;
    return (domain) => dns.promises.resolveMx(domain);
  } catch {
    return null;
  }
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | "timeout"> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<"timeout">((resolve) => {
    timer = setTimeout(() => resolve("timeout"), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

/**
 * Does the email's domain accept mail? Looks up MX records.
 * - `hasMx: true`  the domain has a usable MX record (or is a well-known provider).
 * - `hasMx: false` the domain does not exist, has no MX, or publishes a null MX (RFC 7505).
 * - `hasMx: null`  could not tell (no DNS in this runtime, timeout, resolver error).
 * Never throws.
 */
export async function checkEmailDomain(
  email: string,
  options: CheckEmailDomainOptions = {},
): Promise<MxCheckResult> {
  const parsed = parseEmail(email);
  if (!parsed) return { hasMx: false, reason: "invalid email address" };
  if (KNOWN_MAIL_DOMAINS.has(parsed.domain)) {
    return { hasMx: true, reason: "well-known mail provider" };
  }
  const resolve = options.resolveMx ?? (await runtimeResolver());
  if (!resolve) return { hasMx: null, reason: "DNS lookups are not available in this runtime" };

  try {
    const records: MxRecord[] | "timeout" = await withTimeout(
      Promise.resolve().then(() => resolve(parsed.domain)),
      options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
    );
    if (records === "timeout") return { hasMx: null, reason: "DNS lookup timed out" };
    const usable = records.filter((r) => r.exchange && r.exchange !== ".");
    if (usable.length > 0) return { hasMx: true };
    return {
      hasMx: false,
      reason: records.length > 0 ? "domain publishes a null MX (RFC 7505)" : "no MX records",
    };
  } catch (error) {
    const err = error as { code?: unknown; name?: unknown };
    const code = String(err?.code ?? err?.name ?? "");
    if (NOT_FOUND.has(code)) {
      return {
        hasMx: false,
        reason: code === "ENODATA" ? "no MX records" : "domain does not exist",
      };
    }
    return { hasMx: null, reason: `DNS lookup failed${code ? ` (${clip(code, 20)})` : ""}` };
  }
}

/** Turn an MX check result into a finding. `skipped` findings carry weight 0. */
export function mxFinding(
  result: MxCheckResult,
  email: ParsedEmail,
): (Finding & { skipped: boolean }) | null {
  if (result.hasMx === true) return null;
  if (result.hasMx === null) {
    return {
      description: "MX check skipped: the email domain could not be checked",
      evidence: `${email.domain} (${result.reason ?? "unknown reason"})`,
      skipped: true,
    };
  }
  return {
    description: "Email domain cannot receive mail (no MX records)",
    evidence: `${maskEmail(email)} (${result.reason ?? "no MX records"})`,
    skipped: false,
  };
}
