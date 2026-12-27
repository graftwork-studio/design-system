"use client";

import { ChevronRightIcon } from "lucide-react";
import * as React from "react";
import {
  Button as ButtonPrimitive,
  Cell as CellPrimitive,
  type CellProps,
  Column as ColumnPrimitive,
  type ColumnProps,
  ColumnResizer,
  composeRenderProps,
  type Key,
  ResizableTableContainer,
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
 * Figma contract: Table, TableHeader, TableColumn, TableBody, TableCell, TableGroupRow
 *                 TableRow { tone: none | info | success | warning | error }
 *
 * Rows sit in rounded blocks on a grey panel, one block per group, with the
 * group's heading at the top on a lighter grey. Links keep the text colour
 * around them, and stay underlined so colour isn't the only cue.
 *
 * React Aria makes this a keyboard-navigable grid: arrow keys move between
 * cells. The wrapper scrolls horizontally on narrow screens, which WCAG 1.4.10
 * allows for data tables; the page itself never scrolls sideways.
 */

/** @deprecated Every table has the same row size. This will be removed in the next major version. */
export type TableDensity = "comfortable" | "compact";

/** A share of the table, or a size that follows the reader's text size. */
export type TableColumnWidth = `${number}%` | `${number}rem`;

// Once any column has a width, the browser stops sizing columns to their content.
// Text then wraps inside its column, headings included.
const fixedLayout =
  "has-data-column-width:table-fixed has-data-column-width:wrap-break-word has-data-column-width:[&_th]:whitespace-normal";

const ResizableContext = React.createContext(false);

const subscribeToNothing = () => () => {};

/** The size of 1rem in pixels, so widths in rem follow the reader's text size in a resizable table, which works in pixels. */
export function useRootFontSize() {
  return React.useSyncExternalStore(
    subscribeToNothing,
    () => Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
    () => 16,
  );
}

export type TableProps = Omit<TablePrimitiveProps, "className" | "style"> & {
  /** @deprecated Every table has the same row size, so this does nothing. It will be removed in the next major version. */
  density?: TableDensity;
  /** Lets people drag a column's edge to change its width, or focus the edge and use the arrow keys. */
  isResizable?: boolean;
  className?: string;
};

// Marks the table once it has scrolled, so a pinned column shows an edge only when something is behind it.
function markScrolled(event: React.UIEvent<HTMLElement>) {
  event.currentTarget.toggleAttribute("data-scrolled", event.currentTarget.scrollLeft !== 0);
}

export function Table({ className, isResizable = false, ...props }: TableProps) {
  const Scroller = isResizable ? ResizableTableContainer : "div";
  return (
    <ResizableContext.Provider value={isResizable}>
      <div data-slot="table-container" className="w-full rounded-xl border border-table-border bg-surface-subtle p-1.5">
        {/* The scroll padding keeps a focused cell clear of the pinned columns. */}
        <Scroller className="group/table overflow-x-auto rounded-lg sm:scroll-ps-(--table-pinned-width)" onScroll={markScrolled}>
          <TablePrimitive
            data-slot="table"
            className={cn(
              "w-full border-separate border-spacing-0 text-left text-body text-text-default [--gw-color-text-link:var(--gw-color-text-default)]",
              fixedLayout,
              className,
            )}
            {...props}
          />
        </Scroller>
      </div>
    </ResizableContext.Provider>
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

export type TableColumnProps = Omit<ColumnProps, "className" | "width"> & {
  /**
   * Fixes the column's width, so tables with the same columns line up whatever
   * they contain. Leave it out of every column to size them all to their
   * content. If only some columns have one, the rest share what's left equally.
   * Numbers and `fr` sizes go to React Aria, which uses them for resizable tables.
   */
  width?: TableColumnWidth | ColumnProps["width"];
  /** Set to false for a column that should keep its width in a resizable table, such as one of checkboxes. */
  allowsResizing?: boolean;
  className?: string;
  ref?: React.Ref<HTMLTableCellElement>;
};

const columnClass =
  "px-2 pt-1 pb-2 text-sm font-medium outline-none whitespace-nowrap text-text-secondary data-focus-visible:outline-2 data-focus-visible:outline-solid data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus-ring";

const isFixedWidth = (width: TableColumnProps["width"]): width is TableColumnWidth =>
  typeof width === "string" && /(%|rem)$/.test(width);

export function TableColumn({ className, style, width, allowsResizing = true, children, ...props }: TableColumnProps) {
  const isResizable = React.useContext(ResizableContext);
  const rootFontSize = useRootFontSize();
  const fixed = isFixedWidth(width) ? width : undefined;
  if (isResizable) {
    const start = fixed?.endsWith("rem") ? Number.parseFloat(fixed) * rootFontSize : width;
    const size = start === undefined ? undefined : { defaultWidth: start as ColumnProps["defaultWidth"] };
    return (
      <ColumnPrimitive
        data-slot="table-column"
        data-column-width=""
        minWidth={5 * rootFontSize}
        style={style}
        className={cn(columnClass, allowsResizing && "relative pe-6", className)}
        {...size}
        {...props}
      >
        {allowsResizing
          ? composeRenderProps(children, (content) => (
              <>
                {content}
                <ColumnResizer
                  data-slot="table-column-resizer"
                  className="absolute inset-y-0 end-0 w-6 cursor-col-resize touch-none rounded-sm outline-none after:absolute after:inset-y-1.5 after:end-0 after:w-0.5 after:rounded-full after:bg-border-control hover:after:bg-border-strong data-focus-visible:focus-ring-drawn data-focus-visible:-outline-offset-2 data-resizing:after:bg-action-primary-bg"
                />
              </>
            ))
          : children}
      </ColumnPrimitive>
    );
  }
  return (
    <ColumnPrimitive
      data-slot="table-column"
      data-column-width={fixed}
      width={isFixedWidth(width) ? undefined : width}
      style={fixed ? (values) => ({ ...(typeof style === "function" ? style(values) : style), width: fixed }) : style}
      className={cn(columnClass, className)}
      {...props}
    >
      {children}
    </ColumnPrimitive>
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
  return (
    <CellPrimitive
      data-slot="table-cell"
      className={cn(
        "align-middle outline-none",
        "data-focus-visible:outline-2 data-focus-visible:outline-solid data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus-ring",
        "px-2 py-2.5",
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
  /** Whether the group is open. Set it with `onExpandedChange` to make the heading a button that opens and closes the group. */
  isExpanded?: boolean;
  /** Called when someone opens or closes the group. Show or hide the group's rows yourself. */
  onExpandedChange?: (isExpanded: boolean) => void;
  className?: string;
};

/** A heading for the rows below it. It can't be selected, but arrow keys still reach it so nobody misses it. */
export function TableGroupRow({ id, colSpan, children, textValue, isExpanded = true, onExpandedChange, className }: TableGroupRowProps) {
  const { selectionMode } = useTableOptions();
  return (
    <RowPrimitive
      id={id}
      data-slot="table-group-row"
      data-group=""
      textValue={textValue ?? (typeof children === "string" ? children : undefined)}
      // Only selection is off, so arrow keys still reach the heading and its button works.
      isDisabled={selectionMode !== "none"}
      disabledBehavior="selection"
      className={cn(
        // The ring is drawn inside the cell, so it leaves out the gap above the heading.
        "table-group-row outline-none data-focus-visible:*:after:focus-ring-drawn data-focus-visible:*:after:-outline-offset-2",
        className,
      )}
    >
      <TableCell
        colSpan={colSpan}
        className={cn(
          "py-2 text-sm font-semibold text-text-default",
          "data-focus-visible:outline-none after:pointer-events-none after:absolute after:inset-0 after:rounded-lg",
          "data-focus-visible:after:focus-ring-drawn data-focus-visible:after:-outline-offset-2",
        )}
      >
        {/* Stays in view while a wide table scrolls sideways. */}
        <span className="sticky start-2 inline-block">
          {onExpandedChange ? (
            <ButtonPrimitive
              slot={null}
              aria-expanded={isExpanded}
              onPress={() => onExpandedChange(!isExpanded)}
              className="hit-area focus-ring inline-flex cursor-pointer items-center gap-1 rounded-sm"
            >
              <ChevronRightIcon
                aria-hidden
                className={cn("size-4 shrink-0 text-icon-default motion-safe:transition-transform", isExpanded && "rotate-90")}
              />
              <span>{children}</span>
            </ButtonPrimitive>
          ) : (
            children
          )}
        </span>
      </TableCell>
    </RowPrimitive>
  );
}
