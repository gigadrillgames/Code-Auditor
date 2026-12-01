# Configuration register

As of 2026-12-01 PHT: proposed source snapshot only; no deployed values verified.

| Exact setting | Purpose / component / scope | Type, allowed values, safe default, missing behavior | Required / secret | Dependencies, security, activation | Verification / rollback |
|---|---|---|---|---|---|
| Node.js engines.node | Node runtime for local build and hosting | semver >=24 <25; unsupported versions rejected by npm engine-strict | Required / no | npm, Next; restart/rebuild after change | node --version; restore supported Node 24 |
| engine-strict | npm dependency runtime guard | boolean true; default in project .npmrc | Required / no | npm; install-time | npm config get engine-strict; restore true |
| save-exact | npm direct dependency pinning | boolean true; default in .npmrc | Required / no | npm; install-time | npm config get save-exact; restore true |
| poweredByHeader | Next response metadata | boolean false | Optional / no | Next; rebuild/redeploy | inspect response headers; restore false |
| X-Robots-Tag | Prevent indexing development content (not access control) | noindex, nofollow | Required prelaunch / no | Next/hosting; rebuild/redeploy | inspect headers; retain until public release approval |
| X-Content-Type-Options | Prevent MIME sniffing | nosniff | Required / no | Next/hosting; rebuild/redeploy | inspect response; restore nosniff |
| Referrer-Policy | Reduce outbound referrer disclosure | no-referrer | Required / no | Next/hosting; rebuild/redeploy | inspect response; restore no-referrer |
| X-Frame-Options | Deny framing | DENY | Required / no | Next/hosting; rebuild/redeploy | inspect response; restore DENY |

No custom application environment variables or secrets are introduced by the tracker candidate. Hosted values remain unverified. CSP and scanner origin isolation remain release gates.

## P01 tracker candidate — 2026-12-02 PHT

| Exact setting | Purpose / component / scope | Type, allowed values, safe default, missing behavior | Required / secret | Dependencies, security, activation | Verification / rollback |
|---|---|---|---|---|---|
| TRACKER_SRC | Contest traffic script, browser root-layout component on current prelaunch pages | Fixed HTTPS URL https://www.ship-or-die.com/hackathon/verify.js; no arbitrary override; not requested before affirmative consent | Required for contest verification / no | External executable JavaScript can access the document; rebuild/redeploy after change | Check request origin and head element after consent; revert patch to disable |
| SITE_ID / data-site | Organizer-assigned site identifier, browser script attribute | Fixed public identifier supplied by dashboard; no secret; missing/incorrect value prevents reliable attribution | Required for contest verification / no | Bound to registered website; rebuild/redeploy on change | Compare with dashboard, check installation; revert patch to disable |
| SCRIPT_ID | DOM identifier for single script instance | Fixed tbca-hackathon-tracker; absent until opt-in; duplicates blocked | Required by component / no | Same-document lifecycle; rebuild/redeploy | Inspect document head; revert patch |
| Tracking consent | Browser component, current document session only | undecided by default; affirmative click loads script; decline sends no tracker request; stop reloads without restoring consent | Required before script load / no | No app-side consent persistence; provider storage behavior unverified; reload stops current document execution but cannot undo prior transmissions | Test decline, opt-in, reload and load failure; revert patch |

Evidence: dashboard-supplied snippet; provider script body could not be independently retrieved during preparation. This is a proposed source configuration, not deployed evidence. Verify actual network requests and organizer acceptance of consent-triggered insertion before promotion. Do not enable customer file selection, scan results, payments, or authentication in any document with this tracker. Obtain organizer approval for isolated scanner origin before enabling scanning. No claim is made that removing a script erases provider data or cookies.


## R06 verification evidence

- 2026-12-02 PHT: tracker candidate applied locally.
- Build, lint and typecheck passed.
- Script load observed after consent.
- Hosted tracker connection remains unverified.
- Repository-local core.sshCommand uses the dedicated
  Gigadrillgames SSH key with IdentitiesOnly=yes.
- Git origin uses SSH; authentication previously passed.
- Private keys remain outside the repository and backups.
- No environment variables introduced.
- Scanner isolation and hosted verification remain mandatory.
- Rollback: revert the tracker patch or approved commit.

