/**
 * signup-shield command line.
 * Exit codes: 0 low, 1 medium, 2 high, 3 usage error.
 */
import { assess, assessAsync } from "./assess.js";
import type { AssessResult, RiskLevel, SignupInput } from "./types.js";
import { VERSION } from "./version.js";

const HELP = `signup-shield ${VERSION}: score a sign-up for fake-account / bot risk

Usage:
  signup-shield --email <address> [options]

Sign-up data:
  --email <address>      email address (required)
  --name <text>          full name
  --company <text>       company name
  --phone <number>       phone number
  --country <ISO-2>      country the user declared, e.g. MX
  --ip <address>         client IP (only shown, never looked up)
  --ip-country <ISO-2>   country of the IP, if you know it
  --asn <number>         ASN of the IP, e.g. 16509 or AS16509
  --ip-org <text>        organisation that owns the IP
  --ua <text>            user agent
  --fill-ms <ms>         how long the form took to fill, in milliseconds
  --honeypot <text>      value of the hidden trap field
  --recent <n>           recent sign-ups seen from this IP

Output:
  --json                 print the result as JSON
  --mx                   also check the email domain's MX records (DNS query)
  --no-color             plain text even on a colour terminal
  -h, --help             show this help
  -v, --version          show the version

Exit codes: 0 = low, 1 = medium, 2 = high, 3 = usage error.
`;

const VALUE_FLAGS: Record<string, keyof SignupInput | "fill-ms"> = {
  "--email": "email",
  "--name": "name",
  "--company": "company",
  "--phone": "phone",
  "--country": "country",
  "--ip": "ip",
  "--ip-country": "ipCountry",
  "--asn": "asn",
  "--ip-org": "ipOrg",
  "--ua": "userAgent",
  "--user-agent": "userAgent",
  "--honeypot": "honeypot",
  "--recent": "recentSignupsFromIp",
  "--fill-ms": "fill-ms",
};

interface Parsed {
  input: Partial<SignupInput>;
  fillMs?: number;
  json: boolean;
  mx: boolean;
  color: boolean;
  help: boolean;
  version: boolean;
}

class UsageError extends Error {}

function parseArgs(argv: string[]): Parsed {
  const out: Parsed = {
    input: {},
    json: false,
    mx: false,
    color: !!process.stdout.isTTY && !process.env.NO_COLOR,
    help: false,
    version: false,
  };
  const fields = out.input as Record<string, unknown>;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i] as string;
    const eq = arg.indexOf("=");
    const flag = arg.startsWith("--") && eq > 0 ? arg.slice(0, eq) : arg;
    if (flag === "-h" || flag === "--help") out.help = true;
    else if (flag === "-v" || flag === "--version") out.version = true;
    else if (flag === "--json") out.json = true;
    else if (flag === "--mx") out.mx = true;
    else if (flag === "--no-color") out.color = false;
    else if (flag in VALUE_FLAGS) {
      const value = flag !== arg ? arg.slice(eq + 1) : argv[++i];
      if (value === undefined) throw new UsageError(`${flag} needs a value`);
      const key = VALUE_FLAGS[flag] as string;
      if (key === "fill-ms" || key === "recentSignupsFromIp") {
        const n = Number(value);
        if (!Number.isFinite(n) || n < 0) throw new UsageError(`${flag} must be a number`);
        if (key === "fill-ms") out.fillMs = n;
        else fields[key] = n;
      } else fields[key] = value;
    } else throw new UsageError(`unknown option: ${arg}`);
  }
  return out;
}

function render(result: AssessResult, color: boolean): string {
  const paint = (code: string, text: string) => (color ? `\x1b[${code}m${text}\x1b[0m` : text);
  const tone: Record<RiskLevel, string> = { low: "32", medium: "33", high: "31" };
  const lines = [
    `Score: ${paint("1", String(result.score))}/100`,
    `Level: ${paint(`1;${tone[result.level]}`, result.level.toUpperCase())}`,
  ];
  if (result.signals.length === 0) lines.push("Signals: none");
  else {
    lines.push("Signals:");
    const pad = Math.max(...result.signals.map((s) => s.id.length));
    for (const s of result.signals) {
      lines.push(
        `  ${paint("2", `+${String(s.weight).padStart(3)}`)}  ${s.id.padEnd(pad)}  ${s.description}`,
        `        ${" ".repeat(pad)}  ${paint("2", s.evidence)}`,
      );
    }
  }
  return lines.join("\n");
}

const EXIT: Record<RiskLevel, number> = { low: 0, medium: 1, high: 2 };

async function main(argv: string[]): Promise<number> {
  let args: Parsed;
  try {
    args = parseArgs(argv);
  } catch (error) {
    process.stderr.write(`signup-shield: ${(error as Error).message}\nTry --help.\n`);
    return 3;
  }
  if (args.help) {
    process.stdout.write(HELP);
    return 0;
  }
  if (args.version) {
    process.stdout.write(`${VERSION}\n`);
    return 0;
  }
  if (!args.input.email) {
    process.stderr.write("signup-shield: --email is required\nTry --help.\n");
    return 3;
  }
  const now = Date.now();
  const input: SignupInput = {
    ...args.input,
    email: args.input.email,
    ...(args.fillMs !== undefined ? { formStartedAt: now - args.fillMs, submittedAt: now } : {}),
  };
  const result = args.mx ? await assessAsync(input) : assess(input);
  process.stdout.write(
    args.json ? `${JSON.stringify(result, null, 2)}\n` : `${render(result, args.color)}\n`,
  );
  return EXIT[result.level];
}

main(process.argv.slice(2)).then(
  (code) => {
    process.exitCode = code;
  },
  (error: unknown) => {
    process.stderr.write(`signup-shield: ${String(error)}\n`);
    process.exitCode = 3;
  },
);
