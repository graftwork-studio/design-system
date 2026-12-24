import { Button, Kbd } from "@graftwork/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  args: { children: "Ctrl" },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InText: Story = {
  render: () => (
    <p>
      Press <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> to search projects.
    </p>
  ),
};

/** Inside a primary button, use the on-primary variant: a symbol with no box. On other buttons, use the default. */
export const InButtons: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm">
        Confirm address <Kbd variant="on-primary">Enter</Kbd>
      </Button>
      <Button>
        Confirm address <Kbd variant="on-primary">Enter</Kbd>
      </Button>
      <Button size="lg">
        Confirm address <Kbd variant="on-primary">Enter</Kbd>
      </Button>
      <Button isDisabled>
        Confirm address <Kbd variant="on-primary">Enter</Kbd>
      </Button>
      <Button>
        Submit review <Kbd variant="on-primary">Command</Kbd> <Kbd variant="on-primary">Enter</Kbd>
      </Button>
      <Button>
        Search <Kbd variant="on-primary">Ctrl</Kbd> <Kbd variant="on-primary">K</Kbd>
      </Button>
      <Button variant="secondary">
        Skip <Kbd>S</Kbd>
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The symbols are hidden from screen readers, which hear the key's name instead.
    await expect(canvas.getAllByRole("button", { name: "Confirm address Enter" })).toHaveLength(4);
    await expect(canvas.getByRole("button", { name: "Submit review Command Enter" })).toBeInTheDocument();
    const [key] = canvas.getAllByText("Enter");
    await expect(key?.parentElement?.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  },
};
