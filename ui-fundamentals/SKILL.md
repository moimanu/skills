---
name: ui-fundamentals
description: Applies universal UI design principles (Gestalt grouping, visual hierarchy, cognitive load reduction, alignment, semiotics, and responsive layout) to any interface without forcing a fixed aesthetic. Use when designing screens, structuring layouts, building frontend components, or refactoring cluttered UI across web, mobile, or desktop apps.
---

# UI Fundamentals

## Scope

Exclude non-visual backend logic, CLI internals, source code comments, and developer documentation.

## Workflow

1. Inspect stack, component library, and existing theme tokens:
   - No design system or tokens -> load `references/default-tokens.md` as fallback baseline.
   - Principle conflicts with existing design system or requires brittle overrides (`!important`, deep selector hacks, heavy wrapper boilerplate) -> pause before editing, describe the conflict, propose a stack-native alternative, and ask how to proceed.
2. Structure layout and information density: prioritize elements by task, group via proximity and alignment on a consistent spacing scale, and strip redundant controls, repeated labels, and unnecessary nesting.
3. Refine interactions, semiotics, and responsiveness: replace verbose labels with unambiguous icons where scannability improves, keep text for abstract meanings, define interactive states (hover, active, `:focus-visible`, disabled), and ensure fluid reflow across viewports.
4. Audit failure modes: verify zero horizontal overflow, responsive target sizing, focus and accessible-name compliance, native styling without specificity hacks, and zero decorative emojis.

## Rules

- Group related elements via proximity, alignment, and shared containers; omit arbitrary borders or dividers when spacing and contrast separate regions.
- Show only task-relevant information and actions; disclose secondary controls progressively.
- Differentiate primary, secondary, and metadata levels via scale, weight, and contrast on a consistent spatial grid without arbitrary pixel offsets.
- Remove duplicate actions, repeated headers, status badges restating visible text, and redundant icon-plus-label pairs unless the icon serves as a scannable anchor.
- Use uniform vector icons for universally recognizable actions; never use decorative emojis in UI chrome, labels, or empty states.
- Avoid rigid fixed-width layouts; preserve usable click and touch targets across narrow and wide viewports.
- Use the target framework's native styling APIs and component patterns; never introduce specificity hacks or brittle overrides.
- Maintain readable contrast, visible `:focus-visible` focus rings, and accessible names (`aria-label` or native equivalents) on every icon-only interactive control without redundant `title` attributes.

## Resources

- `references/default-tokens.md`: load only when the target project lacks an existing design system, brand palette, or theme tokens.
