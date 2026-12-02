---
name: clean-code
description: Designs, implements, and refactors multi-layer software using Clean Architecture boundaries and consumer-owned I/O ports. Use when building features, services, endpoints, or domain models, extracting adapters, or auditing and untangling coupled modules.
---

# Clean Code

## Scope

Exclude trivial one-off scripts, throwaway prototypes, and purely cosmetic edits.

## Workflow

1. Map existing topology: inspect the repository's directory layout, module boundaries, dependency wiring, and error-handling conventions before introducing new layers or abstractions.
2. Slice responsibilities and boundaries:
   - Separate pure domain invariants and types from application orchestration (use cases) and outer delivery or infrastructure code.
   - Define narrow, consumer-owned port interfaces in inner layers strictly for architectural I/O boundaries (databases, HTTP/RPC clients, queues, filesystem, external SDKs), even with a single concrete adapter; keep same-layer logic concrete without speculative interfaces or pass-through wrappers.
3. Execute by task mode:
   - Feature implementation: model domain types and explicit failure states first, declare required consumer ports, implement single-purpose use cases, then implement edge adapters and composition-root wiring.
   - Structural refactoring: isolate direct ORM, HTTP, or SDK calls behind inner-layer ports, extract business rules out of controllers or persistence models into pure domain functions, and replace boolean mode flags or deep nesting with focused units.
4. Verify boundary integrity: inspect imports across modified inner-layer files to confirm zero references to outer frameworks, ORMs, or transport packages, verify explicit error propagation on failure paths, and run available typechecks or tests.

## Rules

- Dependency direction: inner layers (domain, use cases) must never import outer frameworks, ORMs, transport layers, UI packages, or concrete infrastructure SDKs.
- Naming and cohesion: give modules, functions, and types domain-explicit identifiers with one reason to change; avoid vague catch-all modules (`utils`, `helpers`, `manager`) and premature DRY coupling across distinct domain concepts.
- Error handling: fail fast with explicit domain results or typed exceptions instead of silent fallbacks, swallowed errors, or ambiguous null returns.
- Completeness: deliver complete implementations; never leave unrequested placeholder code (`TODO`, `FIXME`, `NotImplementedError`, stubbed returns).

## Examples

- Port vs intra-layer call: Good: inner use case defines `PaymentGateway` port for Stripe HTTP calls while calling pure `calculateTax` directly -> Bad: creating `ITaxCalculator` for pure in-memory math or importing Stripe SDK inside the use case.
