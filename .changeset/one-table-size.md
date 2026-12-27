---
"@graftwork/ui": minor
---

Every table now has the same comfortable row size. `density` on Table, DataTable and ComparisonTable is deprecated and does nothing, so a table that used compact rows gets taller ones: 40px instead of 28px for a single line. Remove `density` from your tables; the prop and the `TableDensity` type go in the next major version.
