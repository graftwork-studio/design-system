"use client";

import type * as React from "react";
import {
  Breadcrumb as BreadcrumbPrimitive,
  type BreadcrumbProps as BreadcrumbPrimitiveProps,
  Breadcrumbs,
  type BreadcrumbsProps,
  Link,
  type LinkProps,
} from "react-aria-components";
import { cn } from "../lib/utils.js";

/*
 * Adapted from shadcn/ui (aria-nova). Copyright (c) 2023 shadcn. MIT licence.
 *
 * Figma contract: Breadcrumb { aria-label }, BreadcrumbItem { href; icon; children }
 *
 *   <Breadcrumb>
 *     <BreadcrumbItem href="/">Home</BreadcrumbItem>
 *     <BreadcrumbItem href="/projects">Projects</BreadcrumbItem>
 *     <BreadcrumbItem>Atlas</BreadcrumbItem>
 *   </Breadcrumb>
 *
 * The last item is the current page: it's not a link and has aria-current="page".
 *
 * Styled after Notion: plain text split by slashes, with a filled hover instead
 * of an underline. These are navigation links, not links inside a sentence.
 * Long names are cut short with an ellipsis.
 */

export type BreadcrumbProps<T extends object> = Omit<BreadcrumbsProps<T>, "className" | "style"> & {
  /** Names the navigation landmark. Defaults to "Breadcrumb". */
  "aria-label"?: string;
  className?: string;
};

export function Breadcrumb<T extends object>({ "aria-label": label = "Breadcrumb", className, ...props }: BreadcrumbProps<T>) {
  return (
    <nav aria-label={label} data-slot="breadcrumb">
      <Breadcrumbs className={cn("flex flex-wrap items-center text-body text-text-default", className)} {...props} />
    </nav>
  );
}

export type BreadcrumbItemProps = Omit<BreadcrumbPrimitiveProps, "className" | "style" | "children"> & {
  /** Where the crumb links to. Leave it out on the current page. */
  href?: LinkProps["href"];
  /** A decorative icon before the name. */
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function BreadcrumbItem({ href, icon, children, className, ...props }: BreadcrumbItemProps) {
  return (
    <BreadcrumbPrimitive data-slot="breadcrumb-item" className={cn("group/crumb flex min-w-0 items-center", className)} {...props}>
      <Link
        href={href}
        className={cn(
          "focus-ring flex min-h-6 min-w-6 items-center justify-center gap-1.25 rounded-md px-1.25 text-text-default no-underline",
          "not-data-current:cursor-pointer not-data-current:hover:bg-action-ghost-bg-hover not-data-current:data-pressed:bg-action-ghost-bg-hover",
          icon != null && "ps-0.75",
        )}
      >
        {icon != null ? (
          <span aria-hidden className="flex shrink-0 text-icon-strong [&_svg]:size-4.5">
            {icon}
          </span>
        ) : null}
        <span
          title={typeof children === "string" ? children : undefined}
          className="max-w-40 truncate group-last/crumb:max-w-60"
        >
          {children}
        </span>
      </Link>
      <span aria-hidden className="text-sm text-border-control select-none group-last/crumb:hidden">
        /
      </span>
    </BreadcrumbPrimitive>
  );
}
