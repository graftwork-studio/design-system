---
name: graftwork-review
description: Review a design-system pull request or commit range against the rules in CLAUDE.md and README.md, and report findings as blocking or advisory. Use for "/graftwork-review <PR number or git range>", and in the Claude review workflow.
---

# Graftwork review

Review one change to this repository against its own rules. You are a second pair of eyes, not the author: report what is wrong or risky, and don't rewrite the change.

## What to review

The argument is either a pull request number or a git range.

- Pull request: read it with `gh pr view <n>` and `gh pr diff <n>`. The branch is already checked out.
- Git range (for example `0ef540a^..0ef540a`): read it with `git log` and `git diff <range>`.

Read `CLAUDE.md` and the parts of `README.md` the change touches before you judge it. Open the files around each change when the diff alone doesn't show whether a rule is met. Don't run builds or tests: CI does that, and its required checks are listed in `README.md` under "Checks".

## What to check

Check only what CI can't. A rule that a lint ban, the contrast validator, the series check, the showcase test, axe or the visual snapshots already enforce is not a finding, unless the change weakens that check.

1. **Versioning.** A change to `packages/tokens` or `packages/ui` needs a changeset. Check its bump against the table in `CLAUDE.md`, and treat anything in the public API that is removed, renamed or behaves differently as major. A bump that is too low is always blocking. A major needs a migration note.
2. **Tokens.** Edits only under `packages/tokens/tokens`, never by hand to `primitives/color.tokens.json`. Components use semantic tokens. A changed contrast role, or a removed background on a text token, needs a reason in the pull request.
3. **Components.** Names and props match the Figma naming contract in `apps/docs/src/introduction.mdx`. A new component follows every step of "Adding a component" in `README.md`, and a chart also follows its extra steps. shadcn/ui's copyright notice stays.
4. **Accessibility.** Each rule in the Accessibility section of `CLAUDE.md` that the change touches, above all the ones no automated check covers: colour as the only signal, focus return from overlays, keyboard parity proved in a play function, labels and linked errors on forms, toast behaviour, reduced motion, and the chart summary and table view.
5. **Checks and CI.** Anything that skips, loosens or removes a check, a lint ban, a test or a snapshot. Any change under `.github/`, `.claude/`, `CLAUDE.md` or `.changeset/config.json` is flagged for David, because only he merges those.
6. **Docs.** `README.md`, `PROGRESS.md` and Storybook docs stay true after the change. British English in docs, changelogs, changesets and commit messages.
7. **Bugs.** Obvious correctness problems in the code itself.

## Severity

- **Blocking:** breaks a rule in `CLAUDE.md`, ships a breaking change under a lower bump, weakens a check, or is a real bug. Say which rule.
- **Advisory:** everything else worth saying. Keep these few.

If you aren't sure, say so in the finding and make it advisory. Don't report style preferences.

## Reporting

In a pull request:

- Put a finding that belongs to one line on that line, with `mcp__github_inline_comment__create_inline_comment` (`confirmed: true`), starting with **Blocking** or **Advisory**.
- Then post one summary comment with `gh pr comment <n> --body "..."`. Start it with `## Claude review`, then one line: "No blocking findings", or the number of blocking findings. List every finding with its file and severity. End with: "This review is advisory and does not block merging."

For a git range, write the same summary in your reply instead of posting anything.

When asked for a structured result, give the number of blocking and advisory findings.

Keep comments short and specific. Say what is wrong, which rule it breaks, and what would fix it.
