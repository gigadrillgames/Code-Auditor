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

No custom application env variables, secrets, hosted configuration, or third-party tracker exist in this batch. .env.example documents this. Record new settings alongside the implementing change. CSP and scanner origin isolation remain release gates.
