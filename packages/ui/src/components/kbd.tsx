import { CommandIcon, CornerDownLeftIcon } from "lucide-react";
import type * as React from "react";
import { Keyboard } from "react-aria-components";
import { cn } from "../lib/utils.js";

/*
 * Adapted from shadcn/ui (aria-nova). Copyright (c) 2023 shadcn. MIT licence.
 *
 * Figma contract: Kbd { variant: default | on-primary; children }
 *
 * A key or shortcut, like ⌘K. Spell out keys where symbols are unclear
 * ("Ctrl", "Enter"), and say what the shortcut does in the text around it.
 *
 * Inside a primary button, use the on-primary variant. It has no box, and shows
 * Enter and Command as symbols. Pass the key's name either way
 * (<Kbd variant="on-primary">Enter</Kbd>), so screen readers still hear it.
 */

const variants = {
  default: "h-5 min-w-5 rounded-sm border border-border-control bg-surface-subtle px-1 text-text-default",
  // A little extra space from the label, and less between two keys.
  "on-primary": "relative ms-1 text-text-on-primary [[data-slot=kbd]+&]:-ms-1",
} as const;

const symbols: Record<string, typeof CommandIcon> = { Command: CommandIcon, Enter: CornerDownLeftIcon };

export type KbdProps = React.ComponentProps<typeof Keyboard> & {
  /** Use on-primary inside a primary button. Defaults to default. */
  variant?: keyof typeof variants;
};

export function Kbd({ className, variant = "default", children, ...props }: KbdProps) {
  const Symbol = variant === "on-primary" && typeof children === "string" ? symbols[children] : undefined;
  return (
    <Keyboard
      data-slot="kbd"
      data-variant={variant}
      className={cn("inline-flex items-center justify-center font-sans text-xs font-medium", variants[variant], className)}
      {...props}
    >
      {Symbol ? (
        <>
          <Symbol aria-hidden className="size-3.5!" />
          <span className="sr-only">{children}</span>
        </>
      ) : (
        children
      )}
    </Keyboard>
  );
}
