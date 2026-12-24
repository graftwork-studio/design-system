import { Card, CardContent, CardHeader, CardTitle, ComparisonTable, type ComparisonTableRow } from "@graftwork/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

const identity: ComparisonTableRow[] = [
  { label: "Document", before: "UK passport", after: "UK passport" },
  { label: "Name", before: "Priya Shah", after: "Priya Shah" },
  { label: "Date of birth", before: "2 Aug 1984", after: "2 Aug 1984" },
  { label: "Expires", before: "14 Mar 2031", after: "14 Mar 2031" },
  { label: "Reported lost or stolen", before: "No", after: "No" },
];

const address: ComparisonTableRow[] = [
  { label: "Address", before: "18 Linden Grove, Leeds", after: "Flat 14, Wellington Mill, 23 Old Waterworks Road, Huddersfield" },
  { label: "Confirmed by", before: "Electoral roll", after: "Electoral roll" },
];

const screening: ComparisonTableRow[] = [
  { label: "Sanctions", before: "No matches", after: "No matches" },
  { label: "Political exposure", before: "No matches", after: "No matches" },
  { label: "News", before: "No matches", after: "No matches" },
];

const meta = {
  title: "Components/ComparisonTable",
  component: ComparisonTable,
  args: {
    "aria-label": "ID documents",
    beforeHeading: "Last review, 9 Jan 2024",
    afterHeading: "Now, 11 Jan 2027",
    rows: identity,
    density: "comfortable",
  },
  argTypes: { density: { control: "inline-radio", options: ["comfortable", "compact"] } },
} satisfies Meta<typeof ComparisonTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByRole("grid", { name: "ID documents" });
    await expect(within(grid).getByRole("columnheader", { name: "Detail" })).toBeInTheDocument();
    await expect(within(grid).getByRole("rowheader", { name: "Expires" })).toBeVisible();
  },
};

export const Compact: Story = { args: { density: "compact" } };

/** The columns line up on every card, whatever each table contains. Long values wrap. */
export const AcrossCards: Story = {
  name: "Across cards",
  render: ({ beforeHeading, afterHeading }) => (
    <div className="flex max-w-xl flex-col gap-4">
      {[
        { title: "ID documents", rows: identity },
        { title: "Address", rows: address },
        { title: "Screening", rows: screening },
      ].map(({ title, rows }) => (
        <Card key={title}>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <ComparisonTable aria-label={title} beforeHeading={beforeHeading} afterHeading={afterHeading} rows={rows} />
          </CardContent>
        </Card>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const starts = within(canvasElement)
      .getAllByRole("grid")
      .map((grid) => within(grid).getAllByRole("columnheader").map((header: HTMLElement) => Math.round(header.getBoundingClientRect().left)));
    await expect(starts).toHaveLength(3);
    await expect(starts[1]).toEqual(starts[0]);
    await expect(starts[2]).toEqual(starts[0]);
  },
};

/** `changed` adds a "Changed" badge beside the later value, so it never relies on colour. */
export const Changed: Story = {
  args: {
    rows: identity.map((row) =>
      row.label === "Expires" ? { ...row, before: "14 Mar 2026", after: "2 Feb 2036", changed: true } : row,
    ),
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("row", { name: /Expires/ })).toHaveTextContent("Changed");
    await expect(within(canvasElement).getAllByText("Changed")).toHaveLength(1);
  },
};
