# Contributing to signup-shield

Thanks for helping! Issues and pull requests are welcome.

## Getting started

```sh
git clone https://github.com/benzepeda/signup-shield.git
cd signup-shield
npm install        # also builds dist/
npm test           # vitest with coverage (lines > 90 %, branches > 85 %)
npm run lint       # tsc, eslint and prettier
npm run build
```

`npm run format` fixes formatting. `npm run build:demo` rebuilds and copies the library into `docs/` for the demo.

## Ground rules

- **No runtime dependencies.** Dev dependencies are fine.
- **No real personal data** in code, tests or issues. Use `example.com`, `example.org`, `example.net` addresses and IPs from the documentation ranges (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`, `2001:db8::/32`).
- **Only openly licensed data.** Every list in `src/data/` names its source and licence at the top. Do not add data from proprietary or commercially licensed databases.
- Keep false positives low: a real person with an unusual name, a VPN or a `+alias` must not end up `high` on their own.

## Adding a country

1. Create `src/countries/xx.ts` (ISO 3166-1 alpha-2, lower case) following the existing files: calling code, valid lengths of the national number (without the trunk prefix) and the trunk prefix, if any.
2. Import it in `src/countries/index.ts` and add it to the list.
3. Add a valid and an invalid number to `test/signals/phone-invalid.test.ts`.
4. Cite the numbering plan you used in the PR description.

## Adding a signal

1. One file in `src/signals/` that exports a `SignalCheck` and returns `null` or `{ description, evidence }`. The description is one line in English; the evidence is short and never contains a full email address or phone number.
2. Add the id to `SignalId` in `src/types.ts` and a default weight in `src/defaults.ts`.
3. Register it in `src/signals/index.ts`.
4. Add `test/signals/<id>.test.ts` with cases that fire and cases that do not, and at least one end-to-end case in `test/cases/`.
5. Add a row to the signals table in `README.md`.

## Adding disposable domains or ASNs

Keep `src/data/disposable-domains.ts` sorted and lower case. Link the public source for each addition in the PR. For ASNs, link the RIR or PeeringDB record that shows the network is a hosting, cloud or VPN provider.

## Commits and pull requests

Use short messages in the style `feat: …`, `fix: …`, `docs: …`, `test: …`, `chore: …`, `ci: …`. Make sure `npm run lint`, `npm test` and `npm run build` pass before opening the PR. Add a line to `CHANGELOG.md` under "Unreleased" for user-visible changes.
