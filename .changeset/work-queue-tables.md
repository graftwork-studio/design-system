---
"@graftwork/ui": minor
---

DataTable handles wide tables, such as a work queue with 20 columns. All of this is off until you ask for it.

- `isPinned` on a column keeps it in view, with the checkbox, while the others scroll sideways. On a phone it scrolls with them.
- `filter` on a column adds a menu above the table for picking which values to show.
- `isHiddenByDefault` on a column leaves it in the Columns menu until someone turns it on.
- `isResizable` lets people change column widths by dragging, or with the arrow keys. Table has it too.
- `isGroupCollapsible` makes each group heading a button that opens and closes its group. TableGroupRow has `isExpanded` and `onExpandedChange` for the same thing.

Arrow keys now reach group headings in tables with checkboxes, and screen readers no longer call them disabled.
