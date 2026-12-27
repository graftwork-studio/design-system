"use client";

import {
  type ColumnDef,
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  type FilterFn,
  filterFn_includesString,
  type RowData,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon, GripVerticalIcon, ListFilterIcon, SearchIcon, Settings2Icon } from "lucide-react";
import * as React from "react";
import { DropIndicator, type Key, type Selection, type SortDescriptor, useDragAndDrop } from "react-aria-components";
import { cn } from "../lib/utils.js";
import { Badge } from "./badge.js";
import { Button } from "./button.js";
import { Checkbox } from "./checkbox.js";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem } from "./dropdown-menu.js";
import { InputGroup } from "./input-group.js";
import { Pagination } from "./pagination.js";
import { Table, TableBody, TableCell, TableColumn, type TableColumnWidth, type TableDensity, TableGroupRow, TableHeader, TableRow, type TableRowTone, useRootFontSize } from "./table.js";

/*
 * Adapted from shadcn/ui's data table guide. Copyright (c) 2023 shadcn. MIT licence.
 *
 * Figma contract: see the naming contract in apps/docs/src/introduction.mdx.
 *
 * TanStack Table handles filtering, sorting and paging. React Aria handles the
 * keyboard grid, selection and row reordering (drag and drop, with keyboard
 * reordering and screen reader announcements). Columns are TanStack column
 * definitions.
 */

const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
});

export type DataTableFeatures = typeof features;

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- each column has its own value type.
export type DataTableColumn<T extends RowData> = ColumnDef<DataTableFeatures, T, any> & {
  /** Fixes the column's width. See TableColumn's `width`. */
  width?: TableColumnWidth;
  /** Keeps the column in view, at the start of the table, while the others scroll sideways. On a phone it scrolls with them. */
  isPinned?: boolean;
  /** Hides the column to begin with. People can show it from the Columns menu. */
  isHiddenByDefault?: boolean;
  /**
   * Adds a menu above the table for picking which values to show. Pass the
   * values in the order to list them, or true to list the values in `data` alphabetically.
   */
  filter?: boolean | string[];
};

export type DataTableProps<T extends RowData> = {
  /** Names the table for screen readers. Required. */
  "aria-label": string;
  columns: DataTableColumn<T>[];
  data: T[];
  /** A stable, unique id for each row. */
  getRowId: (row: T) => string;
  /** The column the search box filters. Leave out to hide the search box. */
  filterColumn?: string;
  /** Visible label for the search box. Defaults to "Filter". */
  filterLabel?: string;
  /** Rows per page. Defaults to 10. */
  pageSize?: number;
  /** Multiple adds a checkbox to each row. Defaults to none. */
  selectionMode?: "none" | "multiple";
  /** Called with the selected row ids. */
  onSelectionChange?: (ids: string[]) => void;
  /** Show the menu for hiding columns. Defaults to true. */
  showColumnToggle?: boolean;
  /**
   * Turns on row reordering: adds a drag handle to each row. Called with every
   * row id in `data`, in the new order. Columns can't be sorted while this is
   * set, because a sorted table has no order of its own.
   */
  onReorder?: (ids: string[]) => void;
  /**
   * Puts rows under group headings, such as "Overdue" and "Due today". Returns
   * the heading for a row. Groups keep the order they first appear in `data`, and
   * sorting works inside each group. Ignored while `onReorder` is set.
   */
  groupBy?: (row: T) => string;
  /** Makes each group heading a button that opens and closes its group. Needs `groupBy`. */
  isGroupCollapsible?: boolean;
  /** Lets people change column widths. Give each column a `width` to start from. */
  isResizable?: boolean;
  /** Fills a row with a status colour. Say the same thing in a cell too, because colour is never the only cue. */
  getRowTone?: (row: T) => TableRowTone | undefined;
  /** @deprecated Every table has the same row size, so this does nothing. It will be removed in the next major version. */
  density?: TableDensity;
  /** Shown when no rows match. Defaults to "No results". */
  emptyMessage?: string;
  className?: string;
};

function columnLabel(header: unknown, id: string) {
  return typeof header === "string" ? header : id;
}

/** Moves `keys` before or after `target`, keeping their order from `ids`. */
export function reorderIds(ids: string[], keys: Set<Key>, target: Key, position: "before" | "after" | "on") {
  const moving = ids.filter((id) => keys.has(id));
  const rest = ids.filter((id) => !keys.has(id));
  const index = rest.indexOf(String(target));
  if (index === -1) return ids;
  rest.splice(position === "after" ? index + 1 : index, 0, ...moving);
  return rest;
}

function cellText(value: unknown, fallback: string) {
  return typeof value === "string" || typeof value === "number" ? String(value) : fallback;
}

type Group<R> = { name: string; rows: R[] };

/** Gathers rows under their group, keeping each group's own row order. Leaves out empty groups. */
export function groupRows<T, R extends { original: T }>(rows: R[], data: T[], groupOf: (row: T) => string): Group<R>[] {
  const byGroup = new Map<string, R[]>(data.map((row) => [groupOf(row), []]));
  for (const row of rows) byGroup.get(groupOf(row.original))?.push(row);
  return [...byGroup].filter(([, members]) => members.length > 0).map(([name, members]) => ({ name, rows: members }));
}

/**
 * The part of each group that shows on one page. A group that spans two pages
 * repeats its heading on the second. A closed group takes no rows from the page,
 * and its heading shows where its rows would have started.
 */
export function pageGroups<R>(groups: Group<R>[], closed: ReadonlySet<string>, start: number, pageSize: number) {
  const end = start + pageSize;
  const total = groups.reduce((sum, group) => sum + (closed.has(group.name) ? 0 : group.rows.length), 0);
  let offset = 0;
  return groups.flatMap((group) => {
    const first = offset;
    const summary = { name: group.name, size: group.rows.length };
    if (closed.has(group.name)) {
      const isOnPage = first >= start && (first < end || total <= end);
      return isOnPage ? [{ ...summary, rows: [] }] : [];
    }
    offset += group.rows.length;
    const rows = group.rows.slice(Math.max(start - first, 0), Math.max(end - first, 0));
    return rows.length > 0 ? [{ ...summary, rows }] : [];
  });
}

/** Passes rows whose value is one of the chosen ones. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- works for any row.
const isOneOf: FilterFn<DataTableFeatures, any> = (row, columnId, chosen: string[]) => chosen.includes(String(row.getValue(columnId)));

/** Measures the pinned columns, so each one stops beside the last, whatever sets their widths. */
function usePinnedColumns() {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const measureRef = React.useCallback((column: HTMLElement | null) => {
    if (!column) return;
    const observer = new ResizeObserver(() => {
      const root = rootRef.current;
      if (!root) return;
      let offset = 0;
      for (const pinned of root.querySelectorAll<HTMLElement>("[data-slot=table-column][data-pinned]")) {
        root.style.setProperty(`--table-pinned-${pinned.dataset.pinned}`, `${offset}px`);
        offset += pinned.getBoundingClientRect().width;
      }
      root.style.setProperty("--table-pinned-width", `${offset}px`);
    });
    observer.observe(column);
    return () => observer.disconnect();
  }, []);
  return { rootRef, measureRef };
}

type SteadyColumns = { key: string; minimums: number[]; settled?: { widths: TableColumnWidth[]; containerWidth: number } };

/**
 * Stops columns moving when sorting, paging or filtering changes the rows. The
 * browser sizes the columns to the first rows, then they keep those widths. They
 * are sized again when the table's own width or its columns change, or when a new
 * value can't fit its column by wrapping.
 *
 * `key` names the columns on show. Leave it out when something else sets their widths.
 */
function useSteadyColumns(rootRef: React.RefObject<HTMLDivElement | null>, key: string | undefined) {
  const [stored, setStored] = React.useState<SteadyColumns>();
  const steady = stored?.key === key ? stored : undefined;

  React.useEffect(() => {
    const container = rootRef.current?.querySelector<HTMLElement>("[data-slot=table-container]");
    if (key === undefined || !container) return;
    const minimums = steady?.minimums ?? [];
    const settled = steady?.settled;
    const columns = () => [...container.querySelectorAll<HTMLElement>("[data-slot=table-column]")];

    const settle = () => {
      const hasRows = container.querySelector("[data-slot=table-row]") !== null;
      if (container.clientWidth === 0 || !hasRows || document.fonts.status !== "loaded") return;
      // In rem, so the columns still grow with the reader's text size.
      const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
      const widths = columns().map((column): TableColumnWidth => `${column.getBoundingClientRect().width / rem}rem`);
      setStored({ key, minimums, settled: { widths, containerWidth: container.clientWidth } });
    };

    if (!settled) {
      const observer = new ResizeObserver(settle);
      observer.observe(container);
      document.fonts.addEventListener("loadingdone", settle);
      return () => {
        observer.disconnect();
        document.fonts.removeEventListener("loadingdone", settle);
      };
    }

    const resize = new ResizeObserver(() => {
      if (container.clientWidth !== settled.containerWidth) setStored({ key, minimums });
    });
    resize.observe(container);
    const content = new MutationObserver(() => {
      const needed = [...minimums];
      let isTooNarrow = false;
      for (const row of container.querySelectorAll("[data-slot=table-row]")) {
        for (const [index, cell] of [...row.children].entries()) {
          if (cell.scrollWidth <= cell.clientWidth + 1) continue;
          isTooNarrow = true;
          needed[index] = Math.max(needed[index] ?? 0, cell.scrollWidth);
        }
      }
      if (isTooNarrow) setStored({ key, minimums: needed });
    });
    content.observe(container, { childList: true, characterData: true, subtree: true });
    return () => {
      resize.disconnect();
      content.disconnect();
    };
  }, [rootRef, key, steady]);

  return (index: number) => ({
    width: steady?.settled?.widths[index],
    style: steady?.settled ? undefined : { minWidth: steady?.minimums[index] },
  });
}

const pinnedEdge =
  "sm:group-data-scrolled/table:data-pinned-edge:after:pointer-events-none sm:group-data-scrolled/table:data-pinned-edge:after:absolute sm:group-data-scrolled/table:data-pinned-edge:after:inset-y-0 sm:group-data-scrolled/table:data-pinned-edge:after:end-0 sm:group-data-scrolled/table:data-pinned-edge:after:border-e sm:group-data-scrolled/table:data-pinned-edge:after:border-border-default";

export function DataTable<T extends RowData>({
  "aria-label": ariaLabel,
  columns,
  data,
  getRowId,
  filterColumn,
  filterLabel = "Filter",
  pageSize = 10,
  selectionMode = "none",
  onSelectionChange,
  showColumnToggle = true,
  onReorder,
  groupBy,
  isGroupCollapsible = false,
  isResizable = false,
  getRowTone,
  emptyMessage = "No results",
  className,
}: DataTableProps<T>) {
  const [selected, setSelected] = React.useState<Set<Key>>(new Set());
  const [closedGroups, setClosedGroups] = React.useState<ReadonlySet<string>>(new Set());
  const { rootRef, measureRef } = usePinnedColumns();
  const rootFontSize = useRootFontSize();
  const orderedColumns = React.useMemo(
    () =>
      [...columns.filter((column) => column.isPinned), ...columns.filter((column) => !column.isPinned)].map(
        (column): DataTableColumn<T> => (column.filter ? { ...column, filterFn: isOneOf } : column),
      ),
    [columns],
  );

  const table = useTable({
    features,
    data,
    columns: orderedColumns,
    getRowId,
    autoResetPageIndex: false,
    initialState: {
      pagination: { pageIndex: 0, pageSize },
      columnVisibility: Object.fromEntries(
        columns.filter((column) => column.isHiddenByDefault).map((column) => [column.id ?? String((column as { accessorKey?: unknown }).accessorKey), false]),
      ),
    },
  });
  const { sorting, columnFilters, columnVisibility, pagination } = table.state;

  const filter = filterColumn ? table.getColumn(filterColumn) : undefined;
  const headers = table.getHeaderGroups()[0]?.headers ?? [];
  const groupOf = groupBy && !onReorder ? groupBy : undefined;
  const groups = groupOf ? groupRows(table.getPrePaginatedRowModel().rows, data, groupOf) : undefined;
  const filteredCount = table.getFilteredRowModel().rows.length;
  const openCount = groups ? groups.reduce((sum, group) => sum + (closedGroups.has(group.name) ? 0 : group.rows.length), 0) : filteredCount;
  const pageCount = Math.max(1, Math.ceil(openCount / pagination.pageSize));
  const page = Math.min(pagination.pageIndex + 1, pageCount);
  const pagedGroups = groups ? pageGroups(groups, closedGroups, (page - 1) * pagination.pageSize, pagination.pageSize) : undefined;

  const filterMenus = table.getAllLeafColumns().flatMap((column) => {
    const options = (column.columnDef as DataTableColumn<T>).filter;
    if (!options) return [];
    const values = Array.isArray(options)
      ? options
      : [...new Set(table.getCoreRowModel().rows.map((row) => String(row.getValue(column.id))))].sort((a, b) =>
          a.localeCompare(b, undefined, { numeric: true }),
        );
    return [{ column, label: columnLabel(column.columnDef.header, column.id), values, chosen: (column.getFilterValue() as string[] | undefined) ?? [] }];
  });
  const isFiltered = filterMenus.some((menu) => menu.chosen.length > 0);

  // The drag handle and checkbox stay in view with the pinned columns, so a row can always be picked.
  const leading = (onReorder ? 1 : 0) + (selectionMode === "multiple" ? 1 : 0);
  const pinnedHeaders = headers.filter((header) => (header.column.columnDef as DataTableColumn<T>).isPinned).length;
  const pinnedCount = pinnedHeaders > 0 ? leading + pinnedHeaders : 0;
  const pin = (index: number) =>
    index < pinnedCount
      ? {
          "data-pinned": index,
          "data-pinned-edge": index === pinnedCount - 1 ? "" : undefined,
          style: { "--table-pin-start": `var(--table-pinned-${index})` } as React.CSSProperties,
        }
      : undefined;
  const pinColumn = (index: number) => (index < pinnedCount ? { ...pin(index), ref: measureRef } : undefined);
  const pinnedColumnClass = pinnedCount > 0 ? cn("sm:data-pinned:sticky sm:data-pinned:start-(--table-pin-start) sm:data-pinned:z-1 data-pinned:bg-surface-subtle", pinnedEdge) : undefined;
  const pinnedCellClass = pinnedCount > 0 ? pinnedEdge : undefined;
  const hasOwnWidths = isResizable || headers.some((header) => (header.column.columnDef as DataTableColumn<T>).width);
  const steadyColumn = useSteadyColumns(
    rootRef,
    hasOwnWidths ? undefined : [Boolean(onReorder), selectionMode, ...headers.map((header) => header.column.id)].join(" "),
  );
  /** The width and pinning of the column at a position, counting the drag handle and checkbox. */
  const columnLayout = (index: number) => {
    const { width, style } = steadyColumn(index);
    const pinned = pinColumn(index);
    return { ...(width ? { width } : undefined), ...pinned, style: { ...style, ...pinned?.style } };
  };
  const hideable = table.getAllLeafColumns().filter((column) => column.getCanHide());
  const sortDescriptor: SortDescriptor | undefined = sorting[0]
    ? { column: sorting[0].id, direction: sorting[0].desc ? "descending" : "ascending" }
    : undefined;

  const reorderable = Boolean(onReorder);
  const rowText = (id: Key) => {
    const row = table.getRowModel().rowsById[String(id)];
    return row ? cellText(row.getVisibleCells()[0]?.getValue(), row.id) : String(id);
  };
  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ "text/plain": rowText(key) })),
    onReorder: (event) => {
      onReorder?.(reorderIds(data.map(getRowId), event.keys, event.target.key, event.target.dropPosition));
    },
    renderDropIndicator: (target) => (
      <DropIndicator
        target={target}
        className="relative z-1 data-drop-target:outline-2 data-drop-target:outline-solid data-drop-target:outline-focus-ring"
      />
    ),
  });

  const updateSelection = (keys: Selection) => {
    const next = keys === "all" ? new Set<Key>(table.getFilteredRowModel().rows.map((row) => row.id)) : new Set<Key>(keys);
    setSelected(next);
    onSelectionChange?.([...next].map(String));
  };

  const renderRow = (row: ReturnType<typeof table.getRowModel>["rows"][number]) => (
    <TableRow key={row.id} id={row.id} tone={getRowTone?.(row.original)} textValue={reorderable ? rowText(row.id) : undefined}>
      {reorderable ? (
        <TableCell {...pin(0)} className={pinnedCellClass}>
          <Button slot="drag" variant="ghost" size="sm" className="size-7 cursor-grab px-0 text-icon-default">
            <GripVerticalIcon aria-hidden />
          </Button>
        </TableCell>
      ) : null}
      {selectionMode === "multiple" ? (
        <TableCell {...pin(leading - 1)} className={pinnedCellClass}>
          <Checkbox slot="selection">{null}</Checkbox>
        </TableCell>
      ) : null}
      {row.getVisibleCells().map((cell, index) => (
        <TableCell key={cell.id} {...pin(leading + index)} className={pinnedCellClass}>
          <table.FlexRender cell={cell} />
        </TableCell>
      ))}
    </TableRow>
  );

  return (
    <div ref={rootRef} data-slot="data-table" className={cn("flex min-w-0 flex-col gap-3", className)}>
      {filter || filterMenus.length > 0 || showColumnToggle ? (
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="flex min-w-0 grow flex-wrap items-end gap-2">
            {filter ? (
              <InputGroup
                label={filterLabel}
                startAddon={<SearchIcon aria-hidden />}
                value={String(columnFilters.find((entry) => entry.id === filterColumn)?.value ?? "")}
                onChange={(value) => {
                  filter.setFilterValue(value);
                  table.setPageIndex(0);
                }}
                className="w-full max-w-xs"
              />
            ) : null}
            {filterMenus.map(({ column, label, values, chosen }) => (
              <DropdownMenu key={column.id}>
                <Button variant="secondary">
                  <ListFilterIcon aria-hidden />
                  {label}
                  {chosen.length > 0 ? (
                    <Badge variant="info">
                      {chosen.length}
                      <span className="sr-only"> chosen</span>
                    </Badge>
                  ) : null}
                </Button>
                <DropdownMenuContent
                  aria-label={`Filter by ${label}`}
                  placement="bottom start"
                  selectionMode="multiple"
                  selectedKeys={chosen}
                  onSelectionChange={(keys) => {
                    const next = keys === "all" ? values : values.filter((value) => keys.has(value));
                    column.setFilterValue(next.length > 0 ? next : undefined);
                    table.setPageIndex(0);
                  }}
                >
                  {values.map((value) => (
                    <DropdownMenuItem key={value} id={value}>
                      {value}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
            {isFiltered ? (
              <Button
                variant="ghost"
                onPress={() => {
                  for (const { column } of filterMenus) column.setFilterValue(undefined);
                  table.setPageIndex(0);
                }}
              >
                Clear filters
              </Button>
            ) : null}
          </div>
          {showColumnToggle && hideable.length > 0 ? (
            <DropdownMenu>
              <Button variant="secondary">
                <Settings2Icon aria-hidden />
                Columns
              </Button>
              <DropdownMenuContent
                aria-label="Show or hide columns"
                placement="bottom end"
                selectionMode="multiple"
                selectedKeys={hideable.filter((column) => columnVisibility[column.id] !== false).map((column) => column.id)}
                onSelectionChange={(keys) =>
                  table.setColumnVisibility(Object.fromEntries(hideable.map((column) => [column.id, keys === "all" || keys.has(column.id)])))
                }
              >
                {hideable.map((column) => (
                  <DropdownMenuItem key={column.id} id={column.id}>
                    {columnLabel(column.columnDef.header, column.id)}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
        </div>
      ) : null}
      <Table
        aria-label={ariaLabel}
        isResizable={isResizable}
        sortDescriptor={sortDescriptor}
        onSortChange={(descriptor) => {
          table.setSorting([{ id: String(descriptor.column), desc: descriptor.direction === "descending" }]);
          table.setPageIndex(0);
        }}
        selectionMode={selectionMode}
        selectionBehavior="toggle"
        selectedKeys={selected}
        onSelectionChange={updateSelection}
        dragAndDropHooks={reorderable ? dragAndDropHooks : undefined}
        // Settled widths came from the content, so words shouldn't break to fit them.
        className={hasOwnWidths ? undefined : "has-data-column-width:wrap-normal has-data-column-width:[&_th]:whitespace-nowrap"}
      >
        <TableHeader>
          {reorderable ? (
            <TableColumn
              id="__drag"
              {...(isResizable ? { width: 2.75 * rootFontSize, minWidth: 2.75 * rootFontSize, allowsResizing: false } : undefined)}
              {...columnLayout(0)}
              className={cn("w-11", pinnedColumnClass)}
            >
              <span className="sr-only">Reorder</span>
            </TableColumn>
          ) : null}
          {selectionMode === "multiple" ? (
            <TableColumn
              id="__select"
              {...(isResizable ? { width: 2 * rootFontSize, minWidth: 2 * rootFontSize, allowsResizing: false } : undefined)}
              {...columnLayout(leading - 1)}
              className={cn("w-8", pinnedColumnClass)}
            >
              <Checkbox slot="selection">{null}</Checkbox>
            </TableColumn>
          ) : null}
          {headers.map((header, index) => {
            const canSort = header.column.getCanSort() && !reorderable;
            const { width } = header.column.columnDef as DataTableColumn<T>;
            // The last column fills any space left over, so the rows always reach the end of the table.
            const fill =
              isResizable && index === headers.length - 1
                ? { defaultWidth: "1fr" as const, minWidth: (width?.endsWith("rem") ? Number.parseFloat(width) : 8) * rootFontSize }
                : undefined;
            return (
              <TableColumn
                key={header.id}
                id={header.column.id}
                isRowHeader={index === 0}
                {...(width ? { width } : undefined)}
                {...fill}
                {...columnLayout(leading + index)}
                allowsSorting={canSort}
                className={cn(pinnedColumnClass, canSort && "cursor-pointer hover:bg-action-ghost-bg-hover")}
              >
                {({ sortDirection }) => (
                  <span className="inline-flex items-center gap-1">
                    <table.FlexRender header={header} />
                    {canSort ? (
                      sortDirection === "ascending" ? (
                        <ArrowUpIcon aria-hidden className="size-3.5 text-icon-default" />
                      ) : sortDirection === "descending" ? (
                        <ArrowDownIcon aria-hidden className="size-3.5 text-icon-default" />
                      ) : (
                        <ChevronsUpDownIcon aria-hidden className="size-3.5 text-icon-default" />
                      )
                    ) : null}
                  </span>
                )}
              </TableColumn>
            );
          })}
        </TableHeader>
        <TableBody renderEmptyState={() => <p className="rounded-lg bg-surface-default p-6 text-center text-sm text-text-secondary">{emptyMessage}</p>}>
          {pagedGroups
            ? pagedGroups.flatMap(({ name, size, rows }) => [
                <TableGroupRow
                  key={`__group-${name}`}
                  id={`__group-${name}`}
                  colSpan={headers.length + leading}
                  textValue={name}
                  {...(isGroupCollapsible
                    ? {
                        isExpanded: !closedGroups.has(name),
                        onExpandedChange: (isExpanded: boolean) =>
                          setClosedGroups((closed) => new Set(isExpanded ? [...closed].filter((group) => group !== name) : [...closed, name])),
                      }
                    : undefined)}
                >
                  {name}{" "}
                  <span className="font-regular text-text-secondary">
                    {size}
                    <span className="sr-only">{size === 1 ? " row" : " rows"}</span>
                  </span>
                </TableGroupRow>,
                ...rows.map(renderRow),
              ])
            : table.getRowModel().rows.map(renderRow)}
        </TableBody>
      </Table>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p aria-live="polite" className="text-sm text-text-secondary">
          {isFiltered && selectionMode === "multiple" ? `${filteredCount} ${filteredCount === 1 ? "row" : "rows"}, ` : null}
          {selectionMode === "multiple" ? `${selected.size} of ${data.length} selected` : `${filteredCount} ${filteredCount === 1 ? "row" : "rows"}`}
        </p>
        {pageCount > 1 ? (
          <Pagination
            aria-label={`${ariaLabel} pages`}
            page={page}
            pageCount={pageCount}
            onPageChange={(next) => table.setPageIndex(next - 1)}
          />
        ) : null}
      </div>
    </div>
  );
}
