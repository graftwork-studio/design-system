---
"@graftwork/tokens": minor
"@graftwork/ui": minor
---

Tables have a new look. Rows sit in rounded blocks on a grey panel, instead of inside a border, and comfortable rows are slightly taller. Links in a table keep the text colour around them and stay underlined. This applies to Table, DataTable and the table view of every chart.

Add ComparisonTable, which shows the same details at two points in time. It sets its own column widths, so every comparison lines up across cards and screens. `changed` adds a "Changed" badge to a row.

Table and DataTable also gain three options.

- `width` on TableColumn and DataTable columns fixes a column's width.
- TableGroupRow, and `groupBy` on DataTable, add headings above groups of rows.
- `tone` on TableRow, and `getRowTone` on DataTable, fill a row with a status colour.

The focus ring is now checked for contrast on status backgrounds.

Add the colour token `table.border`, the edge of the panel. It matches the panel in light and dark, and shows as a line in high contrast.
