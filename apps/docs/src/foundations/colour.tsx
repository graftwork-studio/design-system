import type * as React from "react";
import {
  BLACK,
  brandAnchor,
  contrastRatio,
  cssVariable,
  type Pair,
  type PrimitiveScale,
  primitiveScales,
  semantic,
  semanticGroups,
  type SemanticToken,
  tailwindName,
  THEME_LABELS,
  THEMES,
  THRESHOLDS,
  usedBy,
  WHITE,
} from "./colour-data.js";

/*
 * The colour page's tables. Swatches are the one place in this repo that set a
 * colour with a style attribute: they have to show primitives, which apps never
 * get as classes, and each theme side by side. Every value comes from
 * @graftwork/tokens through colour-data.ts.
 */

/** Usage guidance for each semantic group. Groups without guidance show a warning, which the story test fails on. */
export const GROUP_GUIDANCE: Record<string, { title: string; body: React.ReactNode }> = {
  surface: {
    title: "Surfaces",
    body: (
      <>
        Backgrounds for the page, cards, wells and floating layers: <code>bg-surface-default</code>, <code>bg-surface-raised</code>,{" "}
        <code>bg-surface-subtle</code> and <code>bg-surface-overlay</code>. Every text, icon, border and focus colour is checked
        against the surfaces it can sit on.
      </>
    ),
  },
  overlay: {
    title: "Overlay",
    body: (
      <>
        The scrim behind modal dialogs and sheets, always at reduced opacity (<code>bg-overlay-scrim/60</code>). Dialog, Sheet and
        Drawer apply it for you. Never use it for text or a surface.
      </>
    ),
  },
  selection: {
    title: "Selection",
    body: (
      <>
        The highlight behind selected text. <code>@graftwork/ui/styles.css</code> sets it on <code>::selection</code>, so apps don't
        use it directly.
      </>
    ),
  },
  track: {
    title: "Track",
    body: <>The empty track behind a Progress bar's fill. Progress applies it for you.</>,
  },
  sidebar: {
    title: "Sidebar",
    body: (
      <>
        The Sidebar's background, and the text, hover fill and current-page fill of its items. Hover and current page share one
        grey; the current page also has medium weight, darker text and a darker icon. Sidebar applies them for you.
      </>
    ),
  },
  menu: {
    title: "Menus",
    body: <>The hover fill for items in menus, selects, comboboxes and command lists. Those components apply it for you.</>,
  },
  item: {
    title: "Items",
    body: (
      <>
        The tint behind the current Item in a list beside a detail panel. The item's title is also blue and heavier, and its icon
        part-filled. Item applies them for you when you set <code>isCurrent</code>.
      </>
    ),
  },
  field: {
    title: "Fields",
    body: <>The fill of text fields and selects. The form components apply it for you.</>,
  },
  skeleton: {
    title: "Skeleton",
    body: <>The placeholder fill for Skeleton while content loads. Skeleton applies it for you.</>,
  },
  table: {
    title: "Table",
    body: <>The edge of a table's panel. It matches the panel except in high contrast, where it shows as a line. Table applies it for you.</>,
  },
  slider: {
    title: "Slider",
    body: <>The empty track behind a Slider's filled range. Slider applies it for you.</>,
  },
  action: {
    title: "Actions",
    body: (
      <>
        Button and selected-control backgrounds. Use <code>Button</code> and the other components rather than these tokens. The blue
        primary is for the main action in a view and for selected controls; destructive red is only for actions that delete or
        can't be undone. Labels on them use <code>text-on-primary</code> and <code>text-on-destructive</code>.
      </>
    ),
  },
  status: {
    title: "Status",
    body: (
      <>
        Tinted backgrounds for Alert, Badge and Toast. Colour is never the only signal (WCAG 1.4.1): every status also has text and
        an icon. Info shares the brand's hue but is calmer, so a page never shows two different blues.
      </>
    ),
  },
  text: {
    title: "Text",
    body: (
      <>
        Use with <code>text-</code>, for example <code>text-text-default</code>. Each text token lists the backgrounds it may sit on,
        and the build fails if any pair is below 4.5:1. Tertiary and placeholder text match Notion and are accepted
        exceptions in light and dark, so don't use tertiary for content people need. Links are always underlined as well as blue. The brand colour
        itself is never text.
      </>
    ),
  },
  border: {
    title: "Borders",
    body: (
      <>
        Use with <code>border-</code>, for example <code>border-border-default</code>. Default, control and status borders are decorative, so
        nothing may depend on seeing them. Control borders outline labelled controls such as secondary buttons and are a step
        stronger than default. Overlay borders edge and divide menus, popovers and dialogs. Strong borders identify a control on their own, such as a
        checkbox, so they meet 3:1 against every surface. Input borders match Notion and are below 3:1 in light and dark; the
        field's label and fill identify it too.
      </>
    ),
  },
  icon: {
    title: "Icons",
    body: (
      <>
        Use with <code>text-</code>, for example <code>text-icon-default</code>. Icons that carry meaning meet 3:1. Use{" "}
        <code>text-icon-strong</code> for icons beside full-strength text, such as menu items. The brand icon
        colour is for selected marks and spinners.
      </>
    ),
  },
  focus: {
    title: "Focus",
    body: (
      <>
        Applied by the <code>focus-ring</code>, <code>focus-ring-within</code> and <code>focus-ring-drawn</code> utilities: a 2px ring
        with a 2px offset, at least 3:1 against every surface. Don't set it by hand.
      </>
    ),
  },
  chart: {
    title: "Charts",
    body: (
      <>
        Used by the chart components, in series order. The series stay distinguishable under common colour blindness and meet 3:1
        against the chart background. A chart's table view is the alternative to colour, so series need no patterns.
      </>
    ),
  },
  tag: {
    title: "Tags",
    body: (
      <>
        Nine tag colours, balanced to the brand colour, for badges and labels. Each tag pairs a fill with the text that sits on it, such as{" "}
        <code>bg-tag-blue-bg</code> with <code>text-tag-blue-text</code>. Always use the pair together, and never let colour be the
        only way to show meaning: the tag's text must say it too.
      </>
    ),
  },
};

const ratioText = (ratio: number) => `${ratio.toFixed(2)}:1`;
const shortName = (name: string) => name.replace(/^color\./, "");

function Swatch({ hex, on, sample, className = "size-12" }: { hex: string; on?: string; sample?: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-md border border-border-default text-lg font-semibold ${className}`}
      style={sample ? { backgroundColor: on, color: hex } : { backgroundColor: hex }}
    >
      {sample ? "Aa" : null}
    </span>
  );
}

/** What a primitive's contrast allows, by the thresholds the validator uses. */
function grade(ratio: number) {
  if (ratio >= THRESHOLDS.text) return "text";
  if (ratio >= THRESHOLDS["non-text"]) return "UI only";
  return "decorative";
}

function UsedBy({ hex }: { hex: string }) {
  const uses = usedBy(hex);
  const count = new Set(THEMES.flatMap((theme) => uses[theme])).size;
  if (count === 0) return <p className="text-xs text-text-secondary">Not used by a semantic token</p>;
  return (
    <details className="text-xs text-text-secondary">
      <summary className="min-h-6 cursor-pointer rounded-sm py-1 focus-ring">
        Used by {count} {count === 1 ? "token" : "tokens"}
      </summary>
      <dl className="mt-1 space-y-1">
        {THEMES.filter((theme) => uses[theme].length > 0).map((theme) => (
          <div key={theme}>
            <dt className="font-medium text-text-default">{THEME_LABELS[theme]}</dt>
            <dd className="break-words">{uses[theme].map(shortName).join(", ")}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

function Scale({ scale }: { scale: PrimitiveScale }) {
  return (
    <section aria-labelledby={`scale-${scale.id}`} className="space-y-3">
      <h3 id={`scale-${scale.id}`} className="text-lg font-semibold text-text-default">
        <code>{scale.name}</code>
      </h3>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-3">
        {scale.steps.map((step) => {
          const onWhite = contrastRatio(step.hex, WHITE.hex);
          const onBlack = contrastRatio(step.hex, BLACK.hex);
          return (
            <li key={step.step} className="space-y-1 rounded-lg border border-border-default bg-surface-raised p-2">
              <Swatch hex={step.hex} className="h-12 w-full" />
              <p className="text-body font-medium text-text-default">
                {step.step}
                {step === brandAnchor ? " (brand)" : null}
              </p>
              <p className="font-mono text-xs text-text-default">{step.hex}</p>
              <p className="text-xs text-text-secondary">
                On white {ratioText(onWhite)}, {grade(onWhite)}
              </p>
              <p className="text-xs text-text-secondary">
                On black {ratioText(onBlack)}, {grade(onBlack)}
              </p>
              <UsedBy hex={step.hex} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function PrimitiveScales() {
  return (
    <div className="space-y-8">
      <p className="max-w-[80ch] text-body text-text-secondary">
        The raw palette, generated by <code>pnpm --filter "@graftwork/tokens" palette</code>. Apps never use these: they have no
        Tailwind classes. White is <code>{WHITE.name}</code> ({WHITE.hex}) and black is <code>{BLACK.name}</code> ({BLACK.hex}).
        &ldquo;Text&rdquo; means at least {THRESHOLDS.text}:1, &ldquo;UI only&rdquo; at least {THRESHOLDS["non-text"]}:1.
        {brandAnchor ? (
          <>
            {" "}
            Brand {brandAnchor.step} is exactly the brand colour, {brandAnchor.hex}, and is never used for text.
          </>
        ) : null}
      </p>
      {primitiveScales.map((scale) => (
        <Scale key={scale.id} scale={scale} />
      ))}
    </div>
  );
}

function Pairs({ pairs }: { pairs: Pair[] }) {
  const [lowest] = [...pairs].sort((a, b) => a.ratio - b.ratio);
  if (!lowest) return null;
  const status = (pair: Pair) => (pair.pass ? "passes" : "fails");
  return (
    <div className="text-xs text-text-secondary">
      <p>
        Lowest {ratioText(lowest.ratio)} on {shortName(lowest.on)}, needs {lowest.required}:1
        {lowest.pass ? null : <strong className="text-text-error"> (fails)</strong>}
      </p>
      {pairs.length > 1 ? (
        <details>
          <summary className="min-h-6 cursor-pointer rounded-sm py-1 focus-ring">All {pairs.length} backgrounds</summary>
          <ul className="mt-1 space-y-0.5">
            {pairs.map((pair) => (
              <li key={pair.on}>
                {ratioText(pair.ratio)} on {shortName(pair.on)}, {status(pair)}
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  );
}

function TokenCard({ token }: { token: SemanticToken }) {
  const isText = token.role === "text" || token.role === "large-text";
  return (
    <li className="space-y-3 rounded-lg border border-border-default bg-surface-raised p-3">
      <div className="space-y-1">
        <h4 className="text-body font-semibold text-text-default">
          <code>{token.name}</code>
        </h4>
        {token.description ? <p className="max-w-[80ch] text-body text-text-secondary">{token.description}</p> : null}
        <p className="text-xs text-text-secondary">
          Role: {token.role ?? "none"} · Tailwind: <code>{tailwindName(token.name)}</code> · CSS:{" "}
          <code className="break-all">{cssVariable(token.name)}</code>
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {THEMES.map((theme) => {
          const value = token.values[theme];
          const on = value.pairs[0] ? semantic.find((t) => t.name === value.pairs[0]?.on)?.values[theme].hex : undefined;
          return (
            <li key={theme} className="flex gap-3">
              <Swatch hex={value.hex} on={on} sample={isText && on !== undefined} />
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-medium text-text-default">{THEME_LABELS[theme]}</p>
                <p className="font-mono text-xs text-text-default">{value.hex}</p>
                <Pairs pairs={value.pairs} />
              </div>
            </li>
          );
        })}
      </ul>
    </li>
  );
}

export function SemanticTokens() {
  return (
    <div className="space-y-10">
      {semanticGroups.map((group) => {
        const guidance = GROUP_GUIDANCE[group];
        return (
          <section key={group} aria-labelledby={`group-${group}`} className="space-y-3">
            <h3 id={`group-${group}`} className="text-lg font-semibold text-text-default">
              {guidance?.title ?? group}
            </h3>
            <p className="max-w-[80ch] text-body text-text-secondary">
              {guidance?.body ?? <strong className="text-text-error">No usage guidance for this group yet.</strong>}
            </p>
            <ul className="space-y-3">
              {semantic
                .filter((token) => token.group === group)
                .map((token) => (
                  <TokenCard key={token.name} token={token} />
                ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
