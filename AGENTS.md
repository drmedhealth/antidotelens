<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AntidoteLens: rules for contributors and coding agents

AntidoteLens is a **static, client-side** decision-support tool for clinicians assessing a
suspected poisoning: a deterministic toxidrome matcher, tox calculators and cited antidote
reference cards, with an optional BYOK AI explanation.

The app is a static export (`output: "export"`): no route handlers that need a server, no server
actions, no `headers()` or `cookies()`, no middleware/proxy.

## Non-negotiable product rules

1. **Rules data must be cited.** Every toxidrome feature, threshold, formula and antidote card
   points to an entry in `src/data/sources.ts` with a URL, section and `verifiedOn` date.
   Allowed: FDA labels (DailyMed/openFDA), ATSDR, CDC/NIOSH, HHS CHEMM, NLM, peer-reviewed
   guidelines with a DOI. Never use or copy Poisindex, Lexicomp, UpToDate, LITFL or Goldfrank's.
2. **Doses come only from labels or cited guidelines.** Label doses are quoted verbatim with
   section and SPL set ID. Off-label uses are marked and cited (the zod schema enforces it). If a
   dose is not verified, leave it `null` so the app shows "See label / consult poison center".
3. **The ranking is deterministic.** `src/lib/tox/engine.ts` decides; the AI explanation only
   explains it, cites rule ids, never re-ranks and never states doses. Changes to `src/lib/tox/`
   or `src/data/` need tests.
4. **The Poison Center banner is always visible** (1-800-222-1222, tel: link) along with
   "Consult a medical toxicologist", and the one-time clinician attestation stays.
5. **No patient identifiers.** The case form has no free-text or identifier fields; the case is
   kept in memory only. Examples are synthetic. localStorage may hold preferences, the
   attestation flag and encrypted keys only.
6. **Wording.** Never write the banned terms listed in `src/lib/bannedWords.test.ts` (the test
   scans source and docs). Call the app decision support, and show the clinician notice wherever
   AI output appears.
7. **New network destinations** require updating the CSP in `render.yaml`, `SECURITY.md` and the
   privacy page. No data API hosts at runtime.
8. **Accessible (WCAG 2.2 AA).** Likelihood is never colour-only (text label plus score), every
   control works by keyboard, AI results are announced politely, and motion is 150 ms or less and
   off with `prefers-reduced-motion`. Results never wait for an animation. The 3D hero is
   decorative and has a 2D fallback.
9. **Design:** "clinical monitor" style from the tokens in `src/app/globals.css`: tox-lab palette,
   Space Grotesk / Atkinson Hyperlegible / JetBrains Mono, flat surfaces with no decorative
   shadows, solid colours only (no gradients; CI greps for them), dark mode for every surface.

## Layout

| Path                             | What                                                                         |
| -------------------------------- | ---------------------------------------------------------------------------- |
| `src/lib/config/site.ts`         | Brand name, `SITE_URL`, repo URL, Poison Center, `DATA_VERIFIED_ON`.         |
| `src/data/`                      | Cited rules data: sources, toxidromes, antidotes, agents, synthetic samples. |
| `src/lib/tox/`                   | Derivation, calculators, scoring engine, Hunter criteria, note builder.      |
| `src/lib/ai/`                    | Provider adapters (Anthropic SDK + fetch adapters) and the explain prompt.   |
| `src/lib/crypto/`, `src/lib/db/` | Encrypted key vault and IndexedDB device key.                                |
| `src/features/`                  | UI by feature (assess, calculators, antidotes, ai, hero, home, settings).    |
| `src/stores/`                    | zustand stores (settings persisted, case in memory).                         |
| `e2e/`                           | Playwright smoke tests. AI is always mocked via route interception.          |

## Code standards

TypeScript strict with `noUncheckedIndexedAccess`; no `any`, no non-null `!` outside tests;
inline type imports. `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm test`, `npm run build` and
`npm run test:e2e` must pass with zero warnings. Prettier at 100 columns. Comments explain why.
Tests live next to code as `*.test.ts(x)`. Never put real patient data or real keys in code,
fixtures or screenshots. Synthetic examples only.
