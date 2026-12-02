---
name: minimal-design-system
description: Defines a stack-agnostic minimal design system and art direction with monochrome tokens, single accent, high-density layout, zero emojis, and geometric vector icons. Use when designing UI, defining design tokens, or refining visual direction across any frontend or app stack.
---

# Minimal Design System

Define and enforce a compact, high-density, monochrome-first art direction portable across any UI stack.

## Scope

- Apply when defining visual direction, design tokens, themes, or UI components in any web, mobile, or desktop stack.
- Exclude purely non-visual backend or CLI-only logic.

## Tokens

- `bg`: `#0a0a0a` (dark) / `#ffffff` (light)
- `surface`: `#121212` (dark) / `#f5f5f5` (light)
- `border`: `#222222` (dark) / `#e5e5e5` (light)
- `text`: `#eaeaea` (dark) / `#111111` (light)
- `muted`: `#737373` (dark) / `#666666` (light)
- `accent`: `#ffffff` (dark) / `#000000` (light), or one project-specific brand hue
- `radius`: `6px` (or stack equivalent)
- `font`: `system-ui, -apple-system, sans-serif` (UI) and system monospace (tabular/code)
- Spacing scale: 4-unit base (`4px` / `0.25rem` / `4dp` multiples: `4`, `8`, `12`, `16`, `24`, `32`)
- Type scale: `12` meta, `14` body, `16` subhead, `20` title (in stack units); `1.4` line-height

## Art Direction

- Zero emojis in UI, display text, comments, or docs; replace visual cues with typography, alignment, or semantic vector icons.
- Use flat surfaces separated by hairline borders; omit heavy shadows, complex gradients, blurs, and decorative clutter.
- Keep layouts high-density with low cognitive load: tight spacing, clear typographic hierarchy, and restrained accent usage.
- Follow Lucide vector geometry for SVG icons (`24x24` viewBox, `16px` default size, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`), or equivalent monochrome 2-unit-stroke vectors on non-SVG stacks.
- Omit icon+text pairs that duplicate meaning unless the icon serves as a fast functional anchor.
- Require `aria-label` and `title` (or native accessibility equivalent) on every icon-only interactive control.

## Workflow

1. Map the semantic tokens above into the target stack's native format.
2. Style surfaces, interactive states, and hierarchy using border and contrast shifts rather than elevation shadows.
3. Integrate consistent vector icons and accessible labels on icon-only controls.
4. Verify before finishing:
   - Zero emojis across UI, copy, comments, and docs.
   - Monochrome base with at most one accent color.
   - No heavy shadows, gradients, or decorative clutter.
   - Vector icon geometry matches 2-unit stroke standard and icon-only controls have accessible labels.
