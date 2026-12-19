# BUILD-03 — Financing branch comparison

19 December 2026 · Advisory report for owner review · RM0

**Recommendation** — Keep the current main application. Use v2 as the reference for selected demo interactions. Neither financing branch should be merged wholesale. The two branches contain the same interactive implementation. Choosing both would duplicate the review work.

## Evidence

Static review in azamkassim/nexus-design-system. The snapshots below anchor this report even if branches advance.

| Snapshot | Commit | Ahead / behind main |
| --- | --- | --- |
| `main` | `6e70cf35b80af6c77988d4af7bcafa01f3d45d3e` | baseline |
| `feat/nexus-financing-command-center-v1` | `6c3a492169c90e4c3e3e71fc0d43660a97024697` | 31 / 10 |
| `feat/nexus-financing-demo-v2` | `c6374c2f5ce20012492d85092a1ad345a66318df` | 21 / 10 |
| `build/canvas-placeholders-01` | `003284ada5345ced4f8d0b1ce1433b46b208e547` | draft context only |
| `build/canvas-hygiene-02` | `00e6e63261eecb71f7efb2fb34f39b0ab14c54cd` | draft context only |

Both financing branches diverge from main at `d64ba73f9fc6484d87137eed7c3cab70d5c3ac95`. The [v1 history](https://github.com/azamkassim/nexus-design-system/compare/main...6c3a492169c90e4c3e3e71fc0d43660a97024697) changes 16 paths from that base. The [v2 history](https://github.com/azamkassim/nexus-design-system/compare/main...c6374c2f5ce20012492d85092a1ad345a66318df) changes 18. Draft [#3](https://github.com/azamkassim/nexus-design-system/pull/3) tracks v2. These counts describe branch history. To compare the tips directly, I checked file object IDs across the union of those 18 paths and inspected the differences.

## Verified differences between v1 and v2

| Path | v1 | v2 | Review disposition |
| --- | --- | --- | --- |
| `src/data/demo.ts` | Earlier display text | Five lines differ. Line 48 changes an engine purpose, line 92 a task title and lines 156, 165 and 177 the reuse labels. The four exported collections are unchanged in structure. | Review only the synthetic labels for clarity. No second data model is needed. |
| `src/index.css` | Four status variants apply a shared custom badge class. | Lines 88, 92, 96 and 100 apply the underlying utilities directly. | Prefer the intended badge appearance. Translate it into the current theme if adopted. |
| `vite.config.ts` | Four aliases use __dirname. | Lines 10–13 use import.meta.dirname. | [#8](https://github.com/azamkassim/nexus-design-system/pull/8) already proposes that alias change. Avoid duplicating it. |
| `postcss.config.js` | Retained alongside the Tailwind Vite plugin | Removed | Keep main's PostCSS configuration while it uses Tailwind 3. |
| `tailwind.config.ts` | Retained | Removed | Preserve main's JSON token mapping. The v2 removal belongs to a separate Tailwind 4 migration. |

The other 13 changed paths have identical blobs across the financing tips. In particular, `src/App.tsx` (a90a436ba93e), `src/domain/nexus.ts` (5fb340753c5b) and `src/state/useNexusDemoState.ts` (8abafb636307) match. The other ten are the CI workflow, both Storybook configuration files, index.html, package.json, App.stories.tsx, main.tsx, nexus-app.css, vite-env.d.ts and tsconfig.json.

## Overlap and conflicts with main

Both financing branches and main independently added different versions of `src/App.tsx`, `src/main.tsx`, `index.html` and `.github/workflows/ci.yml`. Both sides also edited `package.json`, `src/index.css` and `tsconfig.json`. These seven shared paths require review. No merge was attempted, so exact Git conflict hunks and runtime compatibility remain unverified.

| Area | Observed overlap | Recommendation |
| --- | --- | --- |
| Navigation and credit | Financing App uses dashboard, workspace and engines modes. Main has tab navigation, evidence, tasks, financial scenarios and presentations. [#7](https://github.com/azamkassim/nexus-design-system/pull/7) adds five interactive views on that shell. | Preserve the existing shell, cashflow assessment and presentation engine. Evaluate the workspace selector and engine overview independently. Drop the replacement root and entry point from the proposed adoption. |
| Tasks and evidence | Financing types include IDs, owners, section status, field sources, evidence states and reuse destinations. Main uses simpler task and verification fields. | Reuse the source and reuse-destination display patterns. Keep derived evidence distinct from verified evidence. Review the task-state mapping before adopting any labels. |
| Workflow | The shared hook uses React state for saving drafts, review, simulated approval, return, task completion, reassignment and reset. It retains a last-event message. | Consider reset and draft editing for synthetic demonstrations. Exclude simulated approval and reassignment as authority controls. A last-event message cannot establish an audit history. |
| Tooling | Both financing manifests declare React 19, Tailwind 4, Storybook 10 and TypeScript 7. Main declares React 18, Tailwind 3, Storybook 8 and TypeScript 5. Financing CI builds Storybook with npm install. Draft #8 adds locked installs, lint and Vitest. | Retain #8's checks if accepted. Do not transplant either financing manifest, workflow or global CSS. Consider the Default story as a visual example only after compatibility review. |

## Advisory adoption order

1. Retain main as the comparison baseline. Review #7 and #8 on their own merits first. They remain draft work.
2. If the owner separately authorises reuse, assess v2's workspace navigation, field provenance and synthetic draft/reset interactions individually against the retained shell. Check that existing scenarios, evidence indicators and presentations remain accessible.
3. Keep both histories intact. Exclude duplicate v1 components, independent tooling migrations and any interpretation of a demo action as an institutional decision. No branch deletion or PR disposition is requested.

NEXUS-ONE remains programme authority. Identity, approval and system-of-record positions remain **SYNTHETIC - decision pending**. This review used repository metadata and source only. No app execution, dependency changes, programme allocations or implementation were performed.
