---
name: clean-code
description: Simplifies, writes, and refactors code for direct readability, flat control flow, and minimal boilerplate without altering project architecture. Use when implementing features, untangling nested logic, eliminating speculative abstractions, or clarifying domain semantics.
---

# Clean Code

## Scope

Preserve existing directory layouts, frameworks, and architectural boundaries. Exclude macro-architectural migrations and throwaway scripts.

## Workflow

1. Inspect context and conventions: read surrounding modules to match existing naming patterns, error conventions, and abstraction depth before writing code.
2. Flatten control flow: invert conditional checks into top-level guard clauses, cap indentation at two levels, and split boolean mode flags into dedicated functions or explicit option objects.
3. Simplify abstractions and semantics: inline single-implementation interfaces, pass-through wrappers, and premature helpers; rename vague identifiers to domain-specific nouns and verb-noun actions, extracting complex predicates into named booleans.
4. Separate pure logic from I/O: isolate deterministic data transformations from network, database, or filesystem side effects locally without introducing cross-layer boilerplate.
5. Verify parity and clarity: confirm original behavior and edge cases remain intact, remove dead code or placeholder comments, and run available typechecks or tests.

## Rules

- Abstraction threshold: keep implementations concrete until three distinct call sites share identical business semantics; never wrap single implementations in interfaces or factories.
- Naming precision: ban generic identifiers (`data`, `info`, `item`, `temp`, `handle`, `manager`, `utils`, `helper`) and comments that restate code mechanics.
- Error handling: fail fast with explicit errors or typed states at invalid boundaries; avoid silent fallbacks, swallowed exceptions, or ambiguous `null` returns.
- Completeness: deliver complete, runnable code without `TODO`, `FIXME`, or stubbed blocks.

## Examples

- Control flow: Bad: `if (user) { if (user.active) { charge(user); } }` -> Good: `if (!user?.active) return; charge(user);`
- Boolean flag: Bad: `saveUser(user, true)` -> Good: `createUser(user)` and `updateUser(user)`
- Premature abstraction: Bad: defining `IPriceCalculator` for one local formula -> Good: calling `calculateTotalPrice(items)` directly
