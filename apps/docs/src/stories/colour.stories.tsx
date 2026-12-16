import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { primitiveScales, semantic, semanticGroups } from "../foundations/colour-data.js";
import { GROUP_GUIDANCE, PrimitiveScales, SemanticTokens } from "../foundations/colour.js";
import { expectFocusRing, expectHitArea } from "./test-helpers.js";

// The Colour page (src/colour.mdx) embeds these stories, so it has no autodocs page of its own.
const meta = {
  title: "Foundations/Colour",
  tags: ["!autodocs"],
  parameters: { controls: { disable: true } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Semantic: Story = {
  name: "Semantic tokens",
  render: () => <SemanticTokens />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Every token in the package is on the page, and every group has guidance.
    await expect(semanticGroups.filter((group) => !GROUP_GUIDANCE[group])).toEqual([]);
    for (const token of semantic) await expect(canvas.getByRole("heading", { name: token.name })).toBeVisible();
    // Every declared pair passes, as the build guarantees.
    await expect(canvas.queryByText("(fails)")).toBeNull();

    const [summary] = canvas.getAllByText(/^All \d+ backgrounds$/);
    if (!summary) throw new Error("No contrast details to expand");
    await userEvent.tab();
    await expect(summary).toHaveFocus();
    await expectFocusRing(summary);
    await expectHitArea(summary);
    await userEvent.click(summary);
    await expect(summary.closest("details")).toHaveAttribute("open");
  },
};

export const Primitives: Story = {
  name: "Primitive scales",
  render: () => <PrimitiveScales />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const scale of primitiveScales) {
      await expect(canvas.getByRole("heading", { name: scale.name })).toBeVisible();
    }

    // The "Used by" disclosures work from the keyboard. Closed and blurred again
    // afterwards, so the visual snapshot shows the page at rest.
    const [summary] = canvas.getAllByText(/^Used by \d+ tokens?$/);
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
