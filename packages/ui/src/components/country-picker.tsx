"use client";

import * as React from "react";
import { Header, ListBoxSection, useLocale } from "react-aria-components";
import { COUNTRY_ALIASES, COUNTRY_ALPHA3, COUNTRY_CODES, type CountryCode } from "../lib/countries.js";
import { Combobox, ComboboxItem, type ComboboxProps } from "./combobox.js";

/*
 * Figma contract: CountryPicker { label; description; placeholder; errorMessage; isInvalid; isDisabled; isRequired }
 *
 * A Combobox of every ISO 3166-1 country. The value is the alpha-2 code ("GB"); names come from the
 * browser in the user's locale (Intl.DisplayNames), so nothing needs translating. People can find a
 * country by its name, its alpha-2 or alpha-3 code, or a common alias ("UK", "USA", "Holland").
 */

export type CountryPickerProps = Omit<
  ComboboxProps<object>,
  "children" | "items" | "defaultItems" | "defaultFilter" | "allowsCustomValue" | "formValue" | "label" | "selectedKey" | "defaultSelectedKey" | "onSelectionChange"
> & {
  /** Visible label. Defaults to "Country". */
  label?: string;
  /** The selected country (controlled). */
  selectedKey?: CountryCode | null;
  /** The country selected at first (uncontrolled). */
  defaultSelectedKey?: CountryCode | null;
  onSelectionChange?: (code: CountryCode | null) => void;
  /** Limit the list to these countries, for example the jurisdictions you support. Defaults to all 249. */
  countries?: readonly CountryCode[];
  /** Shown first, in this order, under a "Suggested" heading. */
  priorityCountries?: readonly CountryCode[];
  /** Heading for `priorityCountries`. Defaults to "Suggested". */
  priorityLabel?: string;
  /** Heading for the rest of the list when `priorityCountries` is set. Defaults to "All countries". */
  allCountriesLabel?: string;
};

type Country = { code: CountryCode; name: string; search: string; aliases: string[] };

function normalise(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase().trim();
}

/** The country's name in `locale`, from the browser (CLDR). */
export function getCountryName(code: CountryCode, locale: string) {
  return new Intl.DisplayNames([locale], { type: "region", fallback: "code" }).of(code) ?? code;
}

function useCountries(locale: string, countries: readonly CountryCode[]) {
  return React.useMemo(() => {
    const names = new Intl.DisplayNames([locale], { type: "region", fallback: "code" });
    const collator = new Intl.Collator(locale);
    const list: Country[] = countries.map((code) => {
      const name = names.of(code) ?? code;
      return { code, name, search: normalise(name), aliases: (COUNTRY_ALIASES[code] ?? []).map(normalise) };
    });
    return list.sort((a, b) => collator.compare(a.name, b.name));
  }, [locale, countries]);
}

export function CountryPicker({
  label = "Country",
  placeholder = "Search countries",
  emptyMessage = "No countries match",
  countries = COUNTRY_CODES,
  priorityCountries,
  priorityLabel = "Suggested",
  allCountriesLabel = "All countries",
  selectedKey,
  defaultSelectedKey,
  onSelectionChange,
  ...props
}: CountryPickerProps) {
  const { locale } = useLocale();
  const list = useCountries(locale, countries);

  // ComboBox filters on each item's text (its name), so map names back to everything people may type.
  const byName = React.useMemo(() => new Map(list.map((c) => [c.name, c])), [list]);
  const filter = React.useCallback(
    (textValue: string, inputValue: string) => {
      const query = normalise(inputValue);
      if (!query) return true;
      const country = byName.get(textValue);
      if (!country) return normalise(textValue).includes(query);
      const upper = inputValue.trim().toUpperCase();
      if (upper === country.code || upper === COUNTRY_ALPHA3[country.code]) return true;
      // Names match anywhere ("kingdom"); aliases only from their start, so "ir" doesn't find "Northern Ireland".
      return country.search.includes(query) || country.aliases.some((alias) => alias.startsWith(query));
    },
    [byName],
  );

  const priority = (priorityCountries ?? [])
    .map((code) => list.find((c) => c.code === code))
    .filter((c): c is Country => c !== undefined);
  const prioritySet = new Set(priority.map((c) => c.code));
  const rest = list.filter((c) => !prioritySet.has(c.code));

  const item = (c: Country) => (
    <ComboboxItem key={c.code} id={c.code}>
      {c.name}
    </ComboboxItem>
  );

  return (
    <Combobox
      data-slot="country-picker"
      label={label}
      placeholder={placeholder}
      emptyMessage={emptyMessage}
      defaultFilter={filter}
      formValue="key"
      selectedKey={selectedKey}
      defaultSelectedKey={defaultSelectedKey}
      onSelectionChange={onSelectionChange ? (key) => onSelectionChange(key as CountryCode | null) : undefined}
      {...props}
    >
      {priority.length > 0 ? (
        <>
          <ListBoxSection data-slot="country-picker-section">
            <Header className="px-1.5 pt-1.5 pb-1 text-sm text-text-secondary">{priorityLabel}</Header>
            {priority.map(item)}
          </ListBoxSection>
          <ListBoxSection data-slot="country-picker-section">
            <Header className="mt-1 border-t border-border-default px-1.5 pt-2.5 pb-1 text-sm text-text-secondary">
              {allCountriesLabel}
            </Header>
            {rest.map(item)}
          </ListBoxSection>
        </>
      ) : (
        rest.map(item)
      )}
    </Combobox>
  );
}

export type { CountryCode };
