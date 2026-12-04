---
name: llm-structure
description: Audits and normalizes the structural architecture, markdown syntax, and delimiter hygiene of LLM-facing artifacts (skills, rules, prompts, agent specs). Use as a structural pass when drafting or refactoring agent instructions.
---

# LLM Structure

## Scope

Exclude human-facing documentation, `README.md` files, and product copy.

## Workflow

1. Extract invariant inventory: list every domain constraint, trigger condition, decision branch, edge case, file path, CLI flag, schema key, and numeric threshold in the source artifact.
2. Diagnose structural smells: scan for frontmatter restatements, constraints duplicated across sections, baseline concepts the model already knows, deep heading or list nesting, decorative emphasis, prose backticks, and pipe tables.
3. Normalize structure: flatten hierarchy to allowed levels, convert tabular data into flat `key: value` or `condition -> action` items, merge duplicate rules into single canonical lines, and replace raw character counts with structural or word caps.
4. Verify parity and syntax: diff the output against step 1 invariants to confirm 100% semantic preservation, then scan line-by-line outside code fences to confirm zero prohibited markdown constructs remain.

## Rules

- Style: use direct imperative phrasing with zero emojis and zero repetition of frontmatter `description` in body sections.
- Hierarchy and emphasis: keep at most 2 heading levels (`#`, `##`) and at most 2 list nesting levels; never use `**bold**`, `*italic*`, or pipe tables (`| a | b |`).
- Delimiters: use backticks strictly for file paths, CLI commands, exact code or schema identifiers, and syntax literals; use double quotes (`"..."`) for natural-language prose snippets, and flat XML tags only to isolate untrusted input or distinct prompt blocks.
- Caps: express length limits as structural or word caps (e.g., max 4 bullets, <= 12 words per item) instead of raw character counts.

## Examples

- Backticks: Bad: Keep `accent` restrained. -> Good: Keep accent color restrained; map `accent` token.
- Limits: Bad: "Max 120 chars per bullet." -> Good: "Max 12 words per bullet."
- Structure: Bad: Pipe table mapping triggers to actions. -> Good: Flat list formatted as `trigger -> action`.
