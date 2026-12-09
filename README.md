# signup-shield

**Score sign-up forms for fake accounts and bots.** Give it what you know about a registration; get back a risk score from 0 to 100, a level (`low` / `medium` / `high`) and the signals that explain it. It never blocks anything itself: you decide whether to accept, ask for a captcha, ask for verification or refuse.

[![CI](https://github.com/benzepeda/signup-shield/actions/workflows/ci.yml/badge.svg)](https://github.com/benzepeda/signup-shield/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Dependencies: 0](https://img.shields.io/badge/dependencies-0-brightgreen.svg)
![Node 18+ · Deno · Bun · browsers](https://img.shields.io/badge/runs%20on-Node%2018%2B%20%C2%B7%20Deno%20%C2%B7%20Bun%20%C2%B7%20browsers-informational.svg)

**[Live demo](https://benzepeda.github.io/signup-shield/)** · [Leer en español](README.es.md)

## Why

Every open sign-up form attracts throw-away accounts, scripted registrations and spam. Most of them leave the same traces: disposable inboxes, keyboard-mash names, forms filled in under a second, data-centre IPs. signup-shield checks those traces in one call, with no service to pay for and no data leaving your server.

## Install

```sh
npm install github:benzepeda/signup-shield
```

It is installed straight from GitHub (it is not published on npm); the package builds itself on install. TypeScript types, ESM and CommonJS are included. **Zero runtime dependencies.**

## Usage

```ts
import { assess } from "signup-shield";

const result = assess({
  email: "xk29381745@example.net",
  name: "asdf",
  userAgent: req.headers["user-agent"],
  formStartedAt: Number(req.body.form_started_at), // ms, rendered into the form
});

if (result.level === "high") return res.status(403).end();
if (result.level === "medium") return askForCaptcha();
```

Real output of that call (form sent 2.1 s after it was shown, from a Python script):

```json
{
  "score": 90,
  "level": "high",
  "signals": [
    {
      "id": "too-fast",
      "weight": 30,
      "description": "Form submitted faster than a person types",
      "evidence": "filled in 2.1 s (minimum 3.0 s)"
    },
    {
      "id": "name-junk",
      "weight": 25,
      "description": "Name looks like a test or junk value",
      "evidence": "\"asdf\" (placeholder word \"asdf\")"
    },
    {
      "id": "email-random",
      "weight": 20,
      "description": "Email local part looks randomly generated",
      "evidence": "x***@example.net (5+ digits in a row)"
    },
    {
      "id": "user-agent",
      "weight": 15,
      "description": "User agent is missing, scripted or inconsistent",
      "evidence": "\"python-requests/2.31.0\" (HTTP tool or script)"
    }
  ],
  "version": "0.1.0"
}
```

Evidence is trimmed and never contains a full email address (`x***@example.net`) or a full phone number, so results are safe to log.

### What you can pass

Everything except `email` is optional. Pass what you have; signals without data simply do not run.

| Field                          | Example                                      | Used by                             |
| ------------------------------ | -------------------------------------------- | ----------------------------------- |
| `email`                        | `"ana@example.com"`                          | all `email-*` signals               |
| `name`                         | `"Ana García"`                               | `name-junk`, `name-equals-email`    |
| `company`                      | `"Acme S.A."`                                | `company-junk`                      |
| `phone`                        | `"+52 55 1234 5678"`                         | `phone-invalid`                     |
| `country`                      | `"MX"` (ISO-2, as declared)                  | `phone-invalid`, `country-mismatch` |
| `ip`                           | `"203.0.113.5"`                              | informational only                  |
| `ipCountry`                    | `"US"` (if you resolve it)                   | `country-mismatch`                  |
| `asn` / `ipOrg`                | `16509` / `"DigitalOcean, LLC"`              | `hosting-asn`                       |
| `userAgent`                    | request header                               | `user-agent`                        |
| `formStartedAt`, `submittedAt` | ms or `Date` (`submittedAt` defaults to now) | `too-fast`                          |
| `honeypot`                     | value of a hidden trap field                 | `honeypot`                          |
| `recentSignupsFromIp`          | a counter your app keeps                     | `ip-velocity`                       |

signup-shield does not look up IP addresses. If you already have the IP's country or ASN (from your CDN, load balancer or your own database), pass them in.

### Async version with an MX check

```ts
import { assessAsync, checkEmailDomain } from "signup-shield";

const result = await assessAsync(input); // same as assess() + email-mx
const mx = await checkEmailDomain("ana@example.com"); // { hasMx: true | false | null, reason? }
```

`checkEmailDomain` asks DNS for MX records (Node, Bun and Deno). A domain with no MX, a domain that does not exist and a "null MX" ([RFC 7505](https://www.rfc-editor.org/rfc/rfc7505)) all count as `hasMx: false`. Timeouts, resolver errors and runtimes without DNS (browsers) give `hasMx: null`: in that case `email-mx` is reported with weight 0 and says the check was skipped. Big providers (Gmail, Outlook, Yahoo, iCloud…) are answered without a query. You can plug in your own resolver (`options.mx.resolveMx`) or cache (`options.mxLookup`).

## Signals

The score is the sum of the weights of the signals that fired, capped at 100. Default levels: **low** < 30 ≤ **medium** < 60 ≤ **high**.

| id                  | What it detects                                                                                                          | Default weight |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------ | -------------: |
| `honeypot`          | The hidden trap field has a value. **Hard rule: score 100, level high.**                                                 |            100 |
| `email-denylist`    | Email domain (or a subdomain) is in your `denyDomains`.                                                                  |            100 |
| `email-disposable`  | Disposable / temporary inbox domain (bundled list + your own).                                                           |             40 |
| `email-invalid`     | Email missing or impossible (no `@`, bad domain, spaces…).                                                               |             40 |
| `email-mx`          | Domain cannot receive mail: no MX, null MX or does not exist. Only in `assessAsync`.                                     |             30 |
| `too-fast`          | Form submitted faster than `minFillMs` (3 s). **Under 1 s is a hard rule: score 100, level high.**                       |             30 |
| `name-junk`         | Test or junk name: test, asdf, qwerty, prueba, teste, essai…, keyboard runs, `aaa`, only digits, one letter, URLs.       |             25 |
| `hosting-asn`       | IP from a cloud, hosting, VPN or proxy network, by ASN or by organisation name.                                          |             25 |
| `ip-velocity`       | `recentSignupsFromIp` is above `maxSignupsPerIp` (3).                                                                    |             25 |
| `email-random`      | Local part looks generated: 5+ digits in a row, no vowels, > 20 chars with no separators, high-entropy letter/digit mix. |             20 |
| `country-mismatch`  | Declared country differs from the IP's country (only when both are given).                                               |             20 |
| `company-junk`      | Company is generic or junk: "Company", "N/A", "Mi empresa", "test", one letter…                                          |             15 |
| `phone-invalid`     | Impossible length or calling code for the declared country (69 countries), all-same or sequential digits.                |             15 |
| `user-agent`        | Empty, HTTP tool (curl, wget, python-requests, Go-http-client…), headless browser, crawler or self-contradicting.        |             15 |
| `email-typo`        | Misspelled provider (gmial.com, hotmial.com, outlok.com, yaho.com…) or `.con`; evidence suggests the fix.                |             10 |
| `name-equals-email` | The name field is exactly the email's local part (`jsmith84` / `jsmith84@…`). Full names like "Juan Pérez" don't count.  |             10 |
| `email-plus`        | `+alias` address, which makes repeat sign-ups trivial.                                                                   |              5 |

Names are checked by whole words after removing accents, so "Testa", "Laverty" or "Ng" are fine; names in Chinese, Japanese and Korean are not treated as "one letter".

## Configuration

```ts
import { assess, addDisposableDomains } from "signup-shield";

const result = assess(input, {
  weights: { "hosting-asn": 10, "country-mismatch": 5 }, // B2B audience on corporate VPNs
  thresholds: { medium: 40, high: 70 },
  disable: ["email-plus"],
  allowDomains: ["mycompany.example"], // trusted: every email signal is skipped
  denyDomains: ["spammy.example"], // raises email-denylist (100)
  extraDisposableDomains: ["new-burner.example"],
  extraHostingAsns: [64500, "AS64501"],
  minFillMs: 5000, // default 3000
  maxSignupsPerIp: 5, // default 3
});

// Or add disposable domains once, for every later call:
addDisposableDomains(["another-burner.example"]);
```

Also exported: `DEFAULT_WEIGHTS`, `DEFAULT_THRESHOLDS`, `SIGNAL_IDS`, `levelFor(score, thresholds)`, `isDisposableDomain`, `suggestDomain`, `phoneProblem`, `userAgentProblem`, `COUNTRIES`, `getCountryRule`, `VERSION` and all the types.

Hard rules (filled honeypot, form sent in under 1 s) give 100 whatever the weights; disable the signal if you do not want them.

## Framework examples

- [Express middleware](examples/express.ts): 403 on high, captcha on medium.
- [Next.js App Router route handler](examples/nextjs-route.ts): same, with `assessAsync`.
- [Plain Node `http`](examples/plain-node.ts): no framework, custom weights.

None of them adds a dependency to this package.

**Tips:** render `formStartedAt` into the form when you serve it (sign it with an HMAC so it cannot be forged), add a hidden honeypot input such as `<input name="website" tabindex="-1" autocomplete="off">` that is invisible to people, and keep a per-IP counter for `recentSignupsFromIp`.

## CLI

```sh
npx signup-shield --email test12345@example.net --name asdf --ua "curl/8.4.0" --fill-ms 600
```

```
Score: 100/100
Level: HIGH
Signals:
  + 30  too-fast      Form submitted in under one second
                      filled in 0.6 s (minimum 3.0 s)
  + 25  name-junk     Name looks like a test or junk value
                      "asdf" (placeholder word "asdf")
  + 20  email-random  Email local part looks randomly generated
                      t***@example.net (5+ digits in a row)
  + 15  user-agent    User agent is missing, scripted or inconsistent
                      "curl/8.4.0" (HTTP tool or script)
```

Options: `--email --name --company --phone --country --ip --ip-country --asn --ip-org --ua --fill-ms --honeypot --recent`, plus `--json` (JSON output), `--mx` (include the MX lookup), `--no-color`, `--help`, `--version`. Colour is used only on a terminal and respects `NO_COLOR`.

| Exit code | Meaning     |
| --------: | ----------- |
|         0 | low         |
|         1 | medium      |
|         2 | high        |
|         3 | usage error |

```sh
signup-shield --email "$EMAIL" --name "$NAME" --json > risk.json || echo "not low"
```

## Runtimes

Node 18+, Bun and Deno. In browsers everything works except the MX lookup, which is skipped and reported as such (see the [demo](https://benzepeda.github.io/signup-shield/)).

With Deno or Bun, install it the same way (`npm install github:benzepeda/signup-shield` in a project with a `package.json`) and `import { assess } from "signup-shield"`. CI imports the build in both runtimes on every push.

## Privacy

signup-shield sends nothing anywhere. All checks run in your process with bundled lists. The only network activity is the DNS query for MX records, and only when you call `assessAsync`, `checkEmailDomain` or the CLI with `--mx`. IP addresses are never looked up.

## Limitations

- It does **not** replace a captcha, email verification or a human review. It tells you which sign-ups deserve one.
- It **will** produce false positives: people sign up from VPNs, while travelling, with odd but real names, or with `+aliases`. Tune weights and thresholds to your audience and look at the signals, not only the score.
- The disposable-domain and ASN lists are **never complete**. New throw-away services appear every week; add your own.
- Client-side values (fill time, honeypot) can be faked by a determined attacker. They stop the cheap bots, which are most of them.
- Phone rules check length and calling code only, not whether a number exists.

## Data sources and licences

| Data                                                  | Source                                                                                                         | Licence                                                       |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Disposable domains (`src/data/disposable-domains.ts`) | Subset of [disposable-email-domains](https://github.com/disposable-email-domains/disposable-email-domains)     | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Hosting / VPN ASNs (`src/data/hosting-asns.ts`)       | Compiled for this project from public RIR WHOIS records (ARIN, RIPE NCC, APNIC, LACNIC, AFRINIC) and PeeringDB | MIT (this project)                                            |
| Typo domains, junk words                              | Written for this project                                                                                       | MIT (this project)                                            |
| Phone rules (`src/countries/`)                        | Compiled for this project from ITU-T E.164 assignments and national numbering plans                            | MIT (this project)                                            |

No commercial IP-geolocation database is bundled or required.

## Contributing

Contributions are welcome, especially:

- **A country**: add `src/countries/xx.ts`, register it in `src/countries/index.ts` and add a valid and an invalid number to `test/signals/phone-invalid.test.ts`.
- **A signal**: one file in `src/signals/`, a default weight in `src/defaults.ts`, a test that fires and one that does not, a row in the table above.
- **Disposable domains or ASNs**: keep the lists sorted and cite the public source in the PR.

See [CONTRIBUTING.md](CONTRIBUTING.md). Please follow the [Code of Conduct](CODE_OF_CONDUCT.md) and report vulnerabilities as described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © Ben Zepeda
