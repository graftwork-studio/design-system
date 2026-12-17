import { Typography, type TypographyProps } from "@graftwork/ui";
import * as React from "react";
import {
  type FontSize,
  fontFamilies,
  fontSizesAscending,
  fontWeights,
  lineHeights,
  paragraphSpacing,
  pxText,
  remText,
  type Simple,
} from "./type-data.js";

/*
 * The Typography page's tables. Samples are set with a style attribute that
 * points at the same CSS variables as the Tailwind class named beside them:
 * the class names are built from token names, which Tailwind can't see when it
 * scans the source, so classes like font-bold would otherwise be missing here.
 * Every value comes from @graftwork/tokens through type-data.ts.
 */

const SAMPLE = "Review the onboarding checks before you approve";
const PANGRAM = "Sphinx of black quartz, judge my vow. 0123456789";

/**
 * Where each size is used, beyond what its token description says. Sizes with
 * neither show a warning, which the story test fails on.
 */
export const SIZE_GUIDANCE: Record<string, string> = {
  xs: "Captions, helper text, badges, keyboard shortcuts and table footnotes. Never for anything people must read at length.",
  sm: "Secondary text in menus and controls, where shadcn/ui uses text-sm. The same size as body today.",
  body: "Most text needs no class: body copy, labels, buttons and table cells all inherit it.",
  md: "Card and dialog titles use it with font-medium.",
  lg: "Heading 4 in Typography, and headings in your own app layouts, such as a panel or form section.",
  xl: "Heading 3 in Typography, and section headings in an app view.",
  "2xl": "Heading 2 in Typography, page titles, and the big number in the middle of pie and radial charts.",
  "3xl": "Heading 1 in Typography, and page headers on empty states. Rare in app views.",
  "4xl": "Hero numbers and splash screens only.",
};

function UsedBy({ names }: { names: string[] }) {
  if (names.length === 0) return <p className="text-xs text-text-secondary">Not used by a component</p>;
  return (
    <details className="text-xs text-text-secondary">
      <summary className="min-h-6 cursor-pointer rounded-sm py-1 focus-ring">
        Used by {names.length} {names.length === 1 ? "component" : "components"}
      </summary>
      <p className="mt-1 max-w-[80ch] break-words">{names.join(", ")}</p>
    </details>
  );
}

function Meta({ children }: { children: React.ReactNode }) {
  return <p className="text-xs text-text-secondary">{children}</p>;
}

function SizeRow({ size }: { size: FontSize }) {
  return (
    <li className="grid gap-3 rounded-lg border border-border-default bg-surface-raised p-3 md:grid-cols-[14rem_1fr]">
      <div className="min-w-0 space-y-1">
        <h4 className="text-body font-semibold text-text-default">
          <code>{size.className}</code>
        </h4>
        <p className="font-mono text-xs text-text-default">
          {pxText(size.px)} / {pxText(size.lineHeightPx)}
        </p>
        <Meta>
          {remText(size.rem)}, line height {Number(size.lineHeight.toFixed(4))}
        </Meta>
        <Meta>
          Token <code>{size.name}</code>
        </Meta>
        <UsedBy names={size.usedBy} />
      </div>
      <div className="min-w-0 space-y-2">
        <p data-type-sample className="text-text-default" style={{ fontSize: `var(${size.cssVariable})`, lineHeight: size.lineHeight }}>
          {SAMPLE}
        </p>
        <p className="max-w-[80ch] text-body text-text-secondary">
          {[size.description, SIZE_GUIDANCE[size.id]].filter(Boolean).join(" ") || (
            <strong className="text-text-error">No usage guidance for this size yet.</strong>
          )}
        </p>
      </div>
    </li>
  );
}

export function TypeScale() {
  return (
    <div className="space-y-3">
      <p className="max-w-[80ch] text-body text-text-secondary">
        Sizes are in rem, so they follow the reader&rsquo;s own font size setting. Pixels are at the browser default of 16px. Each
        class sets its line height too, so <code>text-lg</code> alone gives 18px on 28px.
      </p>
      <ul className="space-y-3">
        {fontSizesAscending.map((size) => (
          <SizeRow key={size.id} size={size} />
        ))}
      </ul>
    </div>
  );
}

function SimpleRow({
  token,
  sample,
  sampleClass,
  sampleStyle,
}: {
  token: Simple;
  sample: React.ReactNode;
  sampleClass: string;
  sampleStyle: React.CSSProperties;
}) {
  return (
    <li className="grid gap-3 rounded-lg border border-border-default bg-surface-raised p-3 md:grid-cols-[14rem_1fr]">
      <div className="min-w-0 space-y-1">
        <h4 className="text-body font-semibold text-text-default">
          <code>{token.className}</code>
        </h4>
        <p className="font-mono text-xs break-words text-text-default">{token.value}</p>
        <Meta>
          Token <code>{token.name}</code>
        </Meta>
        <UsedBy names={token.usedBy} />
      </div>
      <div className="min-w-0 space-y-2">
        <div className={`${sampleClass} text-text-default`} style={sampleStyle}>
          {sample}
        </div>
        {token.description ? <p className="max-w-[80ch] text-body text-text-secondary">{token.description}</p> : null}
      </div>
    </li>
  );
}

export function Weights() {
  return (
    <ul className="space-y-3">
      {fontWeights.map((token) => (
        <SimpleRow
          key={token.id}
          token={token}
          sampleClass="text-xl"
          sampleStyle={{ fontWeight: `var(${token.cssVariable})` }}
          sample={SAMPLE}
        />
      ))}
    </ul>
  );
}

export function Families() {
  return (
    <ul className="space-y-3">
      {fontFamilies.map((token) => (
        <SimpleRow
          key={token.id}
          token={token}
          sampleClass="text-xl"
          sampleStyle={{ fontFamily: `var(${token.cssVariable})` }}
          sample={PANGRAM}
        />
      ))}
    </ul>
  );
}

export function LineHeights() {
  return (
    <div className="space-y-3">
      <ul className="space-y-3">
        {lineHeights.map((token) => (
          <SimpleRow
            key={token.id}
            token={token}
            sampleClass="max-w-[48ch] border-y border-dashed border-border-default"
            sampleStyle={{ lineHeight: `var(${token.cssVariable})` }}
            sample={`${SAMPLE}. Line height is the space each line takes up, so two lines show the gap between them.`}
          />
        ))}
      </ul>
      {paragraphSpacing.map((token) => (
        <p key={token.id} className="max-w-[80ch] text-body text-text-secondary">
          Paragraph spacing: <code>{token.name}</code> is {token.value} (<code>{token.cssVariable}</code>), applied between paragraphs
          by the <code>prose</code> utility. {token.description}
        </p>
      ))}
    </div>
  );
}

type Variant = NonNullable<TypographyProps["variant"]>;
const VARIANTS: Variant[] = ["default", "chat", "docs"];
const ELEMENTS = ["h1", "h2", "h3", "h4", "p"] as const;
type Measure = { fontSize: string; lineHeight: string; fontWeight: string };

/** Reads the size, line height and weight the browser actually gives each element. */
function useMeasured(ref: React.RefObject<HTMLElement | null>) {
  const [measured, setMeasured] = React.useState<Record<string, Measure>>({});
  React.useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const result: Record<string, Measure> = {};
    for (const tag of ELEMENTS) {
      const element = root.querySelector(tag);
      if (!element) continue;
      const style = getComputedStyle(element);
      result[tag] = { fontSize: style.fontSize, lineHeight: style.lineHeight, fontWeight: style.fontWeight };
    }
    setMeasured(result);
  }, [ref]);
  return measured;
}

const round = (cssPx: string) => pxText(Number.parseFloat(cssPx));

function VariantColumn({ variant }: { variant: Variant }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const measured = useMeasured(ref);
  return (
    <li className="min-w-0 space-y-3 rounded-lg border border-border-default bg-surface-raised p-3">
      <h4 className="text-body font-semibold text-text-default">
        <code>variant=&quot;{variant}&quot;</code>
      </h4>
      <div ref={ref}>
        <Typography variant={variant}>
          {/* Sample headings, so they mustn't join the page outline. */}
          <h1 aria-hidden="true">Heading 1</h1>
          <h2 aria-hidden="true">Heading 2</h2>
          <h3 aria-hidden="true">Heading 3</h3>
          <h4 aria-hidden="true">Heading 4</h4>
          <p>Body text inside Typography.</p>
        </Typography>
      </div>
      <table className="w-full text-start text-xs text-text-secondary">
        <caption className="sr-only">Measured sizes for the {variant} variant</caption>
        <thead>
          <tr>
            <th scope="col" className="py-1 text-start font-medium text-text-default">
              Element
            </th>
            <th scope="col" className="py-1 text-start font-medium text-text-default">
              Size / line height
            </th>
            <th scope="col" className="py-1 text-start font-medium text-text-default">
              Weight
            </th>
          </tr>
        </thead>
        <tbody>
          {ELEMENTS.map((tag) => {
            const m = measured[tag];
            return (
              <tr key={tag} className="border-t border-border-default">
                <th scope="row" className="py-1 text-start font-normal">
                  <code>{tag}</code>
                </th>
                <td className="py-1 font-mono">{m ? `${round(m.fontSize)} / ${round(m.lineHeight)}` : "…"}</td>
                <td className="py-1 font-mono">{m?.fontWeight ?? "…"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </li>
  );
}

export function LongFormHeadings() {
  return (
    <div className="space-y-3">
      <p className="max-w-[80ch] text-body text-text-secondary">
        Measured in this browser. Headings use the type scale, <code>text-3xl</code> down to <code>text-lg</code>, in every
        variant, so they match the Figma heading 1 to 4 styles. Variants change only the body text and spacing around them.
      </p>
      <ul className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {VARIANTS.map((variant) => (
          <VariantColumn key={variant} variant={variant} />
        ))}
      </ul>
    </div>
  );
}
