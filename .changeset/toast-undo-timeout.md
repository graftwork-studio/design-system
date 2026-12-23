---
"@graftwork/ui": minor
---

Every toast now goes after 8 seconds. Toasts with an action, such as "Undo", and errors used to stay until they were dismissed. The timer still pauses while a toast is hovered or focused.

`toast()`'s `timeout` option is deprecated and will be removed in the next major version.

Fixes F6, which didn't move focus to the toasts.
