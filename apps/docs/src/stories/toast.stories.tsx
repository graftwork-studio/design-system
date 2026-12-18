import { Button, Toaster, toast, toastQueue } from "@graftwork/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect } from "react";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

const meta = {
  title: "Components/Toast",
  component: Toaster,
  decorators: [
    (Story) => {
      // Each story starts with an empty queue.
      useEffect(() => () => toastQueue.clear(), []);
      return <Story />;
    },
  ],
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <>
      <Button onPress={() => toast({ title: "Report saved", description: "Everyone in your team can see it.", variant: "success" })}>
        Save report
      </Button>
      <Toaster />
    </>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Save report" }));
    const region = await screen.findByRole("region", { name: /Notifications/ });
    const alert = await within(region).findByRole("alertdialog");
    await expect(alert).toHaveTextContent("Report saved");
    await userEvent.click(within(alert).getByRole("button", { name: "Dismiss" }));
    // The region is removed with its last toast, so look in the whole document.
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  },
};

/** Every variant, shown at once so the visual tests capture them. Icons and title colours match Alert. */
export const Variants: Story = {
  decorators: [(Story) => <div className="min-h-dvh"><Story /></div>],
  parameters: { layout: "fullscreen" },
  render: function Render() {
    useEffect(() => {
      toastQueue.clear();
      toast({ title: "New version available", description: "Reload to get the latest features.", variant: "info" }, { timeout: 0 });
      toast({ title: "Report saved", description: "Everyone in your team can see it.", variant: "success" }, { timeout: 0 });
      toast({ title: "Usage at 90%", description: "You're close to your monthly limit.", variant: "warning" }, { timeout: 0 });
    }, []);
    return <Toaster />;
  },
};

/** Up to three show at once, so the error and the title-only toast are in their own story. */
export const ErrorAndTitleOnly: Story = {
  decorators: [(Story) => <div className="min-h-dvh"><Story /></div>],
  parameters: { layout: "fullscreen" },
  render: function Render() {
    useEffect(() => {
      toastQueue.clear();
      toast({ title: "Saved", variant: "success" }, { timeout: 0 });
      toast({ title: "Sync failed", description: "We couldn't reach the server. Try again.", variant: "error" });
    }, []);
    return <Toaster />;
  },
};

/** A toast with an action stays until it's dismissed, so there's time to use it. */
export const WithAction: Story = {
  decorators: [(Story) => <div className="min-h-dvh"><Story /></div>],
  parameters: { layout: "fullscreen" },
  render: function Render() {
    useEffect(() => {
      toastQueue.clear();
      const key = toast({
        title: "Project archived",
        description: "It's hidden from your dashboard.",
        variant: "info",
        action: (
          <Button size="sm" variant="secondary" onPress={() => toastQueue.close(key)}>
            Undo
          </Button>
        ),
      });
      return () => toastQueue.close(key);
    }, []);
    return <Toaster />;
  },
  play: async () => {
    const region = await screen.findByRole("region", { name: /Notifications/ });
    const item = await within(region).findByRole("alertdialog");
    // The action is reachable from the keyboard: F6 moves to the region, Tab to the toast, Tab again to the button.
    await userEvent.keyboard("{F6}");
    await userEvent.tab();
    await expect(item).toHaveFocus();
    await userEvent.tab();
    await expect(within(item).getByRole("button", { name: "Undo" })).toHaveFocus();
    // Leave the toast open, unfocused, for the visual tests.
    (document.activeElement as HTMLElement | null)?.blur();
  },
};
