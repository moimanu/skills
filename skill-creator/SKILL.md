---
name: skill-creator
description: Designs and authors modular agent skills following progressive disclosure, trigger-gate optimization, and deterministic scripting. Use when creating a new skill, structuring a SKILL.md directory, or refactoring an existing skill's architecture.
---

# Skill Creator

Author modular, token-efficient agent skills decoupled from cross-cutting style rules.

## Anatomy

- `SKILL.md`: required; YAML frontmatter + core instructions (< 500 lines)
- `scripts/`: optional; deterministic code for fragile, exact, or repetitive steps (math, regex, parsing, strict API calls)
- `references/`: optional; bulky docs or schemas loaded on demand (add TOC if > 100 lines)
- `assets/`: optional; static templates, boilerplate, or output resources

## Workflow

1. Define trigger gate: set `name` and `description` per frontmatter guidelines.
2. Partition content: move bulky docs to `references/` and fragile logic to `scripts/`.
3. Draft core sections: include only needed sections (Scope, Workflow, Rules, Examples, Resources).
4. Verify: test bundled scripts, check relative paths, and confirm instructions cover only non-obvious specifics.

## Section Guidelines

- frontmatter
  - `name`: lowercase-hyphenated, <= 64 chars
  - `description`: third-person; states what the skill does and exact trigger conditions/keywords; balance precision to avoid under- or over-triggering
- body
  - scope: define when to apply and clear boundaries if needed
  - workflow: numbered steps with explicit verification at the end
  - rules: domain specifics, edge cases, and non-obvious conventions only; omit generic tutorials
  - examples: short Input -> Output or Bad vs Good pairs only where ambiguity exists
  - resources: relative links to `scripts/` and `references/`

## Rules

- Keep reference links one level deep (`SKILL.md` -> `references/file.md`); never chain nested reference files.
- Prefer deterministic scripts in `scripts/` over asking the LLM to improvise fragile logic.
- Do not duplicate cross-cutting formatting rules inside domain skills.

