# Dependency and license register (initial candidates)

2026-12-01 PHT. Direct runtime version candidates: next 16.4.6, react 19.3.1, react-dom 19.3.1 (public npm listings). Dev dependencies have bounded major ranges pending resolution in the local lockfile. No package install or transitive license/security audit performed in this environment.

Review `npm view <package>@<version> version license engines peerDependencies` for each resolved direct dependency and inspect transitive licenses, notices, source and advisories before commercial distribution. MIT is expected for Next.js, React, React DOM, Tailwind, PostCSS, ESLint and their Next integration; TypeScript and some type packages use different terms. Do not treat expected licenses as verified for resolved packages.

References: https://www.npmjs.com/package/next?activeTab=versions ; https://www.npmjs.com/package/react ; https://www.npmjs.com/package/react-dom ; https://github.com/vercel/next.js/security/advisories . No rule pack or competitor source used.
