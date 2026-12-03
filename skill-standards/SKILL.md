---
name: skill-standards
description: Designs, refactors, and audits on-demand agent skills as executable workflows using progressive disclosure and trigger-gate optimization. Use when creating a new skill, converting passive rules into actionable playbooks, or auditing and refactoring existing skills.
---

# Skill Standards

## Definitions

- Directory layout:
  - `SKILL.md`: required; YAML frontmatter (`name`, `description`) + core playbook (< 500 lines).
  - `references/`: optional; bulky domain docs (> 100 lines, include a TOC at the top) or conditional branches not needed on every invocation.
  - `scripts/`: optional; opaque, compute-heavy, or deterministic tasks an LLM cannot reliably execute inline (binary/media parsing, cryptography, bulk transforms, complex API/CLI orchestration).
  - `assets/`: optional; static templates, boilerplate files, or output resources copied or referenced as-is.
- Canonical sections (closed vocabulary; include only needed sections in this exact order):
  - `## Scope`: non-obvious exclusions and applicability boundaries.
  - `## Definitions`: declarative domain facts, `key: value` mappings, tokens, schemas, parameters, or directory roles (4-80 lines; inline 1-3 items into `## Rules`, extract > 100 lines to `references/`).
  - `## Workflow`: required; numbered operational steps covering context inspection, decision routing, execution, and verification.
  - `## Rules`: simultaneous cross-cutting constraints, invariants, and safety guardrails.
  - `## Output`: mandatory deliverable structure or template when output follows a fixed contract.
  - `## Examples`: short Good vs Bad or Input -> Output pairs only where ambiguity exists.
  - `## Resources`: relative links to bundled files in `references/`, `scripts/`, or `assets/` with explicit load conditions.

## Workflow

1. Triage and reframe: inspect target files or domain notes; route pure passive style/safety constraints to always-on rules (`AGENTS.md` or `GEMINI.md`) and event gates to hooks; when building a skill from rule-like material, reframe prohibitions into an executable capability ("inspect -> decide -> execute -> verify").
2. Map modes and trigger gate: identify the concrete user jobs the skill handles (e.g., greenfield build, legacy refactor, audit, troubleshooting) and set `name` (lowercase-hyphenated, <= 64 chars, matching directory name) plus third-person `description` starting with active capability verbs and concrete user trigger phrases.
3. Design the operational playbook: author `## Workflow` so step 1 inspects live workspace or input state, middle steps branch by scenario or resolve non-obvious trade-offs, and the final step runs objective verification against failure modes.
4. Layer supporting sections and right-size layout: add only required sections from `## Definitions` in canonical order; keep the skill self-contained in `SKILL.md` by default, extracting `references/`, `scripts/`, or `assets/` only when crossing the thresholds in `## Definitions`.
5. Audit capability and hygiene: dry-run the draft against a realistic user prompt to confirm every step performs concrete work rather than restating rules, verify zero duplication across `description`, `## Workflow`, and `## Rules`, and validate any relative links or scripts.

## Rules

- Never author a skill without `## Workflow`, and never write pseudo-workflows that merely number `## Rules` ("1. Apply rules. 2. Follow conventions.").
- Never invent custom or synonym `##` headings outside `## Definitions` or repeat frontmatter `description` as an intro or `## Scope` summary.
- Omit generic tutorials, textbook definitions, and baseline concepts the model already knows; encode only non-obvious heuristics, boundaries, and failure modes.
- Omit short always-read `references/` splits and trivial regex or text linters in `scripts/` that duplicate checks the model performs directly.
- Keep reference links one level deep (`SKILL.md` -> `references/file.md`), and keep skills decoupled from other skills and global formatting conventions.

## Examples

- Capability framing: Bad: "Enforces Clean Architecture: inner layers must not import frameworks." -> Good: "1. Trace imports in touched modules to locate external I/O calls. 2. Extract narrow consumer-owned ports in inner layers and move concrete SDK calls to edge adapters."
