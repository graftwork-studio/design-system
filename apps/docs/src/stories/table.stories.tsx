import { Badge, Table, TableBody, TableCell, TableColumn, TableGroupRow, TableHeader, TableRow } from "@graftwork/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { expectFocusRing } from "./test-helpers.js";

const rows = [
  { id: "1", name: "Atlas", owner: "Priya Shah", status: "Live", updated: "18 Nov 2026" },
  { id: "2", name: "Beacon", owner: "Tom Okafor", status: "Draft", updated: "12 Nov 2026" },
  { id: "3", name: "Cobalt", owner: "Lena Fischer", status: "Live", updated: "3 Nov 2026" },
  { id: "4", name: "Delta", owner: "Sam Rivera", status: "Archived", updated: "28 Oct 2026" },
];

const meta = {
  title: "Components/Table",
  component: Table,
  args: { "aria-label": "Projects", density: "comfortable" },
  argTypes: { density: { control: "inline-radio", options: ["comfortable", "compact"] } },
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableColumn isRowHeader>Project</TableColumn>
        <TableColumn>Owner</TableColumn>
        <TableColumn>Status</TableColumn>
        <TableColumn>Updated</TableColumn>
      </TableHeader>
      <TableBody items={rows}>
        {(row) => (
          <TableRow>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.owner}</TableCell>
            <TableCell>{row.status}</TableCell>
            <TableCell>{row.updated}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  ),
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Comfortable: Story = {
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByRole("grid", { name: "Projects" });
    await expect(within(grid).getAllByRole("row")).toHaveLength(rows.length + 1);
    // Keyboard users move through the grid with the arrow keys.
    // Tab lands on the first data row; the right arrow moves into its first cell.
    await userEvent.tab();
    const row = within(grid).getAllByRole("row")[1] as HTMLElement;
    await expect(row).toHaveFocus();
    await expectFocusRing(row, { inset: true, pseudo: "::after" });
    await userEvent.keyboard("{ArrowRight}");
    const focused = document.activeElement;
    if (!focused) throw new Error("Nothing focused");
    await expect(focused).toHaveTextContent("Atlas");
    await expectFocusRing(focused, { inset: true });
  },
};

export const Compact: Story = { args: { density: "compact" } };

/** Give columns a `width` when tables with the same columns need to line up. Text wraps inside its column. */
export const FixedWidths: Story = {
  name: "Fixed widths",
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableColumn isRowHeader width="40%">
          Project
        </TableColumn>
        <TableColumn width="30%">Owner</TableColumn>
        <TableColumn width="30%">Status</TableColumn>
      </TableHeader>
      <TableBody items={rows}>
        {(row) => (
          <TableRow>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.owner}</TableCell>
            <TableCell>{row.status}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  ),
  play: async ({ canvasElement }) => {
    const grid = within(canvasElement).getByRole("grid", { name: "Projects" });
    const total = grid.getBoundingClientRect().width;
    const shares = within(grid)
      .getAllByRole("columnheader")
      .map((header: HTMLElement) => Math.round((header.getBoundingClientRect().width / total) * 100));
    await expect(shares).toEqual([40, 30, 30]);
  },
};

const queue = [
  { group: "Overdue", items: [{ id: "q1", name: "Atlas", owner: "Priya Shah", due: "22 Dec 2026" }] },
  {
    group: "Due today",
    items: [
      { id: "q2", name: "Beacon", owner: "Tom Okafor", due: "24 Dec 2026" },
      { id: "q3", name: "Cobalt", owner: "Lena Fischer", due: "24 Dec 2026" },
    ],
  },
];

/** Group headings are real rows, so arrow keys and screen readers meet them in order. In a multi-select table they can't be ticked. */
export const Groups: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableColumn isRowHeader>Project</TableColumn>
        <TableColumn>Owner</TableColumn>
        <TableColumn>Due</TableColumn>
      </TableHeader>
      <TableBody>
        {queue.flatMap(({ group, items }) => [
          <TableGroupRow key={group} id={group} colSpan={3}>
            {group}
          </TableGroupRow>,
          ...items.map((item) => (
            <TableRow key={item.id} id={item.id}>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.owner}</TableCell>
              <TableCell>{item.due}</TableCell>
            </TableRow>
          )),
        ])}
      </TableBody>
    </Table>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(document.activeElement).toBe(canvas.getByRole("row", { name: "Overdue" }));
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await expect(document.activeElement).toBe(canvas.getByRole("row", { name: "Due today" }));
  },
};

const tones = [
  { id: "none", tone: undefined, name: "Name", badge: "No change", detail: "Priya Shah" },
  { id: "info", tone: "info", name: "Phone number", badge: "New", detail: "Added on 18 Nov" },
  { id: "success", tone: "success", name: "Address", badge: "Confirmed", detail: "Matches the electoral roll" },
  { id: "warning", tone: "warning", name: "Passport", badge: "Changed", detail: "New number since the last review" },
  { id: "error", tone: "error", name: "Sanctions", badge: "Match found", detail: "Needs a decision" },
] as const;

/** `tone` fills a row with a status colour. A cell always says the same thing in words. Secondary text darkens to stay readable. */
export const Tones: Story = {
  render: (args) => (
    <Table {...args} aria-label="Checks">
      <TableHeader>
        <TableColumn isRowHeader>Check</TableColumn>
        <TableColumn>Result</TableColumn>
        <TableColumn>Detail</TableColumn>
      </TableHeader>
      <TableBody items={tones}>
        {(row) => (
          <TableRow tone={row.tone}>
            <TableCell>{row.name}</TableCell>
            <TableCell>
              <Badge variant="outline">{row.badge}</Badge>
            </TableCell>
            <TableCell className="text-text-secondary">{row.detail}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  ),
};

/** Links in a table keep the text colour around them and are always underlined. */
export const Links: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableColumn isRowHeader>Project</TableColumn>
        <TableColumn>Owner</TableColumn>
        <TableColumn>Updated</TableColumn>
      </TableHeader>
      <TableBody items={rows}>
        {(row) => (
          <TableRow>
            <TableCell>
              <a href={`#${row.id}`}>{row.name}</a>
            </TableCell>
            <TableCell>{row.owner}</TableCell>
            <TableCell>{row.updated}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  ),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Atlas" });
    const style = getComputedStyle(link);
    await expect(style.textDecorationLine).toBe("underline");
    await expect(style.color).toBe(getComputedStyle(link.closest("td") as HTMLElement).color);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await expect(link).toHaveFocus();
    await expectFocusRing(link);
  },
};
