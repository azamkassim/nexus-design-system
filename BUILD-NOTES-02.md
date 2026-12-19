# BUILD-02 — Build hygiene and tests

19 December 2026 · Draft for owner review · RM0

## Base review

Stacked on PR #7 at `003284ada5345ced4f8d0b1ce1433b46b208e547`. Its four Node tests passed before migration. Its original build workflow installed without a lockfile, omitted lint and tests, and targeted main for pull requests. The old lint command lacked a declared ESLint toolchain. Manual browser testing and owner review of #7 remain outstanding.

## Changes

- Added npm lockfile v3, ESLint flat configuration for JavaScript and TypeScript, and Vitest. The same four synthetic logic tests now run via npm test.
- Removed tokens:build because its generator was absent and no tracked caller used it. Tailwind continues to import tokens/design-tokens.json directly.
- CI uses Node 24, lockfile caching, npm ci, lint with zero warnings, tests and production build. Includes pull requests targeting the BUILD-01 branch. Hosted CI status is separate from local verification.
- Updated development tooling to Vite 8, React plugin 6, Vitest 5 and ESLint 10. Vite aliases use import.meta.dirname. Removed an unnecessary regex escape without changing quote escaping. Runtime dependency declarations are unchanged.
- Ignored dependency, coverage and build output directories.

## Clean verification

Detached checkout of 9db5a13, Node 24.22.3, npm 11.19.1. The sandbox denied an esbuild postinstall process on the first offline attempt. The permitted retry passed. The checkout had no tracked changes before or after verification.

| Check | Result |
| --- | --- |
| npm ci --no-audit --no-fund | Passed with uuid deprecation and esbuild install-script policy notices |
| npm run lint | Passed, zero warnings |
| npm test | 4 passed in 1 file covering limits, exceptions, event ordering and synthetic draft labels |
| npm run build | TypeScript and Vite production build passed |

## npm audit record

The initial tooling selection reported 3 critical and 5 moderate findings. After updating development tools, npm audit returned exit 1 with 3 moderate findings and zero high or critical findings. npm audit --omit=dev returned exit 0 with zero findings.

The remaining chain is @storybook/addon-essentials → @storybook/addon-actions → uuid 9.0.1. See [GHSA-w5hq-g745-h8pq](https://github.com/advisories/GHSA-w5hq-g745-h8pq). npm proposed a forced breaking downgrade of addon-essentials to 7.0.6. That change was excluded. Storybook and browser compatibility were not tested.

Only BUILD-02 is covered. No programme allocations, integrations or authority decisions. Owner review and roadmap sign-off remain pending.
