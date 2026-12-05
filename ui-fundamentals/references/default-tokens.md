# Default Design Tokens (Fallback)

Apply this monochrome-first baseline only when the target project lacks an existing design system, brand palette, or theme tokens.

## Palette & Surface Roles

- `bg`: `#0a0a0a` (dark) / `#ffffff` (light)
- `surface`: `#121212` (dark) / `#f5f5f5` (light)
- `text`: `#eaeaea` (dark) / `#111111` (light)
- `muted`: `#737373` (dark) / `#666666` (light)
- `accent`: `#ffffff` (dark) / `#000000` (light), or one project-specific brand hue
- `danger`: `#ef4444` (dark) / `#dc2626` (light), desaturated on surfaces
- `warning`: `#f59e0b` (dark) / `#d97706` (light), desaturated on surfaces
- `success`: `#22c55e` (dark) / `#16a34a` (light), desaturated on surfaces

## Geometry, Type & Rhythm

- `radius`: `6px` (or stack equivalent)
- `font-family`: `system-ui, -apple-system, sans-serif` (inherit across text and form controls)
- Spacing scale: 4-unit base (`4px`, `0.25rem`, or `4dp` multiples: 4, 8, 12, 16, 24, 32)
- Type scale: 12 meta, 14 body, 16 subhead, 20 title (in stack units) at 1.4 line-height

## Default Aesthetic Restraints

- Separate regions via `bg` vs `surface` tonal contrast and spacing (`border: none`); reserve outline rings for `:focus-visible`.
- Hide native scrollbar chrome; signal overflow via clipped edge items or subtle fade masks.
- Omit heavy drop shadows, decorative gradients, and glass blurs.
- Format SVG icons to Lucide specs (`24x24` `viewBox`, `16px` default size, `fill="none"`, `stroke="currentColor"`, `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"`).
