---
"@graftwork/tokens": minor
"@graftwork/ui": minor
---

Colours now follow Notion's palette, adjusted so every pair still passes WCAG AA.

- **Greys:** light mode uses Notion's warm greys (text `#373530`, wells `#f7f7f5`, borders `#e9e9e7`). Dark mode uses Notion's greys, with the page at `#191919` instead of `#0a0a0a`.
- **Brand blue:** now `#0e76d4`, Notion's accent blue (`#2383e2`) darkened until white text on it passes 4.5:1. The brand scale is regenerated from it.
- **Status:** success, warning and error take Notion's green, orange and red. Info is now blue instead of grey. Warning moves from amber to orange in every theme.
- **Destructive:** buttons and invalid inputs use the new red.
- **Charts:** the four series are blue, orange, purple and red instead of greys. They pass the colour-blindness check in every theme.
- **New tokens:** `color.tag.<colour>.bg` and `color.tag.<colour>.text` for nine tag colours (gray, brown, orange, yellow, green, blue, purple, pink, red), for badges and labels. Tailwind: `bg-tag-green-bg`, `text-tag-green-text` and so on.
- **Deprecated:** `primitives/shadcn.tokens.json` is no longer used by any theme. It stays in the package for now because the file is exported, and will be removed in the next major version.

No token was renamed or removed, so apps need no changes. Every colour value changes, so expect visual snapshot updates.
