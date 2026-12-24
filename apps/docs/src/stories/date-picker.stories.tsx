import { DatePicker } from "@graftwork/ui";
import { showcaseEntries } from "@graftwork/ui/showcase";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";
import { expectFocusRing } from "./test-helpers.js";

const meta = {
  title: "Components/DatePicker",
  component: DatePicker,
  parameters: { controls: { disable: true } },
} as Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <>{showcaseEntries.find((entry) => entry.name === "DatePicker")?.render()}</>,
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole("group", { name: "Start date" });
    const button = within(group).getByRole("button");
    // The field draws the ring for its date parts, and the button draws its own, never both.
    await userEvent.tab();
    await expectFocusRing(group);
    for (let part = 0; part < 3; part++) await userEvent.tab();
    await expect(button).toHaveFocus();
    await expectFocusRing(button);
    await expect(getComputedStyle(group).outlineStyle).toBe("none");
    await userEvent.click(button);
    const dialog = await screen.findByRole("dialog");
    await waitFor(() => expect(dialog).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
};
