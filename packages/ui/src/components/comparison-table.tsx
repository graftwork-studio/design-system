"use client";

import type * as React from "react";
import { cn } from "../lib/utils.js";
import { Badge } from "./badge.js";
import { Table, TableBody, TableCell, TableColumn, TableHeader, type TableProps, TableRow } from "./table.js";

/*
 * Figma contract: ComparisonTable { density: comfortable | compact }
 *                 ComparisonTableRow { changed }
 *
 * Shows the same details at two points in time. The component owns the column
 * widths, so every comparison lines up with the others on the page and across
 * screens. There is deliberately no prop to change them.
 */

export type ComparisonTableRow = {
  /** What is being compared, such as "Date of birth". Must be unique unless the row has an id. */
  label: string;
  before: React.ReactNode;
  after: React.ReactNode;
  /**
   * Marks the row as changed, with a "Changed" badge beside the later value. You
   * decide what counts, so "1 Jan" and "01/01" needn't be flagged.
   */
  changed?: boolean;
  id?: string;
};

export type ComparisonTableProps = Pick<TableProps, "density"> & {
  /** Heading for the earlier values, such as "Last review, 9 Jan 2024". */
  beforeHeading: string;
  /** Heading for the later values, such as "Now, 11 Jan 2027". */
  afterHeading: string;
  /** Names the first column for screen readers. Defaults to "Detail". */
  labelHeading?: string;
  rows: ComparisonTableRow[];
  className?: string;
} & (
    | { /** Names the table for screen readers. */ "aria-label": string; "aria-labelledby"?: never }
    | { /** The id of a visible heading that names the table. */ "aria-labelledby": string; "aria-label"?: never }
  );

export function ComparisonTable({
  beforeHeading,
  afterHeading,
  labelHeading = "Detail",
  rows,
  className,
  ...props
}: ComparisonTableProps) {
  return (
    // Below the minimum width the table scrolls sideways instead of squeezing its columns.
    <Table className={cn("min-w-md", className)} {...props}>
      <TableHeader>
        <TableColumn isRowHeader width="32%">
          <span className="sr-only">{labelHeading}</span>
        </TableColumn>
        <TableColumn width="34%">{beforeHeading}</TableColumn>
        <TableColumn width="34%">{afterHeading}</TableColumn>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id ?? row.label} id={row.id ?? row.label}>
            <TableCell className="text-text-secondary">{row.label}</TableCell>
            <TableCell>{row.before}</TableCell>
            <TableCell>
              {row.changed ? (
                <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span className="font-medium">{row.after}</span>
                  <Badge variant="warning">Changed</Badge>
                </span>
              ) : (
                row.after
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
