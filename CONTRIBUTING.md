# Contributing to AntidoteLens

Thanks for helping. Please read [AGENTS.md](AGENTS.md) first: it lists the product rules
(deterministic scoring, cited rules data, wording, privacy, accessibility).

## Getting started

```bash
npm install
npm run dev        # http://localhost:3603
```

Before opening a pull request, all of these must pass with zero warnings:

```bash
npm run lint && npm run typecheck && npm run format:check && npm test && npm run build && npm run test:e2e
```

## Proposing a rules correction

Rules data (toxidrome features, thresholds, calculator formulas, antidote cards) is the heart of
the app, so changes need a source a reviewer can check.

1. Open a [Rules correction](https://github.com/drmedhealth/antidotelens/issues/new?template=rules_correction.yml)
   issue, or go straight to a pull request.
2. Give the rule or card id, what the app shows now, what the source says, the URL, the exact
   section, and the date you checked it.
3. Allowed sources: FDA labels (DailyMed, openFDA, Drugs@FDA), ATSDR, CDC/NIOSH, HHS CHEMM, NLM,
   and peer-reviewed guidelines or articles with a DOI. **Not allowed:** Poisindex, Lexicomp,
   UpToDate, LITFL, Goldfrank's or any other proprietary reference.
4. In the pull request:
   - Add or update the entry in `src/data/sources.ts` with `section`, `url` and `verifiedOn`.
   - Label doses go in `label.dosingQuote` **verbatim**, with `dosingSection` and the SPL
     `setId`. If you cannot quote a dose from the label, leave it `null`; the app then shows
     "See label / consult poison center".
   - Off-label uses go in `offLabel` with a cited source; the schema rejects them otherwise.
   - Update or add tests (`src/data/data.test.ts`, `src/lib/tox/*.test.ts`), including a synthetic
     sample in `src/data/samples.ts` if a ranking changes.
   - Update `DATA_VERIFIED_ON` in `src/lib/config/site.ts` and the CHANGELOG.

## Guidelines

- TypeScript strict, no `any`, no `!` outside tests, comments that explain why.
- Tests next to code (`*.test.ts(x)`). Deterministic logic needs unit tests with reference values.
- Never call real AI providers in tests; mock fetch or use Playwright route interception.
- UI must work in light and dark themes, at 320 px wide, by keyboard, and with reduced motion.
- Solid colours from the theme tokens only (no gradients).
- Synthetic examples only. No real patient data, API keys or secrets anywhere, including
  screenshots.
- Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

## Reporting bugs

Open an issue with steps to reproduce, using synthetic values. For security issues, see
[SECURITY.md](SECURITY.md).
