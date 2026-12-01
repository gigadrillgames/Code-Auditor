# ThinkBlox Code Auditor

Private P01 bootstrap candidate. Not a functioning auditing product. Do not submit source code, promote publicly, or accept payments.

## Local development

Node.js 24 LTS and npm. Review package versions, licenses, lockfile and audit before installing. Generate package-lock.json locally (`npm install --package-lock-only --ignore-scripts`), review it, then `npm ci`. Run `npm run lint`, `npm run typecheck`, `npm run build` and `npm run dev`. Visit http://127.0.0.1:3000 and /scan.

No tracker, auth, database, payment provider or scanner dependencies are installed. No credentials required. The noindex header is not access control; do not expose this site publicly until approval.

See PROJECT_MEMORY.md and docs/CONFIGURATION_REGISTER.md for gates and verified state.
