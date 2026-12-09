import { companyJunk } from "./company-junk.js";
import { countryMismatch } from "./country-mismatch.js";
import { emailDenylist } from "./email-denylist.js";
import { emailDisposable } from "./email-disposable.js";
import { emailInvalid } from "./email-invalid.js";
import { emailPlus } from "./email-plus.js";
import { emailRandom } from "./email-random.js";
import { emailTypo } from "./email-typo.js";
import { honeypot } from "./honeypot.js";
import { hostingAsn } from "./hosting-asn.js";
import { ipVelocity } from "./ip-velocity.js";
import { nameEqualsEmail } from "./name-equals-email.js";
import { nameJunk } from "./name-junk.js";
import { phoneInvalid } from "./phone-invalid.js";
import { tooFast } from "./too-fast.js";
import type { SignalCheck } from "./types.js";
import { userAgent } from "./user-agent.js";

/** Every synchronous check, in evaluation order. (email-mx is async, see email-mx.ts.) */
export const SYNC_CHECKS: readonly SignalCheck[] = [
  honeypot,
  tooFast,
  emailInvalid,
  emailDenylist,
  emailDisposable,
  emailRandom,
  emailTypo,
  emailPlus,
  nameJunk,
  nameEqualsEmail,
  companyJunk,
  phoneInvalid,
  countryMismatch,
  hostingAsn,
  userAgent,
  ipVelocity,
];
