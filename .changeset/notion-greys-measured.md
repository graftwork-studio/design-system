---
"@graftwork/tokens": minor
"@graftwork/ui": minor
---

Match the greys to Notion's own. The first pass used approximations; these are read from Notion's app in light and dark.

- Lines: panel edges and dividers are lighter. New `border.overlay` edges and divides menus, popovers and dialogs.
- Sidebar: new `sidebar.bg`. In dark mode it is darker than before, and hover and current page share one quieter grey. Items other than the current page use the new `text.medium` with grey icons; the current page has darker text and a darker icon.
- Menus: new `menu.item.bg-hover`, and menu icons use the new `icon.strong` instead of grey. In dark mode menus and dialogs sit one step lighter than cards.
- Fields: new `field.bg` fill and a warmer border, still at least 3:1.
- Text: warmer default and secondary text, brighter in dark mode, and a new `text.tertiary` for shortcuts and group headings. Where Notion's grey is under 4.5:1, the nearest shade that passes is used.
