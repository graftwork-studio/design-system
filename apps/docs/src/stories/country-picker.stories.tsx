import { CountryPicker } from "@graftwork/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";
import { expectFocusRing } from "./test-helpers.js";

const meta = {
  title: "Components/CountryPicker",
  component: CountryPicker,
  args: { className: "max-w-sm" },
} satisfies Meta<typeof CountryPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("combobox", { name: "Country" });
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await expectFocusRing(canvasElement.querySelector('[data-slot="combobox-control"]') as Element);

    // An alias finds the country; Enter chooses it and the input shows its name.
    await userEvent.type(input, "usa");
    const listbox = await screen.findByRole("listbox");
    await waitFor(() => expect(within(listbox).getAllByRole("option")).toHaveLength(1));
    await expect(within(listbox).getByRole("option", { name: "United States" })).toBeVisible();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    await expect(input).toHaveValue("United States");
  },
};

export const SearchByCode: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("combobox", { name: "Country" });
    await userEvent.type(input, "DEU");
    const listbox = await screen.findByRole("listbox");
    await waitFor(() => expect(within(listbox).getByRole("option", { name: "Germany" })).toBeVisible());
  },
};

export const WithSuggested: Story = {
  args: { priorityCountries: ["GB", "IE", "US"], defaultSelectedKey: "IE" },
};

export const LimitedList: Story = {
  args: {
    label: "Country of incorporation",
    description: "We currently onboard companies from these countries.",
    countries: ["GB", "IE", "FR", "DE", "NL", "ES"],
  },
};

export const Invalid: Story = { args: { isRequired: true, isInvalid: true, errorMessage: "Choose a country." } };
export const Disabled: Story = { args: { isDisabled: true, defaultSelectedKey: "GB" } };
