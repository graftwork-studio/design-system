/// <reference types="vite/client" />
/**
 * Everything the Typography page shows, read from @graftwork/tokens and
 * @graftwork/ui at build time.
 *
 * Nothing here is a hard-coded size. Token names and descriptions come from the
 * DTCG source; values come from the built JS constants (the values that ship);
 * each size's line height comes from the built Tailwind theme; and "used by"
 * counts come from the component source. Change a token and this page follows.
 */
import { tokens } from "@graftwork/tokens";
import tailwindTheme from "@graftwork/tokens/tailwind.css?raw";
import base from "@graftwork/tokens/tokens/semantic/base.tokens.json" with { type: "json" };

/** The browser default root size. The html root stays at 100%, so rem follows the user's own setting. */
export const ROOT_PX = 16;

type Node = { [key: string]: unknown };
type Leaf = { $value: unknown; $description?: string };

const isNode = (value: unknown): value is Node => typeof value === "object" && value !== null && !Array.isArray(value);

function leavesOf(group: unknown): [string, Leaf][] {
  if (!isNode(group)) throw new Error("Expected a token group");
  return Object.entries(group).filter((entry): entry is [string, Leaf] => !entry[0].startsWith("$") && isNode(entry[1]) && "$value" in entry[1]);
}

const font = (base as Node).font as Node;
const value = (name: string) => {
  const found = tokens.light[name as keyof (typeof tokens)["light"]];
  if (found === undefined) throw new Error(`No built value for ${name}`);
  return String(found);
};

/* Component usage ---------------------------------------------------------- */

const sources = import.meta.glob<string>("../../../../packages/ui/src/components/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});

/** Component file names, e.g. "dialog", keyed to their source. */
const components = Object.entries(sources).map(([path, source]) => ({
  name: path.replace(/^.*\/|\.tsx$/g, ""),
  source,
}));

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Components whose source uses a Tailwind class, with or without a variant prefix such as md: or hover:. */
export function usedBy(className: string): string[] {
  const pattern = new RegExp(`(?<![\\w-])${escape(className)}(?![\\w/-])`);
  return components.filter((component) => pattern.test(component.source)).map((component) => component.name);
}

/* Sizes --------------------------------------------------------------------- */

/** "calc(1.25 / 0.875)" or "1.5" → a number. */
function evaluate(expression: string): number {
  const calc = /^calc\(\s*([\d.]+)\s*\/\s*([\d.]+)\s*\)$/.exec(expression.trim());
  if (calc) return Number(calc[1]) / Number(calc[2]);
  const plain = Number(expression);
  if (Number.isNaN(plain)) throw new Error(`Can't read the line height "${expression}"`);
  return plain;
}

function textLineHeight(size: string): number {
  const match = new RegExp(`--text-${escape(size)}--line-height:\\s*([^;]+);`).exec(tailwindTheme);
  if (!match?.[1]) throw new Error(`The Tailwind theme has no line height for text-${size}`);
  return evaluate(match[1]);
}

export type FontSize = {
  /** The token's last segment, e.g. "body". */
  id: string;
  name: string;
  className: string;
  cssVariable: string;
  description: string;
  rem: number;
  px: number;
  lineHeight: number;
  lineHeightPx: number;
  usedBy: string[];
};

export const fontSizes: FontSize[] = leavesOf(font.size).map(([id, leaf]) => {
  const name = `font.size.${id}`;
  const rem = Number.parseFloat(value(name));
  const lineHeight = textLineHeight(id);
  const px = rem * ROOT_PX;
  return {
    id,
    name,
    className: `text-${id}`,
    cssVariable: `--gw-font-size-${id}`,
    description: leaf.$description ?? "",
    rem,
    px,
    lineHeight,
    lineHeightPx: px * lineHeight,
    usedBy: usedBy(`text-${id}`),
  };
});

/** Sizes in ascending order. Body and sm share a value, so body leads: it's the default. */
export const fontSizesAscending = [...fontSizes].sort((a, b) => a.rem - b.rem || (a.id === "body" ? -1 : b.id === "body" ? 1 : 0));

/** The body size, which long-form headings are relative to. */
export const bodySize = (() => {
  const found = fontSizes.find((size) => size.id === "body");
  if (!found) throw new Error("No font.size.body token");
  return found;
})();

/* Weights, line heights, families, paragraph spacing ------------------------ */

export type Simple = { id: string; name: string; className: string; cssVariable: string; value: string; description: string; usedBy: string[] };

function simple(group: string, classPrefix: string): Simple[] {
  return leavesOf(font[group]).map(([id, leaf]) => {
    const name = `font.${group}.${id}`;
    const className = `${classPrefix}-${id}`;
    return {
      id,
      name,
      className,
      cssVariable: `--gw-font-${group}-${id}`,
      value: value(name),
      description: leaf.$description ?? "",
      usedBy: usedBy(className),
    };
  });
}

export const fontWeights: Simple[] = simple("weight", "font");
export const lineHeights: Simple[] = simple("line-height", "leading");
export const fontFamilies: Simple[] = simple("family", "font");

export const paragraphSpacing = (() => {
  const group = (base as Node)["paragraph-spacing"];
  const description = isNode(group) && typeof group.$description === "string" ? group.$description : "";
  return leavesOf(group).map(([id]) => {
    const name = `paragraph-spacing.${id}`;
    return { id, name, cssVariable: `--gw-paragraph-spacing-${id}`, value: value(name), description };
  });
})();

/** "0.875rem" → "14px", at the browser default. */
export const pxText = (px: number) => `${Number(px.toFixed(2))}px`;
export const remText = (rem: number) => `${Number(rem.toFixed(4))}rem`;
