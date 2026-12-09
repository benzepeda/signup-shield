// signup-shield 0.1.0 (MIT) - copy of dist/index.js for the demo. Regenerate with: npm run build:demo
// src/data/disposable-domains.ts
var DISPOSABLE_DOMAINS = [
  "0-mail.com",
  "0815.ru",
  "10minutemail.com",
  "10minutemail.net",
  "1secmail.com",
  "1secmail.net",
  "1secmail.org",
  "20minutemail.com",
  "2prong.com",
  "33mail.com",
  "anonbox.net",
  "armyspy.com",
  "binkmail.com",
  "bobmail.info",
  "burnermail.io",
  "byom.de",
  "chammy.info",
  "cool.fr.nf",
  "courriel.fr.nf",
  "cuvox.de",
  "dayrep.com",
  "devnullmail.com",
  "discard.email",
  "discardmail.com",
  "discardmail.de",
  "dispostable.com",
  "einrot.com",
  "emailfake.com",
  "emailondeck.com",
  "fakeinbox.com",
  "fakemail.net",
  "fakemailgenerator.com",
  "fleckens.hu",
  "getairmail.com",
  "getnada.com",
  "grr.la",
  "guerrillamail.biz",
  "guerrillamail.com",
  "guerrillamail.de",
  "guerrillamail.info",
  "guerrillamail.net",
  "guerrillamail.org",
  "guerrillamailblock.com",
  "gustr.com",
  "harakirimail.com",
  "inboxkitten.com",
  "incognitomail.org",
  "jetable.fr.nf",
  "jetable.org",
  "jourrapide.com",
  "kurzepost.de",
  "letthemeatspam.com",
  "mail-temporaire.fr",
  "mailcatch.com",
  "maildrop.cc",
  "mailexpire.com",
  "mailforspam.com",
  "mailinater.com",
  "mailinator.com",
  "mailinator.net",
  "mailinator2.com",
  "mailnesia.com",
  "mailpoof.com",
  "mega.zik.dj",
  "mintemail.com",
  "mohmal.com",
  "moncourrier.fr.nf",
  "monemail.fr.nf",
  "monmail.fr.nf",
  "mvrht.com",
  "mytemp.email",
  "nomail.xl.cx",
  "nospam.ze.tc",
  "notmailinator.com",
  "objectmail.com",
  "pokemail.net",
  "proxymail.eu",
  "rcpt.at",
  "reallymymail.com",
  "rhyta.com",
  "safetymail.info",
  "sharklasers.com",
  "sogetthis.com",
  "spam4.me",
  "spambox.us",
  "spamfree24.org",
  "spamgourmet.com",
  "spamhereplease.com",
  "speed.1s.fr",
  "superrito.com",
  "suremail.info",
  "teleworm.us",
  "temp-mail.org",
  "tempail.com",
  "tempinbox.com",
  "tempmailo.com",
  "tempr.email",
  "thisisnotmyrealemail.com",
  "throwawaymail.com",
  "tmpmail.net",
  "tmpmail.org",
  "tradermail.info",
  "trash-mail.at",
  "trashmail.at",
  "trashmail.com",
  "trashmail.de",
  "trashmail.me",
  "trashmail.net",
  "trashmail.ws",
  "veryrealemail.com",
  "wegwerfmail.de",
  "wegwerfmail.net",
  "wegwerfmail.org",
  "wh4f.org",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
  "zippymail.info"
];

// src/data/hosting-asns.ts
var HOSTING_ASNS = /* @__PURE__ */ new Map([
  [3223, "Voxility"],
  [8075, "Microsoft Azure"],
  [8100, "QuadraNet"],
  [8560, "IONOS"],
  [8987, "Amazon AWS"],
  [9009, "M247"],
  [12876, "Scaleway"],
  [13335, "Cloudflare"],
  [14061, "DigitalOcean"],
  [14618, "Amazon AWS"],
  [15169, "Google"],
  [16276, "OVHcloud"],
  [16509, "Amazon AWS"],
  [19527, "Google"],
  [20473, "Vultr (Choopa)"],
  [22612, "Namecheap"],
  [24940, "Hetzner"],
  [25820, "IT7 Networks"],
  [26496, "GoDaddy"],
  [28753, "Leaseweb"],
  [30633, "Leaseweb"],
  [31898, "Oracle Cloud"],
  [32613, "iWeb"],
  [35916, "Multacom"],
  [36352, "ColoCrossing"],
  [37963, "Alibaba Cloud"],
  [40676, "Psychz Networks"],
  [45090, "Tencent Cloud"],
  [45102, "Alibaba Cloud"],
  [46606, "Unified Layer"],
  [47583, "Hostinger"],
  [49981, "WorldStream"],
  [51167, "Contabo"],
  [51852, "Private Layer"],
  [53667, "FranTech (BuyVM)"],
  [54290, "Hostwinds"],
  [55286, "ServerMania"],
  [60781, "Leaseweb"],
  [62240, "Clouvider"],
  [63023, "GTHost"],
  [63949, "Akamai (Linode)"],
  [132203, "Tencent Cloud"],
  [197540, "netcup"],
  [202425, "IP Volume"],
  [212238, "Datacamp (CDN77)"],
  [213230, "Hetzner"],
  [396982, "Google Cloud"]
]);
var HOSTING_ORG_KEYWORDS = [
  "amazon",
  "aws",
  "azure",
  "google cloud",
  "digitalocean",
  "linode",
  "akamai",
  "vultr",
  "choopa",
  "ovh",
  "hetzner",
  "contabo",
  "scaleway",
  "leaseweb",
  "oracle cloud",
  "alibaba",
  "tencent cloud",
  "m247",
  "datacamp",
  "hostinger",
  "hosting",
  "hoster",
  "datacenter",
  "data center",
  "data centre",
  "colocation",
  "dedicated server",
  "server",
  "servers",
  "vps",
  "vpn",
  "proxy",
  "tor exit"
];

// src/defaults.ts
var DEFAULT_WEIGHTS = Object.freeze({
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
  "ip-velocity": 25
});
var SIGNAL_IDS = Object.freeze(Object.keys(DEFAULT_WEIGHTS));
var DEFAULT_THRESHOLDS = Object.freeze({ medium: 30, high: 60 });
var DEFAULT_MIN_FILL_MS = 3e3;
var DEFAULT_MAX_SIGNUPS_PER_IP = 3;
var HARD_MIN_FILL_MS = 1e3;

// src/util.ts
var LOCAL_RE = /^[^\s@"(),:;<>[\]\\]+$/;
var DOMAIN_RE = /^(?=.{3,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
function parseEmail(raw) {
  if (typeof raw !== "string") return null;
  const email = raw.trim();
  const at = email.lastIndexOf("@");
  if (at <= 0 || at === email.length - 1) return null;
  const local = email.slice(0, at).toLowerCase();
  const domain = email.slice(at + 1).toLowerCase().replace(/\.$/, "");
  if (local.length > 64 || !LOCAL_RE.test(local)) return null;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return null;
  if (!DOMAIN_RE.test(domain)) return null;
  const plus = local.indexOf("+");
  const base = plus === -1 ? local : local.slice(0, plus);
  const tag = plus === -1 ? "" : local.slice(plus + 1);
  return { local, base, tag, domain };
}
function maskEmail(email) {
  return `${email.local.charAt(0)}***@${email.domain}`;
}
function clip(value, max = 60) {
  const flat = value.replace(/[\r\n\t]+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}\u2026` : flat;
}
function fold(value) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
}
function domainSet(domains) {
  const set = /* @__PURE__ */ new Set();
  for (const d of domains ?? []) {
    const clean = String(d).trim().toLowerCase().replace(/^@/, "").replace(/\.$/, "");
    if (clean) set.add(clean);
  }
  return set;
}
function matchesDomain(domain, set) {
  if (set.size === 0) return null;
  let current = domain;
  for (; ; ) {
    if (set.has(current)) return current;
    const dot = current.indexOf(".");
    if (dot === -1) return null;
    current = current.slice(dot + 1);
  }
}
function entropy(value) {
  if (!value) return 0;
  const counts = /* @__PURE__ */ new Map();
  for (const ch of value) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  let bits = 0;
  const len = [...value].length;
  for (const n of counts.values()) {
    const p = n / len;
    bits -= p * Math.log2(p);
  }
  return bits;
}
function toMillis(value) {
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;
  return Number.NaN;
}
function parseAsn(value) {
  if (typeof value === "number") return Number.isInteger(value) && value > 0 ? value : Number.NaN;
  if (typeof value !== "string") return Number.NaN;
  const match = /^\s*(?:as)?\s*(\d{1,10})\s*$/i.exec(value);
  return match ? Number(match[1]) : Number.NaN;
}

// src/context.ts
var registry = new Set(DISPOSABLE_DOMAINS);
function addDisposableDomains(domains) {
  let added = 0;
  for (const d of domainSet(domains)) {
    if (!registry.has(d)) {
      registry.add(d);
      added++;
    }
  }
  return added;
}
function isDisposableDomain(domain, extra) {
  const clean = domain.trim().toLowerCase().replace(/\.$/, "");
  return matchesDomain(clean, registry) !== null || !!extra && matchesDomain(clean, extra) !== null;
}
function positive(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : fallback;
}
function createContext(input, options) {
  const email = parseEmail(input?.email);
  const allow = domainSet(options.allowDomains);
  const checkEmail = !(email && matchesDomain(email.domain, allow));
  let hostingAsns = HOSTING_ASNS;
  if (options.extraHostingAsns?.length) {
    const merged = new Map(HOSTING_ASNS);
    for (const raw of options.extraHostingAsns) {
      const asn = parseAsn(raw);
      if (!Number.isNaN(asn) && !merged.has(asn)) merged.set(asn, "custom list");
    }
    hostingAsns = merged;
  }
  return {
    input: input ?? { email: "" },
    email,
    checkEmail,
    disposableExtra: domainSet(options.extraDisposableDomains),
    deny: domainSet(options.denyDomains),
    hostingAsns,
    minFillMs: positive(options.minFillMs, DEFAULT_MIN_FILL_MS),
    maxSignupsPerIp: positive(options.maxSignupsPerIp, DEFAULT_MAX_SIGNUPS_PER_IP),
    now: options.now ?? Date.now
  };
}

// src/signals/email-mx.ts
var KNOWN_MAIL_DOMAINS = /* @__PURE__ */ new Set([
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
  "zoho.com"
]);
var NOT_FOUND = /* @__PURE__ */ new Set(["ENOTFOUND", "ENODATA", "NotFound", "NXDOMAIN"]);
var DEFAULT_TIMEOUT_MS = 3e3;
async function runtimeResolver() {
  const deno = globalThis.Deno;
  if (deno?.resolveDns) {
    const resolveDns = deno.resolveDns.bind(deno);
    return async (domain) => (await resolveDns(domain, "MX")).map((r) => ({
      exchange: r.exchange,
      priority: r.preference
    }));
  }
  try {
    const dns = await import("dns");
    if (typeof dns.promises?.resolveMx !== "function") return null;
    return (domain) => dns.promises.resolveMx(domain);
  } catch {
    return null;
  }
}
function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve("timeout"), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
async function checkEmailDomain(email, options = {}) {
  const parsed = parseEmail(email);
  if (!parsed) return { hasMx: false, reason: "invalid email address" };
  if (KNOWN_MAIL_DOMAINS.has(parsed.domain)) {
    return { hasMx: true, reason: "well-known mail provider" };
  }
  const resolve = options.resolveMx ?? await runtimeResolver();
  if (!resolve) return { hasMx: null, reason: "DNS lookups are not available in this runtime" };
  try {
    const records = await withTimeout(
      Promise.resolve().then(() => resolve(parsed.domain)),
      options.timeoutMs ?? DEFAULT_TIMEOUT_MS
    );
    if (records === "timeout") return { hasMx: null, reason: "DNS lookup timed out" };
    const usable = records.filter((r) => r.exchange && r.exchange !== ".");
    if (usable.length > 0) return { hasMx: true };
    return {
      hasMx: false,
      reason: records.length > 0 ? "domain publishes a null MX (RFC 7505)" : "no MX records"
    };
  } catch (error) {
    const err = error;
    const code = String(err?.code ?? err?.name ?? "");
    if (NOT_FOUND.has(code)) {
      return {
        hasMx: false,
        reason: code === "ENODATA" ? "no MX records" : "domain does not exist"
      };
    }
    return { hasMx: null, reason: `DNS lookup failed${code ? ` (${clip(code, 20)})` : ""}` };
  }
}
function mxFinding(result, email) {
  if (result.hasMx === true) return null;
  if (result.hasMx === null) {
    return {
      description: "MX check skipped: the email domain could not be checked",
      evidence: `${email.domain} (${result.reason ?? "unknown reason"})`,
      skipped: true
    };
  }
  return {
    description: "Email domain cannot receive mail (no MX records)",
    evidence: `${maskEmail(email)} (${result.reason ?? "no MX records"})`,
    skipped: false
  };
}

// src/data/junk-words.ts
var JUNK_NAME_WORDS = [
  // English
  "test",
  "testing",
  "asdf",
  "asd",
  "qwerty",
  "qwe",
  "zxcv",
  "hjkl",
  "lorem",
  "ipsum",
  "dummy",
  "fake",
  "foobar",
  "foo",
  "noname",
  "nobody",
  "anonymous",
  "firstname",
  "lastname",
  "fullname",
  "username",
  "admin",
  "null",
  "undefined",
  "xxx",
  "xxxx",
  "abc",
  "abcd",
  "abcde",
  // Spanish
  "prueba",
  "pruebas",
  "fulano",
  "mengano",
  "zutano",
  "nombre",
  "apellido",
  "apellidos",
  "usuario",
  "anonimo",
  "ninguno",
  "nadie",
  // Portuguese
  "teste",
  "testando",
  "ciclano",
  "beltrano",
  "nome",
  "sobrenome",
  "usuaria",
  // French
  "essai",
  "azerty",
  "anonyme",
  "prenom",
  "utilisateur",
  "personne"
];
var JUNK_COMPANY_VALUES = [
  // English
  "company",
  "my company",
  "the company",
  "company name",
  "business",
  "test",
  "testing",
  "asdf",
  "qwerty",
  "none",
  "no",
  "na",
  "n a",
  "nil",
  "null",
  "xxx",
  "abc",
  "inc",
  "llc",
  "ltd",
  // Spanish
  "empresa",
  "mi empresa",
  "compania",
  "nombre de la empresa",
  "prueba",
  "ninguna",
  "ninguno",
  "nada",
  // Portuguese
  "minha empresa",
  "teste",
  "nenhuma",
  // French
  "entreprise",
  "mon entreprise",
  "societe",
  "essai",
  "aucune",
  "aucun"
];
var KEYBOARD_ROWS = [
  "qwertyuiop",
  "asdfghjkl",
  "zxcvbnm",
  "azertyuiop",
  "qsdfghjklm",
  "wxcvbn",
  "qwertzuiop",
  "yxcvbnm",
  "1234567890"
];

// src/signals/junk.ts
var URL_RE = /(?:https?:\/\/|www\.|\.(?:com|net|org|ru|xyz|top|io|info|biz|online|site|click|link|shop)\b)/i;
var LOGOGRAPHIC_RE = /[\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}\p{sc=Hangul}\p{sc=Yi}]/u;
var KEY_RUNS = (() => {
  const runs = /* @__PURE__ */ new Set();
  for (const row of KEYBOARD_ROWS) {
    for (const line of [row, [...row].reverse().join("")]) {
      for (let i = 0; i + 5 <= line.length; i++) runs.add(line.slice(i, i + 5));
    }
  }
  return runs;
})();
function hasKeyboardRun(compact2) {
  for (let i = 0; i + 5 <= compact2.length; i++) {
    if (KEY_RUNS.has(compact2.slice(i, i + 5))) return true;
  }
  return false;
}
function junkReason(value, rules) {
  const folded = fold(value).trim();
  if (!folded) return null;
  if (rules.urls && (URL_RE.test(folded) || folded.includes("@"))) return "contains a URL or email";
  const letters = folded.match(/\p{L}/gu) ?? [];
  const digits = folded.match(/\p{N}/gu) ?? [];
  if (letters.length === 0) return digits.length > 0 ? "only digits" : "no letters";
  if (letters.length === 1 && digits.length === 0 && !LOGOGRAPHIC_RE.test(folded)) {
    return "a single letter";
  }
  if (rules.digits && digits.length >= 3) return "contains a number";
  if (/(\p{L})\1\1/u.test(folded)) return "same letter 3+ times in a row";
  const tokens = folded.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const word = tokens.find((t) => rules.words.has(t));
  if (word) return `placeholder word "${word}"`;
  if (hasKeyboardRun(folded.replace(/[^\p{L}\p{N}]+/gu, ""))) return "keyboard sequence";
  return null;
}

// src/signals/company-junk.ts
var VALUES = new Set(JUNK_COMPANY_VALUES);
var WORDS = new Set(JUNK_NAME_WORDS.filter((w) => w !== "admin"));
var companyJunk = {
  id: "company-junk",
  check(ctx) {
    const company = ctx.input.company;
    if (typeof company !== "string" || !company.trim()) return null;
    const normal = fold(company).replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    const reason = VALUES.has(normal) ? "generic placeholder" : junkReason(company, { words: WORDS, digits: false, urls: false });
    if (!reason) return null;
    return {
      description: "Company name is generic or junk",
      evidence: `"${clip(company, 40)}" (${reason})`
    };
  }
};

// src/signals/country-mismatch.ts
var NOT_A_COUNTRY = /* @__PURE__ */ new Set(["XX", "ZZ", "T1", "A1", "A2", "O1", "EU", "AP"]);
var iso = (v) => {
  const code = typeof v === "string" ? v.trim().toUpperCase() : "";
  return /^[A-Z]{2}$/.test(code) && !NOT_A_COUNTRY.has(code) ? code : null;
};
var countryMismatch = {
  id: "country-mismatch",
  check(ctx) {
    const declared = iso(ctx.input.country);
    const actual = iso(ctx.input.ipCountry);
    if (!declared || !actual || declared === actual) return null;
    return {
      description: "Declared country differs from the IP's country",
      evidence: `declared ${declared}, IP in ${actual}`
    };
  }
};

// src/signals/email-denylist.ts
var emailDenylist = {
  id: "email-denylist",
  check(ctx) {
    if (!ctx.email || !ctx.checkEmail) return null;
    const hit = matchesDomain(ctx.email.domain, ctx.deny);
    if (!hit) return null;
    return {
      description: "Email domain is on your deny list",
      evidence: `${maskEmail(ctx.email)} (rule: ${hit})`
    };
  }
};

// src/signals/email-disposable.ts
var emailDisposable = {
  id: "email-disposable",
  check(ctx) {
    if (!ctx.email || !ctx.checkEmail) return null;
    if (!isDisposableDomain(ctx.email.domain, ctx.disposableExtra)) return null;
    return {
      description: "Email uses a disposable / temporary inbox domain",
      evidence: maskEmail(ctx.email)
    };
  }
};

// src/signals/email-invalid.ts
var emailInvalid = {
  id: "email-invalid",
  check(ctx) {
    if (ctx.email) return null;
    const raw = typeof ctx.input.email === "string" ? ctx.input.email : "";
    const shown = raw.includes("@") ? `***${raw.slice(raw.lastIndexOf("@"))}` : raw;
    return {
      description: "Email address is missing or malformed",
      evidence: raw.trim() ? clip(shown, 40) : "(empty)"
    };
  }
};

// src/signals/email-plus.ts
var emailPlus = {
  id: "email-plus",
  check(ctx) {
    if (!ctx.email || !ctx.checkEmail || !ctx.email.local.includes("+")) return null;
    return {
      description: "Email uses a +alias, which makes repeat sign-ups trivial",
      evidence: `${maskEmail(ctx.email)} (tag "+${clip(ctx.email.tag, 12)}")`
    };
  }
};

// src/signals/email-random.ts
function randomnessReason(base) {
  const local = base.toLowerCase();
  if (/\d{5,}/.test(local)) return "5+ digits in a row";
  const letters = local.replace(/[^a-z]/g, "");
  if (letters.length >= 6 && !/[aeiouy]/.test(letters)) return "no vowels";
  if (local.length > 20 && !/[._-]/.test(local)) return "long with no separators";
  if (/[bcdfghjklmnpqrstvwxz]{8,}/.test(local)) return "long run of consonants";
  const switches = (local.match(/[a-z](?=\d)|\d(?=[a-z])/g) ?? []).length;
  if (local.length >= 8 && switches >= 4 && entropy(local) >= 2.8)
    return "high entropy letter/digit mix";
  return null;
}
var emailRandom = {
  id: "email-random",
  check(ctx) {
    if (!ctx.email || !ctx.checkEmail) return null;
    const reason = randomnessReason(ctx.email.base);
    if (!reason) return null;
    return {
      description: "Email local part looks randomly generated",
      evidence: `${maskEmail(ctx.email)} (${reason})`
    };
  }
};

// src/data/typo-domains.ts
var TYPO_DOMAINS = /* @__PURE__ */ new Map([
  // gmail.com
  ["gmial.com", "gmail.com"],
  ["gmal.com", "gmail.com"],
  ["gmai.com", "gmail.com"],
  ["gamil.com", "gmail.com"],
  ["gmaill.com", "gmail.com"],
  ["gmali.com", "gmail.com"],
  ["gnail.com", "gmail.com"],
  ["gmaik.com", "gmail.com"],
  ["gmeil.com", "gmail.com"],
  ["gmil.com", "gmail.com"],
  ["gmail.cm", "gmail.com"],
  ["gmail.co", "gmail.com"],
  ["gmail.om", "gmail.com"],
  ["gmail.comm", "gmail.com"],
  ["googlemail.co", "googlemail.com"],
  // hotmail.com
  ["hotmial.com", "hotmail.com"],
  ["hotmal.com", "hotmail.com"],
  ["hotmai.com", "hotmail.com"],
  ["hotamil.com", "hotmail.com"],
  ["hotmaill.com", "hotmail.com"],
  ["hotmali.com", "hotmail.com"],
  ["hormail.com", "hotmail.com"],
  ["homail.com", "hotmail.com"],
  ["hotmil.com", "hotmail.com"],
  ["hotmail.cm", "hotmail.com"],
  ["hotmail.co", "hotmail.com"],
  // outlook.com
  ["outlok.com", "outlook.com"],
  ["outllok.com", "outlook.com"],
  ["otlook.com", "outlook.com"],
  ["outloo.com", "outlook.com"],
  ["outlook.co", "outlook.com"],
  ["outlook.cm", "outlook.com"],
  ["outlookk.com", "outlook.com"],
  // yahoo.com
  ["yaho.com", "yahoo.com"],
  ["yahooo.com", "yahoo.com"],
  ["yhoo.com", "yahoo.com"],
  ["yhaoo.com", "yahoo.com"],
  ["yahho.com", "yahoo.com"],
  ["yahoo.cm", "yahoo.com"],
  // icloud.com
  ["iclod.com", "icloud.com"],
  ["icoud.com", "icloud.com"],
  ["icloud.co", "icloud.com"],
  ["iclould.com", "icloud.com"],
  // live.com / aol.com / protonmail
  ["live.cm", "live.com"],
  ["aol.cm", "aol.com"],
  ["protonmial.com", "protonmail.com"],
  ["protonmai.com", "protonmail.com"]
]);
var TYPO_TLDS = /* @__PURE__ */ new Map([
  ["con", "com"],
  ["cmo", "com"],
  ["ocm", "com"],
  ["vom", "com"],
  ["xom", "com"],
  ["comm", "com"],
  ["coom", "com"]
]);

// src/signals/email-typo.ts
function suggestDomain(domain) {
  const direct = TYPO_DOMAINS.get(domain);
  if (direct) return direct;
  const dot = domain.lastIndexOf(".");
  const tld = TYPO_TLDS.get(domain.slice(dot + 1));
  return tld ? `${domain.slice(0, dot)}.${tld}` : null;
}
var emailTypo = {
  id: "email-typo",
  check(ctx) {
    if (!ctx.email || !ctx.checkEmail) return null;
    const fix = suggestDomain(ctx.email.domain);
    if (!fix) return null;
    return {
      description: "Email domain looks like a typo of a common domain",
      evidence: `${maskEmail(ctx.email)} (did you mean ${fix}?)`
    };
  }
};

// src/signals/honeypot.ts
var honeypot = {
  id: "honeypot",
  check(ctx) {
    const value = ctx.input.honeypot;
    if (value === void 0 || value === null || String(value).trim() === "") return null;
    return {
      description: "Hidden trap field was filled in",
      evidence: `"${clip(String(value), 20)}"`,
      hard: true
    };
  }
};

// src/signals/hosting-asn.ts
var escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var ORG_RE = new RegExp(
  `(?:^|[^a-z0-9])(${HOSTING_ORG_KEYWORDS.map(escape).join("|")})(?![a-z0-9])`,
  "i"
);
var hostingAsn = {
  id: "hosting-asn",
  check(ctx) {
    const asn = parseAsn(ctx.input.asn);
    const name = Number.isNaN(asn) ? void 0 : ctx.hostingAsns.get(asn);
    if (name) {
      return {
        description: "IP belongs to a cloud, hosting or VPN network",
        evidence: `AS${asn} (${name})`
      };
    }
    const org = ctx.input.ipOrg;
    const match = typeof org === "string" ? ORG_RE.exec(fold(org)) : null;
    if (!match || typeof org !== "string") return null;
    return {
      description: "IP belongs to a cloud, hosting or VPN network",
      evidence: `org "${clip(org, 40)}" (matched "${match[1]}")`
    };
  }
};

// src/signals/ip-velocity.ts
var ipVelocity = {
  id: "ip-velocity",
  check(ctx) {
    const count = ctx.input.recentSignupsFromIp;
    if (typeof count !== "number" || !Number.isFinite(count) || count <= ctx.maxSignupsPerIp)
      return null;
    return {
      description: "Many recent sign-ups from the same IP",
      evidence: `${count} recent sign-ups (limit ${ctx.maxSignupsPerIp})`
    };
  }
};

// src/signals/name-equals-email.ts
var compact = (s) => fold(s).replace(/[^\p{L}\p{N}]/gu, "");
var nameEqualsEmail = {
  id: "name-equals-email",
  check(ctx) {
    const name = ctx.input.name?.trim();
    if (!name || !ctx.email || /\s/.test(name)) return null;
    const a = compact(name);
    if (a.length < 3 || a !== compact(ctx.email.base)) return null;
    return {
      description: "Name is just the email's local part",
      evidence: `"${clip(name, 30)}"`
    };
  }
};

// src/signals/name-junk.ts
var WORDS2 = new Set(JUNK_NAME_WORDS);
var nameJunk = {
  id: "name-junk",
  check(ctx) {
    const name = ctx.input.name;
    if (typeof name !== "string") return null;
    const reason = junkReason(name, { words: WORDS2, digits: true, urls: true });
    if (!reason) return null;
    return {
      description: "Name looks like a test or junk value",
      evidence: `"${clip(name, 40)}" (${reason})`
    };
  }
};

// src/countries/us.ts
var US = {
  code: "US",
  name: "United States",
  callingCode: "1",
  lengths: [10],
  trunkPrefix: "1"
};

// src/countries/ca.ts
var CA = {
  code: "CA",
  name: "Canada",
  callingCode: "1",
  lengths: [10],
  trunkPrefix: "1"
};

// src/countries/mx.ts
var MX = {
  code: "MX",
  name: "Mexico",
  callingCode: "52",
  lengths: [10]
};

// src/countries/gt.ts
var GT = {
  code: "GT",
  name: "Guatemala",
  callingCode: "502",
  lengths: [8]
};

// src/countries/sv.ts
var SV = {
  code: "SV",
  name: "El Salvador",
  callingCode: "503",
  lengths: [8]
};

// src/countries/hn.ts
var HN = {
  code: "HN",
  name: "Honduras",
  callingCode: "504",
  lengths: [8]
};

// src/countries/ni.ts
var NI = {
  code: "NI",
  name: "Nicaragua",
  callingCode: "505",
  lengths: [8]
};

// src/countries/cr.ts
var CR = {
  code: "CR",
  name: "Costa Rica",
  callingCode: "506",
  lengths: [8]
};

// src/countries/pa.ts
var PA = {
  code: "PA",
  name: "Panama",
  callingCode: "507",
  lengths: [7, 8]
};

// src/countries/cu.ts
var CU = {
  code: "CU",
  name: "Cuba",
  callingCode: "53",
  lengths: [6, 7, 8],
  trunkPrefix: "0"
};

// src/countries/do.ts
var DO = {
  code: "DO",
  name: "Dominican Republic",
  callingCode: "1",
  lengths: [10],
  trunkPrefix: "1"
};

// src/countries/pr.ts
var PR = {
  code: "PR",
  name: "Puerto Rico",
  callingCode: "1",
  lengths: [10],
  trunkPrefix: "1"
};

// src/countries/co.ts
var CO = {
  code: "CO",
  name: "Colombia",
  callingCode: "57",
  lengths: [10]
};

// src/countries/ve.ts
var VE = {
  code: "VE",
  name: "Venezuela",
  callingCode: "58",
  lengths: [10],
  trunkPrefix: "0"
};

// src/countries/ec.ts
var EC = {
  code: "EC",
  name: "Ecuador",
  callingCode: "593",
  lengths: [8, 9],
  trunkPrefix: "0"
};

// src/countries/pe.ts
var PE = {
  code: "PE",
  name: "Peru",
  callingCode: "51",
  lengths: [8, 9],
  trunkPrefix: "0"
};

// src/countries/bo.ts
var BO = {
  code: "BO",
  name: "Bolivia",
  callingCode: "591",
  lengths: [8],
  trunkPrefix: "0"
};

// src/countries/cl.ts
var CL = {
  code: "CL",
  name: "Chile",
  callingCode: "56",
  lengths: [9]
};

// src/countries/ar.ts
var AR = {
  code: "AR",
  name: "Argentina",
  callingCode: "54",
  lengths: [10, 11],
  trunkPrefix: "0"
};

// src/countries/uy.ts
var UY = {
  code: "UY",
  name: "Uruguay",
  callingCode: "598",
  lengths: [8],
  trunkPrefix: "0"
};

// src/countries/py.ts
var PY = {
  code: "PY",
  name: "Paraguay",
  callingCode: "595",
  lengths: [7, 8, 9],
  trunkPrefix: "0"
};

// src/countries/br.ts
var BR = {
  code: "BR",
  name: "Brazil",
  callingCode: "55",
  lengths: [10, 11],
  trunkPrefix: "0"
};

// src/countries/es.ts
var ES = {
  code: "ES",
  name: "Spain",
  callingCode: "34",
  lengths: [9]
};

// src/countries/pt.ts
var PT = {
  code: "PT",
  name: "Portugal",
  callingCode: "351",
  lengths: [9]
};

// src/countries/fr.ts
var FR = {
  code: "FR",
  name: "France",
  callingCode: "33",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/de.ts
var DE = {
  code: "DE",
  name: "Germany",
  callingCode: "49",
  lengths: [6, 7, 8, 9, 10, 11, 12, 13],
  trunkPrefix: "0"
};

// src/countries/it.ts
var IT = {
  code: "IT",
  name: "Italy",
  callingCode: "39",
  lengths: [6, 7, 8, 9, 10, 11]
};

// src/countries/gb.ts
var GB = {
  code: "GB",
  name: "United Kingdom",
  callingCode: "44",
  lengths: [9, 10],
  trunkPrefix: "0"
};

// src/countries/ie.ts
var IE = {
  code: "IE",
  name: "Ireland",
  callingCode: "353",
  lengths: [7, 8, 9],
  trunkPrefix: "0"
};

// src/countries/nl.ts
var NL = {
  code: "NL",
  name: "Netherlands",
  callingCode: "31",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/be.ts
var BE = {
  code: "BE",
  name: "Belgium",
  callingCode: "32",
  lengths: [8, 9],
  trunkPrefix: "0"
};

// src/countries/ch.ts
var CH = {
  code: "CH",
  name: "Switzerland",
  callingCode: "41",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/at.ts
var AT = {
  code: "AT",
  name: "Austria",
  callingCode: "43",
  lengths: [5, 6, 7, 8, 9, 10, 11, 12, 13],
  trunkPrefix: "0"
};

// src/countries/pl.ts
var PL = {
  code: "PL",
  name: "Poland",
  callingCode: "48",
  lengths: [9]
};

// src/countries/se.ts
var SE = {
  code: "SE",
  name: "Sweden",
  callingCode: "46",
  lengths: [7, 8, 9, 10],
  trunkPrefix: "0"
};

// src/countries/no.ts
var NO = {
  code: "NO",
  name: "Norway",
  callingCode: "47",
  lengths: [8]
};

// src/countries/dk.ts
var DK = {
  code: "DK",
  name: "Denmark",
  callingCode: "45",
  lengths: [8]
};

// src/countries/gr.ts
var GR = {
  code: "GR",
  name: "Greece",
  callingCode: "30",
  lengths: [10]
};

// src/countries/ro.ts
var RO = {
  code: "RO",
  name: "Romania",
  callingCode: "40",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/ua.ts
var UA = {
  code: "UA",
  name: "Ukraine",
  callingCode: "380",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/tr.ts
var TR = {
  code: "TR",
  name: "Turkey",
  callingCode: "90",
  lengths: [10],
  trunkPrefix: "0"
};

// src/countries/ng.ts
var NG = {
  code: "NG",
  name: "Nigeria",
  callingCode: "234",
  lengths: [7, 8, 10],
  trunkPrefix: "0"
};

// src/countries/ke.ts
var KE = {
  code: "KE",
  name: "Kenya",
  callingCode: "254",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/za.ts
var ZA = {
  code: "ZA",
  name: "South Africa",
  callingCode: "27",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/eg.ts
var EG = {
  code: "EG",
  name: "Egypt",
  callingCode: "20",
  lengths: [8, 9, 10],
  trunkPrefix: "0"
};

// src/countries/ma.ts
var MA = {
  code: "MA",
  name: "Morocco",
  callingCode: "212",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/dz.ts
var DZ = {
  code: "DZ",
  name: "Algeria",
  callingCode: "213",
  lengths: [8, 9],
  trunkPrefix: "0"
};

// src/countries/gh.ts
var GH = {
  code: "GH",
  name: "Ghana",
  callingCode: "233",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/et.ts
var ET = {
  code: "ET",
  name: "Ethiopia",
  callingCode: "251",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/sn.ts
var SN = {
  code: "SN",
  name: "Senegal",
  callingCode: "221",
  lengths: [9]
};

// src/countries/tz.ts
var TZ = {
  code: "TZ",
  name: "Tanzania",
  callingCode: "255",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/ci.ts
var CI = {
  code: "CI",
  name: "C\xF4te d'Ivoire",
  callingCode: "225",
  lengths: [10]
};

// src/countries/cn.ts
var CN = {
  code: "CN",
  name: "China",
  callingCode: "86",
  lengths: [10, 11],
  trunkPrefix: "0"
};

// src/countries/jp.ts
var JP = {
  code: "JP",
  name: "Japan",
  callingCode: "81",
  lengths: [9, 10],
  trunkPrefix: "0"
};

// src/countries/kr.ts
var KR = {
  code: "KR",
  name: "South Korea",
  callingCode: "82",
  lengths: [8, 9, 10],
  trunkPrefix: "0"
};

// src/countries/in.ts
var IN = {
  code: "IN",
  name: "India",
  callingCode: "91",
  lengths: [10],
  trunkPrefix: "0"
};

// src/countries/id.ts
var ID = {
  code: "ID",
  name: "Indonesia",
  callingCode: "62",
  lengths: [8, 9, 10, 11, 12],
  trunkPrefix: "0"
};

// src/countries/ph.ts
var PH = {
  code: "PH",
  name: "Philippines",
  callingCode: "63",
  lengths: [8, 9, 10],
  trunkPrefix: "0"
};

// src/countries/vn.ts
var VN = {
  code: "VN",
  name: "Vietnam",
  callingCode: "84",
  lengths: [9, 10],
  trunkPrefix: "0"
};

// src/countries/th.ts
var TH = {
  code: "TH",
  name: "Thailand",
  callingCode: "66",
  lengths: [8, 9],
  trunkPrefix: "0"
};

// src/countries/my.ts
var MY = {
  code: "MY",
  name: "Malaysia",
  callingCode: "60",
  lengths: [8, 9, 10],
  trunkPrefix: "0"
};

// src/countries/sg.ts
var SG = {
  code: "SG",
  name: "Singapore",
  callingCode: "65",
  lengths: [8]
};

// src/countries/pk.ts
var PK = {
  code: "PK",
  name: "Pakistan",
  callingCode: "92",
  lengths: [9, 10],
  trunkPrefix: "0"
};

// src/countries/bd.ts
var BD = {
  code: "BD",
  name: "Bangladesh",
  callingCode: "880",
  lengths: [8, 9, 10],
  trunkPrefix: "0"
};

// src/countries/sa.ts
var SA = {
  code: "SA",
  name: "Saudi Arabia",
  callingCode: "966",
  lengths: [8, 9],
  trunkPrefix: "0"
};

// src/countries/ae.ts
var AE = {
  code: "AE",
  name: "United Arab Emirates",
  callingCode: "971",
  lengths: [8, 9],
  trunkPrefix: "0"
};

// src/countries/il.ts
var IL = {
  code: "IL",
  name: "Israel",
  callingCode: "972",
  lengths: [8, 9],
  trunkPrefix: "0"
};

// src/countries/au.ts
var AU = {
  code: "AU",
  name: "Australia",
  callingCode: "61",
  lengths: [9],
  trunkPrefix: "0"
};

// src/countries/nz.ts
var NZ = {
  code: "NZ",
  name: "New Zealand",
  callingCode: "64",
  lengths: [8, 9, 10],
  trunkPrefix: "0"
};

// src/countries/index.ts
var COUNTRIES = new Map(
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
    NZ
  ].map((rule) => [rule.code, rule])
);
function getCountryRule(code) {
  return code ? COUNTRIES.get(code.trim().toUpperCase()) : void 0;
}

// src/signals/phone-invalid.ts
var describe = (r) => {
  const [min, max] = [Math.min(...r.lengths), Math.max(...r.lengths)];
  return min === max ? `${min} digits` : `${min}-${max} digits`;
};
function lengthOk(rule, nsn) {
  if (rule.lengths.includes(nsn.length)) return true;
  const t = rule.trunkPrefix;
  return !!t && nsn.startsWith(t) && rule.lengths.includes(nsn.length - t.length);
}
function phoneProblem(phone, country) {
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
    return lengthOk(rule, nsn) ? null : `${nsn.length} digits after +${cc}, ${rule.name} uses ${describe(rule)}`;
  }
  if (lengthOk(rule, digits)) return null;
  if (digits.startsWith(cc) && lengthOk(rule, digits.slice(cc.length))) return null;
  return `${digits.length} digits, ${rule.name} uses ${describe(rule)}`;
}
function maskPhone(phone) {
  const total = (phone.match(/\d/g) ?? []).length;
  let seen = 0;
  return phone.trim().slice(0, 32).replace(/\d/g, (d) => {
    seen++;
    return seen <= 4 || seen > total - 2 ? d : "*";
  });
}
var phoneInvalid = {
  id: "phone-invalid",
  check(ctx) {
    const phone = ctx.input.phone;
    if (typeof phone !== "string") return null;
    const problem = phoneProblem(phone, ctx.input.country);
    if (!problem) return null;
    return {
      description: "Phone number is not possible for the declared country",
      evidence: `${maskPhone(phone)} (${problem})`
    };
  }
};

// src/signals/too-fast.ts
var secs = (ms) => `${(ms / 1e3).toFixed(1)} s`;
var tooFast = {
  id: "too-fast",
  check(ctx) {
    const start = toMillis(ctx.input.formStartedAt);
    if (Number.isNaN(start)) return null;
    const end = ctx.input.submittedAt === void 0 ? ctx.now() : toMillis(ctx.input.submittedAt);
    if (Number.isNaN(end)) return null;
    const elapsed = end - start;
    if (elapsed < 0) {
      return {
        description: "Form timing is impossible (sent before it started)",
        evidence: secs(elapsed)
      };
    }
    if (elapsed >= ctx.minFillMs) return null;
    const hard = elapsed < HARD_MIN_FILL_MS;
    return {
      description: hard ? "Form submitted in under one second" : "Form submitted faster than a person types",
      evidence: `filled in ${secs(elapsed)} (minimum ${secs(ctx.minFillMs)})`,
      hard
    };
  }
};

// src/signals/user-agent.ts
var TOOL_RE = /\b(curl|wget|python-requests|python-urllib|aiohttp|httpx|go-http-client|java\/|libwww-perl|okhttp\/[0-2]\.|node-fetch|axios|undici|postmanruntime|insomnia|httpie|scrapy|guzzlehttp|ruby|apache-httpclient)\b/i;
var HEADLESS_RE = /(headlesschrome|headless|phantomjs|slimerjs|selenium|webdriver|puppeteer|playwright|electron\/.*\bcypress)/i;
var CRAWLER_RE = /(bot|crawler|spider)\/|\b(bot|crawler|spider)\b/i;
function userAgentProblem(ua) {
  const value = ua.trim();
  if (!value) return "empty";
  if (HEADLESS_RE.test(value)) return "headless or automated browser";
  if (TOOL_RE.test(value)) return "HTTP tool or script";
  if (CRAWLER_RE.test(value)) return "crawler";
  if (value.length < 20) return "too short for a browser";
  if (/windows nt/i.test(value) && /(iphone|ipad|android)/i.test(value))
    return "claims two operating systems";
  if (/(iphone|ipad)/i.test(value) && /android/i.test(value)) return "claims two operating systems";
  if (/msie [2-8]\./i.test(value)) return "obsolete browser";
  if (/(chrome|firefox|safari|edg)\//i.test(value) && !/^mozilla\/5\.0/i.test(value)) {
    return "browser name without the standard Mozilla/5.0 prefix";
  }
  return null;
}
var userAgent = {
  id: "user-agent",
  check(ctx) {
    const ua = ctx.input.userAgent;
    if (typeof ua !== "string") return null;
    const problem = userAgentProblem(ua);
    if (!problem) return null;
    return {
      description: "User agent is missing, scripted or inconsistent",
      evidence: ua.trim() ? `"${clip(ua, 50)}" (${problem})` : "(empty)"
    };
  }
};

// src/signals/index.ts
var SYNC_CHECKS = [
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
  ipVelocity
];

// src/version.ts
var VERSION = "0.1.0";

// src/assess.ts
function weightOf(id, options) {
  const custom = options.weights?.[id];
  const w = typeof custom === "number" && Number.isFinite(custom) ? custom : DEFAULT_WEIGHTS[id];
  return Math.max(0, Math.min(100, Math.round(w)));
}
function resolveThresholds(options) {
  const pick = (v, d) => typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : d;
  const medium = pick(options.thresholds?.medium, DEFAULT_THRESHOLDS.medium);
  const high = pick(options.thresholds?.high, DEFAULT_THRESHOLDS.high);
  return { medium: Math.min(medium, high), high };
}
function levelFor(score, thresholds = {}) {
  const t = resolveThresholds({ thresholds });
  if (score >= t.high) return "high";
  if (score >= t.medium) return "medium";
  return "low";
}
function runSync(ctx, options, disabled) {
  const out = { signals: [], hard: false };
  for (const check of SYNC_CHECKS) {
    if (disabled.has(check.id)) continue;
    const finding = check.check(ctx);
    if (!finding) continue;
    if (finding.hard) out.hard = true;
    out.signals.push({
      id: check.id,
      weight: weightOf(check.id, options),
      description: finding.description,
      evidence: finding.evidence
    });
  }
  return out;
}
function finish(collected, options) {
  const signals = [...collected.signals].sort((a, b) => b.weight - a.weight);
  const sum = signals.reduce((total, s) => total + s.weight, 0);
  const score = collected.hard ? 100 : Math.min(100, sum);
  const thresholds = resolveThresholds(options);
  const level = collected.hard ? "high" : levelFor(score, thresholds);
  return { score, level, signals, version: VERSION };
}
function assess(input, options = {}) {
  const ctx = createContext(input, options);
  const disabled = new Set(options.disable ?? []);
  return finish(runSync(ctx, options, disabled), options);
}
async function assessAsync(input, options = {}) {
  const ctx = createContext(input, options);
  const disabled = new Set(options.disable ?? []);
  const collected = runSync(ctx, options, disabled);
  if (!disabled.has("email-mx") && ctx.email && ctx.checkEmail) {
    const lookup = options.mxLookup ?? ((email) => checkEmailDomain(email, options.mx));
    const result = await lookup(input.email).catch((error) => ({
      hasMx: null,
      reason: `lookup failed: ${String(error?.message ?? error).slice(0, 40)}`
    }));
    const finding = mxFinding(result, ctx.email);
    if (finding) {
      collected.signals.push({
        id: "email-mx",
        weight: finding.skipped ? 0 : weightOf("email-mx", options),
        description: finding.description,
        evidence: finding.evidence
      });
    }
  }
  return finish(collected, options);
}
export {
  COUNTRIES,
  DEFAULT_MAX_SIGNUPS_PER_IP,
  DEFAULT_MIN_FILL_MS,
  DEFAULT_THRESHOLDS,
  DEFAULT_WEIGHTS,
  DISPOSABLE_DOMAINS,
  HOSTING_ASNS,
  SIGNAL_IDS,
  VERSION,
  addDisposableDomains,
  assess,
  assessAsync,
  checkEmailDomain,
  getCountryRule,
  isDisposableDomain,
  levelFor,
  phoneProblem,
  suggestDomain,
  userAgentProblem
};