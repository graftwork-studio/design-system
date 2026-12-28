# @graftwork/tokens

## 2.25.0

No changes in this release.

## 2.24.0

### Minor Changes

- [#203](https://github.com/graftwork-studio/design-system/pull/203) [`c0b6a15`](https://github.com/graftwork-studio/design-system/commit/c0b6a15185aa86630ebf4dc09a44fa3e5f0d1645) Thanks [@david-kenny](https://github.com/david-kenny)! - Group headings in Table and DataTable now sit on a lighter grey, at the top of the block of rows they belong to. This uses a new token, `color.table.group-bg`.

## 2.23.0

No changes in this release.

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

## 2.21.0

No changes in this release.

## 2.20.0

No changes in this release.

## 2.19.0

### Patch Changes

- [#180](https://github.com/graftwork-studio/design-system/pull/180) [`1c0f8af`](https://github.com/graftwork-studio/design-system/commit/1c0f8af08dd986f8973f4de567691f2ad0d65a3e) Thanks [@david-kenny](https://github.com/david-kenny)! - Correct the descriptions of `text.placeholder` and `border.input`. They now say that both sit below the usual contrast level in light and dark by decision, and that checkboxes, radios and switches use `border.strong`. No values change.

## 2.18.0

### Minor Changes

- [#177](https://github.com/graftwork-studio/design-system/pull/177) [`b1cc355`](https://github.com/graftwork-studio/design-system/commit/b1cc355e93394e71be32e59e3406a8640c64fe50) Thanks [@david-kenny](https://github.com/david-kenny)! - New brand colour: cobalt, `#2e69ff`, in place of `#0e76d4`. The other colours are balanced to it. No token is added, renamed or removed.
  
  - **Brand:** primary buttons, selected controls, links, focus rings and the text-selection highlight are cobalt.
  - **Status, tags and charts:** more vivid, but calmer than cobalt. Info, blue tags and the first chart series share its hue. The four chart series are still distinct under common colour blindness.
  - **Delete in dark mode:** red with a white label, instead of salmon with a dark one. It now matches the primary button.
  - **Dark status backgrounds:** a little softer.
  
  Contrast still meets the same thresholds in every theme. Visual snapshots in apps that show these colours will change.

- [#176](https://github.com/graftwork-studio/design-system/pull/176) [`8e1b8b3`](https://github.com/graftwork-studio/design-system/commit/8e1b8b3724fd1f3226ec4414222f13f52d50e47e) Thanks [@david-kenny](https://github.com/david-kenny)! - Match the greys to Notion's own. The first pass used approximations; these are read from Notion's app in light and dark.
  
  - **Contrast:** in light and dark, tertiary and placeholder text and input borders use Notion's exact greys, which are below WCAG AA. Body, secondary and label text still pass. High contrast follows the system setting and meets AA throughout. An app that runs axe on these components will report `color-contrast` for that text.
  - Lines: panel edges and dividers are lighter. New `border.overlay` edges and divides menus, popovers and dialogs. New `border.strong` draws checkboxes, radios, switches, selected toggles, scrollbars and blockquote bars at 3:1, so they don't fade with `border.input`.
  - Sidebar: new `sidebar.bg`. Hover and current page share one quieter grey. Other items use the new `text.medium` with grey icons; the current page has darker text and a darker icon.
  - Menus: new `menu.item.bg-hover`, and menu icons use the new `icon.strong` instead of grey. In dark mode menus and dialogs sit one step lighter than cards.
  - Fields: new `field.bg` fill.
  - Text: new `text.tertiary` for shortcuts and hints.

## 2.17.0

### Minor Changes

- [#169](https://github.com/graftwork-studio/design-system/pull/169) [`2eab21d`](https://github.com/graftwork-studio/design-system/commit/2eab21deca6b5383e39a05c15c874c94337eae96) Thanks [@david-kenny](https://github.com/david-kenny)! - New `border.control` token for the borders of labelled controls. In dark mode it is hex 484848, a step stronger than `border.default`, so the edges of secondary buttons stay visible on cards. Light and high contrast are unchanged. Secondary `Button` and `Toggle`, outline `Badge`, `Kbd`, the text segment of `ButtonGroup`, `ThemeToggle` and outline `SidebarMenuButton` now use it.

## 2.16.0

### Minor Changes

- [#162](https://github.com/graftwork-studio/design-system/pull/162) [`b43717b`](https://github.com/graftwork-studio/design-system/commit/b43717b1acc74f941e8eb6faa2efe7469d26d2e4) Thanks [@david-kenny](https://github.com/david-kenny)! - Code and other monospace text now use Geist Mono, loaded from `@fontsource-variable/geist-mono` like Geist itself, so it looks the same on every platform and matches Figma. It was the system monospace font, which differs between macOS, Windows and Linux. The system fonts stay in `font.family.mono` as fallbacks.

## 2.15.0

### Minor Changes

- [#141](https://github.com/graftwork-studio/design-system/pull/141) [`7cc39be`](https://github.com/graftwork-studio/design-system/commit/7cc39be114806cce4cf05751d7bcc0b9ffab4145) Thanks [@david-kenny](https://github.com/david-kenny)! - New `color.text.addon` token for fixed text inside a field, such as a prefix ("https://") or unit ("kg"). It's a touch lighter than secondary text ([#767572](https://github.com/graftwork-studio/design-system/issues/767572) light, [#898989](https://github.com/graftwork-studio/design-system/issues/898989) dark), still at least 4.5:1. InputGroup uses it for text addons.

- [#142](https://github.com/graftwork-studio/design-system/pull/142) [`d95a298`](https://github.com/graftwork-studio/design-system/commit/d95a298ff28d9f2dfadf7c7ebc721bbe3e32e188) Thanks [@david-kenny](https://github.com/david-kenny)! - Progress: the track is now a solid light grey with no outline. New `color.track.bg` token (#e9e9e7 light, [#252525](https://github.com/graftwork-studio/design-system/issues/252525) dark, neutral.300 high contrast); the fill stays at least 3:1 against it.

- [#146](https://github.com/graftwork-studio/design-system/pull/146) [`3f014a7`](https://github.com/graftwork-studio/design-system/commit/3f014a7a7668502490ec27098a6f2de21f179e4c) Thanks [@david-kenny](https://github.com/david-kenny)! - Sidebar: menu items get stronger hover and selected fills, and the two now differ. New tokens `color.sidebar.item.bg-hover` and `color.sidebar.item.bg-active` (light #e9e9e7 / #e0e0de, dark #2f2f2f / [#383838](https://github.com/graftwork-studio/design-system/issues/383838), high contrast neutral 200 / 300). In dark mode the old fills matched the sidebar background and were invisible.

- [#158](https://github.com/graftwork-studio/design-system/pull/158) [`1a659bf`](https://github.com/graftwork-studio/design-system/commit/1a659bf36daf54fb1763747b3167b6f31a0f593b) Thanks [@david-kenny](https://github.com/david-kenny)! - Skeleton: darker placeholder fill so it shows against the page. New token `color.skeleton.bg` (light #e9e9e7, dark #2f2f2f, high contrast neutral 200), replacing `surface.subtle`.

- [#158](https://github.com/graftwork-studio/design-system/pull/158) [`1a659bf`](https://github.com/graftwork-studio/design-system/commit/1a659bf36daf54fb1763747b3167b6f31a0f593b) Thanks [@david-kenny](https://github.com/david-kenny)! - Slider: lighter track in light mode. New token `color.slider.track` (light #e9e9e7; dark and high contrast keep the previous border.input values).

- [#151](https://github.com/graftwork-studio/design-system/pull/151) [`29f7f74`](https://github.com/graftwork-studio/design-system/commit/29f7f7412ca8164791a672f2f3f8878e747ec499) Thanks [@david-kenny](https://github.com/david-kenny)! - Type now matches Figma. `Typography` headings use the type scale: h1 to h4 are `text-3xl`, `text-2xl`, `text-xl` and `text-lg` (30, 24, 20 and 18px), the same as the Figma heading styles. They were sized in em, so on 14px body text they came out at 26.25, 21, 17.5 and 15.75px. New line-height tokens `font.line-height.tight`, `snug` and `relaxed` bring back `leading-tight`, `leading-snug` and `leading-relaxed`, which the token theme had removed. Field labels, Item titles, Questionnaire, Attachment, Bubble, Code Block and Trace already used them, so their line heights change slightly. Storybook has a new Foundations → Typography page.

## 2.14.0

### Minor Changes

- [#128](https://github.com/graftwork-studio/design-system/pull/128) [`7860b51`](https://github.com/graftwork-studio/design-system/commit/7860b51069f3f91c37aafc87689cb9406aec4ad2) Thanks [@david-kenny](https://github.com/david-kenny)! - Tighter corners, after Notion. `radius.sm` is now 4px (was 6px), `radius.md` and `radius.lg` are 6px (were 8px and 10px), and `radius.xl` is 10px (was 14px). Popovers, select and combobox lists, the navigation menu panel, toasts and chart tooltips now use `rounded-xl`, so floating surfaces stay a little softer than the controls inside them. No class names change.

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

## 2.12.0

### Minor Changes

- [#122](https://github.com/graftwork-studio/design-system/pull/122) [`b551e79`](https://github.com/graftwork-studio/design-system/commit/b551e7908e2b7490ac6b80e08602bcb750fd741c) Thanks [@david-kenny](https://github.com/david-kenny)! - Make the blue accent brighter. The brand colour is now `#006deb` (was `#2883de`), the brightest blue on which white button labels still reach 4.5:1, and the brand scale is regenerated from it.
  
  - The brand colour is now brand 600 rather than brand 500, so `color.action.primary.bg` is exactly the brand colour. Every brand step changes value.
  - Light `color.text.link` moves from brand 600 to brand 700 (`#0052b4`), so links still reach 4.5:1 on `surface.subtle`.
  - High contrast uses the same brand steps as before, so its blues shift slightly with the new scale.
  
  Apps that compare visual snapshots will see primary controls, links, focus rings and the selection highlight change shade.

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

## 2.10.0

No changes in this release.

## 2.9.0

No changes in this release.

## 2.8.0

No changes in this release.

## 2.7.0

### Minor Changes

- [#86](https://github.com/graftwork-studio/design-system/pull/86) [`452e60f`](https://github.com/graftwork-studio/design-system/commit/452e60f850f69946335ad57dff3380a7cd88e9dc) Thanks [@david-kenny](https://github.com/david-kenny)! - New component: RadarChart, and a new token, `color.chart.axis`.
  
  RadarChart has the same written summary and "View as table" toggle as the other charts. Each row is an axis and each series a polygon.
  
  - `variant`: filled (the default) or lines.
  - `points`: none or dots.
  - `grid`: polygon, circle or none.
  
  Each polygon's outline meets 3:1 against the card, with a 2px gap in the surface colour where it crosses another polygon's fill. A radar has no value axis, so its grid is how values are read. The grid is drawn in the new `color.chart.axis` token, at 3:1 against the surface in every theme: 3.27:1 light, 3.56:1 dark and 4.74:1 high contrast. No 3:1 grey is far enough from every series grey to tell them apart by colour, so the grid is a 1px dashed line and each series a solid 2px one. `color.chart.grid`, which the bar, line and area charts use, is unchanged.
  
  A radar chart takes 3 to 8 axes. With more, the labels can't fit at 320px, so the table shows instead, with a note. The chart is focusable, and the arrow keys move the tooltip from axis to axis.

## 2.6.1

No changes in this release.

## 2.6.0

### Minor Changes

- [#73](https://github.com/graftwork-studio/design-system/pull/73) [`8a50870`](https://github.com/graftwork-studio/design-system/commit/8a50870a1f48b04a802e742b45386b7281a16745) Thanks [@david-kenny](https://github.com/david-kenny)! - Space the chart series colours further apart so every pair stays distinguishable, including under protanopia, deuteranopia and tritanopia. Light: `chart.series-2` to `#707070`, `-3` to `#454545`, `-4` to `#171717`. Dark: `chart.series-1` to `#e5e5e5`, `-2` to `#b9b9b9`, `-3` to `#8e8e8e`, `-4` to `#646464`. High contrast: `chart.series-4` to neutral `#737373`. Every series still meets 3:1 against the card surface. Charts look different; no code changes are needed.

## 2.5.1

No changes in this release.

## 2.5.0

No changes in this release.

## 2.4.1

No changes in this release.

## 2.4.0

No changes in this release.

## 2.3.0

No changes in this release.

## 2.2.0

No changes in this release.

## 2.1.0

### Patch Changes

- [#37](https://github.com/graftwork-studio/design-system/pull/37) [`e6e623b`](https://github.com/graftwork-studio/design-system/commit/e6e623baaf62a497691c327dde681cda9de79992) Thanks [@david-kenny](https://github.com/david-kenny)! - Add `ComponentShowcase` at `@graftwork/ui/showcase`: a working example of every component, for example pages. New components appear on those pages with each package update, and CI fails if an exported component is missing from it.
  
  Token descriptions now match the WCAG AA contrast rule, the neutral icon colour and the 20px body line height. Token values are unchanged.

## 2.0.2

### Patch Changes

- [#35](https://github.com/graftwork-studio/design-system/pull/35) [`0f7225d`](https://github.com/graftwork-studio/design-system/commit/0f7225dfcab8e863d1fb27767e887d6607890bc8) Thanks [@david-kenny](https://github.com/david-kenny)! - Make the info border neutral in the high-contrast theme. `color.border.status.info` is now `neutral.800` instead of a dark blue.

## 2.0.1

### Patch Changes

- [#30](https://github.com/graftwork-studio/design-system/pull/30) [`884a202`](https://github.com/graftwork-studio/design-system/commit/884a202da27cced7f70b1ffce9a1395a778120a6) Thanks [@david-kenny](https://github.com/david-kenny)! - Fix the info border, which stayed blue in 2.0.0. `color.border.status.info` now uses shadcn's neutral border in the light and dark themes, matching the other info colours.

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

## 1.3.0

### Patch Changes

- [#25](https://github.com/graftwork-studio/design-system/pull/25) [`33b8015`](https://github.com/graftwork-studio/design-system/commit/33b80153bfad7861453ded91710a7d8d542ae477) Thanks [@david-kenny](https://github.com/david-kenny)! - Controls now use the 14px body size by default.
  
  - Button and Toggle text is 12px at `sm`, 14px at `md` and 16px at `lg` (was 14, 16 and 18).
  - Input, Textarea, InputGroup and Combobox are 14px from the `md` breakpoint (768px) up, and 16px below it so iPhone Safari doesn't zoom in when they're tapped.
  - The Select trigger, Select and Combobox options, DropdownMenu items, Accordion triggers and Tabs are 14px everywhere.
  - Pagination links keep 14px text at the small button height.

## 1.2.0

### Minor Changes

- [#22](https://github.com/graftwork-studio/design-system/pull/22) [`0c0b6dc`](https://github.com/graftwork-studio/design-system/commit/0c0b6dcb927a3948d9565f30dbf34cf800010e3a) Thanks [@david-kenny](https://github.com/david-kenny)! - Body text is now 14px (0.875rem at the browser default). A new `font.size.body` token (`--gw-font-size-body`, Tailwind `text-body`) is applied to `body`, and Card and Table use it for their content. The `html` root stays at `100%`, so rem still follows the user's font setting, and `font.size.md` stays at 1rem for inputs, Select and Button so iOS Safari doesn't zoom in on focus.

- [#23](https://github.com/graftwork-studio/design-system/pull/23) [`cc952a7`](https://github.com/graftwork-studio/design-system/commit/cc952a705279e6ad295dde8f9c791132e1750c6f) Thanks [@david-kenny](https://github.com/david-kenny)! - Add 30 components from shadcn/ui, built on React Aria and styled with our tokens: Accordion, Alert, AlertDialog, Avatar, Badge, Breadcrumb, Checkbox, Collapsible, Combobox, Dialog, DropdownMenu, Empty, InputGroup, Kbd, Label, Pagination, Popover, Progress, RadioGroup, Separator, Sheet, Skeleton, Slider, Spinner, Switch, Tabs, Textarea, Toast, Toggle and Tooltip.
  
  Toast uses React Aria's Toast (still marked unstable upstream) rather than Sonner: render `<Toaster />` once and call `toast({ title })`.
  
  Tokens: new `color.overlay.scrim` (Tailwind `bg-overlay-scrim/60`) for the layer behind modals. Stylesheet: new `focus-ring-drawn` utility, which draws the focus ring on a part that shows its parent's focus.

- [#22](https://github.com/graftwork-studio/design-system/pull/22) [`0c0b6dc`](https://github.com/graftwork-studio/design-system/commit/0c0b6dcb927a3948d9565f30dbf34cf800010e3a) Thanks [@david-kenny](https://github.com/david-kenny)! - Switch the sans font from Noto Sans to Geist. `font.family.sans` is now `"Geist Variable", Geist, system-ui, sans-serif`, and `@graftwork/ui` loads it from `@fontsource-variable/geist` in place of `@fontsource-variable/noto-sans`.

## 1.1.1

### Patch Changes

- [#13](https://github.com/graftwork-studio/design-system/pull/13) [`815cacb`](https://github.com/graftwork-studio/design-system/commit/815cacb1142ab69a18408db707cfd99831e645c8) Thanks [@david-kenny](https://github.com/david-kenny)! - Revert the brand colour to blue (`#2883de`) after the cascade test. The brand scale is back to exactly what it was in 1.0.1.

## 1.1.0

### Minor Changes

- [#11](https://github.com/graftwork-studio/design-system/pull/11) [`9a0027d`](https://github.com/graftwork-studio/design-system/commit/9a0027dd8e526ade08587b8912227dd7b25e209e) Thanks [@david-kenny](https://github.com/david-kenny)! - Change the brand colour from blue (`#2883de`) to purple (`#8e3fd6`), regenerating the brand scale from it. This is a temporary change to test that a design-system release reaches apps through Renovate. A patch release will revert it.

## 1.0.1

### Patch Changes

- [#7](https://github.com/graftwork-studio/design-system/pull/7) [`4588dbd`](https://github.com/graftwork-studio/design-system/commit/4588dbdce6966be9492f593fe607394dd29daed0) Thanks [@david-kenny](https://github.com/david-kenny)! - Fix responsive classes such as `lg:grid-cols-2` breaking an app's CSS build. The Tailwind theme now writes breakpoints as literal values, because CSS variables don't work inside media queries.

## 1.0.0

### Major Changes

- [#3](https://github.com/graftwork-studio/design-system/pull/3) [`c403dbd`](https://github.com/graftwork-studio/design-system/commit/c403dbd160b5ff037a4754a3265a4651df00547b) Thanks [@david-kenny](https://github.com/david-kenny)! - First release of the Graftwork design system.
  
  - `@graftwork/tokens`: design tokens in DTCG format for light, dark and high-contrast themes, built into CSS variables, a Tailwind v4 theme and JS constants. Every text and non-text colour pair is checked for contrast when the tokens build.
  - `@graftwork/ui`: Button, Input, Select, Card, Table, BarChart and ThemeToggle, built on shadcn/ui with React Aria, plus the stylesheet apps import.
