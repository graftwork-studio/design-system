"use client";

import * as React from "react";
import {
  Dialog as DialogPrimitive,
  type DialogProps as DialogPrimitiveProps,
  DialogTrigger,
  type DialogTriggerProps,
  Heading,
  OverlayArrow,
  Popover as PopoverPrimitive,
  PopoverContext,
  type PopoverProps as PopoverPrimitiveProps,
} from "react-aria-components";
import { cn } from "../lib/utils.js";

/*
 * Adapted from shadcn/ui (aria-nova). Copyright (c) 2023 shadcn. MIT licence.
 *
 * Figma contract: Popover, PopoverContent { placement }, PopoverTitle
 *
 *   <Popover>
 *     <Button variant="secondary">Filters</Button>
 *     <PopoverContent><PopoverTitle>Filters</PopoverTitle>…</PopoverContent>
 *   </Popover>
 *
 * Non-modal: focus moves in, Escape or clicking outside closes it, and focus
 * returns to the trigger. Give it a PopoverTitle or an aria-label.
 */

export function Popover(props: DialogTriggerProps) {
  return <DialogTrigger {...props} />;
}

/**
 * When the pointer moves straight from one preview to another, React Aria skips the fade. Its popover then never
 * finishes closing (react-aria-components 1.23), and an invisible copy that can still take focus comes back later.
 * Always fading avoids that. Wrap the content of a PreviewTrigger in this.
 */
export function AlwaysFade({ children }: { children: React.ReactNode }) {
  const popover = React.useContext(PopoverContext);
  return <PopoverContext.Provider value={{ ...popover, shouldSkipAnimation: false }}>{children}</PopoverContext.Provider>;
}

/** Shared look for floating panels: Popover, DropdownMenu, Select and Combobox lists. */
export const floatingPanel = cn(
  "focus-ring rounded-xl border border-border-overlay bg-surface-overlay text-text-default shadow-md",
  "transition-opacity duration-(--gw-motion-duration-fade) data-entering:opacity-0 data-exiting:opacity-0",
);

export type PopoverContentProps = Omit<PopoverPrimitiveProps, "className" | "style" | "children"> & {
  className?: string;
  /** Accessible name when there's no PopoverTitle. */
  "aria-label"?: string;
  children: DialogPrimitiveProps["children"];
};

export function PopoverContent({ className, children, offset = 8, "aria-label": ariaLabel, ...props }: PopoverContentProps) {
  return (
    <PopoverPrimitive data-slot="popover" offset={offset} className={cn(floatingPanel, "w-72 max-w-[calc(100vw-2rem)]")} {...props}>
      <OverlayArrow data-slot="popover-arrow" className="group">
        <svg
          aria-hidden
          width={12}
          height={12}
          viewBox="0 0 12 12"
          className="block fill-surface-overlay stroke-border-overlay group-data-[placement=bottom]:rotate-180 group-data-[placement=left]:-rotate-90 group-data-[placement=right]:rotate-90"
        >
          <path d="M0 0 L6 6 L12 0" />
        </svg>
      </OverlayArrow>
      <DialogPrimitive
        data-slot="popover-dialog"
        aria-label={ariaLabel}
        className={cn("focus-ring flex flex-col gap-2.5 p-2.5 text-body", className)}
      >
        {children}
      </DialogPrimitive>
    </PopoverPrimitive>
  );
}

export function PopoverTitle({ className, level = 2, ...props }: Omit<React.ComponentProps<typeof Heading>, "slot">) {
  return (
    <Heading
      slot="title"
      level={level}
      data-slot="popover-title"
      className={cn("text-body font-medium", className)}
      {...props}
    />
  );
}
