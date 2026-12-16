---
"@graftwork/tokens": minor
"@graftwork/ui": minor
---

Make the blue accent brighter. The brand colour is now `#006deb` (was `#2883de`), the brightest blue on which white button labels still reach 4.5:1, and the brand scale is regenerated from it.

- The brand colour is now brand 600 rather than brand 500, so `color.action.primary.bg` is exactly the brand colour. Every brand step changes value.
- Light `color.text.link` moves from brand 600 to brand 700 (`#0052b4`), so links still reach 4.5:1 on `surface.subtle`.
- High contrast uses the same brand steps as before, so its blues shift slightly with the new scale.

Apps that compare visual snapshots will see primary controls, links, focus rings and the selection highlight change shade.
