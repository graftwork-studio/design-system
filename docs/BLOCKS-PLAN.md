# Blocks plan: all shadcn blocks, a block gallery and a separate Figma blocks library

This brief is for Claude Code. It brings **every available shadcn/ui block** (whole page layouts such as dashboards, sidebars and sign-in forms) into the Graftwork starter, adds a **gallery page** that shows them all, and creates a **separate Figma library of blocks** so designers can start an app design from one. Read [`KICKOFF.md`](KICKOFF.md), this repository's [`README.md`](../README.md) and `CLAUDE.md` in `app-template` first. Their rules still apply, including British English, the accessibility standard and the stop-and-ask list.

> **Status (18 December 2026): complete.** All 99 upstream blocks are built in `app-template` and published in the Graftwork Blocks Figma library, and nothing is parked (`preview-03` was dropped as an empty upstream stub). The app shell and auth page layout were later promoted to `@graftwork/ui` as `AppShell` and `AuthLayout`, so decision 6 below is superseded. So is the rule in Phase 6 about merging your own pull requests: David now says yes to every merge (see [`CLAUDE.md`](../CLAUDE.md)). This brief is now a record. To add or change a block, follow `BLOCKS.md` in `app-template`; milestones are in `design-system/PROGRESS.md` (B0 to B6, C4, D6, E5, E7 and E9).

Reference: https://ui.shadcn.com/blocks

## Decisions already made

1. **Blocks live in `graftwork-studio/app-template` as editable source. They are not added to `@graftwork/ui`.**
   - A block is a page layout with copy, routes and sample data. Putting it in a versioned package would turn every tweak into a release or a prop.
   - New apps get blocks through the template. Existing apps are not updated automatically. That is accepted.
2. **Apps still never run `shadcn add`.** Upstream blocks are only a reference. You fetch them in a scratch directory outside our repos, then rebuild each one from `@graftwork/ui` components and semantic tokens.
3. **We bring in all available blocks**, not a shortlist. A block is parked, not skipped, only when it can't be built from our components (see Phase 2).
4. **Every block passes the same gates as any app screen:** lint, axe in all three themes, visual snapshots at 320, 768 and 1280px, and WCAG 2.2 AA as defined in `KICKOFF.md`.
5. **Blocks have their own Figma library, separate from the components library.** A new file, **Graftwork Blocks**, in the Graftwork Studio team. It uses the published Graftwork Design System library for components and variables, so designers enable both libraries. The code in `app-template` is the source of truth; Figma is built from it, not the other way round.
6. **Promotion to `@graftwork/ui` is out of scope for now.** The only likely candidate is an app shell (sidebar plus header, with slots). Don't build it until two real apps need it. Record candidates in `BLOCKS.md` and stop there.

## Out of scope

Sign-in logic, a database, payments, email, analytics, error monitoring and hosting. Blocks use static sample data only. Where a block shows third-party provider buttons or logos (for example "Continue with…"), use neutral text and a generic icon. Where it shows a photo, use a neutral placeholder.

## Phase 0: Inventory (read-only)

1. In a scratch directory outside every repo (for example `/tmp/shadcn-blocks`), list every block upstream offers and how it installs. Use the shadcn CLI and the registry. Don't rely on the website alone: the blocks page shows only a few examples. Don't assume how many there are or what categories they fall into.
2. Find out whether upstream blocks target the Radix base, the React Aria base (`--base aria`, which we use), or both. Report what you find, with evidence. **If most blocks can't be mapped onto our components, stop and tell me.** Otherwise carry on.
3. Check the published Figma library ([Graftwork Design System](https://www.figma.com/design/8dIiSHbXjX1qwjqlaKkyXA/Graftwork-Design-System)) to see which components exist there. `PROGRESS.md` says the final 10 components are not in Figma yet.
4. Write the inventory in `app-template/BLOCKS.md`: one row per block with id, category, a one-line description, the `@graftwork/ui` components it needs, and which of those are missing from the code or from the Figma library.
5. Group the blocks into build batches by category, ordered so the blocks with no missing components come first. Pick one small category as the **pilot** (see the checkpoint in Phase 5).
6. Post the inventory and the batch order to me in one message, then **carry on without waiting**.

## Phase 1: Conventions

Set these up before building the first block, in one PR to `app-template`.

- **Location:** `app/blocks/<block-id>/` holds each block's source. `<block-id>` is kebab-case and matches the upstream id (for example `dashboard-01`).
- **Registry:** `app/blocks/registry.ts` lists every block with `id`, `title`, `category`, `description`, `upstream` (the shadcn block id and version it was based on), `figma` (the URL of its Figma component, or `null` until it exists), `status` (`built` or `parked`) and, for parked blocks, `reason`. It is the single source of truth for the gallery and the tests.
- **`app-template/BLOCKS.md`:** the inventory, a Figma column, a "Parked blocks" section, "Keeping Figma in step" (Phase 4) and "Promotion candidates".
- **Licence:** keep shadcn/ui's MIT copyright notice. Add a block-level attribution to the app template's notice file, or create one if there isn't one. Check what upstream's licence requires for blocks specifically rather than assuming it matches the components.
- **`app-template/CLAUDE.md`:** add a short "Blocks" section: blocks are starting points to copy and edit; they use `@graftwork/ui` and semantic tokens only; to add one, follow `BLOCKS.md`; never run `shadcn add`; a block's Figma component has the same name as its id.
- **ESLint:** make sure the existing Graftwork rules (no raw colours, no `style` attributes, no arbitrary colour classes) apply to `app/blocks/**`. Don't weaken any rule to make a block pass.

## Phase 2: Build every block in code

Work batch by batch, one PR per batch (split a batch if it gets large). For each block:

1. Rebuild it from `@graftwork/ui` components, using our prop names (see the naming table in `app-template/CLAUDE.md`). Don't copy upstream imports or `components/ui/*` paths.
2. Semantic tokens only. Where an upstream class has no token equivalent, say so in the PR; don't invent a raw value.
3. Replace sample data and copy with neutral placeholders. No real brands, people, photos or third-party names.
4. Apply our accessibility rules in particular:
   - visible labels on every field, never placeholder-only; errors as text linked to the field
   - pointer targets at least 24 × 24px
   - links underlined
   - works from 320px wide with no horizontal scrolling
   - sticky headers or sidebars use the `scroll-padding` tokens so focus is never hidden
   - charts have a written summary and a "view as table" toggle
   - motion respects `prefers-reduced-motion`
5. **If a block needs a component `@graftwork/ui` doesn't have, park it.** Set its registry `status` to `parked` with the reason, list it in `BLOCKS.md`, and move on to the next block. Don't write a one-off version in the app. At the end of each batch, list the parked blocks and the missing components in your milestone message. Adding a component is a PR to `design-system` with a minor changeset, which I will approve and release.
6. Near-duplicate blocks (for example several sidebar variants) are all built. Note the overlap in `BLOCKS.md` for the promotion list.

## Phase 3: The block gallery

A page that shows every block we have, so I can browse them and judge them visually. It will hold many blocks, so design it for that.

**Routes**
- `/blocks`: the gallery index.
- `/blocks/preview/[id]`: one block, full viewport, with no gallery chrome. The gallery embeds this route in an iframe, and the tests load it directly.

**Gallery index**
- Reads `registry.ts`; nothing is listed by hand.
- Grouped by category, with a filter by category and a search box. Parked blocks are listed separately, with the reason.
- Each entry shows the title, description, upstream id and a live preview in a scaled-down iframe. Use `loading="lazy"`, and only render previews for categories that are expanded, so the page stays fast with dozens of blocks.
- Each entry has controls for width (320, 768, 1280), theme (system, light, dark, high contrast) and "Open full size".
- Each entry has an "Open in Figma" link from the `figma` field, or a plain "Not in Figma yet" label when it is `null`.
- Theme controls must work inside the iframe. Work out how the existing `ThemeToggle` stores its choice and use that mechanism rather than inventing another.
- The gallery page itself is built from `@graftwork/ui` components, passes lint and axe in all three themes, and works at 320px.

**Availability**
- Default: the gallery is available in development and in the test build, and returns a 404 in production unless an environment variable turns it on. Tell me the variable name you chose, and document it in the README.
- If that makes the visual tests awkward, propose an alternative and explain why. Don't silently change the default.

**Completeness check**
- Add a test that fails CI if a folder in `app/blocks/` is missing from `registry.ts`, or the other way round, or if a registry entry has no `figma` field at all. (`null` is allowed.) It should also check that every block found in the Phase 0 inventory is either built or parked. This mirrors how `ComponentShowcase` is checked in the design system.

## Phase 4: Figma blocks (separate library)

Use the Figma MCP server.

**The file**
- Create **Graftwork Blocks** in the Graftwork Studio team (Professional plan). If you can't create it through the MCP server, ask me to ([DAVID]) and I'll send the link. Tell me the link once it exists.
- Enable the Graftwork Design System library in it, so every instance links to our published components and variables. Check that variable bindings and the Light, Dark and High contrast modes still work after a block is inserted into a different file that has both libraries enabled. This is the main risk of a separate file, so test it with a scratch file before building the rest.
- Pages: `Blocks: read me`, then one page per category.

**What a Figma block must be**
- **Built from instances of our library components**, not flat shapes or pasted vectors. Every fill, stroke, radius and text style uses our variables. No raw colours.
- **One component set per block**, named exactly like the block id (for example `dashboard-01`), with a `breakpoint` property whose values are `desktop` (1280), `tablet` (768) and `mobile` (320). Layouts use auto layout and sensible constraints, so designers can resize and detach them without breaking.
- **Themes through variable modes, not variants.** Light, dark and high contrast come from our existing `Graftwork colour` modes. Don't create theme variants.
- **Content as overridable text and show/hide booleans.** Follow the slot convention in `app-template/CLAUDE.md`: Figma can't take a component as a property, so optional parts are booleans. Properties use our naming rules (simple, stable, matching code names where a code prop exists).
- **Layers named for people:** a designer opening the block should understand the structure (for example `Sidebar`, `Header`, `Main`), and nothing should be named `Frame 1234`.
- **The description of each component set** gives the block id, the path in `app-template` (`app/blocks/<id>`), the upstream shadcn id, and the date and `@graftwork/ui` version it was built from.

**The read-me page** explains, for designers: what blocks are, that they need both the Graftwork Design System and Graftwork Blocks libraries enabled, how to insert a block from Assets, when to detach it, how themes and breakpoints work, and how to ask for a new one. Keep it short.

**How to build**
1. Work out what actually works with the Figma tools before committing to an approach. The code-to-Figma capture tools may produce flat layers that don't use our components. If so, use the capture only as a layout reference and rebuild with instances, or script the build. With this many blocks, prefer a repeatable scripted approach. Tell me which you chose and why.
2. Build each batch's Figma blocks after that batch's code PR has merged, so Figma matches what actually shipped. Parked blocks get no Figma component until they are built.
3. Before building a block, confirm every component it uses exists in the components library. If one doesn't, treat the block as parked and tell me.
4. Check each block against its code. Take a screenshot of the Figma block and of the code at the same width and theme (use `/blocks/preview/[id]`). Compare them, fix differences, and list any that remain in the batch's milestone message. Aim for matching structure, spacing and components, not pixel-perfect text.
5. Add the Figma URL to the block's `figma` field in `registry.ts` and the Figma column in `BLOCKS.md`, in a small follow-up PR to `app-template`.
6. Publishing library changes is done in Figma (Assets, library icon, Publish), as in `design-system/README.md`. Tell me when a batch is ready, say whether you can publish through the MCP server or whether I need to, and wait for my go-ahead before publishing.

**Keeping Figma in step.** Add a "Keeping Figma in step" section to `BLOCKS.md`: when a block changes in `app-template`, update its Figma component in Graftwork Blocks and republish. When a design-system release changes tokens or components, check the blocks still look right in all three modes. Add a line to `design-system/README.md`'s "After a release" step pointing at it, with the new file's link.

## Phase 5: Tests, and the pilot checkpoint

Extend the existing Playwright setup (`tests/journeys.spec.ts`, `tests/visual.spec.ts`, `tests/helpers.ts`). Use the same patterns and helpers.

- **axe:** every built block, via `/blocks/preview/[id]`, in light, dark and high contrast.
- **Visual snapshots:** every built block at 320, 768 and 1280px, in light, dark and high contrast. Plus the gallery index at the same widths, in at least one theme.
- **Journeys:** for interactive blocks only, for example sidebar collapse and keyboard use, or sign-in form validation and error text. Use real keyboard navigation.
- **Snapshots in CI:** make sure the snapshot refresh step that Renovate PRs use (see app-template PR #2) covers the new snapshots, so design-system updates keep merging without manual edits.

**Scale.** Nine snapshots per block across all widths and themes adds up with many blocks. Measure the CI run time and the size of the snapshot folder after the pilot. If either is a problem, shard the tests or move block tests into their own workflow. Don't reduce the widths, themes or checks to save time without asking me.

**Pilot checkpoint.** Build one small category end to end first: code, tests, gallery and Figma, including the clean-file test of both libraries. **Then stop and show me**: the gallery, the Figma blocks, the CI run time, and anything that surprised you. Wait for my go-ahead before building the remaining batches. This is the only planned pause.

## Phase 6: Roll-out

1. Open PRs against `app-template`. You may merge your own PRs once every required check passes, as in `KICKOFF.md`.
2. Add one line per milestone to `design-system/PROGRESS.md`, with PR links.
3. Don't touch `test-app` unless I ask. If you think it should receive the blocks to prove the template end to end, ask first.
4. Fill in "Promotion candidates" in `BLOCKS.md` with anything you noticed repeating across blocks (shell, page header, empty states), without building it.
5. Finish with a summary: blocks built, blocks parked and the components they need, and anything in Figma that doesn't match the code.

## Stop and ask me before you

- continue past the Phase 5 pilot checkpoint
- add or change anything in `@graftwork/ui` or publish anything to npm
- publish changes to the Figma library
- change organisation-level settings, or spend money
- weaken a lint rule, an accessibility threshold or a test to make a block pass, or reduce the snapshot matrix
- make the gallery reachable in production by default

## Milestones (tell me in one or two sentences as each is done)

- **B0:** inventory and batch order posted
- **B1:** conventions PR merged
- **B2:** pilot category built in code, with the gallery and completeness check
- **B3:** pilot category in the Graftwork Blocks file, compared with the code, with CI timings (checkpoint: wait for me)
- **B4 onwards:** one message per remaining batch: built, parked (with missing components), Figma ready to publish
- **Final:** `PROGRESS.md` and `BLOCKS.md` updated; promotion candidates recorded; summary
