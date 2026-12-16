---
"@graftwork/tokens": minor
"@graftwork/ui": minor
---

Add a blue accent to the light and dark themes, from the brand scale (`#2883de`), so the neutral theme is less monochrome.

- `color.action.primary.bg` and `bg-hover` are brand 600 and 700. Primary buttons turn blue, and so do the controls that share the token: selected checkboxes, radios and switches, sliders, progress bars, the tabs underline, calendar selection and chat bubbles.
- `color.text.link` is brand 600 (light) and brand 400 (dark). Links are still underlined.
- `color.focus.ring` is brand 500 (light) and brand 400 (dark).
- `color.icon.brand` is brand 600 (light) and brand 400 (dark).
- In dark, `color.text.on-primary` is near-white, to sit on the blue.
- New `color.selection.bg` (brand 100 in light and high contrast, brand 900 in dark) highlights selected text through `::selection` in the `@graftwork/ui` stylesheet.

High contrast is otherwise unchanged. Apps that compare visual snapshots will see primary controls, links and focus rings change colour.
