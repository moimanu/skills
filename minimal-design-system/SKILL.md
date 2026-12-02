---
name: minimal-design-system
description: Themes and builds high-density, monochrome-first, borderless interfaces by mapping stack-agnostic design tokens, tonal surface hierarchy, single-family typography, natural scroll cues, and 2-unit-stroke vector icons into target UI stacks. Use when designing screens, setting up themes or design tokens, building frontend components, or refactoring cluttered UI across web, mobile, or desktop apps.
---

# Minimal Design System

## Scope

Exclude non-visual backend logic, CLI internals, source code comments, and developer documentation.

## Definitions

- `bg`: `#0a0a0a` (dark) / `#ffffff` (light)
- `surface`: `#121212` (dark) / `#f5f5f5` (light)
- `text`: `#eaeaea` (dark) / `#111111` (light)
- `muted`: `#737373` (dark) / `#666666` (light)
- `accent`: `#ffffff` (dark) / `#000000` (light), or one project-specific brand hue
- `danger`: `#ef4444` (dark) / `#dc2626` (light), desaturated on surfaces
- `warning`: `#f59e0b` (dark) / `#d97706` (light), desaturated on surfaces
- `success`: `#22c55e` (dark) / `#16a34a` (light), desaturated on surfaces
- `radius`: `6px` (or stack equivalent)
- `font-family`: `system-ui, -apple-system, sans-serif`
- Spacing scale: 4-unit base (`4px` / `0.25rem` / `4dp` multiples: 4, 8, 12, 16, 24, 32)
- Type scale: 12 meta, 14 body, 16 subhead, 20 title (in stack units) at 1.4 line-height

## Workflow

1. Inspect stack and theme architecture: detect the project's styling mechanism (CSS custom properties, Tailwind `@theme` or config, CSS Modules, mobile `StyleSheet` or `ThemeData`, desktop theme tokens) and active light/dark mode setup before editing components.
2. Bind semantic tokens centrally: map `## Definitions` into the stack's root theme layer so components consume semantic roles (`bg`, `surface`, `text`, `muted`, `accent`, `danger`, `warning`, `success`) and inherit `font-family` globally across text and form controls.
3. Compose layout, states, scroll behavior, and iconography:
   - Build hierarchy through borderless `bg` and `surface` tonal planes, 4-unit spacing multiples, and `text` vs `muted` contrast for high information density.
   - Express hover, active, `:focus-visible`, and disabled states with subtle surface or opacity shifts and keyboard focus rings; keep scrollbars hidden while preserving scrollability and revealing overflow naturally via edge-peeking content or subtle fade masks.
   - Place 2-unit-stroke vector icons only where they aid scanning or compact actions, attach accessible names to icon-only controls, and strip duplicate actions, repeated labels, or unnecessary wrapper layers.
4. Audit visual and accessibility fidelity: scan modified styles and components to eliminate element borders, visible scrollbars, mixed font families, redundant controls, labels, or wrappers, raw off-palette colors, heavy elevation shadows, decorative gradients, glass blurs, UI emojis, and unlabeled icon buttons.

## Rules

- Borderless surfaces: omit element borders and divider lines (`border: none`); separate regions solely with `bg` vs `surface` tonal contrast and spacing, reserving `:focus-visible` outline rings strictly for keyboard accessibility.
- Typography uniformity: apply the same `font-family` across all text, headings, and form controls (`font-family: inherit` on inputs and buttons); introduce a secondary family (e.g., monospace) only when explicitly specified.
- Invisible scrollbars: hide native scrollbar chrome (`scrollbar-width: none`, `::-webkit-scrollbar` hidden, or stack equivalent) on scrollable containers, and signal overflow naturally through partially clipped edge items or subtle fade masks.
- Palette restraint: keep surfaces, navigation, and standard controls monochrome with at most one `accent` hue; reserve `danger`, `warning`, and `success` strictly for validation, alerts, status indicators, and destructive actions.
- Visual purity: never use heavy drop shadows, decorative gradients, glass blurs, or emojis in UI chrome, labels, empty states, or product copy.
- Zero redundancy: eliminate duplicate controls, repeated labels or headers, redundant status indicators that restate visible text, unnecessary wrapper containers, and icon+label pairs that duplicate meaning unless the icon serves as a scannable functional anchor.
- Vector geometry: format SVG icons to Lucide specs (`24x24` `viewBox`, `16px` default size, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`), or equivalent 2-unit-stroke monochrome vectors on non-SVG stacks.
- Accessibility: provide an accessible name (`aria-label`, visually hidden text, or native accessibility property) on every icon-only interactive control; never pair `aria-label` with a redundant HTML `title` attribute.
