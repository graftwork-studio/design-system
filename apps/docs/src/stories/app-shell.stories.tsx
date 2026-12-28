import {
  AppShell,
  AppShellContent,
  AppShellHeader,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@graftwork/ui";
import { showcaseEntries } from "@graftwork/ui/showcase";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FolderOpenIcon, HouseIcon, SettingsIcon } from "lucide-react";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";
import { expectFocusRing } from "./test-helpers.js";

const meta = {
  title: "Components/AppShell",
  component: AppShell,
  parameters: { controls: { disable: true } },
} as Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <>{showcaseEntries.find((entry) => entry.name === "AppShell")?.render()}</>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Share" })).toBeVisible();
    if (window.innerWidth < 768) return;
    const trigger = canvas.getByRole("button", { name: "Toggle sidebar" });
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
};

/** A whole page: the sidebar fills the viewport height and the header stays at the top. */
export const FullPage: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <AppShell
      keyboardShortcut={false}
      sidebar={
        <Sidebar aria-label="Example app navigation">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton href="#overview" isActive>
                      <HouseIcon aria-hidden />
                      <span>Overview</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton href="#projects">
                      <FolderOpenIcon aria-hidden />
                      <span>Projects</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton href="#settings">
                      <SettingsIcon aria-hidden />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      }
    >
      <AppShellHeader actions={<Button size="sm">New project</Button>}>
        <Breadcrumb aria-label="Breadcrumb">
          <BreadcrumbItem href="#projects">Projects</BreadcrumbItem>
          <BreadcrumbItem>Northwind</BreadcrumbItem>
        </Breadcrumb>
      </AppShellHeader>
      <AppShellContent>
        <h1 className="text-2xl leading-heading font-semibold">Northwind</h1>
        <p className="text-text-secondary">The page content goes here.</p>
      </AppShellContent>
    </AppShell>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("main")).toBeVisible();
    const header = canvasElement.querySelector('[data-slot="app-shell-header"]');
    await expect(header).not.toBeNull();
    await expect(getComputedStyle(header as Element).position).toBe("sticky");
    // The margin around the content grows with the screen.
    const margin = window.innerWidth >= 1024 ? "48px" : window.innerWidth >= 768 ? "32px" : "16px";
    const content = canvasElement.querySelector('[data-slot="app-shell-content"]') as HTMLElement;
    await expect(getComputedStyle(content).padding).toBe(margin);
  },
};

/** A page that needs a different margin sets its own padding, which replaces the default at every width. */
export const EdgeToEdge: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <AppShell keyboardShortcut={false}>
      <AppShellHeader showTrigger={false}>Map</AppShellHeader>
      <AppShellContent className="p-0">
        <div className="flex flex-1 items-center justify-center bg-surface-subtle text-text-secondary">
          This page fills the whole area.
        </div>
      </AppShellContent>
    </AppShell>
  ),
  play: async ({ canvasElement }) => {
    const content = canvasElement.querySelector('[data-slot="app-shell-content"]') as HTMLElement;
    await expect(getComputedStyle(content).padding).toBe("0px");
  },
};

/** The inset sidebar variant: the main area is a rounded panel, and the header follows its corners. */
export const Inset: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <AppShell
      keyboardShortcut={false}
      sidebar={
        <Sidebar variant="inset" aria-label="Example app navigation">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton href="#overview" isActive>
                      <HouseIcon aria-hidden />
                      <span>Overview</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      }
    >
      <AppShellHeader className="border-b-0">
        <Breadcrumb aria-label="Breadcrumb">
          <BreadcrumbItem>Overview</BreadcrumbItem>
        </Breadcrumb>
      </AppShellHeader>
      <AppShellContent>
        <h1 className="text-2xl leading-heading font-semibold">Overview</h1>
      </AppShellContent>
    </AppShell>
  ),
  play: async ({ canvasElement }) => {
    if (window.innerWidth < 768) return;
    const header = canvasElement.querySelector('[data-slot="app-shell-header"]') as HTMLElement;
    const inset = canvasElement.querySelector('[data-slot="sidebar-inset"]') as HTMLElement;
    // The header's top corners follow the rounded inset panel instead of covering them.
    await expect(getComputedStyle(header).borderTopLeftRadius).toBe(getComputedStyle(inset).borderTopLeftRadius);
    await expect(getComputedStyle(inset).borderTopLeftRadius).not.toBe("0px");
  },
};

/** Ctrl or ⌘ + B toggles the sidebar and keeps focus on the page. */
export const KeyboardShortcut: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <AppShell
      sidebar={
        <Sidebar aria-label="Example app navigation">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton href="#overview" isActive>
                      <HouseIcon aria-hidden />
                      <span>Overview</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      }
    >
      <AppShellHeader>Overview</AppShellHeader>
      <AppShellContent>
        <Dialog>
          <Button className="w-fit">Rename</Button>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rename project</DialogTitle>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </AppShellContent>
    </AppShell>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Toggle sidebar" });
    // The first Tab stop skips the sidebar.
    await userEvent.tab();
    const skipLink = canvas.getByRole("link", { name: "Skip to content" });
    await expect(skipLink).toHaveFocus();
    await expectFocusRing(skipLink);
    await expect(document.querySelector(skipLink.getAttribute("href") ?? "")).toBe(canvas.getByRole("main"));
    // Collapsing hides the focused link, so focus moves to the button that opens the sidebar again.
    canvas.getByRole("link", { name: "Overview" }).focus();
    await userEvent.keyboard("{Control>}b{/Control}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Control>}b{/Control}");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    // Behind an open dialog the shortcut does nothing.
    canvas.getByRole("button", { name: "Rename" }).focus();
    await userEvent.keyboard("{Enter}");
    await screen.findByRole("dialog");
    await userEvent.keyboard("{Control>}b{/Control}");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    (document.activeElement as HTMLElement | null)?.blur();
  },
};

/** On a phone, following a link closes the sidebar. */
export const OnPhone: Story = {
  parameters: { layout: "fullscreen" },
  globals: { viewport: { value: "mobile1" } },
  render: KeyboardShortcut.render,
  play: async ({ canvas }) => {
    // The visual tests load every story at desktop width, where the sidebar is always on the page.
    if (window.innerWidth >= 768) return;
    const trigger = canvas.getByRole("button", { name: "Toggle sidebar" });
    trigger.focus();
    await userEvent.keyboard("{Control>}b{/Control}");
    const link = await screen.findByRole("link", { name: "Overview" });
    link.focus();
    // The test runner can't leave the page.
    link.addEventListener("click", (event) => event.preventDefault(), { once: true });
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
    trigger.blur();
  },
};
