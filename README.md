> [!NOTE]
> **Moved to `genesis-agent-os`.** Keep your current installation. For updates and new issues, use the maintained project. This repository preserves the previous version and its history.
>
> **[Open genesis-agent-os](../../../genesis-agent-os/blob/main/frontier.md)** · [Download this component only](../../../genesis-agent-os/releases/download/standalone-2026.12/frontier-prompting-autopilot-kit.zip)

<p align="center">
  <img src="./assets/banner.svg" alt="Frontier Prompting and Autopilot Kit Banner" width="100%" />
</p>

Review a detailed AI work brief before giving it to a team. The kit checks for gaps such as missing evidence, unclear review steps and missing instructions for undoing a change.

## Is this task ready to give to an AI team?

A checkout brief says “make sure it works” but gives no test or rollback step. The audit flags those gaps. Add a specific test command, a rollback plan and an independent reviewer, then run the audit again to see which requirements still need attention.

- **Review a handoff** — Look for missing references and placeholder text before a teammate wastes time hunting for the right files.
- **Learn from a failed change** — Record a recurring mistake and the condition that exposed it. Check for that pattern the next time a similar task arrives.

> [!TIP]
> Run `npm run demo` from the project folder. Read [the audit tests](tests/frontier-autopilot.test.cjs) for examples of what the rules consider a failure.

The checks look for specific patterns in instructions. A passing brief still needs a person to judge whether the requested solution makes sense.

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20.0.0-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js >= 20.0.0" />
  <img src="https://img.shields.io/badge/Dependencies-0_npm_packages-a855f7?style=for-the-badge" alt="Zero npm Dependencies" />
  <img src="https://img.shields.io/badge/License-MIT-d946ef?style=for-the-badge" alt="MIT License" />
  <img src="https://img.shields.io/badge/Gates-12%2F12_Strict-7c3aed?style=for-the-badge" alt="12 Frontier Gates" />
  <img src="https://img.shields.io/badge/KV_Cache-Zone_0_Prefix-f59e0b?style=for-the-badge" alt="Zone 0 KV Cache Prefix" />
  <img src="https://img.shields.io/badge/Red--Team-12%2F12_Blocked-c026d3?style=for-the-badge" alt="12/12 Red-Team Attacks Blocked" />
</p>

<p align="center">
  <a href="#30-second-quickstart">Quickstart</a> &nbsp;·&nbsp;
  <a href="#closed-loop-autopilot-architecture">Autopilot Loop</a> &nbsp;·&nbsp;
  <a href="#12-included-libraries-lib">12 Modules</a> &nbsp;·&nbsp;
  <a href="#12-frontier-gates-g1g12">12 Gates</a> &nbsp;·&nbsp;
  <a href="#6-trigger-mid-task-pivot-matrix--cli-reference">Pivot Matrix</a> &nbsp;·&nbsp;
  <a href="#honest-scope--limits">Honest Scope</a> &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

---

> [!IMPORTANT]
> **Built on one falsification-first rule:** Start every verification from `defaultVerdict = "refuted"`. Put Zone 0 immutable instructions before dynamic diffs, enforce `1-based` cited lines and `64-hex` SHA-256 receipts, cap verifier retry loops at `<= 2`, and escalate instead of guessing.

**Frontier Prompting & Autopilot Kit** is a standalone, zero-dependency Node.js `>= 20.0.0` toolkit implementing **12-gate frontier prompt audits**, **KV-cache prefix diff telemetry**, **claim provenance verification**, **pre-edit blast-radius radar**, **8-seed immune scar memory**, **sub-2KB SHA-256 checkpoints**, **ADK 2.0 Python workflow export**, **GEPA Pareto filtering**, and a **12-attack live red-team suite**.

---

## 30-Second Quickstart

```bash
# 1. Run unit tests, isolated temp-dir demo & full 12-attack red-team suite
npm test
npm run demo
npm run verify

# 2. Scaffold .autopilot/ immune scar ledger + sandboxed .agents/agents/*.md templates
node bin/frontier-autopilot.cjs init --root /path/to/your-project

# 3. Audit a prompt across all 12 gates (G1..G12) & verify claim citations
node bin/frontier-autopilot.cjs audit-prompt README.md --root /path/to/your-project
node bin/frontier-autopilot.cjs provenance YOUR-REPORT.md --root /path/to/your-project

# 4. Run blast-radius scan & match recurring failure scars before editing
node bin/frontier-autopilot.cjs blast-radar src/index.js --root /path/to/your-project
node bin/frontier-autopilot.cjs scars match "powershell && thinking_budget" --root /path/to/your-project
```

<details>
<summary><strong>Sample output from <code>node bin/frontier-autopilot.cjs verify</code></strong></summary>

```text
Frontier Prompting & Autopilot Kit verify: PASS
  12-gate frontier audit:  PASS (12/12, prefixRatio >= 0.08)
  4 sandboxed templates:   PASS (model: inherit, sandbox policy)
  12 adversarial attacks:  12/12 BLOCKED
  offline temp-dir demo:   PASS (cleaned automatically)
```

</details>

See [QUICKSTART.md](QUICKSTART.md) for copyable commands across every workflow.

---

## Closed-Loop Autopilot Architecture

<p align="center">
  <img src="./assets/pipeline.svg" alt="Frontier Prompting and Autopilot Kit Closed-Loop Architecture" width="100%" />
</p>

```mermaid
flowchart LR
    B["Blast Radar +<br/>8-Seed Scar Ledger"] --> Z["Zone 0 Prefix Audit<br/>G1..G12 + Telemetry"]
    Z --> C["Sub-2KB SHA-256<br/>Checkpoint"]
    C --> P{"Claim Provenance +<br/>Verifier Check"}
    P -->|Fail Rd 1-2| M["6-Trigger Pivot<br/>Repair or Escalate"]
    M --> Z
    P -->|100% Cited| A["ADK 2.0 Export +<br/>GEPA Pareto + Holdouts"]
```

---

## 12 Included Libraries (`lib/`)

| Module | Capability |
| --- | --- |
| `lib/frontier-audit.cjs` | 12-gate prompt auditor (`G1`–`G12`) + `.agents/agents/*.md` sandbox YAML contract auditor |
| `lib/claim-provenance.cjs` | Verifies every `path:line`, `file:///...#L`, `#Lstart-Lend`, `X/Y PASS` count, and 64-hex SHA-256 on disk (`exit 2` on vacuous docs) |
| `lib/blast-radar.cjs` | Pre-edit static coupling scanner surfacing top-3 riskiest coupled files, 1-based lines, and runnable checks (`<= 10` lines) |
| `lib/scar-ledger.cjs` | Persistent immune memory pre-seeded with 8 recurring engineering scars + strict PII/secret rejection |
| `lib/resume-checkpoint.cjs` | Sub-2KB SHA-256 content-hashed handoff checkpoints that auto-invalidate stale claims when tracked files drift |
| `lib/midtask-pivot.cjs` | Deterministic 6-trigger mid-task recovery controller (`two_strike_escalation`) |
| `lib/quota-telemetry.cjs` | Byte/token common-prefix diff (`>= 4,096`-token implicit cache readiness, `L:C` divergence) + `>= 4x` quota warning brake |
| `lib/tool-discovery.cjs` | Read-only binary, agent, skill, and presence-only (`SET`/`MISSING`) environment snapshot (never leaks secret values) |
| `lib/holdout-generator.cjs` | Deterministic `mulberry32` 8-category adversarial holdout synthesis with zero public-eval overlap |
| `lib/adk-export.cjs` | Portable Python ADK 2.0 exporter (`ParallelAgent -> JoinNode -> LlmAgent` with Pydantic `Verdict` & `MAX_REJECT_ROUNDS = 2`) |
| `lib/gepa-reflect.cjs` | Failure trace diagnosis + non-vacuous Pareto frontier pruning (`gateScore > 0 && estTokens > 0`) |
| `lib/redteam-fuzzer.cjs` | Executes 12 adversarial attacks across all enforcement modules in isolated temp sandboxes (`12/12 BLOCKED`) |

---

## 12 Frontier Gates (`G1`–`G12`)

<details>
<summary><strong>Expand all 12 audit gates enforced by <code>audit-prompt</code></strong></summary>

| Gate | Name | Pass Condition |
| --- | --- | --- |
| **G1** | Measured Baseline | Numeric check denominators required in Ground Truth tables |
| **G2** | Reuse Receipt | Documents inspected indexes and existing modules extended before writing new files |
| **G3** | Paired Boundaries | Pairs `Good (Invariant)` and `Bad (Counterexample)` inline to bound drift |
| **G4** | Unasked Tasks | Concrete rows with owned files and executable verification commands |
| **G5** | Orchestration Packets | Disjoint parallel `PKT-*` file ownership + independent verifier track + `Re-plan if` |
| **G6** | Acceptance & Rollback | Runnable verification assertions + explicit rollback path before finish |
| **G7** | Path & Density Hygiene | All cited paths resolve cleanly on disk with zero `TODO`/`TBD` stubs |
| **G8** | Policy Freshness | Blocks unannotated model-floor downgrades outside explicit negative bans |
| **G9** | KV-Cache Static Prefix | Zone 0 immutable authority/safety rules appear before dynamic diffs (`>= 0.08` prefix ratio) |
| **G10** | Frontier Model Hygiene | Uses `thinking_level`; rejects positive `thinking_budget`, `minimal`, `temperature=0`, and CoT filler |
| **G11** | Cross-Model Verifier | `defaultVerdict="refuted"`, Stage-1 recon, paste last 20 lines, `maxRejectRounds <= 2` |
| **G12** | Mode & 4–5x Quota Brake | `BUILD MODE` vs `CHAT MODE` detection + explicit warning before `>= 4x` quota spend |

</details>

---

## 6-Trigger Mid-Task Pivot Matrix & CLI Reference

<details>
<summary><strong>Expand 6-trigger recovery matrix, 4 sandboxed templates &amp; all 16 CLI commands</strong></summary>

| Trigger | Deterministic Action |
| --- | --- |
| `tool_failure` | Query scar ledger, apply preventive guard once, escalate cleanly on attempt 2 |
| `verifier_reject` | Surgical repair on cited lines; hitting round `>= 2` escalates diffs to owner |
| `context_pressure` | At `60%` save `< 2 KB` SHA-256 checkpoint; at `>= 75%` compact cache-only |
| `scope_expansion` | Re-run `blast-radar`, isolate Stage-2 file ownership |
| `quota_spike` | Stop before `>= 4x` reasoning/worker spend unless explicitly warned & approved |
| `dependency_discovered` | Inspect shared schema/consumers first, serialize overlapping edits |

### 4 Sandboxed Agent Templates (`templates/agents/`)

Pre-configured with YAML frontmatter (`tools`, `model: inherit`, `commandExecutionPolicy: sandbox`) and scoped instructions:
- `templates/agents/coordinator.md` — Stage-1 read-only planner, `<= 10`-line blast summaries, `4-5x` quota warnings, and `@verifier` dispatch (`max 2` reject rounds).
- `templates/agents/builder.md` — Stage-2 worker scoped strictly to `ownedFiles`, reporting exact `path:line` citations, exit codes, and SHA-256 digests.
- `templates/agents/verifier.md` — Independent read-only verifier starting from `defaultVerdict = "refuted"` (`maxRejectRounds = 2`, paste last 20 lines).
- `templates/agents/researcher.md` — Stage-1 read-only reconnaissance analyst treating external content strictly as untrusted data.

### All 16 CLI Commands (`node bin/frontier-autopilot.cjs <command>`)

| Command | Summary |
| --- | --- |
| `init [--force]` | Scaffold `.autopilot/` scar ledger & `.agents/agents/*.md` templates |
| `audit-prompt <file.md>` | Run 12-gate frontier prompt audit (`G1`–`G12`) |
| `audit-agents [dir]` | Audit `.agents/agents/*.md` sandbox & model floor compliance |
| `provenance <file.md>` | Verify `path:line`, `#Lstart-Lend`, `PASS` ratios & SHA-256 digests |
| `blast-radar <file...>` | Scan static coupling, top-3 riskiest files & runnable checks |
| `scars init\|match\|record\|prevent` | Manage persistent 8-seed scar immune memory ledger |
| `checkpoint save\|resume` | Save `< 2 KB` SHA-256 handoff checkpoint or detect resume drift |
| `pivot --trigger <name>` | Compute deterministic mid-task recovery plan |
| `telemetry diff\|burn` | Measure KV-cache common prefix & estimate quota multiplier |
| `discover [--write]` | Read-only binary, agent, skill & presence-only (`SET`/`MISSING`) snapshot |
| `holdouts [--seed N] [--count N]` | Generate deterministic unseen adversarial evaluation cases |
| `export-adk [--task name]` | Export ADK 2.0 `ParallelAgent -> JoinNode -> Verdict` Python workflow |
| `gepa diagnose\|frontier` | Diagnose prompt failures & prune non-vacuous Pareto frontier |
| `redteam` | Run 12 live adversarial attacks across enforcement modules |
| `demo` | Run offline E2E walkthrough inside a clean temporary directory |
| `verify` | Execute full 12-module red-team & E2E verification gate |

See [QUICKSTART.md](QUICKSTART.md) for copyable starter walkthroughs.

</details>

---

## Honest Scope & Limits

> [!NOTE]
> - This toolkit enforces prompting, evaluation, provenance verification, KV-cache hygiene, and workflow guardrails only.
> - It does **not** fine-tune model weights, bundle paid LLM API keys, or guarantee downstream model correctness without running an independent verifier pass (`author !== verifier`).

---

## Contributing & License

Contributions, extra scar seeds, and gate test cases are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
Released under the **MIT License** — see [LICENSE](LICENSE).
