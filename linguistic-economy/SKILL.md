---
name: linguistic-economy
description: Refactors text for maximum information density and zero semantic loss through syntactic and lexical compression. Use when drafting or editing prompts, agent rules, documentation, UI copy, or study notes across any language to reduce token or word count while preserving full meaning.
---

# Linguistic Economy

## Scope

Operate strictly on phrasing, syntax, and lexical choice. Preserve existing document layout, markdown structure, and domain semantics.

## Workflow

1. Resolve target language: apply explicit user language request; if unspecified, use English for LLM system artifacts (skills, rules, prompts, specs) and preserve the source language for human-facing text.
2. Extract invariant inventory: list every constraint, condition, decision branch, edge case, path, identifier, and numeric threshold in the source text.
3. Scan for linguistic bloat: identify periphrases, nominalizations, passive voice, pleonasms, meta-discourse, vague modifiers, and functional filler.
4. Compress phrasing: apply linguistic rules in the resolved target language to minimize word and token count without altering meaning.
5. Verify semantic parity: confirm every invariant from step 2 remains fully recoverable from the rewritten text.

## Rules

- Language invariance: keep code identifiers, CLI flags, file paths, and literal UI strings untranslated inside backticks or double quotes (`"..."`) regardless of target language; append a single output-language directive when an English LLM artifact must generate non-English responses (e.g., "Respond in PT-BR.").
- Nominalization inversion: replace weak verb plus noun constructions with single transitive verbs ("perform validation" -> "validate", "realizar a exclusão" -> "excluir").
- Active voice: convert passive constructions into direct subject-verb-object order ("must be updated by the user" -> "the user must update").
- Periphrasis and pleonasm removal: replace analytical circumlocutions and redundant modifiers with exact terms ("equipment that generates power" -> "generator", "dia de ontem" -> "ontem").
- Filler pruning: strip meta-discourse, hedging, and politeness ("It is important to note that", "Please make sure to", "A fim de que seja possível").
- Lexical precision: replace generic nouns plus adjectives with exact technical terms; replace vague adverbs ("cleanly", "properly") with explicit conditions or observable states.
- Invariance: never drop edge cases, quantities, data types, or scope boundaries to reduce length.

## Examples

- LLM artifact (auto-English): Bad: "Por favor, sempre verifique o git status antes de commitar." -> Good: "Check `git status` before committing."
- Human text (source language preserved): Bad: "O sistema apresentou uma falha de funcionamento durante o período da madrugada." -> Good: "O sistema falhou de madrugada."
- Passive and pleonasm: Bad: "The configuration file must be manually edited by the developer." -> Good: "The developer must edit the configuration file."
- Lexical precision: Bad: "Store the items in a structure with unique keys and no order." -> Good: "Store the items in a hash map."
