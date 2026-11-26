# Frontier Prompting & Autopilot Kit — Quickstart

Requires Node.js `>= 20.0.0` (zero `npm install` needed).

```bash
# Verify everything locally inside an isolated temporary directory
node bin/frontier-autopilot.cjs verify

# Initialize immune scar ledger + sandboxed .agents/agents/*.md templates
node bin/frontier-autopilot.cjs init --root ./my-project

# Check coupling blast radius before editing a core module
node bin/frontier-autopilot.cjs blast-radar src/index.js --root ./my-project

# Match a task or error against learned failure scars
node bin/frontier-autopilot.cjs scars match "powershell && thinking_budget" --root ./my-project

# Save a <2KB SHA-256 handoff checkpoint and verify freshness on resume
node bin/frontier-autopilot.cjs checkpoint save --goal "Ship parser" --next "Run verifier" --files src/index.js --verified "npm test" --root ./my-project
node bin/frontier-autopilot.cjs checkpoint resume --root ./my-project

# Export ADK 2.0 JoinNode + Verdict Python workflow
node bin/frontier-autopilot.cjs export-adk --task code_review_flow --out ./my-project/workflow.py

# Run 12 live adversarial policy attacks across every guard
node bin/frontier-autopilot.cjs redteam
```

## Honest Scope
This kit provides local prompting, evaluation, verification, and workflow guardrails only. It does **not** train model weights, supply model API keys, or guarantee downstream LLM accuracy without independent verification.
