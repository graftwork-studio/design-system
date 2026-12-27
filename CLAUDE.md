# Working in this repository

Graftwork's design system. It publishes `@graftwork/tokens` and `@graftwork/ui` to npm, and apps update to new releases through Renovate. See `README.md` for how each part works.

Write docs, changelogs, changesets and commit messages in British English.

## Commands

```bash
pnpm install
pnpm build
pnpm lint                  # ESLint and Stylelint
node --test tooling/       # proves the lint bans fire
pnpm typecheck
pnpm test                  # unit, showcase and story tests
```

Visual snapshots are rendered in the Playwright container, in CI or locally with Docker. See "Visual snapshots" in `README.md`.

## Versioning

Every pull request that changes either package adds a changeset (`pnpm changeset`). The two packages share one version.

| Change | Bump |
| --- | --- |
| Remove or rename a token, component or prop; or a behaviour change apps must adapt to | Major |
| Add something, change a token value, or deprecate something | Minor |
| Fix with no API change | Patch |

Deprecate before removing. A major changeset includes a migration note.

The changelog generator turns `#` followed only by digits into an issue link, even inside backticks, so a hex colour such as `#373530` becomes a broken link in `CHANGELOG.md` and the GitHub release. In changesets, write all-digit hex colours without the `#` ("hex 373530") or as `rgb()`.

Apps merge minor and patch releases automatically once their own checks pass. Majors wait for David. A bump that is too low ships a breaking change to apps unattended.

The public API includes the exports of both packages, component props and their values, defaults, token names, `--gw-*` CSS variables and Tailwind utilities.

## Tokens

- `packages/tokens/tokens` is the only place tokens are edited. `primitives/color.tokens.json` is generated; don't edit it by hand.
- Components use semantic tokens only. No raw colours or one-off styles.
- Every semantic colour declares a contrast role, and every text token lists the backgrounds it sits on. Don't change a role or remove a background to get past the validator.

## Components

- Built on shadcn/ui with React Aria. Keep shadcn/ui's copyright notice.
- Component and prop names match Figma. The naming contract is in `apps/docs/src/introduction.mdx`, and the Figma tables in `CLAUDE.md` in `app-template` and `test-app` copy it. Change all three together.
- Load fonts only through `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`. Never copy font files into the packages or load fonts from Google's servers.
- When David asks for a change to an existing component, show him a before and after of every affected part of the system, and wait for his approval, before committing anything.
- Put a batch of polish fixes in one pull request, not one per component. Each pull request re-renders every snapshot and the queue merges one at a time.
- Follow "Adding a component" in `README.md`, including the extra steps for charts.

## Accessibility

The target is WCAG 2.2 AA, plus these rules:

- **Contrast:** 4.5:1 for text, including placeholder and secondary text. 3:1 for large text and for non-text marks such as input borders, icons, chart marks and focus rings. David accepted three exceptions in light and dark, to match Notion (21/12/2026): tertiary and placeholder text, and input borders. Body, secondary and label text stay at 4.5:1. They're listed in `EXCEPTIONS` in `packages/tokens/src/ratio.ts`. Don't add to them without asking him, and don't use `text.tertiary` for content people need. High contrast has no exceptions.
- **Colour:** never the only way to show a state, error, status or selection. Add text, an icon, a shape or a pattern. Charts are the one exception, because their table view is the alternative. Chart controls, errors and empty states still follow the rule.
- **Links:** underlined, except in breadcrumbs and menus. Breadcrumbs match Notion: plain text with a filled hover (David, 21/12/2026). Links in DropdownMenu, ContextMenu and Menubar look like the other items (David, 23/12/2026).
- **Targets:** at least 24 × 24px, except links inside sentences.
- **Focus:** a 2px ring with a 2px offset on `:focus-visible`, at least 3:1 against every surface. Never remove an outline without a replacement. Sticky headers and footers never cover the focused element.
- **Keyboard:** everything that works with a pointer works from the keyboard, and a story's play function proves it.
- **Overlays:** trap focus while open and return it on close.
- **Forms:** visible labels, never placeholder-only. Errors are text, linked to their field.
- **Toasts:** announced as status messages. Every toast goes after 8 seconds, with no exceptions for errors or actions, and pauses while hovered or focused (David, 23/12/2026). Don't put the only way to do something in a toast.
- **Motion:** durations are tokens. Under reduced motion only opacity fades remain.
- **Text:** sizes in `rem`, no justified text.
- **Reflow:** works from 320px wide with no horizontal scrolling.
- **Charts:** a written summary and a visible "View as table" toggle showing the same data.

## Pull requests and merging

- Changes reach `main` only through pull requests.
- You may merge your own pull request once every required check has passed **and** the Claude review has posted its result.
- `main` uses a merge queue. Once the Claude review has posted, merge by adding the pull request to the queue ("Merge when ready"). Don't turn on auto-merge before the review has posted: the review isn't a required check, so auto-merge wouldn't wait for it. The queue re-runs the required checks against the latest `main` and merges in order, so don't update or rebase a branch only because it's behind `main`.
- Renovate's pull requests skip the Claude review. Ask David before adding one to the queue.
- Fix each blocking finding, or tell David why you disagree and let him decide. If the review didn't run, say so and ask him.
- Ask David to merge any pull request that changes `.github/`, `.claude/`, `CLAUDE.md` or `.changeset/config.json`.
- Never merge **Version Packages** without David's say. Merging it releases, and David decides when. Queue it last: if another pull request merges while it's queued, the release workflow fails to update it (harmless, but the changes wait for the next release).
- When any pull request that needs David's say is ready, always ask whether to merge it on David's behalf. That means Version Packages, Renovate's pull requests and changes to the files above. Only ask once the checks have passed and any review has posted. A yes covers only the pull request you asked about.
- After each release, update `app-template` by hand the same day instead of waiting for Renovate's 3-day delay (David, 27/12/2026). See "Releasing" in `README.md`. Whoever runs the release owns this.
- Before closing a thread, check that the documentation and processes are up to date, and tell David the check has run, even if nothing needed changing.
- Whenever you mention a pull request to David, put the direct GitHub link to that pull request in the same message (for example `https://github.com/graftwork-studio/design-system/pull/162`). Never give only a number or a link to the pull request list.
