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

/**
 * Tokens David accepted below the standard, to match Notion's quiet greys (21/12/2026).
 * Body, secondary and label text have none: they always meet 4.5:1.
 * Each value is the lowest ratio the token may have. They apply to the light and
 * dark themes only: high contrast always meets THRESHOLDS. Adding one is David's
 * decision, not a way past a failing check.
 */
export const EXCEPTIONS: Readonly<Record<string, number>> = {
  "color.text.tertiary": 2.4,
  "color.text.placeholder": 2.4,
  "color.border.input": 1.1,
};

/** The ratio a token must meet in a theme: its role's threshold, unless it has an accepted exception. */
export function requiredRatio(theme: string, token: string, role: keyof typeof THRESHOLDS): number {
  const exception = theme === "high-contrast" ? undefined : EXCEPTIONS[token];
  return exception ?? THRESHOLDS[role];
}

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
