/**
 * WCAG 2.x contrast maths, with no Node or Style Dictionary dependencies, so
 * the Storybook colour page can import it and show exactly the ratios the
 * validator checks.
 */

/** How a colour token is checked. Declared in $extensions."studio.graftwork".role. */
export type Role = "background" | "text" | "large-text" | "non-text" | "decorative";

/** Minimum contrast ratio for each role. */
export const THRESHOLDS: Record<Exclude<Role, "background" | "decorative">, number> = {
  text: 4.5,
  "large-text": 3,
  "non-text": 3,
};

export function luminance(hex: string): number {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match?.[1]) throw new Error(`Expected a 6-digit hex colour, got ${hex}`);
  const value = match[1];
  const channel = (offset: number) => {
    const c = Number.parseInt(value.slice(offset, offset + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

/** WCAG 2.x contrast ratio, rounded down to two decimals so 6.999 never passes as 7. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return Math.floor(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
}
