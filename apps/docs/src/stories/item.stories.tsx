import { Badge, Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@graftwork/ui";
import { showcaseEntries } from "@graftwork/ui/showcase";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileTextIcon } from "lucide-react";
import * as React from "react";
import { expect, userEvent, within } from "storybook/test";
import { expectFocusRing } from "./test-helpers.js";

const meta = {
  title: "Components/Item",
  component: Item,
  parameters: { controls: { disable: true } },
} as Meta<typeof Item>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <>{showcaseEntries.find((entry) => entry.name === "Item")?.render()}</>,
};

const checks = [
  { id: "id-documents", title: "ID documents", description: "Passport on file, expires 14 March 2031", status: "To confirm" },
  { id: "address", title: "Address", description: "18 Linden Grove, Leeds", status: "To confirm" },
  { id: "screening", title: "Screening", description: "No matches on any list", status: "Confirmed" },
];

function ListBesideDetail() {
  const [currentId, setCurrentId] = React.useState("address");
  const current = checks.find((check) => check.id === currentId);
  return (
    <div className="flex flex-wrap gap-6">
      <nav aria-label="Checks" className="min-w-0 flex-1 basis-64">
        <ItemGroup className="gap-1">
          {checks.map((check) => (
            <Item
              key={check.id}
              href={`#${check.id}`}
              isCurrent={check.id === currentId}
              onClick={() => setCurrentId(check.id)}
            >
              <ItemMedia variant="icon">
                <FileTextIcon aria-hidden />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{check.title}</ItemTitle>
                <ItemDescription>{check.description}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Badge variant="outline">{check.status}</Badge>
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </nav>
      <section aria-labelledby="check-title" className="min-w-0 flex-1 basis-64 rounded-lg border border-border-default p-4">
        <h2 id="check-title" className="text-base font-medium">
          {current?.title}
        </h2>
        <p className="text-text-secondary">{current?.description}</p>
      </section>
    </div>
  );
}

/** Set `isCurrent` on the item whose details are showing. */
export const Current: Story = {
  render: () => <ListBesideDetail />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const address = canvas.getByRole("link", { name: /^Address/ });
    const screening = canvas.getByRole("link", { name: /^Screening/ });
    await expect(address).toHaveAttribute("aria-current", "true");
    await expect(screening).not.toHaveAttribute("aria-current");

    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await expect(screening).toHaveFocus();
    // The test runner can't leave the page.
    screening.addEventListener("click", (event) => event.preventDefault(), { once: true });
    await userEvent.keyboard("{Enter}");
    await expect(screening).toHaveAttribute("aria-current", "true");
    await expect(address).not.toHaveAttribute("aria-current");
    await expect(canvas.getByRole("heading", { name: "Screening" })).toBeInTheDocument();
    await expectFocusRing(screening);
  },
};

export const CurrentVariants: Story = {
  render: () => (
    <ItemGroup>
      {(["default", "outline", "muted"] as const).map((variant) => (
        <Item key={variant} href={`#${variant}`} variant={variant} isCurrent>
          <ItemContent>
            <ItemTitle>Northwind</ItemTitle>
            <ItemDescription>Updated 2 hours ago</ItemDescription>
          </ItemContent>
        </Item>
      ))}
      {(["sm", "xs"] as const).map((size) => (
        <Item key={size} href={`#${size}`} size={size} isCurrent>
          <ItemContent>
            <ItemTitle>Northwind</ItemTitle>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  ),
};
