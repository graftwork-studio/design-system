# Graftwork design system: kickoff brief

This brief is for Claude Code. It sets up the Graftwork design system and runs a one-off test to prove the whole setup works before we build it out. All decisions below are final unless you find they don't work in practice. If so, stop and tell me rather than working around them.

## Goal

Build a minimal but real version of the design system and the starter app template, then prove four things:

1. A design-system change reaches an app automatically, through a tested pull request.
2. A colour that fails contrast is blocked by the build.
3. The Figma library can be kept in step with the code by you.
4. You can build a screen I design in Figma, accurately, using only our components and tokens.

Out of scope for now: sign-in, database, payments, email, analytics and error monitoring. Don't add them. (Changed on 2026-12-28 at David's request: `test-app` and `app-template` are now hosted on Vercel, behind a login. Before that, hosting was out of scope too.)

## How we work

- **Where work happens:** in the cloud, through GitHub, and never on my Mac. (Changed on 2026-12-28 at David's request. Before that, the working folder was `~/Apps/Graftwork` on my Mac, and this brief lived there.) Day-to-day rules live in [`CLAUDE.md`](../CLAUDE.md).
- **Accounts:**
  - GitHub organisation: `graftwork-studio`. `gh` is already signed in with the `workflow` scope.
  - npm organisation: `graftwork`.
  - Figma: Professional plan, Full seat, connected via Figma's MCP server.
- **Merging:** never merge a pull request in a `graftwork-studio` repo, including your own, without my yes. Ask once every required check has passed and, in `design-system`, the advisory Claude review has posted. Always make it a question I can answer with a single click. A yes covers only the pull request you asked about. `design-system` merges through the merge queue (added on 2026-12-17, PR 159). Merging the Changesets "Version Packages" pull request is how I release, so ask me about that too. (Changed on 2026-12-28 at David's request. Before that, you could merge your own pull requests.)
- **Stop and ask me before you:**
  - publish anything to npm for the first time
  - change organisation-level settings
  - delete a repo
  - spend money
  - need me to sign in somewhere or install an app

  The steps I expect to do myself are marked **[DAVID]** below.
- **Progress:**
  - Keep a `PROGRESS.md` in the design-system repo: one line per milestone, with a link to its PR or run.
  - Tell me when each milestone is done, in one or two sentences.
- **Writing:** British English in docs, changelogs and commit messages.
- **Uncertainty:** if a tool or service behaves differently from this brief (for example, npm's trusted publishing can't be set up before a package exists), stop and explain rather than guessing.

## Fixed decisions

### Stack

- pnpm workspaces and Turborepo; current Node LTS; strict TypeScript; Tailwind CSS v4.
- Components: **shadcn/ui on the React Aria base** (`shadcn init --base aria`). We own the component code inside `@graftwork/ui`; apps never run `shadcn add` themselves.
- Icons: Lucide. Charts: shadcn's chart components (Recharts) only, not Tremor.
- App framework: Next.js (App Router).

### Packages and repos

- Two packages: `@graftwork/tokens` and `@graftwork/ui` (the latter depends on the former).
- Both are public on npmjs.com under the MIT licence. Keep shadcn/ui's MIT copyright notice alongside ours.
- Each package's `repository` field points at its GitHub repo, which npm trusted publishing needs.
- `graftwork-studio/design-system` is a public repo laid out as:
  - `packages/tokens`
  - `packages/ui`
  - `apps/docs`: Storybook, deployed to GitHub Pages on each release
- `graftwork-studio/app-template` is a GitHub **template repository**.
- `graftwork-studio/test-app` is created from the template for this test only.
- Branch protection on `main` in every repo: changes only through pull requests, with the required checks passing.

### Brand and theme

- **Font:** Geist (variable) via the `@fontsource-variable/geist` package, and Geist Mono for code via `@fontsource-variable/geist-mono`, both dependencies of `@graftwork/ui`. Never copy font files into our packages, and never load fonts from Google's servers. (Geist Mono added on 2026-12-18 at David's request, PR 162, released in 2.16.0. Before that, code used the system monospace font.)
- **Colours:** Notion's greys (warm in light, soft in dark) with cobalt, `#2e69ff`, as the one accent. The other colours are balanced to cobalt: vivid enough to sit beside it, but always calmer. (Changed on 2026-12-21 at David's request, https://github.com/graftwork-studio/design-system/pull/177. From 2026-12-17, PR 125, the accent was Notion's blue darkened to `#0e76d4`, and the other hues were Notion's. Before that it was shadcn/ui's neutral theme: 2.0.0 had a near-black primary in light and near-white in dark; 2.11.0 used `#2883de`; then `#006deb`.)
  - Greys are Notion's own values, measured from its app in light and dark. (Changed on 2026-12-21 at David's request. The first pass used approximations.)
  - Info, blue tags and the first chart series share cobalt's hue, so a page never shows two different blues. The destructive button is red with a white label in light and dark.
  - Where a Notion value fails WCAG AA, use the nearest colour that passes, apart from the accepted exceptions under "Accessibility standard". The contrast validator enforces this.
  - Nine tag colours (gray, brown, orange, yellow, green, blue, purple, pink, red) exist for badges and labels.
  - The cobalt accent, from the generated brand scale, is for primary actions and selected controls, links, focus rings, selected marks and the text-selection highlight. Everything else stays neutral.
- **Corners:** after Notion: `radius.sm` 4px, `radius.md` and `radius.lg` 6px, `radius.xl` 10px for floating and large surfaces. (Changed on 2026-12-17 at David's request, PR 128, released in 2.14.0. Before that it was shadcn/ui's 6, 8, 10 and 14px.)
- **Borders:** form fields use `border.input`, Notion's quiet outline with a `field.bg` fill (3:1 until 2026-12-21; now an accepted exception below). Checkboxes, radios, switches and selected toggles use `border.strong` (3:1). Labelled controls (secondary Button and Toggle, outline Badge, Kbd, ButtonGroup, ThemeToggle, outline SidebarMenuButton) use `border.control`, which is one step stronger than `border.default` in dark (`#484848`) so their edges stay visible on cards. (Added on 2026-12-18 at David's request, PR 169, released in 2.17.0. Before that, labelled controls used `border.default`.)
- **Page margin:** `AppShellContent` leaves 48px around the page from 1024px, 32px from 768px and 16px on phones. Cards and section gaps are unchanged. (Changed on 2026-12-28 at David's request, PR 205, released in 2.25.0. Before that it was 16px at every width.)
- **Type and sizes:** shadcn/ui (aria-nova), in Geist: 14px body on a 20px line.
- **Themes:** light, dark and high contrast.
  - Follow `prefers-color-scheme`.
  - Switch to high contrast when `prefers-contrast: more`.
  - A theme toggle component lets users override with light, dark or high contrast.
  - Notion's greys, apart from the cobalt accent, the destructive red, status colours (success, warning, info), chart series and tag colours.

### Tokens

- Source files use the Design Tokens Community Group format (2025.10).
- Two layers: primitives (the raw palette) and semantic tokens (text, surface, border, action and so on). Apps use semantic tokens only.
- Built with Style Dictionary into:
  - CSS variables for each theme
  - a Tailwind v4 theme file
  - JS constants
- Every text token is declared together with the background it sits on.
- A contrast validator runs during the build and **fails the build** if any pair falls below its threshold in any theme (see the accessibility rules below).
- **The repo is the only place tokens are edited.** Don't use Tokens Studio. You write tokens into Figma yourself (see the Figma section).
- `@graftwork/ui` ships a stylesheet containing the token theme. Apps import it and add a Tailwind `@source` line pointing at the installed package.

### Accessibility standard

The target is WCAG 2.2 AA, plus the stricter rules below where they're stated. Bake them into tokens and components.

- **Contrast (1.4.3 and 1.4.11):**
  - 4.5:1 for text, including secondary and label text.
  - 3:1 for large text (24px+, or 18.66px+ bold).
  - 3:1 for non-text UI (icons, chart marks, focus rings, checkbox and switch outlines).
  - Accepted exceptions, in light and dark only: tertiary and placeholder text, field borders, and hover and selected fills may go below these, to match Notion. (Agreed by David on 2026-12-21. Before that, placeholder text had to meet 4.5:1 and input borders 3:1.)
    - Body, secondary and label text always meet 4.5:1. Never use tertiary text for content people need.
    - The high-contrast theme has no exceptions. It switches on with `prefers-contrast: more`, and apps show the theme toggle so people can choose it.
    - Adding an exception is David's decision. They're listed in `EXCEPTIONS` in `packages/tokens/src/ratio.ts`.
- **Colour (1.4.1):** never use colour alone to convey meaning (states, errors, status, selection). Add text, an icon, a shape or a pattern.
  - Exception: charts. The table view is their alternative (see Charts below).
- **Links:** underlined, never identified by colour alone. Breadcrumbs and links in menus are the exceptions and have no underline. (Changed on 2026-12-21 and 2026-12-23 at David's request, https://github.com/graftwork-studio/design-system/pull/179 and https://github.com/graftwork-studio/design-system/pull/182.)
- **Target size (2.5.8, AA):** every pointer target's hit area is at least 24 × 24px. Component sizes follow shadcn/ui (aria-nova); a control can look smaller if padding extends its hit area. (Changed from the AAA 44px rule on 2026-11-20 to match shadcn.)
  - Exception: links inside sentences.
- **Focus (2.4.13):**
  - 2px minimum ring, 2px offset, using `:focus-visible`.
  - At least 3:1 against every surface it can sit on. The 2px offset keeps the ring off the component, so it only ever touches the surface.
  - Lint must ban removing outlines without a replacement.
- **Focus not obscured (2.4.12):** set `scroll-padding` tokens so sticky headers and footers never cover focused elements.
- **Motion (2.3.3):** durations are tokens. Under `prefers-reduced-motion: reduce` they become 0, and only opacity fades remain.
- **Text (1.4.8):**
  - Sizes in `rem`.
  - Body line height follows shadcn/ui (20px on 14px text), with paragraph spacing at least 1.5 times the line height.
  - Prose containers capped at `80ch`.
  - No justified text.
- **Responsive (1.4.10):** every component works from 320px wide with no horizontal scrolling. Breakpoints are tokens.
- **Charts:**
  - A written summary and a "view as table" toggle. The toggle is a visible control, one action away, and shows the same data as the chart.
  - Exception to the "never colour alone" rule above, for charts only: the table view is our equivalent alternative for 1.4.1 and for keyboard and screen-reader users. Chart series don't need pattern fills, marker shapes or dash styles to tell them apart. Everything else in a chart, such as controls, legend toggles, errors and empty states, still follows the rule.
  - Keep what costs nothing: a series palette that stays distinguishable under common colour-blindness, direct labels or a legend where they fit, and marks at 3:1 contrast against their background (1.4.11), which the table does not cover.
- **Forms:** visible labels, never placeholder-only. Errors are shown as text and linked to their field.
- **Modals:** trap focus while open and return it on close.
- **Toasts:** announced as status messages. Every toast goes after 8 seconds, with no exceptions for errors or actions, and pauses while hovered or focused. (Changed on 2026-12-23 at David's request, https://github.com/graftwork-studio/design-system/pull/184. Before that, errors and toasts with actions stayed until dismissed.)

### Versioning and releases

- Semantic versioning starting at **1.0.0**, managed with Changesets and `changesets/action`.
- What each kind of change is worth:

  | Change | Bump |
  | --- | --- |
  | Remove or rename a token, component or prop; or a behaviour change apps must adapt to | Major |
  | Add something, change a token value, or deprecate something | Minor |
  | Fix with no API change | Patch |

- Deprecate before removing. Every major release includes a migration note.
- Releasing works like this: merging the "Version Packages" PR builds and publishes to npm, creates tags and GitHub releases, and deploys Storybook.
- Publish via npm trusted publishing from GitHub Actions. **[DAVID]** I'll configure the npm side; tell me exactly what to enter. If the first publish needs a temporary token, say so.
- A shared Renovate preset lives in the design-system repo:
  - Group `@graftwork/*` into one PR per release.
  - Automerge minor and patch updates when checks pass; majors wait for me.
  - Use a minimum release age of 3 days, except in `test-app`, which acts as the canary with a 1-hour delay. (With no delay, Renovate could try to install a release before npm was serving it.)

### Testing (all on GitHub Actions)

**Design-system repo, every PR:**
- the token contrast validator
- ESLint (including `jsx-a11y`), Stylelint (banning removed outlines, justified text and `px` font sizes) and TypeScript
- Vitest and Storybook interaction tests for keyboard, states and focus
- axe on every story in every theme
- Playwright visual snapshots of every story at 320, 768 and 1280px, in light, dark and high contrast

**Every app, every PR (including Renovate PRs):**
- build and type-check
- Playwright end-to-end tests of key journeys, with axe
- visual snapshots of key screens at the same three widths

**The app template must include all of the above**, so every new app is covered from its first commit.

## Scope of components for this test

The original pilot built exactly these, with Storybook stories, tests and docs. The library has since grown to 75 components; `design-system/README.md` explains how to add one.

- **Button:** variants primary, secondary, ghost and destructive; sizes sm, md and lg.
- **Input**
- **Select**
- **Card**
- **Table:** one comfortable row size. Compact was removed in 2.24.0.
- **Bar chart:** with a summary and table view.
- **Theme toggle**

Prop names and values must be simple and stable. They form the naming contract with Figma.

## Milestones

**M0 — Checks.**
- Confirm `gh auth status` shows the `workflow` scope and that `gh org list` includes `graftwork-studio`.
- Confirm Node LTS and pnpm are available.
- Confirm you can reach Figma and that it reports a Professional plan with a Full seat.

**M1 — Design-system repo and tokens.**
- Set up the repo, the workspace, the token source files, the Style Dictionary build and the contrast validator.
- Prove the validator fails on a bad pair locally.

**M2 — Components.**
- The seven components above, plus Storybook, all the tests and CI.
- Branch protection on `main`.

**M3 — First release.**
- Changesets, the release workflow, the LICENSE file and the repository fields.
- **[DAVID]** npm trusted publishing setup.
- Open the Version Packages PR for 1.0.0, then stop: **[DAVID]** I merge it.
- Confirm both packages are live on npm and the Storybook docs are on GitHub Pages.

**M4 — Template and test app.**
- Build `app-template` with:
  - Next.js and strict TypeScript
  - the `@graftwork/ui` stylesheet and the Tailwind `@source` line
  - Geist
  - the theme toggle
  - one sample page using every component, through `ComponentShowcase` from `@graftwork/ui/showcase`, so new components appear automatically
  - all the app-side tests
  - Renovate config extending the shared preset
  - a `CLAUDE.md` stating: build only with `@graftwork/ui` components and semantic tokens; no raw colours or one-off styles; map Figma components to code by matching names
- Mark it as a template repository and create `test-app` from it.
- **[DAVID]** I install the Renovate GitHub App on `graftwork-studio`.

**M5 — Cascade test.**
- Change the brand colour to an obviously different test hue and release it as a minor version. **[DAVID]** I merge the release PR.
- Confirm Renovate opens a PR in `test-app`, its checks pass, it merges itself, and the new colour appears in the app with no manual edits.
- Then revert the colour in a patch release.

**M6 — Contrast guard test.**
- On a branch, set a semantic text pair below 4.5:1.
- Confirm the design-system PR fails on the validator.
- Close it without merging.

**M7 — Figma sync.**
- **[DAVID]** I'll duplicate the Obra shadcn/ui Community kit into my Professional team and give you the file link.
- Write our tokens into Figma variables (light, dark and high-contrast modes) and restyle the kit with them.
- Rename or adjust the seven matching components so their names, properties and values exactly match our code.
- Report any component the kit lacks.

**M8 — Design to code.**
- **[DAVID]** I'll design one realistic screen in that file and send you the frame link.
- Build it in `test-app` using only `@graftwork/ui` components and semantic tokens.

## Final report

For each pass criterion, give PASS or FAIL with evidence (PR, workflow run or screenshot links), plus anything that surprised you or that you'd change in this brief:

1. The brand colour change reached `test-app` through a Renovate PR that merged itself once checks passed, with no manual edits.
2. The low-contrast change was blocked by the build.
3. The screen built in M8 matches the design using only `@graftwork/ui` components and tokens, with no raw colours or one-off styles.
4. Figma and code components have matching names and props after the sync.

If criterion 3 is weak, say why. That's the signal for whether we need Figma's paid Code Connect.
