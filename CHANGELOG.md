# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.1.0] - 2026-12-08

### Added

- `assess()` (sync) and `assessAsync()` (adds an MX lookup) returning a 0-100 score, a level and explained signals.
- `checkEmailDomain()` with null-MX (RFC 7505) handling, timeouts and pluggable resolvers; works in Node, Bun and Deno and degrades gracefully in browsers.
- 17 signals: `honeypot`, `too-fast`, `email-invalid`, `email-denylist`, `email-disposable`, `email-mx`, `email-random`, `email-typo`, `email-plus`, `name-junk`, `name-equals-email`, `company-junk`, `phone-invalid`, `country-mismatch`, `hosting-asn`, `user-agent`, `ip-velocity`.
- Options for weights, thresholds, disabled signals, allow/deny domains, extra disposable domains and ASNs, `minFillMs` and `maxSignupsPerIp`.
- Phone numbering rules for 69 countries in the Americas, Europe, Africa, Asia and Oceania.
- `signup-shield` CLI with text or JSON output and exit codes 0 / 1 / 2 by level.
- Express, Next.js and plain Node examples, and a browser demo for GitHub Pages.
