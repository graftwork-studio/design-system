import { HoverCard, HoverCardContent, HoverCardTrigger } from "@graftwork/ui";
import { showcaseEntries } from "@graftwork/ui/showcase";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

const meta = {
  title: "Components/HoverCard",
  component: HoverCard,
  parameters: { controls: { disable: true } },
} as Meta<typeof HoverCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <>{showcaseEntries.find((entry) => entry.name === "HoverCard")?.render()}</>,
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Ana Silva" });
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await waitFor(() => expect(screen.getByText("Design systems lead")).toBeVisible(), { timeout: 2000 });
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("Design systems lead")).toBeNull(), { timeout: 2000 });
  },
};

const people = [
  { name: "Ana Silva", role: "Design systems lead" },
  { name: "Ben Okafor", role: "Product designer" },
];

/** Moving straight from one card to the next leaves nothing behind. */
export const SeveralCards: Story = {
  render: () => (
    <p className="flex gap-4">
      {people.map(({ name, role }) => (
        <HoverCard key={name}>
          <HoverCardTrigger href={`#${name}`}>{name}</HoverCardTrigger>
          <HoverCardContent>
            <p className="font-medium">{role}</p>
            <a href="#profile">See profile</a>
          </HoverCardContent>
        </HoverCard>
      ))}
    </p>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const ana = canvas.getByRole("link", { name: "Ana Silva" });
    const ben = canvas.getByRole("link", { name: "Ben Okafor" });
    const cards = () => document.querySelectorAll("[data-slot=hover-card-content]");
    const user = userEvent.setup();
    const moveTo = (target: Element) => {
      const { x, y, width, height } = target.getBoundingClientRect();
      return user.pointer({ target, coords: { clientX: x + width / 2, clientY: y + height / 2 } });
    };
    const moveAway = () => user.pointer({ target: document.body, coords: { clientX: 1, clientY: window.innerHeight - 1 } });
    await moveAway();
    await moveTo(ana);
    await waitFor(() => expect(screen.getByText("Design systems lead")).toBeVisible(), { timeout: 2000 });
    await moveTo(ben);
    await waitFor(() => expect(screen.getByText("Product designer")).toBeVisible(), { timeout: 2000 });
    await moveAway();
    await waitFor(() => expect(cards()).toHaveLength(0), { timeout: 2000 });
    // Once the quick-swap period ends, brushing past the first link used to bring back an invisible card.
    await new Promise((resolve) => setTimeout(resolve, 700));
    await moveTo(ana);
    await moveAway();
    await new Promise((resolve) => setTimeout(resolve, 300));
    await expect(cards()).toHaveLength(0);
  },
};
