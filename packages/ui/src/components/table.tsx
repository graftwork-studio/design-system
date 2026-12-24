"use client";

import * as React from "react";
import {
  Cell as CellPrimitive,
  type CellProps,
  Column as ColumnPrimitive,
  type ColumnProps,
  type Key,
  Row as RowPrimitive,
  type RowProps,
  Table as TablePrimitive,
  TableBody as TableBodyPrimitive,
  type TableBodyProps,
  TableHeader as TableHeaderPrimitive,
  type TableHeaderProps,
  type TableProps as TablePrimitiveProps,
  useTableOptions,
} from "react-aria-components";
import { cn } from "../lib/utils.js";

/*
 * Adapted from shadcn/ui (aria-nova). Copyright (c) 2023 shadcn. MIT licence.
 *
 * Figma contract: Table { density: comfortable | compact }
 *                 TableHeader, TableColumn, TableBody, TableCell, TableGroupRow
 *                 TableRow { tone: none | info | success | warning | error }
 *
 * Rows sit in rounded blocks on a grey panel, one block per group. Links keep
 * the text colour around them, and stay underlined so colour isn't the only cue.
 *
 * React Aria makes this a keyboard-navigable grid: arrow keys move between
 * cells. The wrapper scrolls horizontally on narrow screens, which WCAG 1.4.10
 * allows for data tables; the page itself never scrolls sideways.
 */

export type TableDensity = "comfortable" | "compact";

/** A share of the table, or a size that follows the reader's text size. */
export type TableColumnWidth = `${number}%` | `${number}rem`;

// Once any column has a width, the browser stops sizing columns to their content.
// Text then wraps inside its column, headings included.
const fixedLayout =
  "has-data-column-width:table-fixed has-data-column-width:wrap-break-word has-data-column-width:[&_th]:whitespace-normal";

const DensityContext = React.createContext<TableDensity>("comfortable");

export type TableProps = Omit<TablePrimitiveProps, "className" | "style"> & {
  /** Row spacing. Compact rows are for dense data grids. Defaults to comfortable. */
  density?: TableDensity;
  className?: string;
};

export function Table({ className, density = "comfortable", ...props }: TableProps) {
  return (
    <DensityContext.Provider value={density}>
      <div data-slot="table-container" className="w-full rounded-xl border border-table-border bg-surface-subtle p-1.5">
        <div className="overflow-x-auto rounded-lg">
          <TablePrimitive
            data-slot="table"
            data-density={density}
            className={cn(
              "w-full border-separate border-spacing-0 text-left text-body text-text-default [--gw-color-text-link:var(--gw-color-text-default)]",
              fixedLayout,
              className,
            )}
            {...props}
          />
        </div>
      </div>
    </DensityContext.Provider>
  );
}

export function TableHeader<T extends object>({ className, ...props }: TableHeaderProps<T>) {
  return (
    <TableHeaderPrimitive
      data-slot="table-header"
      className={cn(className)}
      {...props}
    />
  );
}

function cellPadding(density: TableDensity) {
  return density === "compact" ? "px-2 py-1 text-sm" : "px-2 py-2.5";
}

export type TableColumnProps = Omit<ColumnProps, "className" | "width"> & {
  /**
   * Fixes the column's width, so tables with the same columns line up whatever
   * they contain. Leave it out of every column to size them all to their
   * content. If only some columns have one, the rest share what's left equally.
   * Numbers and `fr` sizes go to React Aria, which uses them for resizable tables.
   */
  width?: TableColumnWidth | ColumnProps["width"];
  className?: string;
};

const isFixedWidth = (width: TableColumnProps["width"]): width is TableColumnWidth =>
  typeof width === "string" && /(%|rem)$/.test(width);

export function TableColumn({ className, style, width, ...props }: TableColumnProps) {
  const fixed = isFixedWidth(width) ? width : undefined;
  return (
    <ColumnPrimitive
      data-slot="table-column"
      data-column-width={fixed}
      width={isFixedWidth(width) ? undefined : width}
      style={fixed ? (values) => ({ ...(typeof style === "function" ? style(values) : style), width: fixed }) : style}
      className={cn(
        "px-2 pt-1 pb-2 text-sm font-medium outline-none whitespace-nowrap text-text-secondary",
        "data-focus-visible:outline-2 data-focus-visible:outline-solid data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus-ring",
        className,
      )}
      {...props}
    />
  );
}

export function TableBody<T extends object>({ className, ...props }: TableBodyProps<T>) {
  return <TableBodyPrimitive data-slot="table-body" className={cn(className)} {...props} />;
}

export type TableRowTone = "info" | "success" | "warning" | "error";

// Secondary text and icons are too light on a status background, so rows with one use the default text colour for both.
const toneText = "[--gw-color-icon-default:var(--gw-color-text-default)] [--gw-color-text-secondary:var(--gw-color-text-default)]";

const tones: Record<TableRowTone, string> = {
  info: `[--table-row-bg:var(--gw-color-status-info-bg)] ${toneText}`,
  success: `[--table-row-bg:var(--gw-color-status-success-bg)] ${toneText}`,
  warning: `[--table-row-bg:var(--gw-color-status-warning-bg)] ${toneText}`,
  error: `[--table-row-bg:var(--gw-color-status-error-bg)] ${toneText}`,
};

export type TableRowProps<T extends object> = Omit<RowProps<T>, "className"> & {
  /**
   * Fills the row with a status colour, such as warning for a value that has
   * changed. Colour is never the only cue, so say the same thing in a cell too.
   */
  tone?: TableRowTone;
  className?: string;
};

export function TableRow<T extends object>({ className, tone, ...props }: TableRowProps<T>) {
  return (
    <RowPrimitive
      data-slot="table-row"
      data-tone={tone}
      className={cn(
        "table-block-row",
        tone ? tones[tone] : "hover:[--table-row-bg:var(--gw-color-menu-item-bg-hover)]",
        // The cells' fill would cover an outline on the row itself, so the ring sits above them.
        "outline-none data-focus-visible:after:pointer-events-none data-focus-visible:after:absolute data-focus-visible:after:inset-0 data-focus-visible:after:z-1 data-focus-visible:after:rounded-lg data-focus-visible:after:focus-ring-drawn data-focus-visible:after:-outline-offset-2",
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }: Omit<CellProps, "className"> & { className?: string }) {
  const density = React.useContext(DensityContext);
  return (
    <CellPrimitive
      data-slot="table-cell"
      className={cn(
        "align-middle outline-none",
        "data-focus-visible:outline-2 data-focus-visible:outline-solid data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus-ring",
        cellPadding(density),
        className,
      )}
      {...props}
    />
  );
}

export type TableGroupRowProps = {
  /** A unique id, different from every row's id. */
  id: Key;
  /** The number of columns in the table, including any checkbox column. */
  colSpan: number;
  /** The heading, such as "Due today". */
  children: React.ReactNode;
  /** The heading as plain text. Needed when `children` isn't a string. */
  textValue?: string;
  className?: string;
};

/** A heading for the rows below it. It can't be selected, but arrow keys still reach it so nobody misses it. */
export function TableGroupRow({ id, colSpan, children, textValue, className }: TableGroupRowProps) {
  const { selectionMode } = useTableOptions();
  return (
    <RowPrimitive
      id={id}
      data-slot="table-group-row"
      data-group=""
      textValue={textValue ?? (typeof children === "string" ? children : undefined)}
      isDisabled={selectionMode !== "none"}
      className={cn(
        "outline-none data-focus-visible:outline-2 data-focus-visible:outline-solid data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus-ring",
        className,
      )}
    >
      <TableCell colSpan={colSpan} className="pt-3 pb-2 text-sm font-semibold text-text-default">
        {children}
      </TableCell>
    </RowPrimitive>
  );
}
