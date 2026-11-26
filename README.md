# Frontier Prompting & Autopilot Kit

**A zero-dependency, MIT-licensed toolkit for 12-gate frontier prompt engineering, KV-cache optimization, cross-model verifier discipline, ADK 2.0 workflow export, GEPA Pareto reflection, claim provenance, blast-radius scanning, immune scar memory, sub-2KB checkpoints, and live red-team fuzzing.**

- **Zero npm runtime dependencies** — pure Node.js `>= 20.0.0` built-in modules only.
- **Portable across harnesses** — works in Claude Code, Antigravity, Cursor, Codex, or CI on Windows, macOS, and Linux.
- **Offline verification included** — no API keys required for local auditing, provenance checks, red-team fuzzing, or ADK Python export.

---

## 30-Second Quickstart

```bash
# 1. Run the offline temp-dir E2E walkthrough and full verification suite
npm test
npm run demo
npm run verify

# 2. Scaffold sandboxed .agents/agents/*.md & scar immune ledger in any repo
node bin/frontier-autopilot.cjs init --root /path/to/your-project

# 3. Audit a prompt (12 gates: G1-G12) and verify every cited path:line
node bin/frontier-autopilot.cjs audit-prompt README.md --root /path/to/your-project
node bin/frontier-autopilot.cjs provenance YOUR-REPORT.md --root /path/to/your-project
```

See [QUICKSTART.md](QUICKSTART.md) for all 16 commands and examples.

---

## Included Modules (`lib/`)

| Module | Capability |
| --- | --- |
| `lib/frontier-audit.cjs` | 12-gate prompt auditor (`G9` KV-cache static prefix first, `G10` `thinking_level` hygiene blocking deprecated `thinking_budget`/`minimal`/`temperature=0`, `G11` `max 2` reject rounds & cross-family verifier, `G12` BUILD/CHAT mode + `4–5x` quota warning) + `.agents/agents/*.md` sandbox audit |
| `lib/claim-provenance.cjs` | Verifies every `path:line`, `file:///...#L`, relative `#Lstart-Lend` link, `X/Y PASS` count, and 64-hex SHA-256 against disk line counts & optional receipt logs (`exit 2` on vacuous docs) |
| `lib/blast-radar.cjs` | Pre-edit static coupling scanner highlighting top 3 riskiest coupled files, 1-based line numbers, runnable tests, and a `<= 10`-line risk summary |
| `lib/scar-ledger.cjs` | Persistent immune memory ledger pre-seeded with 8 recurring engineering scars; matches errors/tasks to preventive guards and blocks secrets/PII |
| `lib/resume-checkpoint.cjs` | Sub-2KB SHA-256 content-hashed handoff checkpoints that re-hash files on resume and invalidate stale verification claims on drift |
| `lib/midtask-pivot.cjs` | Deterministic 6-trigger mid-task pivot controller (`tool_failure`, `verifier_reject`, `context_pressure`, `scope_expansion`, `quota_spike`, `dependency_discovered`) |
| `lib/quota-telemetry.cjs` | Byte/token common-prefix diff (`>= 4,096`-token implicit cache readiness, 1-based divergence line/col) + `>= 4x` quota burn warnings |
| `lib/tool-discovery.cjs` | Read-only environment, binary, agent, skill, and presence-only (`SET`/`MISSING`) credential snapshot (never logs secrets or spawns daemons) |
| `lib/holdout-generator.cjs` | Deterministic `mulberry32` 8-category adversarial unseen holdout synthesis with 0 overlap against public regression evals (`holdoutUnseenVerified: false` until independently run) |
| `lib/adk-export.cjs` | Portable Python ADK 2.0 workflow exporter (`ParallelAgent` -> `JoinNode` -> `LlmAgent` with Pydantic `Verdict`, `MAX_REJECT_ROUNDS = 2`, `sanitizePyStr` quote escaping, env-var API key loading) |
| `lib/gepa-reflect.cjs` | Prompt trace failure diagnosis + non-vacuous Pareto frontier filtering (`gateScore > 0 && estTokens > 0`, blocks secrets & self-attested unseen holdouts) |
| `lib/redteam-fuzzer.cjs` | Runs 12 adversarial attacks across all enforcement modules in isolated temp sandboxes (`12/12 BLOCKED`) |
