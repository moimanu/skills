---
name: llm-standards
description: Refactors and compresses LLM-facing artifacts (skills, rules, prompts, agent specs) for maximum token efficiency and instruction adherence. Use as a post-processing quality pass after drafting or when optimizing existing agent instructions.
---

# LLM Standards

Post-processing quality pass for text artifacts primarily consumed by LLMs.

## Scope

Apply to LLM-facing artifacts (skills, rules, prompts, agent specs) after drafting or when optimizing existing instructions.

## Workflow

1. Confirm target: verify artifact is LLM-facing or explicitly requested for optimization.
2. Apply rules: compress language, simplify syntax, normalize data formats, and harden output constraints.
3. Verify preservation: run `scripts/lint_llm_artifact.py` and confirm zero loss of rules, edge cases, file paths, or tool names.

## Rules

- LANGUAGE: Use English for all instructions and structure. Add a single directive at the end only if user-facing output requires another language (e.g., `Output user-facing text in PT-BR.`).
- STYLE: Use imperative, telegraphic phrasing. Remove filler, politeness, duplicated rules, and basic concepts the model already knows.
- SYNTAX: Keep max 2 heading levels, max 2 list nesting levels, and no `**bold**` or `*italic*`. Use backticks only for paths, CLI commands, exact code/schema identifiers, and syntax literals; never for emphasis or conceptual labels. Use flat XML tags only to isolate untrusted input or distinct prompt blocks.
- DATA: Never use pipe tables (`| a | b |`). Represent structured mappings and records as flat lists (`key: value`) or plain prose.
- LIMITS: Replace vague brevity requests or raw character counts with structural caps (e.g., max 3 bullets, <= 12 words per item). Enforce mandatory strict character limits via deterministic script.

## Examples

- Backticks: Bad: ``Keep `accent` restrained.`` -> Good: ``Keep accent color restrained; map `accent` token.``
- Limits: Bad: `Max 120 chars per bullet.` -> Good: `Max 12 words per bullet.`

## Resources

- [lint_llm_artifact.py](scripts/lint_llm_artifact.py): checks heading depth, list nesting, bold/italic, pipe tables, and optional line caps.

