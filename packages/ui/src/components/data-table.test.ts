import { describe, expect, it } from "vitest";
import { groupRows, pageGroups, reorderIds } from "./data-table.js";

const ids = ["a", "b", "c", "d", "e"];

describe("reorderIds", () => {
  it("moves a row before its target", () => {
    expect(reorderIds(ids, new Set(["d"]), "b", "before")).toEqual(["a", "d", "b", "c", "e"]);
  });

  it("moves a row after its target", () => {
    expect(reorderIds(ids, new Set(["a"]), "c", "after")).toEqual(["b", "c", "a", "d", "e"]);
  });

  it("moves several rows together, keeping their order", () => {
    expect(reorderIds(ids, new Set(["e", "b"]), "a", "before")).toEqual(["b", "e", "a", "c", "d"]);
  });

  it("keeps rows hidden by a filter in place", () => {
    // Only a, c and e are visible; c is dropped after e.
    expect(reorderIds(ids, new Set(["c"]), "e", "after")).toEqual(["a", "b", "d", "e", "c"]);
  });

  it("leaves the order alone when the target is unknown", () => {
    expect(reorderIds(ids, new Set(["a"]), "z", "before")).toEqual(ids);
  });
});

describe("groupRows", () => {
  const data = [
    { id: "a", group: "Overdue" },
    { id: "b", group: "Today" },
    { id: "c", group: "Overdue" },
  ];
  const rows = data.map((original) => ({ original }));

  const names = (groups: { name: string; rows: { original: { id: string } }[] }[]) =>
    groups.map((group) => [group.name, ...group.rows.map((row) => row.original.id)]);

  it("orders groups by data, and rows by the order they arrive in", () => {
    const sorted = [...rows].reverse();
    expect(names(groupRows(sorted, data, (row) => row.group))).toEqual([
      ["Overdue", "c", "a"],
      ["Today", "b"],
    ]);
  });

  it("leaves out groups that a filter has emptied", () => {
    expect(names(groupRows(rows.slice(1, 2), data, (row) => row.group))).toEqual([["Today", "b"]]);
  });
});

describe("pageGroups", () => {
  const groups = [
    { name: "Overdue", rows: ["a", "b", "c"] },
    { name: "Today", rows: ["d", "e"] },
    { name: "Later", rows: ["f"] },
  ];
  const page = (closed: string[], start: number) =>
    pageGroups(groups, new Set(closed), start, 2).map((group) => [group.name, group.size, ...group.rows]);

  it("repeats the heading of a group that spans two pages", () => {
    expect([page([], 0), page([], 2), page([], 4)]).toEqual([
      [["Overdue", 3, "a", "b"]],
      [["Overdue", 3, "c"], ["Today", 2, "d"]],
      [["Today", 2, "e"], ["Later", 1, "f"]],
    ]);
  });

  it("gives a closed group's space to the next rows", () => {
    expect(page(["Overdue"], 0)).toEqual([["Overdue", 3], ["Today", 2, "d", "e"]]);
    expect(page(["Overdue"], 2)).toEqual([["Later", 1, "f"]]);
  });

  it("shows every closed group's heading exactly once", () => {
    expect([page(["Today"], 0), page(["Today"], 2)]).toEqual([[["Overdue", 3, "a", "b"]], [["Overdue", 3, "c"], ["Today", 2], ["Later", 1, "f"]]]);
    expect(page(["Overdue", "Today", "Later"], 0)).toEqual([["Overdue", 3], ["Today", 2], ["Later", 1]]);
    // A closed group at the very end belongs to the last page.
    expect([page(["Today", "Later"], 0), page(["Today", "Later"], 2)]).toEqual([[["Overdue", 3, "a", "b"]], [["Overdue", 3, "c"], ["Today", 2], ["Later", 1]]]);
  });
});
