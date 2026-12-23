import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSection,
  DropdownMenuSeparator,
  DropdownMenuSub,
} from "@graftwork/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronDownIcon, CopyIcon, PencilIcon, TrashIcon } from "lucide-react";
import { expect, fn, screen, userEvent, waitFor, within } from "storybook/test";

const onAction = fn();

function Actions({ defaultOpen = false }: { defaultOpen?: boolean }) {
  return (
    <DropdownMenu defaultOpen={defaultOpen}>
      <Button variant="secondary">
        Actions
        <ChevronDownIcon aria-hidden />
      </Button>
      <DropdownMenuContent aria-label="Actions" onAction={onAction}>
        <DropdownMenuItem id="rename" shortcut="⌘R">
          <PencilIcon aria-hidden />
          Rename
        </DropdownMenuItem>
        <DropdownMenuItem id="duplicate" shortcut="⌘D">
          <CopyIcon aria-hidden />
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuItem id="move">Move to</DropdownMenuItem>
          <DropdownMenuContent aria-label="Move to" onAction={onAction}>
            <DropdownMenuItem id="team-a">Design team</DropdownMenuItem>
            <DropdownMenuItem id="team-b">Research team</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem id="delete" variant="destructive">
          <TrashIcon aria-hidden />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const meta = {
  title: "Components/DropdownMenu",
  component: DropdownMenuContent,
  args: { children: null },
  render: () => <Actions />,
} satisfies Meta<typeof DropdownMenuContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    onAction.mockClear();
    const trigger = within(canvasElement).getByRole("button", { name: /Actions/ });
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    const menu = await screen.findByRole("menu", { name: "Actions" });
    await waitFor(() => expect(menu).toBeVisible());
    await expect(within(menu).getByRole("menuitem", { name: /Rename/ })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(onAction.mock.calls[0]?.[0]).toBe("duplicate");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Open: Story = {
  render: () => (
    <div className="min-h-96">
      <Actions defaultOpen />
    </div>
  ),
};

export const WithSelection: Story = {
  render: () => (
    <div className="min-h-72">
      <DropdownMenu defaultOpen>
        <Button variant="secondary">Sort</Button>
        <DropdownMenuContent aria-label="Sort" selectionMode="single" defaultSelectedKeys={["updated"]}>
          <DropdownMenuSection title="Sort by">
            <DropdownMenuItem id="name">Name</DropdownMenuItem>
            <DropdownMenuItem id="updated">Last updated</DropdownMenuItem>
            <DropdownMenuItem id="owner">Owner</DropdownMenuItem>
          </DropdownMenuSection>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  ),
  play: async () => {
    const menu = await screen.findByRole("menu", { name: "Sort" });
    await expect(within(menu).getByRole("menuitemradio", { name: "Last updated" })).toBeChecked();
  },
};

/** A nested menu opens beside the item that opened it, never over the parent menu. */
export const Nested: Story = {
  render: () => (
    <div className="min-h-96">
      <Actions />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: /Actions/ }));
    const menu = await screen.findByRole("menu", { name: "Actions" });
    const moveTo = within(menu).getByRole("menuitem", { name: /Move to/ });
    moveTo.focus();
    await userEvent.keyboard("{ArrowRight}");
    const submenu = await screen.findByRole("menu", { name: "Move to" });
    await waitFor(() => expect(submenu).toBeVisible());
    await waitFor(() => {
      const parent = menu.closest("[data-slot=dropdown-menu-popover]")?.getBoundingClientRect();
      const child = submenu.closest("[data-slot=dropdown-menu-popover]")?.getBoundingClientRect();
      expect(parent && child && child.left >= parent.right).toBe(true);
    });
  },
};

/** Near the edge of the screen a nested menu flips to the other side, staying on screen and clear of the parent menu. */
export const NestedAtEdge: Story = {
  render: () => (
    <div className="flex min-h-72 justify-end">
      <Actions />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: /Actions/ }));
    const menu = await screen.findByRole("menu", { name: "Actions" });
    const moveTo = within(menu).getByRole("menuitem", { name: /Move to/ });
    moveTo.focus();
    await userEvent.keyboard("{ArrowRight}");
    const submenu = await screen.findByRole("menu", { name: "Move to" });
    await waitFor(() => expect(submenu).toBeVisible());
    await waitFor(() => {
      const parent = menu.closest("[data-slot=dropdown-menu-popover]")?.getBoundingClientRect();
      const child = submenu.closest("[data-slot=dropdown-menu-popover]")?.getBoundingClientRect();
      expect(child && child.left >= 0 && child.right <= window.innerWidth).toBe(true);
      expect(parent && child && (child.right <= parent.left || child.left >= parent.right)).toBe(true);
    });
  },
};

/** Items with an `href` are links. They look like any other item, with no underline. */
export const Links: Story = {
  render: () => (
    <div className="min-h-48">
      <DropdownMenu defaultOpen>
        <Button variant="secondary">Go to</Button>
        <DropdownMenuContent aria-label="Go to">
          <DropdownMenuItem href="#people">People</DropdownMenuItem>
          <DropdownMenuItem href="#reports">Reports</DropdownMenuItem>
          <DropdownMenuItem href="#settings">Settings</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  ),
  play: async () => {
    const menu = await screen.findByRole("menu", { name: "Go to" });
    const people = within(menu).getByRole("menuitem", { name: "People" });
    await expect(people).toHaveAttribute("href", "#people");
    await expect(getComputedStyle(people).textDecorationLine).toBe("none");
  },
};
