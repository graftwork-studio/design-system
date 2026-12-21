import { Breadcrumb, BreadcrumbItem } from "@graftwork/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { BuildingIcon, FolderIcon, HouseIcon } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";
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
