# Contributing to Frontier Prompting & Autopilot Kit

Contributions that strengthen deterministic verification, immune scar coverage, KV-cache telemetry, or red-team defenses are welcome!

## Rules for Contributors

1. **Zero runtime npm dependencies:** Built-in Node.js `>= 20.0.0` modules only.
2. **Never echo matched secrets:** Any secret/PII pattern detection must fail closed without printing matched tokens.
3. **Preserve white-label purity:** Keep all code, tests, docs, and SVG diagrams generic with no personal data, machine paths, or proprietary brands.
4. **Honest scope labels:** Distinguish public regression checks from unseen held-out evaluations (`holdoutUnseenVerified: false` until independently verified).

## Pre-PR Check

```bash
npm test
npm run demo
npm run verify
```
