# @graftwork/ui

## 2.25.0

### Minor Changes

- [#205](https://github.com/graftwork-studio/design-system/pull/205) [`509be08`](https://github.com/graftwork-studio/design-system/commit/509be0875d009ef2c06fa44f253580116fcb98be) Thanks [@david-kenny](https://github.com/david-kenny)! - AppShellContent leaves more room around the page: 32px from 768px wide and 48px from 1024px, up from 16px. Phones stay at 16px. A page that sets its own padding keeps it, so remove yours to get the new margin.

### Patch Changes

- Updated dependencies []:
  - @graftwork/tokens@2.25.0

## 2.24.0

### Minor Changes

- [#202](https://github.com/graftwork-studio/design-system/pull/202) [`7cd5173`](https://github.com/graftwork-studio/design-system/commit/7cd5173ed73e4aa39df42d77ea8c3398bf7753c2) Thanks [@david-kenny](https://github.com/david-kenny)! - Every table now has the same comfortable row size. `density` on Table, DataTable and ComparisonTable is deprecated and does nothing, so a table that used compact rows gets taller ones: 40px instead of 28px for a single line. Remove `density` from your tables; the prop and the `TableDensity` type go in the next major version.

- [#203](https://github.com/graftwork-studio/design-system/pull/203) [`c0b6a15`](https://github.com/graftwork-studio/design-system/commit/c0b6a15185aa86630ebf4dc09a44fa3e5f0d1645) Thanks [@david-kenny](https://github.com/david-kenny)! - Group headings in Table and DataTable now sit on a lighter grey, at the top of the block of rows they belong to. This uses a new token, `color.table.group-bg`.

### Patch Changes

- Updated dependencies [[`c0b6a15`](https://github.com/graftwork-studio/design-system/commit/c0b6a15185aa86630ebf4dc09a44fa3e5f0d1645)]:
  - @graftwork/tokens@2.24.0

## 2.23.0

### Minor Changes

- [#195](https://github.com/graftwork-studio/design-system/pull/195) [`c03b874`](https://github.com/graftwork-studio/design-system/commit/c03b8741474fdb4ce9623c05fc23ff8132c3f250) Thanks [@david-kenny](https://github.com/david-kenny)! - DataTable handles wide tables, such as a work queue with 20 columns. All of this is off until you ask for it.
  
  - `isPinned` on a column keeps it in view, with the checkbox, while the others scroll sideways. On a phone it scrolls with them.
  - `filter` on a column adds a menu above the table for picking which values to show.
  - `isHiddenByDefault` on a column leaves it in the Columns menu until someone turns it on.
  - `isResizable` lets people change column widths by dragging, or with the arrow keys. Table has it too.
  - `isGroupCollapsible` makes each group heading a button that opens and closes its group. TableGroupRow has `isExpanded` and `onExpandedChange` for the same thing.
  
  Arrow keys now reach group headings in tables with checkboxes, and screen readers no longer call them disabled.

### Patch Changes

- [#198](https://github.com/graftwork-studio/design-system/pull/198) [`38e249a`](https://github.com/graftwork-studio/design-system/commit/38e249a53131336e70c3969e922515fe462047e5) Thanks [@david-kenny](https://github.com/david-kenny)! - DataTable columns no longer move when people sort or change page. Columns without a `width` are sized to the first rows shown, then keep those widths.
- Updated dependencies []:
  - @graftwork/tokens@2.23.0

## 2.22.0

### Minor Changes

- [#191](https://github.com/graftwork-studio/design-system/pull/191) [`d12a343`](https://github.com/graftwork-studio/design-system/commit/d12a34316f1c9cead2534b7f08e5634c0703a912) Thanks [@david-kenny](https://github.com/david-kenny)! - Item has an `isCurrent` prop, for a list beside a detail panel. The current item gets a blue tint (the new `item.bg-current` token), a blue, heavier title, a part-filled icon and `aria-current`. Kbd has an `on-primary` variant for keys inside a primary button: the key has no box, and Enter and Command show as symbols that screen readers still read as words.

- [#193](https://github.com/graftwork-studio/design-system/pull/193) [`1f32f6a`](https://github.com/graftwork-studio/design-system/commit/1f32f6ad07235580eddf68714f513f2d08267b28) Thanks [@david-kenny](https://github.com/david-kenny)! - Tables have a new look. Rows sit in rounded blocks on a grey panel, instead of inside a border, and comfortable rows are slightly taller. Links in a table keep the text colour around them and stay underlined. This applies to Table, DataTable and the table view of every chart.
  
  Add ComparisonTable, which shows the same details at two points in time. It sets its own column widths, so every comparison lines up across cards and screens. `changed` adds a "Changed" badge to a row.
  
  Table and DataTable also gain three options.
  
  - `width` on TableColumn and DataTable columns fixes a column's width.
  - TableGroupRow, and `groupBy` on DataTable, add headings above groups of rows.
  - `tone` on TableRow, and `getRowTone` on DataTable, fill a row with a status colour.
  
  The focus ring is now checked for contrast on status backgrounds.
  
  Add the colour token `table.border`, the edge of the panel. It matches the panel in light and dark, and shows as a line in high contrast.

### Patch Changes

- Updated dependencies [[`d12a343`](https://github.com/graftwork-studio/design-system/commit/d12a34316f1c9cead2534b7f08e5634c0703a912), [`1f32f6a`](https://github.com/graftwork-studio/design-system/commit/1f32f6ad07235580eddf68714f513f2d08267b28)]:
  - @graftwork/tokens@2.22.0

## 2.21.0

### Minor Changes

- [#190](https://github.com/graftwork-studio/design-system/pull/190) [`e025872`](https://github.com/graftwork-studio/design-system/commit/e025872a0e702ba15dfef405e1df116dba301f01) Thanks [@david-kenny](https://github.com/david-kenny)! - Add a skip link to AppShell, and fix keyboard, focus and overlap problems across components.
  
  - **AppShell:** the first press of Tab shows a "Skip to content" link past the sidebar. Set its text with `skipLinkLabel`. If the page already has its own skip link, remove that one or pass `skipLinkLabel={null}`.
  - **Toast:** toasts show above dialogs and side panels instead of behind them. On wide screens they sit beside a Sheet at the same edge.
  - **AvatarGroup:** avatars overlap less, so they no longer cover each other's initials.
  - **Breadcrumb:** a menu no longer stays open when the pointer leaves it very quickly.
  - **HoverCard, Tooltip:** moving straight from one to another no longer leaves an invisible copy behind.
  - **MessageScroller:** the focus ring is visible instead of being cut off.
  - **Pagination, DataTable, Carousel:** focus is no longer lost when Next or Previous is disabled at either end. It moves to the current page, or to the carousel's other arrow.
  - **Carousel:** arrow keys pressed in Tabs, ToggleGroup and similar controls inside a slide no longer change the slide.
  - **ContextMenu:** Enter and Space open the menu.
  - **Sidebar:** on phones, following a link closes the sidebar. Ctrl or ⌘ + B does nothing behind an open dialog, and keeps focus when it hides the sidebar.
  - **NavigationMenu:** following a link in a panel returns focus to the panel's button.
  - **DatePicker, InputGroup:** a button inside the field shows one focus ring, not two.

### Patch Changes

- [#187](https://github.com/graftwork-studio/design-system/pull/187) [`1a48402`](https://github.com/graftwork-studio/design-system/commit/1a48402dbacf62e845cf5fec8b236e5ac3a20115) Thanks [@david-kenny](https://github.com/david-kenny)! - The showcase's Field example now looks like the real inputs: the same fill, and a red border on the invalid email. No component changes.
- Updated dependencies []:
  - @graftwork/tokens@2.21.0

## 2.20.0

### Minor Changes

- [#184](https://github.com/graftwork-studio/design-system/pull/184) [`693d38b`](https://github.com/graftwork-studio/design-system/commit/693d38b26fa0a5d405247df40d2bd7680ed10704) Thanks [@david-kenny](https://github.com/david-kenny)! - Every toast now goes after 8 seconds. Toasts with an action, such as "Undo", and errors used to stay until they were dismissed. The timer still pauses while a toast is hovered or focused.
  
  `toast()`'s `timeout` option is deprecated and will be removed in the next major version.
  
  Fixes F6, which didn't move focus to the toasts.

### Patch Changes

- Updated dependencies []:
  - @graftwork/tokens@2.20.0

## 2.19.0

### Minor Changes

- [#182](https://github.com/graftwork-studio/design-system/pull/182) [`dda4116`](https://github.com/graftwork-studio/design-system/commit/dda4116371f451e607c4c3554a75dcfaf7538ce8) Thanks [@david-kenny](https://github.com/david-kenny)! - Breadcrumbs can open a menu of nearby pages, like Notion's. Pass a `DropdownMenuContent` to `BreadcrumbItem`'s new `menu` prop. The menu opens on hover, on keyboard focus, with the down arrow, or with a long press on touch screens. Breadcrumbs without a `menu` don't change.
  
  Links in `DropdownMenu`, `ContextMenu` and `Menubar` no longer have an underline, so they look like the other items.

### Patch Changes

- Updated dependencies [[`1c0f8af`](https://github.com/graftwork-studio/design-system/commit/1c0f8af08dd986f8973f4de567691f2ad0d65a3e)]:
  - @graftwork/tokens@2.19.0

## 2.18.0

### Minor Changes

- [#177](https://github.com/graftwork-studio/design-system/pull/177) [`b1cc355`](https://github.com/graftwork-studio/design-system/commit/b1cc355e93394e71be32e59e3406a8640c64fe50) Thanks [@david-kenny](https://github.com/david-kenny)! - New brand colour: cobalt, `#2e69ff`, in place of `#0e76d4`. The other colours are balanced to it. No token is added, renamed or removed.
  
  - **Brand:** primary buttons, selected controls, links, focus rings and the text-selection highlight are cobalt.
  - **Status, tags and charts:** more vivid, but calmer than cobalt. Info, blue tags and the first chart series share its hue. The four chart series are still distinct under common colour blindness.
  - **Delete in dark mode:** red with a white label, instead of salmon with a dark one. It now matches the primary button.
  - **Dark status backgrounds:** a little softer.
  
  Contrast still meets the same thresholds in every theme. Visual snapshots in apps that show these colours will change.

- [#179](https://github.com/graftwork-studio/design-system/pull/179) [`65d7efc`](https://github.com/graftwork-studio/design-system/commit/65d7efc80a3dc29065a0d85309d2968af5bd5677) Thanks [@david-kenny](https://github.com/david-kenny)! - Breadcrumb: match Notion's style. Links are plain text with a filled hover instead of blue and underlined, slashes replace the chevrons, and the current page has the same weight as its parents. Long names are shortened with an ellipsis. BreadcrumbItem has a new optional `icon`.

- [#176](https://github.com/graftwork-studio/design-system/pull/176) [`8e1b8b3`](https://github.com/graftwork-studio/design-system/commit/8e1b8b3724fd1f3226ec4414222f13f52d50e47e) Thanks [@david-kenny](https://github.com/david-kenny)! - Match the greys to Notion's own. The first pass used approximations; these are read from Notion's app in light and dark.
  
  - **Contrast:** in light and dark, tertiary and placeholder text and input borders use Notion's exact greys, which are below WCAG AA. Body, secondary and label text still pass. High contrast follows the system setting and meets AA throughout. An app that runs axe on these components will report `color-contrast` for that text.
  - Lines: panel edges and dividers are lighter. New `border.overlay` edges and divides menus, popovers and dialogs. New `border.strong` draws checkboxes, radios, switches, selected toggles, scrollbars and blockquote bars at 3:1, so they don't fade with `border.input`.
  - Sidebar: new `sidebar.bg`. Hover and current page share one quieter grey. Other items use the new `text.medium` with grey icons; the current page has darker text and a darker icon.
  - Menus: new `menu.item.bg-hover`, and menu icons use the new `icon.strong` instead of grey. In dark mode menus and dialogs sit one step lighter than cards.
  - Fields: new `field.bg` fill.
  - Text: new `text.tertiary` for shortcuts and hints.

### Patch Changes

- Updated dependencies [[`b1cc355`](https://github.com/graftwork-studio/design-system/commit/b1cc355e93394e71be32e59e3406a8640c64fe50), [`8e1b8b3`](https://github.com/graftwork-studio/design-system/commit/8e1b8b3724fd1f3226ec4414222f13f52d50e47e)]:
  - @graftwork/tokens@2.18.0

## 2.17.0

### Minor Changes

- [#167](https://github.com/graftwork-studio/design-system/pull/167) [`5ba8de0`](https://github.com/graftwork-studio/design-system/commit/5ba8de00a03e3cb42e263b9323796dc9c7e85e44) Thanks [@david-kenny](https://github.com/david-kenny)! - Add `CountryPicker`: a searchable list of every ISO 3166-1 country, built on `Combobox`. Each option shows the country's flag on the left and its three-letter code on the right, and the field shows the selected flag. Its value is the two-letter code, names follow the user's locale, and people can search by name, two- or three-letter code, or a common alias such as "UK". `priorityCountries` pins countries under a "Suggested" heading, and `countries` limits the list. Also adds `CountryFlag`, `getCountryName` and the `CountryCode` type, and a `startAddon` prop on `Combobox`. Flags come from the `country-flag-icons` package (MIT).

- [#169](https://github.com/graftwork-studio/design-system/pull/169) [`2eab21d`](https://github.com/graftwork-studio/design-system/commit/2eab21deca6b5383e39a05c15c874c94337eae96) Thanks [@david-kenny](https://github.com/david-kenny)! - New `border.control` token for the borders of labelled controls. In dark mode it is hex 484848, a step stronger than `border.default`, so the edges of secondary buttons stay visible on cards. Light and high contrast are unchanged. Secondary `Button` and `Toggle`, outline `Badge`, `Kbd`, the text segment of `ButtonGroup`, `ThemeToggle` and outline `SidebarMenuButton` now use it.

- [#166](https://github.com/graftwork-studio/design-system/pull/166) [`2b857de`](https://github.com/graftwork-studio/design-system/commit/2b857de7f57702e483e4e6e9592e0c09172a3614) Thanks [@david-kenny](https://github.com/david-kenny)! - Toast is now closer to Alert. It keeps its own overlay card, border and shadow, and takes Alert's coloured title and icon per variant, its corners, padding and icon size. Descriptions use the default text colour rather than secondary.
  
  `toast()` takes a new `action`, such as an "Undo" button, shown at the end like Alert's. A toast with an action stays until it's dismissed.
  
  The info, success, warning and error text tokens now list `color.surface.overlay` as a background they're checked against.

### Patch Changes

- [#170](https://github.com/graftwork-studio/design-system/pull/170) [`fcd36fc`](https://github.com/graftwork-studio/design-system/commit/fcd36fcf7945b9390208f9ad1299d5351b2db89e) Thanks [@david-kenny](https://github.com/david-kenny)! - Alert: the icon now always stays beside the title. When an Alert was only as wide as its text (for example inside a column with `items-start`), the icon wrapped onto its own line above the title. Only the action drops to a new line now. The Questionnaire example's completion message also fills the width of the questionnaire it replaces.

- [#165](https://github.com/graftwork-studio/design-system/pull/165) [`d3a41d3`](https://github.com/graftwork-studio/design-system/commit/d3a41d3f47efec4a93462ddabb95640e9ca88f51) Thanks [@david-kenny](https://github.com/david-kenny)! - `ButtonGroupSeparator` now matches the buttons beside it. Next to a primary or destructive button it is the button's fill mixed with its text colour, including on hover and press, instead of a grey line. Next to other buttons it stays `border.input`.
- Updated dependencies [[`2eab21d`](https://github.com/graftwork-studio/design-system/commit/2eab21deca6b5383e39a05c15c874c94337eae96)]:
  - @graftwork/tokens@2.17.0

## 2.16.0

### Minor Changes

- [#162](https://github.com/graftwork-studio/design-system/pull/162) [`b43717b`](https://github.com/graftwork-studio/design-system/commit/b43717b1acc74f941e8eb6faa2efe7469d26d2e4) Thanks [@david-kenny](https://github.com/david-kenny)! - Code and other monospace text now use Geist Mono, loaded from `@fontsource-variable/geist-mono` like Geist itself, so it looks the same on every platform and matches Figma. It was the system monospace font, which differs between macOS, Windows and Linux. The system fonts stay in `font.family.mono` as fallbacks.

### Patch Changes

- [#149](https://github.com/graftwork-studio/design-system/pull/149) [`2e3c50a`](https://github.com/graftwork-studio/design-system/commit/2e3c50adcc40dae659a0aafef3a58ad04c5dd7d2) Thanks [@renovate](https://github.com/apps/renovate)! - Update react-aria-components to 1.23.0.
- Updated dependencies [[`b43717b`](https://github.com/graftwork-studio/design-system/commit/b43717b1acc74f941e8eb6faa2efe7469d26d2e4)]:
  - @graftwork/tokens@2.16.0

## 2.15.0

### Minor Changes

- [#141](https://github.com/graftwork-studio/design-system/pull/141) [`7cc39be`](https://github.com/graftwork-studio/design-system/commit/7cc39be114806cce4cf05751d7bcc0b9ffab4145) Thanks [@david-kenny](https://github.com/david-kenny)! - New `color.text.addon` token for fixed text inside a field, such as a prefix ("https://") or unit ("kg"). It's a touch lighter than secondary text ([#767572](https://github.com/graftwork-studio/design-system/issues/767572) light, [#898989](https://github.com/graftwork-studio/design-system/issues/898989) dark), still at least 4.5:1. InputGroup uses it for text addons.

- [#134](https://github.com/graftwork-studio/design-system/pull/134) [`51906f2`](https://github.com/graftwork-studio/design-system/commit/51906f2df2d7cc68721ed0026004bd8b954339de) Thanks [@david-kenny](https://github.com/david-kenny)! - Softer borders on labelled controls. Secondary Button, secondary Toggle, outline Badge, Kbd, Button Group text addon, Theme Toggle, Code Block, secondary Bubble and Sidebar's outline item now use `border.default` instead of `border.input`. Their text identifies them, so the border doesn't need 3:1. Text fields, selects, checkboxes, switches and other inputs keep `border.input` at 3:1.

- [#135](https://github.com/graftwork-studio/design-system/pull/135) [`a293729`](https://github.com/graftwork-studio/design-system/commit/a293729b8887c4f0a30b47f8e65cf39d2e2a8b94) Thanks [@david-kenny](https://github.com/david-kenny)! - Links: the underline sits further from the text (text-underline-offset 0.15em to 0.25em), in the base link style and Breadcrumb.

- [#142](https://github.com/graftwork-studio/design-system/pull/142) [`d95a298`](https://github.com/graftwork-studio/design-system/commit/d95a298ff28d9f2dfadf7c7ebc721bbe3e32e188) Thanks [@david-kenny](https://github.com/david-kenny)! - Progress: the track is now a solid light grey with no outline. New `color.track.bg` token (#e9e9e7 light, [#252525](https://github.com/graftwork-studio/design-system/issues/252525) dark, neutral.300 high contrast); the fill stays at least 3:1 against it.

- [#145](https://github.com/graftwork-studio/design-system/pull/145) [`bf4e198`](https://github.com/graftwork-studio/design-system/commit/bf4e1985af60d4e8d1f68f17cea2f515d4e9f6b1) Thanks [@david-kenny](https://github.com/david-kenny)! - Questionnaire: lighter layout. Choice rows lose their border and gap and show a grey fill on hover; the radio or checkbox is the selected cue. New `framed` prop draws a card around the questionnaire, and new `QuestionnairePager` shows "‹ 1 of 3 ›" in the footer (the forward arrow only revisits questions already reached). `QuestionnaireProgress` and `QuestionnairePrevious` still work.

- [#146](https://github.com/graftwork-studio/design-system/pull/146) [`3f014a7`](https://github.com/graftwork-studio/design-system/commit/3f014a7a7668502490ec27098a6f2de21f179e4c) Thanks [@david-kenny](https://github.com/david-kenny)! - Sidebar: menu items get stronger hover and selected fills, and the two now differ. New tokens `color.sidebar.item.bg-hover` and `color.sidebar.item.bg-active` (light #e9e9e7 / #e0e0de, dark #2f2f2f / [#383838](https://github.com/graftwork-studio/design-system/issues/383838), high contrast neutral 200 / 300). In dark mode the old fills matched the sidebar background and were invisible.

- [#158](https://github.com/graftwork-studio/design-system/pull/158) [`1a659bf`](https://github.com/graftwork-studio/design-system/commit/1a659bf36daf54fb1763747b3167b6f31a0f593b) Thanks [@david-kenny](https://github.com/david-kenny)! - Skeleton: darker placeholder fill so it shows against the page. New token `color.skeleton.bg` (light #e9e9e7, dark #2f2f2f, high contrast neutral 200), replacing `surface.subtle`.

- [#158](https://github.com/graftwork-studio/design-system/pull/158) [`1a659bf`](https://github.com/graftwork-studio/design-system/commit/1a659bf36daf54fb1763747b3167b6f31a0f593b) Thanks [@david-kenny](https://github.com/david-kenny)! - Slider: lighter track in light mode. New token `color.slider.track` (light #e9e9e7; dark and high contrast keep the previous border.input values).

- [#151](https://github.com/graftwork-studio/design-system/pull/151) [`29f7f74`](https://github.com/graftwork-studio/design-system/commit/29f7f7412ca8164791a672f2f3f8878e747ec499) Thanks [@david-kenny](https://github.com/david-kenny)! - Type now matches Figma. `Typography` headings use the type scale: h1 to h4 are `text-3xl`, `text-2xl`, `text-xl` and `text-lg` (30, 24, 20 and 18px), the same as the Figma heading styles. They were sized in em, so on 14px body text they came out at 26.25, 21, 17.5 and 15.75px. New line-height tokens `font.line-height.tight`, `snug` and `relaxed` bring back `leading-tight`, `leading-snug` and `leading-relaxed`, which the token theme had removed. Field labels, Item titles, Questionnaire, Attachment, Bubble, Code Block and Trace already used them, so their line heights change slightly. Storybook has a new Foundations → Typography page.

### Patch Changes

- [#133](https://github.com/graftwork-studio/design-system/pull/133) [`7e5258b`](https://github.com/graftwork-studio/design-system/commit/7e5258bd931fd7f0a87120752d344e42b3e8adde) Thanks [@david-kenny](https://github.com/david-kenny)! - Alert: drop the coloured border from every variant (a transparent border keeps the size and still shows in forced-colours mode), and centre the action vertically in the box.

- [#140](https://github.com/graftwork-studio/design-system/pull/140) [`9b6731e`](https://github.com/graftwork-studio/design-system/commit/9b6731e58ca1dcf404816e9aca45a5f788a9829f) Thanks [@david-kenny](https://github.com/david-kenny)! - InputGroup spacing: a text prefix such as "https://" now runs straight into the value; a unit at the end sits 10px from the edge, matching the text indent on the left; an end button sits 1px from the edge, matching its top and bottom. Icons and buttons keep an 8px gap from the value.

- [#136](https://github.com/graftwork-studio/design-system/pull/136) [`288ab1b`](https://github.com/graftwork-studio/design-system/commit/288ab1bd3e50e61fbf79b562134105f5f6ee002c) Thanks [@david-kenny](https://github.com/david-kenny)! - DropdownMenu, ContextMenu and Menubar: a nested menu now opens beside the item that opened it, instead of over the parent menu, and its first item lines up with that item. Near the edge of the screen it flips to the other side. When neither side has room, as on a narrow phone screen, it drops below its item so it stays on screen.

- [#131](https://github.com/graftwork-studio/design-system/pull/131) [`d4d06f6`](https://github.com/graftwork-studio/design-system/commit/d4d06f6cd1d777929686594a088093d516705200) Thanks [@renovate](https://github.com/apps/renovate)! - Update @fontsource-variable/geist to 5.3.1.

- [#110](https://github.com/graftwork-studio/design-system/pull/110) [`14298d0`](https://github.com/graftwork-studio/design-system/commit/14298d0b99a0797950f2d69a1afe1f2d079e3f3c) Thanks [@renovate](https://github.com/apps/renovate)! - Update lucide-react to 1.91.0.

- [#108](https://github.com/graftwork-studio/design-system/pull/108) [`d657760`](https://github.com/graftwork-studio/design-system/commit/d6577608db930b2ea77dd2aff1767a4b5a68f8f6) Thanks [@renovate](https://github.com/apps/renovate)! - Update react-resizable-panels to 4.27.3.

- [#113](https://github.com/graftwork-studio/design-system/pull/113) [`18881f8`](https://github.com/graftwork-studio/design-system/commit/18881f843be2807d688be2962f4ead73dd865100) Thanks [@renovate](https://github.com/apps/renovate)! - Update recharts to 3.11.3.
- Updated dependencies [[`7cc39be`](https://github.com/graftwork-studio/design-system/commit/7cc39be114806cce4cf05751d7bcc0b9ffab4145), [`d95a298`](https://github.com/graftwork-studio/design-system/commit/d95a298ff28d9f2dfadf7c7ebc721bbe3e32e188), [`3f014a7`](https://github.com/graftwork-studio/design-system/commit/3f014a7a7668502490ec27098a6f2de21f179e4c), [`1a659bf`](https://github.com/graftwork-studio/design-system/commit/1a659bf36daf54fb1763747b3167b6f31a0f593b), [`1a659bf`](https://github.com/graftwork-studio/design-system/commit/1a659bf36daf54fb1763747b3167b6f31a0f593b), [`29f7f74`](https://github.com/graftwork-studio/design-system/commit/29f7f7412ca8164791a672f2f3f8878e747ec499)]:
  - @graftwork/tokens@2.15.0

## 2.14.0

### Minor Changes

- [#128](https://github.com/graftwork-studio/design-system/pull/128) [`7860b51`](https://github.com/graftwork-studio/design-system/commit/7860b51069f3f91c37aafc87689cb9406aec4ad2) Thanks [@david-kenny](https://github.com/david-kenny)! - Tighter corners, after Notion. `radius.sm` is now 4px (was 6px), `radius.md` and `radius.lg` are 6px (were 8px and 10px), and `radius.xl` is 10px (was 14px). Popovers, select and combobox lists, the navigation menu panel, toasts and chart tooltips now use `rounded-xl`, so floating surfaces stay a little softer than the controls inside them. No class names change.

### Patch Changes

- Updated dependencies [[`7860b51`](https://github.com/graftwork-studio/design-system/commit/7860b51069f3f91c37aafc87689cb9406aec4ad2)]:
  - @graftwork/tokens@2.14.0

## 2.13.0

### Minor Changes

- [#125](https://github.com/graftwork-studio/design-system/pull/125) [`b9337bb`](https://github.com/graftwork-studio/design-system/commit/b9337bb5f6369220927deae3b09a1b8e2f65d53d) Thanks [@david-kenny](https://github.com/david-kenny)! - Colours now follow Notion's palette, adjusted so every pair still passes WCAG AA.
  
  - **Greys:** light mode uses Notion's warm greys (text `#373530`, wells `#f7f7f5`, borders `#e9e9e7`). Dark mode uses Notion's greys, with the page at `#191919` instead of `#0a0a0a`.
  - **Brand blue:** now `#0e76d4`, Notion's accent blue (`#2383e2`) darkened until white text on it passes 4.5:1. The brand scale is regenerated from it.
  - **Status:** success, warning and error take Notion's green, orange and red. Info is now blue instead of grey. Warning moves from amber to orange in every theme.
  - **Destructive:** buttons and invalid inputs use the new red.
  - **Charts:** the four series are blue, orange, purple and red instead of greys. They pass the colour-blindness check in every theme.
  - **New tokens:** `color.tag.<colour>.bg` and `color.tag.<colour>.text` for nine tag colours (gray, brown, orange, yellow, green, blue, purple, pink, red), for badges and labels. Tailwind: `bg-tag-green-bg`, `text-tag-green-text` and so on.
  - **Deprecated:** `primitives/shadcn.tokens.json` is no longer used by any theme. It stays in the package for now because the file is exported, and will be removed in the next major version.
  
  No token was renamed or removed, so apps need no changes. Every colour value changes, so expect visual snapshot updates.

### Patch Changes

- Updated dependencies [[`b9337bb`](https://github.com/graftwork-studio/design-system/commit/b9337bb5f6369220927deae3b09a1b8e2f65d53d)]:
  - @graftwork/tokens@2.13.0

## 2.12.0

### Minor Changes

- [#122](https://github.com/graftwork-studio/design-system/pull/122) [`b551e79`](https://github.com/graftwork-studio/design-system/commit/b551e7908e2b7490ac6b80e08602bcb750fd741c) Thanks [@david-kenny](https://github.com/david-kenny)! - Make the blue accent brighter. The brand colour is now `#006deb` (was `#2883de`), the brightest blue on which white button labels still reach 4.5:1, and the brand scale is regenerated from it.
  
  - The brand colour is now brand 600 rather than brand 500, so `color.action.primary.bg` is exactly the brand colour. Every brand step changes value.
  - Light `color.text.link` moves from brand 600 to brand 700 (`#0052b4`), so links still reach 4.5:1 on `surface.subtle`.
  - High contrast uses the same brand steps as before, so its blues shift slightly with the new scale.
  
  Apps that compare visual snapshots will see primary controls, links, focus rings and the selection highlight change shade.

### Patch Changes

- Updated dependencies [[`b551e79`](https://github.com/graftwork-studio/design-system/commit/b551e7908e2b7490ac6b80e08602bcb750fd741c)]:
  - @graftwork/tokens@2.12.0

## 2.11.0

### Minor Changes

- [#120](https://github.com/graftwork-studio/design-system/pull/120) [`587d349`](https://github.com/graftwork-studio/design-system/commit/587d349d07041bb738fe7a0158527fce2b3ccb7a) Thanks [@david-kenny](https://github.com/david-kenny)! - Add a blue accent to the light and dark themes, from the brand scale (`#2883de`), so the neutral theme is less monochrome.
  
  - `color.action.primary.bg` and `bg-hover` are brand 600 and 700. Primary buttons turn blue, and so do the controls that share the token: selected checkboxes, radios and switches, sliders, progress bars, the tabs underline, calendar selection and chat bubbles.
  - `color.text.link` is brand 600 (light) and brand 400 (dark). Links are still underlined.
  - `color.focus.ring` is brand 500 (light) and brand 400 (dark).
  - `color.icon.brand` is brand 600 (light) and brand 400 (dark).
  - In dark, `color.text.on-primary` is near-white, to sit on the blue.
  - New `color.selection.bg` (brand 100 in light and high contrast, brand 900 in dark) highlights selected text through `::selection` in the `@graftwork/ui` stylesheet.
  
  High contrast is otherwise unchanged. Apps that compare visual snapshots will see primary controls, links and focus rings change colour.

### Patch Changes

- Updated dependencies [[`587d349`](https://github.com/graftwork-studio/design-system/commit/587d349d07041bb738fe7a0158527fce2b3ccb7a)]:
  - @graftwork/tokens@2.11.0

## 2.10.0

### Minor Changes

- [#101](https://github.com/graftwork-studio/design-system/pull/101) [`d94edf1`](https://github.com/graftwork-studio/design-system/commit/d94edf12dcf7276bf916b07a80889bdca9a4cec8) Thanks [@david-kenny](https://github.com/david-kenny)! - Add QrCode: a QR code for a link or short text, named by `label`, in three sizes. It always draws dark modules on a light tile, in every theme, so phone scanners can read it.

### Patch Changes

- [#62](https://github.com/graftwork-studio/design-system/pull/62) [`a2c8267`](https://github.com/graftwork-studio/design-system/commit/a2c8267527b73dce36d02164f4394b3824fd4389) Thanks [@renovate](https://github.com/apps/renovate)! - Update lucide-react to 1.79.0.

- [#96](https://github.com/graftwork-studio/design-system/pull/96) [`ffadff2`](https://github.com/graftwork-studio/design-system/commit/ffadff2521934a0b8e16bf1c0304085811552e35) Thanks [@renovate](https://github.com/apps/renovate)! - Update recharts to 3.11.1.
- Updated dependencies []:
  - @graftwork/tokens@2.10.0

## 2.9.0

### Minor Changes

- [#97](https://github.com/graftwork-studio/design-system/pull/97) [`0ef540a`](https://github.com/graftwork-studio/design-system/commit/0ef540acbc5d0ab088e16e47d56f06627eecf0bf) Thanks [@david-kenny](https://github.com/david-kenny)! - DataTable: row reordering.
  
  - `onReorder` turns on reordering. Each row gets a drag handle, and the table calls `onReorder` with every row id in the new order, so you reorder your `data` from it.
  - Rows can be dragged with a pointer or moved with the keyboard: move onto the handle, press Enter, choose a position with the arrow keys, then press Enter to drop or Escape to cancel. React Aria announces each step to screen readers.
  - Dragging a selected row moves every selected row with it. While the table is filtered, a row moves next to the row it's dropped beside, and hidden rows keep their places.
  - Columns can't be sorted while `onReorder` is set, because a sorted table has no order of its own.
  - Tables without `onReorder` don't change.

### Patch Changes

- Updated dependencies []:
  - @graftwork/tokens@2.9.0

## 2.8.0

### Minor Changes

- [#92](https://github.com/graftwork-studio/design-system/pull/92) [`a56a38e`](https://github.com/graftwork-studio/design-system/commit/a56a38e4a7ded493764079057f6b11c80d323e7f) Thanks [@david-kenny](https://github.com/david-kenny)! - AreaChart: `fill` (flat or gradient). A gradient fades each area from 40% at the top to 5% at the bottom. The line along the top is still the mark.

- [#91](https://github.com/graftwork-studio/design-system/pull/91) [`3927a36`](https://github.com/graftwork-studio/design-system/commit/3927a364d8a3d615112c3305e14239ecc4f4fc96) Thanks [@david-kenny](https://github.com/david-kenny)! - Charts: shared options.
  
  - `icon` on a series: a Lucide icon shown beside the series' swatch in the legend and beside its marker in the tooltip.
  - `formatCategory` on every chart: formats category names on the axis and in labels, the legend, tooltips and the table.
  - `tooltipIndicator` (dot, line or none) and `tooltipLabel` (category or none) on BarChart, LineChart and AreaChart.
  - `tooltipTotal` on a stacked BarChart: adds a total row to the tooltip.
  - Fix: tooltips now format values with `formatValue`, as the table and labels already did. With the default formatter, nothing changes.

- [#93](https://github.com/graftwork-studio/design-system/pull/93) [`6474868`](https://github.com/graftwork-studio/design-system/commit/647486820a98f4c7b72bf1deccb0f0e05ea56b18) Thanks [@david-kenny](https://github.com/david-kenny)! - LineChart: `colourBy` (series or category) and two new `points` options.
  
  - `colourBy="category"` gives each point its category's colour, with a ring in the surface colour and a legend by category. It takes one series of up to four points, with dots, values or names.
  - `points="names"` labels each point with its category name.
  - `points="icons"` draws the series icon at each point. Every series needs an `icon`.

- [#94](https://github.com/graftwork-studio/design-system/pull/94) [`fc5bd1c`](https://github.com/graftwork-studio/design-system/commit/fc5bd1cc6d8c0c7f6e92f6b2f5492d18273eaf44) Thanks [@david-kenny](https://github.com/david-kenny)! - RadarChart: `axisLabels` (names or values) and `scale` (none or values).
  
  - `axisLabels="values"` adds each series' value under every axis name.
  - `scale="values"` labels the grid rings with their values along one radius.

### Patch Changes

- Updated dependencies []:
  - @graftwork/tokens@2.8.0

## 2.7.0

### Minor Changes

- [#83](https://github.com/graftwork-studio/design-system/pull/83) [`c457da9`](https://github.com/graftwork-studio/design-system/commit/c457da95561b27b53ae8f4bb87c6a647b17dd65c) Thanks [@david-kenny](https://github.com/david-kenny)! - BarChart has six new options. Each one is off by default, so existing charts look and behave exactly as before.
  
  - `orientation="horizontal"` draws bars from the left, with the categories down the side.
  - `stacking="stacked"` stacks series in one bar per category. A 2px gap in the surface colour separates the segments, so each one meets 3:1 against its neighbours. Each segment's value sits in its middle when there's room.
  - `labels="none"` hides the value labels. `labels="inside"` (horizontal only) puts each category name inside its bar and the value at the end.
  - `colourBy="category"` gives each bar its own colour and pattern, for one series of up to four bars. The legend names the categories.
  - `negatives="distinct"` gives negative values the second series colour and its striped pattern, for one series. The legend says which is which.
  - `highlight` takes a category value and draws a ring round that bar. Its table row says "(highlighted)".
  
  Labels drawn over a bar sit on a chip in the surface colour, so their contrast doesn't depend on the bar.

- [#84](https://github.com/graftwork-studio/design-system/pull/84) [`b506f56`](https://github.com/graftwork-studio/design-system/commit/b506f56374a4294ddb73b6f3596653f156033689) Thanks [@david-kenny](https://github.com/david-kenny)! - New component: PieChart. It has the same written summary and "View as table" toggle as the other charts, and its table lists each slice's label and value.
  
  - `variant`: pie or donut. On a donut, `totalLabel` shows the total in the middle.
  - `labels`: none, values or names, drawn outside the slices. The legend always names every slice.
  - `highlight` takes a category value and draws that slice larger. Its table row says "(highlighted)".
  - Two series draw two rings.
  
  A pie shows at most four slices, one per chart colour. With more rows, the fourth slice is "Other (n categories)" and the table still lists every row. A 2px gap in the surface colour separates neighbouring slices, so each one meets 3:1 against the card and against its neighbours. The chart is focusable, and the arrow keys move the tooltip from slice to slice.

- [#86](https://github.com/graftwork-studio/design-system/pull/86) [`452e60f`](https://github.com/graftwork-studio/design-system/commit/452e60f850f69946335ad57dff3380a7cd88e9dc) Thanks [@david-kenny](https://github.com/david-kenny)! - New component: RadarChart, and a new token, `color.chart.axis`.
  
  RadarChart has the same written summary and "View as table" toggle as the other charts. Each row is an axis and each series a polygon.
  
  - `variant`: filled (the default) or lines.
  - `points`: none or dots.
  - `grid`: polygon, circle or none.
  
  Each polygon's outline meets 3:1 against the card, with a 2px gap in the surface colour where it crosses another polygon's fill. A radar has no value axis, so its grid is how values are read. The grid is drawn in the new `color.chart.axis` token, at 3:1 against the surface in every theme: 3.27:1 light, 3.56:1 dark and 4.74:1 high contrast. No 3:1 grey is far enough from every series grey to tell them apart by colour, so the grid is a 1px dashed line and each series a solid 2px one. `color.chart.grid`, which the bar, line and area charts use, is unchanged.
  
  A radar chart takes 3 to 8 axes. With more, the labels can't fit at 320px, so the table shows instead, with a note. The chart is focusable, and the arrow keys move the tooltip from axis to axis.

- [#85](https://github.com/graftwork-studio/design-system/pull/85) [`ce84aaf`](https://github.com/graftwork-studio/design-system/commit/ce84aaf3c888b5c13d629b46a6b55f567954ff1f) Thanks [@david-kenny](https://github.com/david-kenny)! - New component: RadialChart. It has the same written summary and "View as table" toggle as the other charts, and its table lists each ring's label and value.
  
  - With one series, each row is a ring. Several rings span three quarters of a circle, leaving room for `labels="names"` beside where each ring starts.
  - With two or more series and one row, the series stack into one ring, separated by a 2px gap in the surface colour.
  - `shape`: full or half (a semicircle).
  - `totalLabel` shows the total in the middle. `max` sets the value of a complete ring, for progress towards a target.
  
  It draws at most four rings, one per chart colour. With more rows, the chart can't be drawn, so the table shows instead, with a note saying why. There's no background track, because a ring ending against one would fall below 3:1. The chart is focusable, and the arrow keys move the tooltip from ring to ring.

### Patch Changes

- Updated dependencies [[`452e60f`](https://github.com/graftwork-studio/design-system/commit/452e60f850f69946335ad57dff3380a7cd88e9dc)]:
  - @graftwork/tokens@2.7.0

## 2.6.1

### Patch Changes

- [#79](https://github.com/graftwork-studio/design-system/pull/79) [`33fc14b`](https://github.com/graftwork-studio/design-system/commit/33fc14bdc9cad7eb0ab26b8462bfa9292a2585b1) Thanks [@david-kenny](https://github.com/david-kenny)! - `AreaChart` draws a 2px gap in the surface colour along each side of every area's line. In a stack, each line now touches only that gap, never the fill of the area above it, so it meets 3:1 there as well as against the card. No props change.
- Updated dependencies []:
  - @graftwork/tokens@2.6.1

## 2.6.0

### Minor Changes

- [#75](https://github.com/graftwork-studio/design-system/pull/75) [`2c4b43d`](https://github.com/graftwork-studio/design-system/commit/2c4b43d784dd3fada8af6edced7a2d450436802f) Thanks [@david-kenny](https://github.com/david-kenny)! - Add `AreaChart`. Like `BarChart` and `LineChart`, it has a written summary and a "View as table" toggle showing the same data. Series are stacked. `stacking="percent"` shows each series' share of the total instead, and `curve` sets how points are joined (`smooth`, `linear` or `step`). The chart is focusable, and the arrow keys move its tooltip from point to point.

- [#73](https://github.com/graftwork-studio/design-system/pull/73) [`8a50870`](https://github.com/graftwork-studio/design-system/commit/8a50870a1f48b04a802e742b45386b7281a16745) Thanks [@david-kenny](https://github.com/david-kenny)! - Space the chart series colours further apart so every pair stays distinguishable, including under protanopia, deuteranopia and tritanopia. Light: `chart.series-2` to `#707070`, `-3` to `#454545`, `-4` to `#171717`. Dark: `chart.series-1` to `#e5e5e5`, `-2` to `#b9b9b9`, `-3` to `#8e8e8e`, `-4` to `#646464`. High contrast: `chart.series-4` to neutral `#737373`. Every series still meets 3:1 against the card surface. Charts look different; no code changes are needed.

- [#74](https://github.com/graftwork-studio/design-system/pull/74) [`c758102`](https://github.com/graftwork-studio/design-system/commit/c7581023f007f952227bc762dc133345254138fe) Thanks [@david-kenny](https://github.com/david-kenny)! - Add `LineChart`. Like `BarChart`, it has a written summary and a "View as table" toggle showing the same data. `curve` sets how points are joined (`smooth`, `linear` or `step`) and `points` adds a dot on each data point (`dots`) or a dot and its value (`values`). The chart is focusable, and the arrow keys move its tooltip from point to point. `BarChart` is unchanged.

### Patch Changes

- Updated dependencies [[`8a50870`](https://github.com/graftwork-studio/design-system/commit/8a50870a1f48b04a802e742b45386b7281a16745)]:
  - @graftwork/tokens@2.6.0

## 2.5.1

### Patch Changes

- [#70](https://github.com/graftwork-studio/design-system/pull/70) [`b9f1f9b`](https://github.com/graftwork-studio/design-system/commit/b9f1f9ba173acc13d935c3da80682e5431a3df76) Thanks [@david-kenny](https://github.com/david-kenny)! - AppShellHeader follows the rounded corners of the inset sidebar variant's main area, instead of covering them with its background.
- Updated dependencies []:
  - @graftwork/tokens@2.5.1

## 2.5.0

### Minor Changes

- [#67](https://github.com/graftwork-studio/design-system/pull/67) [`289b67b`](https://github.com/graftwork-studio/design-system/commit/289b67b41940438c69ad3336dd0fec98bd64ec11) Thanks [@david-kenny](https://github.com/david-kenny)! - Add AppShell (with AppShellHeader and AppShellContent) and AuthLayout, promoted from the app template's blocks. AppShell puts a Sidebar, a sticky header with the sidebar trigger, and the page's main area together. AuthLayout lays out log-in and sign-up pages: centred or split beside an image, on a default or muted background.

### Patch Changes

- Updated dependencies []:
  - @graftwork/tokens@2.5.0

## 2.4.1

### Patch Changes

- [#50](https://github.com/graftwork-studio/design-system/pull/50) [`b1eb7ab`](https://github.com/graftwork-studio/design-system/commit/b1eb7ab0c73bc258170bf20a5d2d07c1a08877a8) Thanks [@david-kenny](https://github.com/david-kenny)! - Keep ResizableHandle out of the tab order and accessibility tree until it has a value, which fixes an accessibility error in server-rendered pages.
- Updated dependencies []:
  - @graftwork/tokens@2.4.1

## 2.4.0

### Minor Changes

- [#48](https://github.com/graftwork-studio/design-system/pull/48) [`b2ebda5`](https://github.com/graftwork-studio/design-system/commit/b2ebda56963f16d2299931000f3db987ad9a2751) Thanks [@david-kenny](https://github.com/david-kenny)! - Add AspectRatio, Carousel, DirectionProvider, Drawer, HoverCard, InputOTP, Menubar, NavigationMenu, Resizable and Typography, completing shadcn/ui's component list.

### Patch Changes

- Updated dependencies []:
  - @graftwork/tokens@2.4.0

## 2.3.0

### Minor Changes

- [#43](https://github.com/graftwork-studio/design-system/pull/43) [`c607dae`](https://github.com/graftwork-studio/design-system/commit/c607daeef7a6fef6c596d3dc4750e06caa2877d6) Thanks [@david-kenny](https://github.com/david-kenny)! - Add Calendar, RangeCalendar, DatePicker, DateRangePicker, DataTable, ContextMenu and CodeBlock. DataTable uses TanStack Table, and date components use @internationalized/date.

### Patch Changes

- Updated dependencies []:
  - @graftwork/tokens@2.3.0

## 2.2.0

### Minor Changes

- [#39](https://github.com/graftwork-studio/design-system/pull/39) [`59aed63`](https://github.com/graftwork-studio/design-system/commit/59aed63552059b70cbe422050388e63513329d5a) Thanks [@david-kenny](https://github.com/david-kenny)! - Add 15 components from shadcn/ui: Field, ToggleGroup, ButtonGroup, NativeSelect, ScrollArea, Item, Sidebar, Command, Message, MessageScroller, Bubble, Attachment, Marker, Questionnaire and Trace.

### Patch Changes

- Updated dependencies []:
  - @graftwork/tokens@2.2.0

## 2.1.0

### Minor Changes

- [#37](https://github.com/graftwork-studio/design-system/pull/37) [`e6e623b`](https://github.com/graftwork-studio/design-system/commit/e6e623baaf62a497691c327dde681cda9de79992) Thanks [@david-kenny](https://github.com/david-kenny)! - Add `ComponentShowcase` at `@graftwork/ui/showcase`: a working example of every component, for example pages. New components appear on those pages with each package update, and CI fails if an exported component is missing from it.
  
  Token descriptions now match the WCAG AA contrast rule, the neutral icon colour and the 20px body line height. Token values are unchanged.

### Patch Changes

- Updated dependencies [[`e6e623b`](https://github.com/graftwork-studio/design-system/commit/e6e623baaf62a497691c327dde681cda9de79992)]:
  - @graftwork/tokens@2.1.0

## 2.0.2

### Patch Changes

- [#35](https://github.com/graftwork-studio/design-system/pull/35) [`0f7225d`](https://github.com/graftwork-studio/design-system/commit/0f7225dfcab8e863d1fb27767e887d6607890bc8) Thanks [@david-kenny](https://github.com/david-kenny)! - Make the info border neutral in the high-contrast theme. `color.border.status.info` is now `neutral.800` instead of a dark blue.
- Updated dependencies [[`0f7225d`](https://github.com/graftwork-studio/design-system/commit/0f7225dfcab8e863d1fb27767e887d6607890bc8)]:
  - @graftwork/tokens@2.0.2

## 2.0.1

### Patch Changes

- [#30](https://github.com/graftwork-studio/design-system/pull/30) [`884a202`](https://github.com/graftwork-studio/design-system/commit/884a202da27cced7f70b1ffce9a1395a778120a6) Thanks [@david-kenny](https://github.com/david-kenny)! - Fix the info border, which stayed blue in 2.0.0. `color.border.status.info` now uses shadcn's neutral border in the light and dark themes, matching the other info colours.
- Updated dependencies [[`884a202`](https://github.com/graftwork-studio/design-system/commit/884a202da27cced7f70b1ffce9a1395a778120a6)]:
  - @graftwork/tokens@2.0.1

## 2.0.0

### Major Changes

- [#28](https://github.com/graftwork-studio/design-system/pull/28) [`7c8adc9`](https://github.com/graftwork-studio/design-system/commit/7c8adc9d67615a568144d50a82b0405daf8cb2f0) Thanks [@david-kenny](https://github.com/david-kenny)! - Align the design system with shadcn/ui (aria-nova, neutral theme), and move the accessibility baseline from selected AAA rules to WCAG 2.2 AA.
  
  **Sizes.** Buttons and toggles are 28 / 32 / 36px. Inputs, Select, Combobox, Tabs and Pagination are 32px. Checkboxes and radios are 16px, menu rows 28px, and cards, dialogs and sheets have 16px padding. The minimum target is 24 × 24px (was 44 × 44px).
  
  **Colours.** Light and dark use shadcn's neutral theme with a near-black (light) or near-white (dark) primary. Links use the text colour, and info states are neutral. Eight values that fail AA use the nearest passing colour (`-aa` tokens). The high-contrast theme is unchanged.
  
  **Type and radius.** Each text size has shadcn's line height, so 14px text sits on a 20px line. Buttons are 12.8 / 14 / 14px. Card and dialog titles are 16px medium. Badge, Kbd and Tooltip are 12px. Radius is 6 / 8 / 10 / 14px.
  
  **Migration.**
  
  - If your axe checks include `wcag2aaa`, remove it: text contrast is now 4.5:1, so the AAA 7:1 check will fail.
  - Check layouts that relied on the old control heights or the 44px target size.
  - Replace any use of the blue primary as a brand signal: `action.primary`, `focus.ring`, `icon.brand`, `text.link` and `chart.series-1` are no longer blue in light and dark.

### Minor Changes

- [#27](https://github.com/graftwork-studio/design-system/pull/27) [`413923e`](https://github.com/graftwork-studio/design-system/commit/413923e64863413c549af834f5e07e39a74a6547) Thanks [@david-kenny](https://github.com/david-kenny)! - Modals dim the page in the dark theme. `color.overlay.scrim` is now black in the dark theme (it was the page's own near-black, so the page background didn't change), and dark `color.surface.overlay` is a step lighter (`neutral.850`, was `neutral.900`) so dialogs, sheets, popovers, menus and toasts sit above the dimmed page. Light and high-contrast are unchanged.

### Patch Changes

- Updated dependencies [[`413923e`](https://github.com/graftwork-studio/design-system/commit/413923e64863413c549af834f5e07e39a74a6547), [`7c8adc9`](https://github.com/graftwork-studio/design-system/commit/7c8adc9d67615a568144d50a82b0405daf8cb2f0)]:
  - @graftwork/tokens@2.0.0

## 1.3.0

### Minor Changes

- [#25](https://github.com/graftwork-studio/design-system/pull/25) [`33b8015`](https://github.com/graftwork-studio/design-system/commit/33b80153bfad7861453ded91710a7d8d542ae477) Thanks [@david-kenny](https://github.com/david-kenny)! - Controls now use the 14px body size by default.
  
  - Button and Toggle text is 12px at `sm`, 14px at `md` and 16px at `lg` (was 14, 16 and 18).
  - Input, Textarea, InputGroup and Combobox are 14px from the `md` breakpoint (768px) up, and 16px below it so iPhone Safari doesn't zoom in when they're tapped.
  - The Select trigger, Select and Combobox options, DropdownMenu items, Accordion triggers and Tabs are 14px everywhere.
  - Pagination links keep 14px text at the small button height.

### Patch Changes

- Updated dependencies [[`33b8015`](https://github.com/graftwork-studio/design-system/commit/33b80153bfad7861453ded91710a7d8d542ae477)]:
  - @graftwork/tokens@1.3.0

## 1.2.0

### Minor Changes

- [#22](https://github.com/graftwork-studio/design-system/pull/22) [`0c0b6dc`](https://github.com/graftwork-studio/design-system/commit/0c0b6dcb927a3948d9565f30dbf34cf800010e3a) Thanks [@david-kenny](https://github.com/david-kenny)! - Body text is now 14px (0.875rem at the browser default). A new `font.size.body` token (`--gw-font-size-body`, Tailwind `text-body`) is applied to `body`, and Card and Table use it for their content. The `html` root stays at `100%`, so rem still follows the user's font setting, and `font.size.md` stays at 1rem for inputs, Select and Button so iOS Safari doesn't zoom in on focus.

- [#23](https://github.com/graftwork-studio/design-system/pull/23) [`cc952a7`](https://github.com/graftwork-studio/design-system/commit/cc952a705279e6ad295dde8f9c791132e1750c6f) Thanks [@david-kenny](https://github.com/david-kenny)! - Add 30 components from shadcn/ui, built on React Aria and styled with our tokens: Accordion, Alert, AlertDialog, Avatar, Badge, Breadcrumb, Checkbox, Collapsible, Combobox, Dialog, DropdownMenu, Empty, InputGroup, Kbd, Label, Pagination, Popover, Progress, RadioGroup, Separator, Sheet, Skeleton, Slider, Spinner, Switch, Tabs, Textarea, Toast, Toggle and Tooltip.
  
  Toast uses React Aria's Toast (still marked unstable upstream) rather than Sonner: render `<Toaster />` once and call `toast({ title })`.
  
  Tokens: new `color.overlay.scrim` (Tailwind `bg-overlay-scrim/60`) for the layer behind modals. Stylesheet: new `focus-ring-drawn` utility, which draws the focus ring on a part that shows its parent's focus.

- [#22](https://github.com/graftwork-studio/design-system/pull/22) [`0c0b6dc`](https://github.com/graftwork-studio/design-system/commit/0c0b6dcb927a3948d9565f30dbf34cf800010e3a) Thanks [@david-kenny](https://github.com/david-kenny)! - Switch the sans font from Noto Sans to Geist. `font.family.sans` is now `"Geist Variable", Geist, system-ui, sans-serif`, and `@graftwork/ui` loads it from `@fontsource-variable/geist` in place of `@fontsource-variable/noto-sans`.

### Patch Changes

- Updated dependencies [[`0c0b6dc`](https://github.com/graftwork-studio/design-system/commit/0c0b6dcb927a3948d9565f30dbf34cf800010e3a), [`cc952a7`](https://github.com/graftwork-studio/design-system/commit/cc952a705279e6ad295dde8f9c791132e1750c6f), [`0c0b6dc`](https://github.com/graftwork-studio/design-system/commit/0c0b6dcb927a3948d9565f30dbf34cf800010e3a)]:
  - @graftwork/tokens@1.2.0

## 1.1.1

### Patch Changes

- [#13](https://github.com/graftwork-studio/design-system/pull/13) [`815cacb`](https://github.com/graftwork-studio/design-system/commit/815cacb1142ab69a18408db707cfd99831e645c8) Thanks [@david-kenny](https://github.com/david-kenny)! - Revert the brand colour to blue (`#2883de`) after the cascade test. The brand scale is back to exactly what it was in 1.0.1.
- Updated dependencies [[`815cacb`](https://github.com/graftwork-studio/design-system/commit/815cacb1142ab69a18408db707cfd99831e645c8)]:
  - @graftwork/tokens@1.1.1

## 1.1.0

### Minor Changes

- [#11](https://github.com/graftwork-studio/design-system/pull/11) [`9a0027d`](https://github.com/graftwork-studio/design-system/commit/9a0027dd8e526ade08587b8912227dd7b25e209e) Thanks [@david-kenny](https://github.com/david-kenny)! - Change the brand colour from blue (`#2883de`) to purple (`#8e3fd6`), regenerating the brand scale from it. This is a temporary change to test that a design-system release reaches apps through Renovate. A patch release will revert it.

### Patch Changes

- Updated dependencies [[`9a0027d`](https://github.com/graftwork-studio/design-system/commit/9a0027dd8e526ade08587b8912227dd7b25e209e)]:
  - @graftwork/tokens@1.1.0

## 1.0.1

### Patch Changes

- [#9](https://github.com/graftwork-studio/design-system/pull/9) [`4fd1bb0`](https://github.com/graftwork-studio/design-system/commit/4fd1bb0da29b1f95cb9a8a4eaeca8493d0d222dd) Thanks [@david-kenny](https://github.com/david-kenny)! - Remove the paragraph spacing after the last paragraph in a `prose` block, so it no longer leaves a large gap before whatever follows.
- Updated dependencies [[`4588dbd`](https://github.com/graftwork-studio/design-system/commit/4588dbdce6966be9492f593fe607394dd29daed0)]:
  - @graftwork/tokens@1.0.1

## 1.0.0

### Major Changes

- [#3](https://github.com/graftwork-studio/design-system/pull/3) [`c403dbd`](https://github.com/graftwork-studio/design-system/commit/c403dbd160b5ff037a4754a3265a4651df00547b) Thanks [@david-kenny](https://github.com/david-kenny)! - First release of the Graftwork design system.
  
  - `@graftwork/tokens`: design tokens in DTCG format for light, dark and high-contrast themes, built into CSS variables, a Tailwind v4 theme and JS constants. Every text and non-text colour pair is checked for contrast when the tokens build.
  - `@graftwork/ui`: Button, Input, Select, Card, Table, BarChart and ThemeToggle, built on shadcn/ui with React Aria, plus the stylesheet apps import.

### Patch Changes

- Updated dependencies [[`c403dbd`](https://github.com/graftwork-studio/design-system/commit/c403dbd160b5ff037a4754a3265a4651df00547b)]:
  - @graftwork/tokens@1.0.0
