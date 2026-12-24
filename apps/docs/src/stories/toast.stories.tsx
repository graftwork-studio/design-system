import { Button, Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, Toaster, toast, toastQueue } from "@graftwork/ui";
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
    // F6 reaches a toast from anywhere on the page, and focus pauses its timer, so it can't go while you're using it.
    const save = within(canvasElement).getByRole("button", { name: "Save report" });
    save.focus();
    toastQueue.add({ title: "Project archived", action: <Button size="sm" variant="secondary">Undo</Button> }, { timeout: 1000 });
    const undo = await screen.findByRole("button", { name: "Undo" });
    await userEvent.keyboard("{F6}");
    await expect(screen.getByRole("region", { name: /Notifications/ })).toHaveFocus();
    await userEvent.tab();
    await userEvent.tab();
    await expect(undo).toHaveFocus();
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await expect(undo).toBeInTheDocument();
    // Once focus leaves, the rest of the time runs out.
    undo.blur();
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull(), { timeout: 3000 });

    await userEvent.click(save);
    const region = await screen.findByRole("region", { name: /Notifications/ });
    const alert = await within(region).findByRole("alertdialog");
    await expect(alert).toHaveTextContent("Report saved");
    await userEvent.click(within(alert).getByRole("button", { name: "Dismiss" }));
    // The region is removed with its last toast, so look in the whole document.
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  },
};

/*
 * The stories below add toasts to the queue directly, which sets no timer, so the
 * visual tests can capture them. In an app, use toast().
 */

/** Every variant, shown at once. Icons and title colours match Alert. */
export const Variants: Story = {
  decorators: [(Story) => <div className="min-h-dvh"><Story /></div>],
  parameters: { layout: "fullscreen" },
  render: function Render() {
    useEffect(() => {
      toastQueue.clear();
      toastQueue.add({ title: "New version available", description: "Reload to get the latest features.", variant: "info" });
      toastQueue.add({ title: "Report saved", description: "Everyone in your team can see it.", variant: "success" });
      toastQueue.add({ title: "Usage at 90%", description: "You're close to your monthly limit.", variant: "warning" });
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
      toastQueue.add({ title: "Saved", variant: "success" });
      toastQueue.add({ title: "Sync failed", description: "We couldn't reach the server. Try again.", variant: "error" });
    }, []);
    return <Toaster />;
  },
};

/** A toast with an action goes after 8 seconds like any other, and pauses while it's hovered or focused. */
export const WithAction: Story = {
  decorators: [(Story) => <div className="min-h-dvh"><Story /></div>],
  parameters: { layout: "fullscreen" },
  render: function Render() {
    useEffect(() => {
      toastQueue.clear();
      const key = toastQueue.add({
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

function ToastWithSheet() {
  useEffect(() => {
    toast({ title: "Couldn't save the task", description: "Check your connection and try again.", variant: "error" });
  }, []);
  return (
    <div className="min-h-dvh">
      <Sheet defaultOpen>
        <Button>New task</Button>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>New task</SheetTitle>
          </SheetHeader>
          <SheetFooter className="mt-auto">
            <Button variant="secondary" slot="close">
              Cancel
            </Button>
            <Button>Create task</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <Toaster />
    </div>
  );
}

/** Toasts show above modals. On wide screens they sit beside a Sheet at the same edge, clear of its buttons. */
export const WithSheet: Story = {
  parameters: { layout: "fullscreen" },
  render: () => <ToastWithSheet />,
  play: async () => {
    const message = await screen.findByText("Couldn't save the task");
    const onTop = (element: Element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return element.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    };
    await waitFor(() => expect(onTop(message)).toBe(true));
    if (window.innerWidth >= 1024) await waitFor(() => expect(onTop(screen.getByRole("button", { name: "Create task" }))).toBe(true));
    // Hovering pauses the toast, so it's still there for the snapshot.
    await userEvent.hover(message);
  },
};
