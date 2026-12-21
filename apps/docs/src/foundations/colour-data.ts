/**
 * Everything the Colour page shows, read from @graftwork/tokens at build time.
 *
 * Nothing here is a hard-coded colour. Token names, descriptions, roles and
 * declared backgrounds come from the DTCG source files; hex values come from
 * the built JS constants (the values that ship); contrast ratios use the same
 * maths as the contrast validator. Change a token and this page follows.
 */
import { type Theme, type TokenName, themes, tokens } from "@graftwork/tokens";
import colourPrimitives from "@graftwork/tokens/tokens/primitives/color.tokens.json" with { type: "json" };
import notionPrimitives from "@graftwork/tokens/tokens/primitives/notion.tokens.json" with { type: "json" };
import dark from "@graftwork/tokens/tokens/semantic/color.dark.tokens.json" with { type: "json" };
import highContrast from "@graftwork/tokens/tokens/semantic/color.high-contrast.tokens.json" with { type: "json" };
import light from "@graftwork/tokens/tokens/semantic/color.light.tokens.json" with { type: "json" };
// Not exported by the package: the docs share the validator's own maths and brand colour.
import { BRAND_HEX } from "../../../../packages/tokens/src/brand.ts";
import { contrastRatio, requiredRatio, type Role, THRESHOLDS } from "../../../../packages/tokens/src/ratio.ts";

export { BRAND_HEX, contrastRatio, THRESHOLDS, type Role, type Theme };

export const THEMES: readonly Theme[] = themes;

export const THEME_LABELS: Record<Theme, string> = {
  light: "Light",
  dark: "Dark",
  "high-contrast": "High contrast",
};

type Node = { [key: string]: unknown };
type Leaf = {
  $value: unknown;
  $description?: string;
  $extensions?: { "studio.graftwork"?: { role?: Role; on?: string[] } };
};

const isNode = (value: unknown): value is Node => typeof value === "object" && value !== null && !Array.isArray(value);
const isLeaf = (value: Node): value is Node & Leaf => "$value" in value;

function* leaves(node: Node, path: string[] = []): Generator<[string[], Leaf]> {
  if (isLeaf(node)) {
    yield [path, node];
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (!key.startsWith("$") && isNode(child)) yield* leaves(child, [...path, key]);
  }
}

const unref = (ref: string) => ref.replace(/^\{|\}$/g, "");

/* Primitives -------------------------------------------------------------- */

export type PrimitiveStep = { step: string; hex: string; name: string };
export type PrimitiveScale = { id: string; name: string; steps: PrimitiveStep[] };

function hexOf(value: unknown): string {
  if (isNode(value) && typeof value.hex === "string") return value.hex.toLowerCase();
  throw new Error(`Primitive colour without a hex value: ${JSON.stringify(value)}`);
}

function scalesFrom(file: Node): PrimitiveScale[] {
  const colour = file.color as Node;
  return Object.entries(colour)
    .filter((entry): entry is [string, Node] => !entry[0].startsWith("$") && isNode(entry[1]))
    .map(([id, scale]) => ({
      id,
      name: `color.${id}`,
      steps: [...leaves(scale)].map(([path, leaf]) => ({
        step: path.join("."),
        hex: hexOf(leaf.$value),
        name: `color.${id}.${path.join(".")}`,
      })),
    }));
}

export const primitiveScales: PrimitiveScale[] = [...scalesFrom(colourPrimitives), ...scalesFrom(notionPrimitives)];

/* Semantic tokens --------------------------------------------------------- */

export type Pair = { on: TokenName; ratio: number; required: number; pass: boolean };

export type SemanticToken = {
  name: TokenName;
  group: string;
  description: string;
  role: Role | undefined;
  values: Record<Theme, { hex: string; pairs: Pair[] }>;
};

const sources: Record<Theme, Node> = { light, dark, "high-contrast": highContrast };

function semanticTokens(): SemanticToken[] {
  const byName = new Map<string, SemanticToken>();
  for (const theme of THEMES) {
    for (const [path, leaf] of leaves(sources[theme])) {
      const name = path.join(".") as TokenName;
      const meta = leaf.$extensions?.["studio.graftwork"] ?? {};
      const hex = tokens[theme][name];
      const role = meta.role;
      const required = role && role !== "background" && role !== "decorative" ? requiredRatio(theme, name, role) : undefined;
      const pairs: Pair[] =
        required === undefined
          ? []
          : (meta.on ?? []).map((ref) => {
              const on = unref(ref) as TokenName;
              const ratio = contrastRatio(hex, tokens[theme][on]);
              return { on, ratio, required, pass: ratio >= required };
            });

      let token = byName.get(name);
      if (!token) {
        token = {
          name,
          group: path[1] ?? "",
          description: leaf.$description ?? "",
          role,
          values: {} as SemanticToken["values"],
        };
        byName.set(name, token);
      }
      // Light describes most tokens; fill gaps from the other themes.
      if (!token.description && leaf.$description) token.description = leaf.$description;
      token.role ??= role;
      token.values[theme] = { hex, pairs };
    }
  }
  return [...byName.values()];
}

export const semantic: SemanticToken[] = semanticTokens();

/** Semantic groups in source order, e.g. surface, text, border. */
export const semanticGroups: string[] = [...new Set(semantic.map((token) => token.group))];

/** Which semantic tokens resolve to a hex value in a theme, so each primitive shows where it's used. */
export function usedBy(hex: string): Record<Theme, TokenName[]> {
  const result = {} as Record<Theme, TokenName[]>;
  for (const theme of THEMES) {
    result[theme] = semantic.filter((token) => token.values[theme].hex === hex).map((token) => token.name);
  }
  return result;
}

/** "color.text.default" → "text-default", the colour name in the Tailwind theme. */
export const tailwindName = (name: string) => name.replace(/^color\./, "").replaceAll(".", "-");

/** "color.text.default" → "--gw-color-text-default", the CSS variable. */
export const cssVariable = (name: string) => `--gw-${name.replaceAll(".", "-")}`;

/** The step of the brand scale that is exactly the brand colour. */
export const brandAnchor = primitiveScales.find((scale) => scale.id === "brand")?.steps.find((step) => step.hex === BRAND_HEX);

/** Reference colours for the primitive contrast columns: the lightest and darkest neutrals in use. */
function neutralStep(step: string): PrimitiveStep {
  const found = primitiveScales.find((scale) => scale.id === "neutral")?.steps.find((s) => s.step === step);
  if (!found) throw new Error(`The neutral scale has no step ${step}`);
  return found;
}
export const WHITE = neutralStep("0");
export const BLACK = neutralStep("950");
