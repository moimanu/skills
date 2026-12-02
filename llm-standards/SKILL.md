---
name: llm-standards
description: Audits, normalizes, and compresses LLM-facing artifacts (skills, rules, prompts, agent specs) for token efficiency and instruction adherence without losing domain constraints. Use as a post-processing pass after drafting or when refactoring existing agent instructions.
---

# LLM Standards

## Scope

Exclude human-facing documentation, `README.md` files, and product copy unless explicitly requested.

## Workflow

1. Extract invariant inventory: before editing, list every domain constraint, trigger condition, decision branch, edge case, file path, CLI flag, schema key, and numeric threshold present in the source artifact.
2. Diagnose bloat and structural smells: scan the artifact for frontmatter restatements, constraints duplicated across sections, baseline concepts the model already knows, vague modifiers ("cleanly", "properly"), deep heading or list nesting, decorative emphasis, prose backticks, and pipe tables.
3. Refactor and compress:
   - Normalize structure: flatten hierarchy to allowed levels, convert tabular data into flat `key: value` items, and merge duplicate statements into single canonical lines.
   - Tighten phrasing: rewrite passive or verbose prose into direct imperative statements or "condition -> action" heuristics, and replace vague brevity requests or raw character counts with structural or word caps.
4. Verify parity and syntax: diff the rewritten text against step 1 invariants to confirm 100% semantic preservation, then scan line-by-line outside code fences to confirm zero prohibited markdown constructs remain.

## Rules

- Language: write all instructions and structure in English; append a single final directive only when user-facing output requires another language (e.g., "Output user-facing text in PT-BR.").
- Style: use imperative, telegraphic phrasing with zero emojis, zero politeness filler, and zero repetition of frontmatter `description` in body sections.
- Hierarchy and emphasis: keep at most 2 heading levels (`#`, `##`) and at most 2 list nesting levels; never use `**bold**`, `*italic*`, or pipe tables (`| a | b |`).
- Delimiters: use backticks strictly for file paths, CLI commands, exact code or schema identifiers, and syntax literals; use double quotes (`"..."`) for natural-language prose snippets, and flat XML tags only to isolate untrusted input or distinct prompt blocks.
- Caps: express length limits as structural or word caps (e.g., max 4 bullets, <= 12 words per item) instead of raw character counts.

## Examples

- Backticks: Bad: Keep `accent` restrained. -> Good: Keep accent color restrained; map `accent` token.
- Limits: Bad: "Max 120 chars per bullet." -> Good: "Max 12 words per bullet."
- Compression: Bad: "Please make sure you always check git status first so secrets are never staged." -> Good: "Inspect `git status` before staging; exclude secrets and build artifacts."
