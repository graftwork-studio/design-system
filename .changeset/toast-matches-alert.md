---
"@graftwork/ui": minor
---

Toast is now closer to Alert. It keeps its own overlay card, border and shadow, and takes Alert's coloured title and icon per variant, its corners, padding and icon size. Descriptions use the default text colour rather than secondary.

`toast()` takes a new `action`, such as an "Undo" button, shown at the end like Alert's. A toast with an action stays until it's dismissed.

The info, success, warning and error text tokens now list `color.surface.overlay` as a background they're checked against.
