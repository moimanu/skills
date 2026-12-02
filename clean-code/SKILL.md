---
name: clean-code
description: Enforces Clean Architecture boundaries and decoupled module design in multi-layer software. Use when designing or refactoring domain entities, use cases, ports, adapters, or module boundaries.
---

# Clean Code

Enforce architectural decoupling, strict dependency direction, and maintainable module boundaries.

## Scope

- Apply to multi-layer source code, domain modeling, and structural refactoring.
- Exclude trivial one-off scripts or purely cosmetic edits.

## Workflow

1. Separate layers: isolate domain rules from frameworks, ORMs, databases, and I/O.
2. Invert dependencies: place consumer-owned ports in inner layers and inject concrete adapters from outer layers.
3. Implement logic: write small, single-purpose functions with domain-explicit names and fail-fast error handling.
4. Verify: confirm zero inner-layer imports of outer frameworks, no unrequested placeholders (`TODO`, `FIXME`, `NotImplementedError`), and no single-use speculative abstractions.

## Rules

- Dependency direction: inner layers (domain, use cases) must never import outer frameworks, transport, or persistence packages.
- Interface boundaries: define ports on the consumer side and keep interfaces narrow to consumer needs.
- Error handling: fail fast with explicit typed errors or exceptions instead of silent fallbacks or deep nesting.
- Simplicity: avoid abbreviations, vague boolean flags, premature DRY abstractions, and unrequested placeholder code.
