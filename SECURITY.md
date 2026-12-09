# Security policy

## Supported versions

Only the latest release on the `main` branch receives fixes.

## Reporting a vulnerability

Please **do not open a public issue** for security problems.

Report it privately on GitHub: open the repository's **Security tab → Report a vulnerability**. Include what you found, how to reproduce it and the impact you expect. You will get an answer there; please allow a reasonable time for a fix before disclosing it publicly.

## Scope

Examples of what counts as a vulnerability here:

- An input that crashes `assess` / `assessAsync`, makes it hang, or takes excessive CPU (for example, catastrophic regular-expression backtracking).
- Evidence strings that leak a full email address or phone number.
- The library or CLI sending data anywhere other than the documented MX DNS query.

A sign-up that is scored too low or too high is a detection-quality issue, not a vulnerability: please open a normal issue for those.
