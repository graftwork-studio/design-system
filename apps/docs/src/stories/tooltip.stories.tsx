import { Button, Tooltip, TooltipContent } from "@graftwork/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArchiveIcon, TrashIcon } from "lucide-react";
import { expect, screen, userEvent, waitFor } from "storybook/test";

const meta = {
  title: "Components/Tooltip",
  component: TooltipContent,
  args: { children: "Archive", placement: "top" },
  argTypes: { placement: { control: "inline-radio", options: ["top", "bottom", "start", "end"] } },
  render: (args) => (
    <Tooltip>
      <Button variant="ghost" aria-label="Archive">
        <ArchiveIcon aria-hidden />
      </Button>
      <TooltipContent {...args} />
    </Tooltip>
  ),
  parameters: { layout: "centered" },
} satisfies Meta<typeof TooltipContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async () => {
    // Keyboard focus shows it straight away; Escape hides it.
    await userEvent.tab();
    const tooltip = await screen.findByRole("tooltip");
    await waitFor(() => expect(tooltip).toHaveTextContent("Archive"));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  },
};

export const Open: Story = {
  render: (args) => (
    <div className="flex min-h-24 w-48 items-end justify-center">
      <Tooltip defaultOpen>
        <Button variant="ghost" aria-label="Archive">
          <ArchiveIcon aria-hidden />
        </Button>
        <TooltipContent {...args} />
      </Tooltip>
    </div>
  ),
};

/** Moving straight from one tooltip to the next leaves nothing behind. */
export const SeveralTooltips: Story = {
  render: () => (
    <div className="flex gap-2">
      <Tooltip>
        <Button variant="ghost" aria-label="Archive">
          <ArchiveIcon aria-hidden />
        </Button>
        <TooltipContent>Archive</TooltipContent>
      </Tooltip>
      <Tooltip>
        <Button variant="ghost" aria-label="Delete">
          <TrashIcon aria-hidden />
        </Button>
        <TooltipContent>Delete</TooltipContent>
      </Tooltip>
    </div>
  ),
  play: async ({ canvas }) => {
    const archive = canvas.getByRole("button", { name: "Archive" });
    const remove = canvas.getByRole("button", { name: "Delete" });
    const tooltips = () => document.querySelectorAll("[role=tooltip]");
    const user = userEvent.setup();
    const moveAway = () => user.pointer({ target: document.body });
    await moveAway();
    await user.hover(archive);
    await waitFor(() => expect(screen.getByRole("tooltip")).toHaveTextContent("Archive"), { timeout: 2000 });
    await user.hover(remove);
    await waitFor(() => expect(screen.getByRole("tooltip")).toHaveTextContent("Delete"), { timeout: 2000 });
    await moveAway();
    await waitFor(() => expect(tooltips()).toHaveLength(0), { timeout: 2000 });
    // Once the quick-swap period ends, brushing past the first button used to bring back an invisible tooltip.
    await new Promise((resolve) => setTimeout(resolve, 700));
    await user.hover(archive);
    await moveAway();
    await new Promise((resolve) => setTimeout(resolve, 300));
    await expect(tooltips()).toHaveLength(0);
  },
};
