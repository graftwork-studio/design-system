/**
 * The brand colour. The whole brand scale is generated from it (it becomes
 * brand 600), and the contrast validator makes sure no text uses it.
 *
 * It's the fill of primary buttons and selected controls, so white labels on
 * it must reach 4.5:1. It's also for icons and decoration, never text.
 *
 * It's Notion's accent blue (#2383e2), darkened in OKLCH until white reaches 4.5:1.
 */
export const BRAND_HEX = "#2e69ff";
