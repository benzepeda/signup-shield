import { getCountryRule, type CountryPhoneRule } from "../countries/index.js";
import type { SignalCheck } from "./types.js";

const describe = (r: CountryPhoneRule) => {
  const [min, max] = [Math.min(...r.lengths), Math.max(...r.lengths)];
  return min === max ? `${min} digits` : `${min}-${max} digits`;
};

function lengthOk(rule: CountryPhoneRule, nsn: string): boolean {
  if (rule.lengths.includes(nsn.length)) return true;
  const t = rule.trunkPrefix;
  return !!t && nsn.startsWith(t) && rule.lengths.includes(nsn.length - t.length);
}

/** Why a phone number is impossible, or null when it is plausible. */
export function phoneProblem(phone: string, country?: string): string | null {
  const raw = phone.trim().replace(/\s*(?:ext\.?|x|#)\s*\d{1,6}$/i, "");
  if (!raw) return null;
  if (/[^\d\s+().\-/]/.test(raw)) return "contains letters or symbols";
  const intl = raw.startsWith("+") || raw.startsWith("00");
  let digits = raw.replace(/\D/g, "");
  if (raw.startsWith("00")) digits = digits.slice(2);
  if (digits.length < 6 || digits.length > 15) return `${digits.length} digits`;
  if (/^(\d)\1+$/.test(digits)) return "all the same digit";
  if ("01234567890123456789".includes(digits) || "98765432109876543210".includes(digits)) {
    return "sequential digits";
  }
  const rule = getCountryRule(country);
  if (!rule) return null;
  const cc = rule.callingCode;
  if (intl) {
    if (!digits.startsWith(cc)) return `not a ${rule.name} number (expected +${cc})`;
    const nsn = digits.slice(cc.length);
    return lengthOk(rule, nsn)
      ? null
      : `${nsn.length} digits after +${cc}, ${rule.name} uses ${describe(rule)}`;
  }
  if (lengthOk(rule, digits)) return null;
  if (digits.startsWith(cc) && lengthOk(rule, digits.slice(cc.length))) return null;
  return `${digits.length} digits, ${rule.name} uses ${describe(rule)}`;
}

/** Keep the first 4 and last 2 digits: "+503 7***-**89". */
export function maskPhone(phone: string): string {
  const total = (phone.match(/\d/g) ?? []).length;
  let seen = 0;
  return phone
    .trim()
    .slice(0, 32)
    .replace(/\d/g, (d) => {
      seen++;
      return seen <= 4 || seen > total - 2 ? d : "*";
    });
}

/** Phone with an impossible length or calling code for the declared country. */
export const phoneInvalid: SignalCheck = {
  id: "phone-invalid",
  check(ctx) {
    const phone = ctx.input.phone;
    if (typeof phone !== "string") return null;
    const problem = phoneProblem(phone, ctx.input.country);
    if (!problem) return null;
    return {
      description: "Phone number is not possible for the declared country",
      evidence: `${maskPhone(phone)} (${problem})`,
    };
  },
};
