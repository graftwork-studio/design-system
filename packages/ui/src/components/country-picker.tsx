"use client";

import * as Flags from "country-flag-icons/react/3x2";
import * as React from "react";
import { ComboBoxStateContext, Header, ListBoxSection, useLocale } from "react-aria-components";
import { cn } from "../lib/utils.js";
import { COUNTRY_ALIASES, COUNTRY_ALPHA3, COUNTRY_CODES, type CountryCode } from "../lib/countries.js";
import { Combobox, ComboboxItem, type ComboboxProps } from "./combobox.js";

/*
 * Figma contract: CountryPicker { label; description; placeholder; errorMessage; isInvalid; isDisabled; isRequired }
 *                 CountryPickerItem { flag; name; code }
 *
 * A Combobox of every ISO 3166-1 country. Each option shows the flag on the left and the alpha-3 code
 * on the right; the field shows the selected country's flag. The value is the alpha-2 code ("GB").
 * Names come from the browser in the user's locale (Intl.DisplayNames), so nothing needs translating.
 * People can find a country by its name, its alpha-2 or alpha-3 code, or a common alias ("UK", "USA").
 *
 * Flags are from country-flag-icons (MIT). They are decorative: the name is always shown beside them.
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

export type CountryFlagProps = { code: CountryCode; className?: string };

/** A country's flag at 3:2, sized to the text. Decorative, so hidden from assistive technology. */
export function CountryFlag({ code, className }: CountryFlagProps) {
  const Flag = Flags[code];
  return (
    <span
      data-slot="country-flag"
      aria-hidden
      className={cn(
        "relative inline-flex h-[0.8125rem] w-5 shrink-0 overflow-hidden rounded-sm",
        // A hairline keeps white-edged flags (Japan, Cyprus) visible on the surface.
        "after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-border-default after:ring-inset",
        className,
      )}
    >
      <Flag className="size-full object-cover" />
    </span>
  );
}

/** The selected country's flag, for the field. Hidden while the person types something else. */
function SelectedFlag() {
  const state = React.useContext(ComboBoxStateContext);
  const key = state?.selectedKey as CountryCode | null | undefined;
  if (!key || !(key in COUNTRY_ALPHA3) || state?.selectedItem?.textValue !== state?.inputValue) return null;
  return <CountryFlag code={key} />;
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
    <ComboboxItem key={c.code} id={c.code} textValue={c.name} className="[&>span:first-child]:flex-1">
      <span className="flex min-w-0 items-center gap-2">
        <CountryFlag code={c.code} />
        <span className="truncate">{c.name}</span>
        <span aria-hidden className="ms-auto ps-2 font-mono text-sm text-text-secondary tabular-nums">
          {COUNTRY_ALPHA3[c.code]}
        </span>
      </span>
    </ComboboxItem>
  );

  return (
    <Combobox
      data-slot="country-picker"
      label={label}
      placeholder={placeholder}
      emptyMessage={emptyMessage}
      startAddon={<SelectedFlag />}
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
