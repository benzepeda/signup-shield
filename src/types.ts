/** Every signal this library can raise. */
export type SignalId =
  | "email-invalid"
  | "email-denylist"
  | "email-disposable"
  | "email-mx"
  | "email-random"
  | "email-typo"
  | "email-plus"
  | "name-junk"
  | "name-equals-email"
  | "company-junk"
  | "phone-invalid"
  | "country-mismatch"
  | "hosting-asn"
  | "user-agent"
  | "too-fast"
  | "honeypot"
  | "ip-velocity";

export type RiskLevel = "low" | "medium" | "high";

/** A timestamp in milliseconds since the epoch, or a Date. */
export type Timestamp = number | Date;

/** What you know about the sign-up. Everything except `email` is optional: pass what you have. */
export interface SignupInput {
  email: string;
  /** Full name, or whatever your form calls the person's name. */
  name?: string;
  company?: string;
  phone?: string;
  /** Country the user declared, ISO 3166-1 alpha-2 (e.g. "MX"). */
  country?: string;
  /** Client IP address. Only used as evidence; nothing is looked up. */
  ip?: string;
  /** Country of the IP, ISO-2, if you already resolve it yourself. */
  ipCountry?: string;
  /** Autonomous system number of the IP (16509 or "AS16509"), if you have it. */
  asn?: number | string;
  /** Organisation that owns the IP, if you have it (e.g. "DigitalOcean, LLC"). */
  ipOrg?: string;
  userAgent?: string;
  /** When the form was rendered / first touched. */
  formStartedAt?: Timestamp;
  /** When the form was submitted. Defaults to "now". */
  submittedAt?: Timestamp;
  /** Value of a hidden trap field that humans never see. */
  honeypot?: string;
  /** How many sign-ups your app has recently seen from this IP (you keep the counter). */
  recentSignupsFromIp?: number;
}

export interface Signal {
  id: SignalId;
  /** Points this signal added to the score. */
  weight: number;
  /** One line, in English. */
  description: string;
  /** The data that triggered it, trimmed and masked (emails show as "j***@example.com"). */
  evidence: string;
}

export interface AssessResult {
  /** 0 (clean) to 100 (almost certainly fake). */
  score: number;
  level: RiskLevel;
  /** Signals that fired, heaviest first. */
  signals: Signal[];
  /** Version of signup-shield that produced this result. */
  version: string;
}

export interface Thresholds {
  /** Score at or above which the level is "medium". */
  medium: number;
  /** Score at or above which the level is "high". */
  high: number;
}

export interface MxCheckResult {
  /** true: the domain accepts mail. false: it does not. null: it could not be checked. */
  hasMx: boolean | null;
  reason?: string;
}

export interface MxRecord {
  exchange: string;
  priority: number;
}

/** Custom MX resolver (e.g. DNS over HTTPS). Must reject with `code: "ENOTFOUND" | "ENODATA"` for missing records. */
export type MxResolver = (domain: string) => Promise<MxRecord[]>;

export interface CheckEmailDomainOptions {
  /** Give up after this many milliseconds and return `hasMx: null`. Default 3000. */
  timeoutMs?: number;
  /** Use this resolver instead of the runtime's DNS. */
  resolveMx?: MxResolver;
}

export interface AssessOptions {
  /** Override the weight of any signal. */
  weights?: Partial<Record<SignalId, number>>;
  /** Default `{ medium: 30, high: 60 }`. */
  thresholds?: Partial<Thresholds>;
  /** Signals to skip entirely. */
  disable?: SignalId[];
  /** Domains you trust (and their subdomains): every email signal is skipped for them. */
  allowDomains?: string[];
  /** Domains you never accept (and their subdomains). Raises `email-denylist`. */
  denyDomains?: string[];
  /** Extra disposable domains for this call (see also `addDisposableDomains`). */
  extraDisposableDomains?: string[];
  /** Extra hosting / VPN ASNs for this call. */
  extraHostingAsns?: Array<number | string>;
  /** A form filled faster than this (ms) raises `too-fast`. Default 3000. */
  minFillMs?: number;
  /** More recent sign-ups from one IP than this raises `ip-velocity`. Default 3. */
  maxSignupsPerIp?: number;
  /** Clock used when `submittedAt` is missing. Default `Date.now`. */
  now?: () => number;
  /** assessAsync only: replace the MX check (handy for caching or tests). */
  mxLookup?: (email: string) => Promise<MxCheckResult>;
  /** assessAsync only: options for the built-in MX check. */
  mx?: CheckEmailDomainOptions;
}
