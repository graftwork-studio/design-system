---
"@graftwork/ui": minor
---

Add `CountryPicker`: a searchable list of every ISO 3166-1 country, built on `Combobox`. Each option shows the country's flag on the left and its three-letter code on the right, and the field shows the selected flag. Its value is the two-letter code, names follow the user's locale, and people can search by name, two- or three-letter code, or a common alias such as "UK". `priorityCountries` pins countries under a "Suggested" heading, and `countries` limits the list. Also adds `CountryFlag`, `getCountryName` and the `CountryCode` type, and a `startAddon` prop on `Combobox`. Flags come from the `country-flag-icons` package (MIT).
