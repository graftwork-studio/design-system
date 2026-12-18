"use client";

import { CheckIcon, ChevronDownIcon } from "lucide-react";
import type * as React from "react";
import {
  Button as ButtonPrimitive,
  ComboBox as ComboBoxPrimitive,
  type ComboBoxProps as ComboBoxPrimitiveProps,
  composeRenderProps,
  Group,
  Input as InputPrimitive,
  ListBox,
  ListBoxItem,
  type ListBoxItemProps,
  Popover,
} from "react-aria-components";
import { cn } from "../lib/utils.js";
import { FieldDescription, FieldErrorText, FieldLabel, fieldControl } from "./field.js";

/*
 * Adapted from shadcn/ui (aria-nova). Copyright (c) 2023 shadcn. MIT licence.
 *
 * Figma contract: Combobox { label; description; placeholder; errorMessage; startAddon; isInvalid; isDisabled; isRequired }
 *                 ComboboxItem { label }
 *
 * A Select you can type into to filter. Use Select when there are only a few options.
 */

export type ComboboxProps<T extends object> = Omit<ComboBoxPrimitiveProps<T>, "className" | "style" | "children"> & {
  /** Visible label. Required. */
  label: string;
  description?: string;
  errorMessage?: string;
  placeholder?: string;
  /** Decorative content before the input, such as an icon. Hidden from assistive technology. */
  startAddon?: React.ReactNode;
  /** Shown in the list when nothing matches what was typed. Defaults to "No results". */
  emptyMessage?: string;
  className?: string;
  /** ComboboxItem elements, or a render function when `items` is given. */
  children: React.ReactNode | ((item: T) => React.ReactNode);
};

export function Combobox<T extends object>({
  label,
  description,
  errorMessage,
  placeholder,
  startAddon,
  emptyMessage = "No results",
  className,
  children,
  ...props
}: ComboboxProps<T>) {
  return (
    <ComboBoxPrimitive data-slot="combobox" className={cn("group/combobox flex flex-col gap-2", className)} {...props}>
      <FieldLabel>
        {label}
        {props.isRequired ? <span className="text-text-secondary"> (required)</span> : null}
      </FieldLabel>
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      <Group
        data-slot="combobox-control"
        isDisabled={props.isDisabled}
        className={cn(
          fieldControl,
          "focus-ring-within flex items-center gap-1 pe-0 py-0",
          "group-data-invalid/combobox:border-2 group-data-invalid/combobox:border-border-input-invalid",
          "group-data-disabled/combobox:cursor-not-allowed group-data-disabled/combobox:opacity-50",
        )}
      >
        {startAddon ? (
          <span data-slot="combobox-addon" aria-hidden className="me-1 flex shrink-0 items-center empty:hidden">
            {startAddon}
          </span>
        ) : null}
        <InputPrimitive
          data-slot="combobox-input"
          placeholder={placeholder}
          // eslint-disable-next-line graftwork/no-outline-removal -- the wrapping Group draws the ring (focus-ring-within).
          className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-text-placeholder disabled:cursor-not-allowed"
        />
        <ButtonPrimitive
          data-slot="combobox-trigger"
          className="focus-ring hit-area me-1 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-action-ghost-bg-hover data-disabled:cursor-not-allowed"
        >
          <ChevronDownIcon aria-hidden className="size-4 text-icon-default" />
        </ButtonPrimitive>
      </Group>
      <FieldErrorText>{errorMessage}</FieldErrorText>
      <Popover
        data-slot="combobox-popover"
        offset={4}
        className={cn(
          "w-(--trigger-width) min-w-36 overflow-auto rounded-xl border border-border-default bg-surface-overlay shadow-md",
          "transition-opacity duration-(--gw-motion-duration-fade) data-entering:opacity-0 data-exiting:opacity-0",
        )}
      >
        <ListBox
          data-slot="combobox-list"
          renderEmptyState={() => <p className="px-3 py-2 text-sm text-text-secondary">{emptyMessage}</p>}
          className="focus-ring max-h-72 p-1"
        >
          {children}
        </ListBox>
      </Popover>
    </ComboBoxPrimitive>
  );
}

export type ComboboxItemProps = Omit<ListBoxItemProps, "className" | "style"> & { className?: string };

export function ComboboxItem({ className, children, ...props }: ComboboxItemProps) {
  return (
    <ListBoxItem
      data-slot="combobox-item"
      textValue={typeof children === "string" ? children : props.textValue}
      className={cn(
        "flex cursor-pointer items-center justify-between gap-1.5 rounded-md py-1 ps-1.5 pe-2 text-body text-text-default outline-none",
        "data-focused:bg-action-ghost-bg-hover data-focus-visible:outline-2 data-focus-visible:outline-solid data-focus-visible:-outline-offset-2 data-focus-visible:outline-focus-ring",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {composeRenderProps(children, (content, { isSelected }) => (
        <>
          <span className="truncate">{content}</span>
          {isSelected ? <CheckIcon aria-hidden className="size-4 shrink-0 text-icon-brand" /> : null}
        </>
      ))}
    </ListBoxItem>
  );
}
