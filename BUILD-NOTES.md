# NEXUS-CANVAS-BUILD-01

Base main at 6e70cf35b80af6c77988d4af7bcafa01f3d45d3e. The release covers five synthetic tabs only. All other implementation remains on HOLD.

## Delivered

- Credit shows scenario coverage, funding gap, reasons, follow-up actions and missing evidence.
- Policy compares sample limits against available metrics. The exceptions filter includes missing data. Funding gap review remains separate.
- Documents filters existing evidence and toggles a local follow-up checklist. Leaving the tab clears the checklist. No upload or request is sent.
- Outputs previews and downloads a synthetic credit summary or evidence register as plain text. No external delivery.
- Timeline filters fixed demo events by type and reverses their order. The input is newest first.

The scenario selector is shared across the five tabs while mounted. The existing workspace header and Financial view continue to show the base case. No persistent state, new service, subscription or dependency was added.

## Open decisions

The UI labels unresolved decisions **SYNTHETIC - decision pending**.

| Stub | Decision still needed |
| --- | --- |
| Identity and evidence ownership | Institutional identity, formal business owners and authorised roles |
| Credit recommendation and policy exceptions | Approved thresholds, delegated authority, independent review and escalation forum |
| Document provenance and follow-up | Case/Application relationship, authoritative storage, ownership amendment rights and permitted write boundaries |
| Draft outputs | Approved templates, disclosure rules, release authority and destinations |
| Timeline | Authoritative event source, retention, access, integrity and record ownership |

The sample thresholds and fixture verification flags have no institutional authority. No production decisions, live communications or protected programme allocations are made.

## Verification

Node 24.22.3 and npm 11.19.1. Installed the existing manifest with npm install --no-audit --no-fund --no-package-lock using a temporary cache. npm warned about a deprecated transitive uuid version and esbuild install script policy. No dependency upgrades were made.

- `node tests/review.test.mjs` ran four passing logic tests using Node's TypeScript support.
- `npm run build` passed TypeScript and Vite production compilation.
- An in-memory React server render checked all five components for their specific content and pending label. Browser interaction and visual regression tests were not run.
