# AntidoteLens

**Toxidrome matching, tox calculators and cited antidote references, on one screen.** An
open-source, bring-your-own-key decision-support tool for clinicians assessing a suspected
poisoning.

Enter vitals, the exam, a few labs and the suspected agents. AntidoteLens ranks 13 toxidrome
patterns with a **transparent, deterministic score** (every point traced to a finding and a
source), checks the Hunter serotonin toxicity criteria, works out the anion gap, osmolal gap and
QTc, and links to antidote reference cards whose doses are **quoted verbatim from the FDA label**
with the section and SPL set ID. Copy the whole assessment as a cited note or print it. An
optional AI explanation (your own key) explains the ranking in plain words; it never re-ranks and
never gives doses.

> **Call your Poison Center: 1-800-222-1222 (US).** Consult a medical toxicologist. AntidoteLens is
> decision support for clinicians; it does not replace clinical judgement, a poison center or the
> current product label. Not medical advice.

- **Live site:** https://antidotelens.com
- **Licence:** MIT · Developed by Dr. Nilesh Panchal
- **Support the project:** [/support](https://antidotelens.com/support) ·
  [GitHub Sponsors](https://github.com/sponsors/drmedhealth)

---

## Features

| Area                      | What you get                                                                                                                                                                                                                                                                                                                                   |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Toxidrome matcher**     | 13 patterns (sympathomimetic, anticholinergic, cholinergic, opioid, sedative-hypnotic, serotonin, NMS, salicylate, sodium-channel blockade, toxic alcohol, methemoglobinemia, cyanide, carbon monoxide). Ranked as bars with a numeric score; tap a row for each finding's weight, what argues against it, what was not assessed, and sources. |
| **Hunter criteria**       | The five Hunter decision rules (Dunkley et al., QJM 2003), applied only when a serotonergic agent is recorded.                                                                                                                                                                                                                                 |
| **Calculators**           | Anion gap; osmolal gap with an ethanol term (conventional or SI units, choice of ethanol factor); QTc by Bazett and Fridericia; acetaminophen nomogram check with its limits stated (single acute ingestion, 4 to 24 h, known time; refuses otherwise).                                                                                        |
| **Antidote reference**    | 27 cards. Label doses quoted verbatim with label section, DailyMed link and SPL set ID. Off-label uses clearly marked and each cited to a guideline or review. Where no dose could be verified: "See label / consult poison center".                                                                                                           |
| **Copy as note / print**  | Plain-text note with the ranking, calculations, cards to review, every source and the verification date. A print view for the chart.                                                                                                                                                                                                           |
| **AI explanation (BYOK)** | Optional. Explains the deterministic result in plain language, cites rule ids, says when unsure. Never re-ranks and never states doses.                                                                                                                                                                                                        |
| **Safety rails**          | Persistent Poison Center banner with a tap-to-call link, one-time clinician attestation, no free-text or identifier fields, °F/°C and mg/dL/mmol/L switches, /coverage page listing gaps.                                                                                                                                                      |
| **Interface**             | Monitor-style vitals tiles, light/dark/system themes, works at 320 px, keyboard and screen-reader friendly, motion under 150 ms and off with reduced motion. Results never wait for an animation.                                                                                                                                              |

## How it works

```
 vitals + exam + labs + agents ──► derive (tri-state: yes / no / not assessed)
        │                                 │
        │                ┌────────────────┼──────────────────┐
        ▼                ▼                ▼                  ▼
   calculators    toxidrome rules   Hunter criteria   suspected-agent tags
   (AG, OG, QTc)  score = Σ for − Σ against                  │
        │                │                                   ▼
        └────────────────┴──────────► ranking + antidote cards to review
                                                │
                     copy note / print ◄────────┤
                     optional AI explanation ◄──┘  (reads the result, cannot change it)
```

- **Scoring.** Each pattern has weighted findings that support it and findings that argue
  against it. Score = sum of supporting weights present minus sum of conflicting weights present.
  Findings not assessed count for nothing and are listed as "would help". Bands: _strong_ (score
  7+ with 3+ supporting findings), _possible_ (4+), _weak_ (above 0), otherwise not supported.
- **Antidote cards** are suggested from suspected-agent tags and from patterns with at least a
  possible match. They are a reading list, never an order.
- Everything runs in the browser. No case data is stored; a reload clears it.

## Data sources and licences

All rule data lives in `src/data/` and is validated with zod at test time. Every rule carries a
citation with a URL and a `verifiedOn` date (all currently **2026-12-05**); see `/coverage` in the
app for the full list.

| Data                  | Source                                                                                                   | Licence / status                    |
| --------------------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Label dose quotes     | FDA Structured Product Labels via DailyMed (NLM), section numbers and SPL set IDs                        | US government work, public domain   |
| Toxidrome features    | HHS CHEMM toxidrome cards, CDC toxidrome chart, ATSDR Medical Management Guidelines, CDC carbon monoxide | US government works, public domain  |
| Criteria and formulas | Peer-reviewed articles (Hunter / Dunkley 2003, Bazett, Fridericia, Rumack-Matthew, Kraut, Purssell…)     | Cited by DOI; facts, not reproduced |
| Off-label uses        | Guidelines and peer-reviewed reviews cited per card, with DOIs                                           | Cited; short factual summaries      |
| Poison Help number    | HRSA Poison Help; confirmed in the acetylcysteine label                                                  | Public information                  |

AntidoteLens does **not** use Poisindex, Lexicomp, UpToDate, LITFL or Goldfrank's content, and does
not reproduce copyrighted figures (the nomogram plot is drawn from the published treatment-line
equation).

## Coverage and gaps

See `/coverage` in the app. In short:

- 13 toxidrome patterns, 92 supporting and 16 conflicting feature rules.
- 27 antidote cards: 18 label-only, 3 label plus off-label, 6 off-label (guideline-supported).
  6 cards show "See label / consult poison center" because no dose could be verified from an
  allowed source. Andexanet alfa is marked as withdrawn from the US market (FDA safety
  communication) and carries no dose. Cyproheptadine (serotonin toxicity, off-label) shows no
  dose because only secondary sources give one.
- Not covered: corrected calcium (the common 0.8 factor is a later modification of Payne's
  formula and performs poorly), repeated or staggered acetaminophen ingestions (the
  nomogram check refuses them; extended-release products get a warning that a single point may
  underestimate risk), pediatric-specific dosing beyond what labels state, regional
  antivenoms, and many single-agent toxins (e.g. lithium, beta-blocker or calcium-channel
  blocker specifics beyond the antidote cards).
- Found an error? Open a [rules correction](https://github.com/drmedhealth/antidotelens/issues/new?template=rules_correction.yml)
  with an official source.

## Privacy model

- No accounts, no analytics, no backend. The site is static files.
- The case form has no free-text or identifier fields, and the case lives in memory only.
- localStorage holds preferences, the attestation flag and encrypted API keys. Nothing else.
- The only outbound requests are to the AI provider you choose, started by you. The Content
  Security Policy in `render.yaml` allows only those providers and a local Ollama.

## Bring your own key

| Provider            | Default model               | Notes                                                                                                              |
| ------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Anthropic (default) | `claude-opus-5-5`           | Official SDK, browser-direct streaming, server-side refusal fallback.                                              |
| OpenAI              | `gpt-5.5`                   | Chat Completions streaming.                                                                                        |
| Google Gemini       | `gemini-3.8-flash`          | `streamGenerateContent` (SSE).                                                                                     |
| OpenRouter          | `anthropic/claude-opus-5.5` | One key, many models.                                                                                              |
| Ollama (local)      | `llama3.3`                  | No key; nothing leaves your machine. Start Ollama with `OLLAMA_ORIGINS=https://antidotelens.com` (or your origin). |

Keys are encrypted with AES-GCM using a random, **non-extractable** Web Crypto device key kept in
IndexedDB; only `{iv, ciphertext}` is stored in localStorage. See [SECURITY.md](SECURITY.md).
Settings has **Test connection** and **Remove key**. AI is optional: every deterministic feature works without a key.

## Development

Requires Node 22+ (developed on Node 24).

```bash
npm install
npm run dev          # http://localhost:3603
npm run lint         # ESLint, zero warnings allowed
npm run typecheck    # TypeScript strict, noUncheckedIndexedAccess
npm test             # Vitest + Testing Library (unit and component tests)
npm run build        # static export to ./out
npm run test:e2e     # Playwright smoke tests against ./out (AI is mocked)
```

Stack: Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4, framer-motion, React
Three Fiber, zod, zustand, Vitest, Playwright.

## Deploy to Render

The repo includes a [Render Blueprint](render.yaml) for a free static site:

1. Push the repository to GitHub.
2. In Render, choose **New → Blueprint** and select the repository.
3. Render runs `npm ci && npm run build` and publishes `./out` with the security headers and
   clean-URL rewrites from `render.yaml`.
4. Add the custom domain (`antidotelens.com` and `www.antidotelens.com`) in the service's settings
   and point DNS at Render (an ALIAS/A record for the apex, CNAME for `www`).

Set `NEXT_PUBLIC_SITE_URL` if you deploy somewhere else; it is used for canonical links, the
sitemap and robots.txt. Any static host works if it can set the CSP header.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md). Rules corrections must cite an
official or published source.

## Licence

[MIT](LICENSE) © 2026 Dr. Nilesh Panchal.
