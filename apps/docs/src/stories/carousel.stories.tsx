import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, Tab, TabList, TabPanel, Tabs } from "@graftwork/ui";
import { showcaseEntries } from "@graftwork/ui/showcase";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  parameters: { controls: { disable: true } },
} as Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <>{showcaseEntries.find((entry) => entry.name === "Carousel")?.render()}</>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    const next = canvas.getByRole("button", { name: "Next slide" });
    await waitFor(() => expect(next).toBeEnabled());
    await expect(previous).toBeDisabled();
    await userEvent.click(next);
    await waitFor(() => expect(previous).toBeEnabled());
    await userEvent.click(previous);
    await waitFor(() => expect(previous).toBeDisabled());
    // An arrow is disabled at its end, so focus moves to the other arrow instead of being lost.
    next.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(previous).toBeEnabled());
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(next).toBeDisabled());
    await expect(previous).toHaveFocus();
    await userEvent.keyboard("{Enter}{Enter}");
    await waitFor(() => expect(previous).toBeDisabled());
    await expect(next).toHaveFocus();
    next.blur();
  },
};

/** Arrow keys belong to the tabs while they have focus, so the slide stays put. */
export const WithTabs: Story = {
  render: () => (
    <Carousel aria-label="Example plans">
      <CarouselContent>
        <CarouselItem aria-label="Slide 1 of 2">
          <div className="h-32 rounded-lg bg-surface-subtle px-12 py-4">
            <Tabs>
              <TabList aria-label="Billing period">
                <Tab id="monthly">Monthly</Tab>
                <Tab id="yearly">Yearly</Tab>
              </TabList>
              <TabPanel id="monthly">Billed each month.</TabPanel>
              <TabPanel id="yearly">Billed once a year.</TabPanel>
            </Tabs>
          </div>
        </CarouselItem>
        <CarouselItem aria-label="Slide 2 of 2">
          <div className="flex h-32 items-center justify-center rounded-lg bg-surface-subtle font-medium">Compare plans</div>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByRole("button", { name: "Next slide" })).toBeEnabled());
    canvas.getByRole("tab", { name: "Monthly" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Yearly" })).toHaveFocus();
    await expect(canvas.getByRole("button", { name: "Previous slide" })).toBeDisabled();
    (document.activeElement as HTMLElement | null)?.blur();
  },
};
