---
"@graftwork/tokens": minor
"@graftwork/ui": minor
---

Match the greys to Notion's own. The first pass used approximations; these are read from Notion's app in light and dark.

- **Contrast:** in light and dark, tertiary and placeholder text and input borders use Notion's exact greys, which are below WCAG AA. Body, secondary and label text still pass. High contrast follows the system setting and meets AA throughout. An app that runs axe on these components will report `color-contrast` for that text.
- Lines: panel edges and dividers are lighter. New `border.overlay` edges and divides menus, popovers and dialogs. New `border.strong` draws checkboxes, radios, switches, selected toggles, scrollbars and blockquote bars at 3:1, so they don't fade with `border.input`.
- Sidebar: new `sidebar.bg`. Hover and current page share one quieter grey. Other items use the new `text.medium` with grey icons; the current page has darker text and a darker icon.
- Menus: new `menu.item.bg-hover`, and menu icons use the new `icon.strong` instead of grey. In dark mode menus and dialogs sit one step lighter than cards.
- Fields: new `field.bg` fill.
- Text: new `text.tertiary` for shortcuts and hints.
