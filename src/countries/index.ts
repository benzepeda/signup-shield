/**
 * Phone numbering rules per country: calling code, valid lengths of the
 * national significant number (without trunk prefix) and the trunk prefix used
 * when dialling nationally. Compiled for this project (MIT) from the public ITU-T
 * E.164 assignments and national numbering plans. Lengths are intentionally a
 * little permissive: the goal is to catch impossible numbers, not to validate
 * every number range. To add a country, see CONTRIBUTING.md.
 */
import type { CountryPhoneRule } from "./types.js";
import { US } from "./us.js";
import { CA } from "./ca.js";
import { MX } from "./mx.js";
import { GT } from "./gt.js";
import { SV } from "./sv.js";
import { HN } from "./hn.js";
import { NI } from "./ni.js";
import { CR } from "./cr.js";
import { PA } from "./pa.js";
import { CU } from "./cu.js";
import { DO } from "./do.js";
import { PR } from "./pr.js";
import { CO } from "./co.js";
import { VE } from "./ve.js";
import { EC } from "./ec.js";
import { PE } from "./pe.js";
import { BO } from "./bo.js";
import { CL } from "./cl.js";
import { AR } from "./ar.js";
import { UY } from "./uy.js";
import { PY } from "./py.js";
import { BR } from "./br.js";
import { ES } from "./es.js";
import { PT } from "./pt.js";
import { FR } from "./fr.js";
import { DE } from "./de.js";
import { IT } from "./it.js";
import { GB } from "./gb.js";
import { IE } from "./ie.js";
import { NL } from "./nl.js";
import { BE } from "./be.js";
import { CH } from "./ch.js";
import { AT } from "./at.js";
import { PL } from "./pl.js";
import { SE } from "./se.js";
import { NO } from "./no.js";
import { DK } from "./dk.js";
import { GR } from "./gr.js";
import { RO } from "./ro.js";
import { UA } from "./ua.js";
import { TR } from "./tr.js";
import { NG } from "./ng.js";
import { KE } from "./ke.js";
import { ZA } from "./za.js";
import { EG } from "./eg.js";
import { MA } from "./ma.js";
import { DZ } from "./dz.js";
import { GH } from "./gh.js";
import { ET } from "./et.js";
import { SN } from "./sn.js";
import { TZ } from "./tz.js";
import { CI } from "./ci.js";
import { CN } from "./cn.js";
import { JP } from "./jp.js";
import { KR } from "./kr.js";
import { IN } from "./in.js";
import { ID } from "./id.js";
import { PH } from "./ph.js";
import { VN } from "./vn.js";
import { TH } from "./th.js";
import { MY } from "./my.js";
import { SG } from "./sg.js";
import { PK } from "./pk.js";
import { BD } from "./bd.js";
import { SA } from "./sa.js";
import { AE } from "./ae.js";
import { IL } from "./il.js";
import { AU } from "./au.js";
import { NZ } from "./nz.js";

export type { CountryPhoneRule } from "./types.js";

export const COUNTRIES: ReadonlyMap<string, CountryPhoneRule> = new Map(
  [
    US,
    CA,
    MX,
    GT,
    SV,
    HN,
    NI,
    CR,
    PA,
    CU,
    DO,
    PR,
    CO,
    VE,
    EC,
    PE,
    BO,
    CL,
    AR,
    UY,
    PY,
    BR,
    ES,
    PT,
    FR,
    DE,
    IT,
    GB,
    IE,
    NL,
    BE,
    CH,
    AT,
    PL,
    SE,
    NO,
    DK,
    GR,
    RO,
    UA,
    TR,
    NG,
    KE,
    ZA,
    EG,
    MA,
    DZ,
    GH,
    ET,
    SN,
    TZ,
    CI,
    CN,
    JP,
    KR,
    IN,
    ID,
    PH,
    VN,
    TH,
    MY,
    SG,
    PK,
    BD,
    SA,
    AE,
    IL,
    AU,
    NZ,
  ].map((rule) => [rule.code, rule]),
);

/** Rule for an ISO-2 country code (any case), or undefined when not covered yet. */
export function getCountryRule(code: string | undefined): CountryPhoneRule | undefined {
  return code ? COUNTRIES.get(code.trim().toUpperCase()) : undefined;
}
