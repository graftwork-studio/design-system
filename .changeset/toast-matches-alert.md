---
"@graftwork/ui": minor
---

Toast now looks like Alert. Each variant uses the same tinted background, coloured title and icon as the matching Alert, with Alert's corners, padding and icon size, plus a shadow and a close button. Descriptions use the default text colour rather than secondary.

`toast()` takes a new `action`, such as an "Undo" button, shown at the end like Alert's. A toast with an action stays until it's dismissed.
