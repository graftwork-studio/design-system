import { Breadcrumb, BreadcrumbItem, DropdownMenuContent, DropdownMenuItem } from "@graftwork/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { BuildingIcon, EllipsisIcon, FolderIcon, HouseIcon } from "lucide-react";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";
import { expectFocusRing } from "./test-helpers.js";

const meta = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbItem href="#home">Home</BreadcrumbItem>
      <BreadcrumbItem href="#projects">Projects</BreadcrumbItem>
      <BreadcrumbItem>Atlas</BreadcrumbItem>
    </Breadcrumb>
  ),
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    await expect(canvas.getByText("Atlas").closest("[aria-current]")).toHaveAttribute("aria-current", "page");
    await userEvent.tab();
    const home = canvas.getByRole("link", { name: "Home" });
    await expect(home).toHaveFocus();
    await expectFocusRing(home);
  },
};

export const WithIcons: Story = {
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbItem href="#home" icon={<HouseIcon />}>
        Home
      </BreadcrumbItem>
      <BreadcrumbItem href="#projects" icon={<FolderIcon />}>
        Projects
      </BreadcrumbItem>
      <BreadcrumbItem icon={<BuildingIcon />}>Atlas</BreadcrumbItem>
    </Breadcrumb>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("link", { name: "Projects" })).toBeInTheDocument();
  },
};

export const LongNames: Story = {
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbItem href="#home">Home</BreadcrumbItem>
      <BreadcrumbItem href="#research">Customer research and discovery</BreadcrumbItem>
      <BreadcrumbItem>Onboarding interviews with small business owners</BreadcrumbItem>
    </Breadcrumb>
  ),
  play: async ({ canvasElement }) => {
    const parent = within(canvasElement).getByText("Customer research and discovery");
    await expect(parent.scrollWidth).toBeGreaterThan(parent.clientWidth);
    await expect(parent).toHaveAttribute("title", "Customer research and discovery");
  },
};

const projectsMenu = (
  <DropdownMenuContent aria-label="Pages beside Projects">
    <DropdownMenuItem href="#people">People</DropdownMenuItem>
    <DropdownMenuItem href="#reports">Reports</DropdownMenuItem>
    <DropdownMenuItem href="#settings">Settings</DropdownMenuItem>
  </DropdownMenuContent>
);

const atlasMenu = (
  <DropdownMenuContent aria-label="Pages beside Atlas">
    <DropdownMenuItem href="#borealis">Borealis</DropdownMenuItem>
    <DropdownMenuItem href="#cascade">Cascade</DropdownMenuItem>
  </DropdownMenuContent>
);

const menuNamed = (name: string) => screen.findByRole("menu", { name }, { timeout: 2000 });
const expectNoMenu = () => waitFor(() => expect(screen.queryByRole("menu")).toBeNull(), { timeout: 2000 });

/** Hover a crumb, or focus it and press the down arrow, to jump to the pages beside it. */
export const WithMenus: Story = {
  render: (args) => (
    <div className="min-h-48">
      <Breadcrumb {...args}>
        <BreadcrumbItem href="#home">Home</BreadcrumbItem>
        <BreadcrumbItem href="#projects" menu={projectsMenu}>
          Projects
        </BreadcrumbItem>
        <BreadcrumbItem menu={atlasMenu}>Atlas</BreadcrumbItem>
      </Breadcrumb>
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const projects = canvas.getByRole("link", { name: "Projects" });
    const atlas = canvas.getByRole("button", { name: "Atlas" });
    await expect(projects).toHaveAttribute("href", "#projects");
    await expect(atlas).toHaveAttribute("aria-current", "page");

    await step("Down arrow opens the menu and moves into it; Escape closes it and returns focus", async () => {
      await userEvent.tab();
      await userEvent.tab();
      await expect(projects).toHaveFocus();
      await expectFocusRing(projects);
      await userEvent.keyboard("{ArrowDown}");
      const menu = await menuNamed("Pages beside Projects");
      await waitFor(() => expect(within(menu).getByRole("menuitem", { name: "People" })).toHaveFocus());
      await expect(projects).toHaveAttribute("aria-expanded", "true");
      await userEvent.keyboard("{ArrowDown}");
      await expect(within(menu).getByRole("menuitem", { name: "Reports" })).toHaveFocus();
      await userEvent.keyboard("{Escape}");
      await expectNoMenu();
      await waitFor(() => expect(projects).toHaveFocus());
    });

    await step("Choosing a page follows its link and closes the menu", async () => {
      await userEvent.keyboard("{ArrowDown}");
      const menu = await menuNamed("Pages beside Projects");
      const people = within(menu).getByRole("menuitem", { name: "People" });
      await waitFor(() => expect(people).toHaveFocus());
      await expect(people).toHaveAttribute("href", "#people");
      people.addEventListener("click", (event) => event.preventDefault(), { once: true });
      await userEvent.keyboard("{Enter}");
      await expectNoMenu();
      await waitFor(() => expect(projects).toHaveFocus());
    });

    await step("The current page is a button that opens its menu", async () => {
      await userEvent.tab();
      await expect(atlas).toHaveFocus();
      await userEvent.keyboard("{Enter}");
      await menuNamed("Pages beside Atlas");
      await userEvent.keyboard("{Escape}");
      await expectNoMenu();
    });

    await step("Hover opens the menu, and moving to another crumb swaps it", async () => {
      // The first pointer movement tells React Aria that the pointer, not the keyboard, is in use.
      await userEvent.hover(canvas.getByRole("link", { name: "Home" }));
      await userEvent.hover(projects);
      await menuNamed("Pages beside Projects");
      await userEvent.hover(atlas);
      await menuNamed("Pages beside Atlas");
      await waitFor(() => expect(document.querySelectorAll("[role=menu]")).toHaveLength(1));
    });

    await step("A swapped menu is gone for good, with no hidden copy left behind", async () => {
      projects.addEventListener("click", (event) => event.preventDefault(), { once: true });
      await userEvent.click(projects);
      await userEvent.click(atlas);
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(document.querySelectorAll("[role=menu]")).toHaveLength(0), { timeout: 2000 });
    });

    await step("A pointer that leaves fast closes the menu, though the item it crossed takes focus after it's gone", async () => {
      const user = userEvent.setup();
      const moveAway = () => user.pointer({ target: document.body, coords: { clientX: 1, clientY: window.innerHeight - 1 } });
      await moveAway();
      await user.hover(projects);
      const menu = await menuNamed("Pages beside Projects");
      await moveAway();
      within(menu).getByRole("menuitem", { name: "Reports" }).focus();
      await expectNoMenu();
    });
  },
};

/** In a deep trail, put the middle levels in a menu. */
export const HiddenLevels: Story = {
  render: (args) => (
    <div className="min-h-48">
      <Breadcrumb {...args}>
        <BreadcrumbItem href="#home">Home</BreadcrumbItem>
        <BreadcrumbItem
          menu={
            <DropdownMenuContent aria-label="Hidden levels">
              <DropdownMenuItem href="#clients">Clients</DropdownMenuItem>
              <DropdownMenuItem href="#northwind">Northwind</DropdownMenuItem>
            </DropdownMenuContent>
          }
        >
          <EllipsisIcon aria-hidden className="size-4" />
          <span className="sr-only">Show hidden levels</span>
        </BreadcrumbItem>
        <BreadcrumbItem href="#projects">Projects</BreadcrumbItem>
        <BreadcrumbItem>Atlas</BreadcrumbItem>
      </Breadcrumb>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Show hidden levels" }));
    const menu = await menuNamed("Hidden levels");
    await expect(within(menu).getByRole("menuitem", { name: "Northwind" })).toHaveAttribute("href", "#northwind");
  },
};
