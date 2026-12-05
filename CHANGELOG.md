# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-05

### Added

- Deterministic toxidrome matcher: 13 patterns, 92 supporting and 16 conflicting weighted
  feature rules, each cited, with a transparent score, strength bands and "not assessed" hints.
- Hunter serotonin toxicity criteria checklist.
- Calculators: anion gap, osmolal gap with ethanol term (conventional and SI units), QTc by
  Bazett and Fridericia, acetaminophen nomogram check with stated limits and a log-scale plot.
- 27 antidote reference cards with verbatim FDA label dose quotes (section and SPL set ID),
  clearly marked and cited off-label uses, and "See label / consult poison center" where no dose
  was verified. Andexanet alfa marked as withdrawn from the US market.
- Copy as cited note and print view.
- /coverage page listing every source, scoring conventions and known gaps.
- Optional BYOK AI explanation (Anthropic default, OpenAI, Gemini, OpenRouter, Ollama) that
  never re-ranks and never states doses; AES-GCM encrypted keys.
- Persistent Poison Center banner (1-800-222-1222, tap to call), one-time clinician attestation.
- °F/°C and mg/dL/mmol/L switches; nine synthetic example cases.
- Clinical-monitor interface: light, dark and system themes, 3D molecule hero with a 2D
  fallback, works at 320 px, reduced-motion support.
- Unit, component and Playwright smoke tests; Render blueprint; rules-correction issue template.
