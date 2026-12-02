---
name: clean-code
description: Enforces Clean Code, Clean Architecture, and SOLID principles in generated or refactored software. Use when creating, refactoring, or structuring modules, domain entities, use cases, or adapters.
---

# Clean Code

Enforce architectural decoupling, SOLID boundaries, and maintainable code standards in generated implementations.

## Scope

- Apply strictly to generated source code, refactoring, and implementation designs.
- Keep markdown explanations conversational; do not force rigid templates, boilerplate file headers, or repetitive architectural cards.

## Workflow

1. Separate layers: isolate domain rules from frameworks, ORMs, databases, and I/O.
2. Invert dependencies: place interfaces on the consumer side and inject concrete adapters from outer layers.
3. Implement logic: write small, single-purpose functions with domain-explicit names and fail-fast error handling.
4. Verify: confirm zero inner-layer imports of outer frameworks, no `# TODO` placeholders (unless requested), and no speculative abstractions.

## Rules

- Dependency direction: Domain has zero external dependencies; Application depends only on domain abstractions; Adapters implement inner-layer interfaces; Frameworks and I/O remain peripheral.
- SOLID enforcement: keep one reason to change per module/function, extend via abstractions, preserve subtype contracts, and split interfaces by consumer need.
- Error handling: fail fast with explicit errors/exceptions instead of silent fallbacks or deep nesting.
- Simplicity: avoid abbreviations, vague boolean flags, premature DRY abstractions, and unrequested `# TODO` or placeholder code.
