import { HOSTING_ORG_KEYWORDS } from "../data/hosting-asns.js";
import { clip, fold, parseAsn } from "../util.js";
import type { SignalCheck } from "./types.js";

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const ORG_RE = new RegExp(
  `(?:^|[^a-z0-9])(${HOSTING_ORG_KEYWORDS.map(escape).join("|")})(?![a-z0-9])`,
  "i",
);

/** The IP belongs to a cloud, hosting, VPN or proxy network, not a home or mobile ISP. */
export const hostingAsn: SignalCheck = {
  id: "hosting-asn",
  check(ctx) {
    const asn = parseAsn(ctx.input.asn);
    const name = Number.isNaN(asn) ? undefined : ctx.hostingAsns.get(asn);
    if (name) {
      return {
        description: "IP belongs to a cloud, hosting or VPN network",
        evidence: `AS${asn} (${name})`,
      };
    }
    const org = ctx.input.ipOrg;
    const match = typeof org === "string" ? ORG_RE.exec(fold(org)) : null;
    if (!match || typeof org !== "string") return null;
    return {
      description: "IP belongs to a cloud, hosting or VPN network",
      evidence: `org "${clip(org, 40)}" (matched "${match[1]}")`,
    };
  },
};
