/**
 * signup-shield: score sign-ups for fake accounts and bots.
 * https://github.com/benzepeda/signup-shield (MIT)
 */
export { assess, assessAsync, levelFor } from "./assess.js";
export { addDisposableDomains, isDisposableDomain } from "./context.js";
export { checkEmailDomain } from "./signals/email-mx.js";
export { suggestDomain } from "./signals/email-typo.js";
export { phoneProblem } from "./signals/phone-invalid.js";
export { userAgentProblem } from "./signals/user-agent.js";
export { COUNTRIES, getCountryRule, type CountryPhoneRule } from "./countries/index.js";
export { DISPOSABLE_DOMAINS } from "./data/disposable-domains.js";
export { HOSTING_ASNS } from "./data/hosting-asns.js";
export {
  DEFAULT_MAX_SIGNUPS_PER_IP,
  DEFAULT_MIN_FILL_MS,
  DEFAULT_THRESHOLDS,
  DEFAULT_WEIGHTS,
  SIGNAL_IDS,
} from "./defaults.js";
export { VERSION } from "./version.js";
export type {
  AssessOptions,
  AssessResult,
  CheckEmailDomainOptions,
  MxCheckResult,
  MxRecord,
  MxResolver,
  RiskLevel,
  Signal,
  SignalId,
  SignupInput,
  Thresholds,
  Timestamp,
} from "./types.js";
