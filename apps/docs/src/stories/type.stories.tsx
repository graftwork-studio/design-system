import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { fontFamilies, fontSizes, fontWeights, lineHeights } from "../foundations/type-data.js";
import { Families, LineHeights, LongFormHeadings, SIZE_GUIDANCE, TypeScale, Weights } from "../foundations/typography.js";
import { expectFocusRing, expectHitArea } from "./test-helpers.js";

// The Typography page (src/typography.mdx) embeds these stories, so it has no autodocs page of its own.
const meta = {
  title: "Foundations/Typography",
  tags: ["!autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {
  name: "Type scale",
  render: () => <TypeScale />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Every size in the package is on the page, and every size has guidance.
    await expect(fontSizes.filter((size) => !SIZE_GUIDANCE[size.id] && !size.description).map((size) => size.id)).toEqual([]);
    for (const size of fontSizes) {
      const heading = canvas.getByRole("heading", { name: size.className });
      await expect(heading).toBeVisible();
      // The sample really is that size, so a mistyped CSS variable can't pass unnoticed.
      const sample = heading.closest("li")?.querySelector("p.text-text-default");
      if (!sample) throw new Error(`No sample for ${size.className}`);
      const rootPx = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
      await expect(Number.parseFloat(getComputedStyle(sample).fontSize)).toBeCloseTo(size.rem * rootPx, 1);
    }

    // The "Used by" disclosures work from the keyboard. Closed and blurred again
    // afterwards, so the visual snapshot shows the page at rest.
    const [summary] = canvas.getAllByText(/^Used by \d+ components?$/);
    if (!summary) throw new Error("No usage details to expand");
    await userEvent.tab();
    await expect(summary).toHaveFocus();
    await expectFocusRing(summary);
    await expectHitArea(summary);
    await userEvent.click(summary);
    await expect(summary.closest("details")).toHaveAttribute("open");
    await userEvent.click(summary);
    await expect(summary.closest("details")).not.toHaveAttribute("open");
    summary.blur();
  },
};

export const WeightsAndFamilies: Story = {
  name: "Weights, families and line heights",
  render: () => (
    <div className="space-y-8">
      <section aria-labelledby="weights" className="space-y-3">
        <h3 id="weights" className="text-lg font-semibold text-text-default">
          Weights
        </h3>
        <Weights />
      </section>
      <section aria-labelledby="families" className="space-y-3">
        <h3 id="families" className="text-lg font-semibold text-text-default">
          Families
        </h3>
        <Families />
      </section>
      <section aria-labelledby="line-heights" className="space-y-3">
        <h3 id="line-heights" className="text-lg font-semibold text-text-default">
          Line heights
        </h3>
        <LineHeights />
      </section>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const token of [...fontWeights, ...fontFamilies, ...lineHeights]) {
      await expect(canvas.getByRole("heading", { name: token.className })).toBeVisible();
    }
  },
};

export const Headings: Story = {
  name: "Long-form headings",
  render: () => <LongFormHeadings />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Every variant was measured.
    await expect(await canvas.findAllByRole("table")).toHaveLength(3);
    await expect(canvas.queryByText("…")).toBeNull();
  },
};
