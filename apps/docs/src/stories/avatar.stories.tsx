import { Avatar, AvatarGroup } from "@graftwork/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

// A tiny inline photo, so the story never depends on the network.
const PHOTO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#8fb8e8"/><circle cx="20" cy="16" r="7" fill="#f2d3b5"/><rect x="8" y="26" width="24" height="14" rx="7" fill="#185a9c"/></svg>',
  );

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  args: { name: "Priya Shah" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {
  play: async ({ canvasElement }) => {
    const avatar = within(canvasElement).getByRole("img", { name: "Priya Shah" });
    await expect(avatar).toHaveTextContent("PS");
  },
};

export const Photo: Story = { args: { src: PHOTO } };

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar name="Priya Shah" size="sm" />
      <Avatar name="Priya Shah" size="md" />
      <Avatar name="Priya Shah" size="lg" />
    </div>
  ),
};

export const Group: Story = {
  render: () => (
    <AvatarGroup max={3}>
      <Avatar name="Priya Shah" src={PHOTO} />
      <Avatar name="Tom Okafor" />
      <Avatar name="Lena Fischer" />
      <Avatar name="Sam Rivera" />
      <Avatar name="Jo Kim" />
    </AvatarGroup>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("img", { name: "2 more" })).toBeInTheDocument();
  },
};

/** Every person's initials stay readable where avatars overlap. */
export const GroupInitials: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <AvatarGroup key={size}>
          <Avatar name="Olga Wren" size={size} />
          <Avatar name="Ben Okafor" size={size} />
          <Avatar name="Dana Moss" size={size} />
          <Avatar name="Omar Wood" size={size} />
        </AvatarGroup>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const group of canvasElement.querySelectorAll("[data-slot=avatar-group]")) {
      const avatars = [...group.children];
      for (const [index, avatar] of avatars.slice(0, -1).entries()) {
        const text = avatar.firstElementChild?.getBoundingClientRect().right ?? 0;
        // The next avatar's 2px ring covers this one too. Letters have a little space beside them, hence the half pixel.
        const nextEdge = (avatars[index + 1]?.getBoundingClientRect().left ?? 0) - 2;
        await expect(text).toBeLessThanOrEqual(nextEdge + 0.5);
      }
    }
  },
};
