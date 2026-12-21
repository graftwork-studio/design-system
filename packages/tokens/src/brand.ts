/**
 * The brand colour. The whole brand scale is generated from it (it becomes
 * brand 600), and the contrast validator makes sure no text uses it.
 *
 * It's the fill of primary buttons and selected controls, so white labels on
 * it must reach 4.5:1. It's also for icons and decoration, never text.
 *
 * Cobalt, chosen by David on 21/12/2026: near the most vivid blue on which white
 * still reaches 4.5:1. The other hue families are balanced to it in
 * scripts/generate-palette.ts.
 */
export const BRAND_HEX = "#2e69ff";
