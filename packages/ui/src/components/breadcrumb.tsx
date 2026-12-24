"use client";

import * as React from "react";
import {
  Breadcrumb as BreadcrumbPrimitive,
  type BreadcrumbProps as BreadcrumbPrimitiveProps,
  Breadcrumbs,
  type BreadcrumbsProps,
  Button,
  Link,
  type LinkProps,
  MenuContext,
  PreviewTrigger,
} from "react-aria-components";
import { cn } from "../lib/utils.js";
import { AlwaysFade } from "./popover.js";

/*
 * Adapted from shadcn/ui (aria-nova). Copyright (c) 2023 shadcn. MIT licence.
 *
 * Figma contract: Breadcrumb { aria-label }, BreadcrumbItem { href; icon; menu; children }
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
 *
 * Also after Notion, a crumb can open a menu of nearby pages:
 *
 *   <BreadcrumbItem
 *     href="/projects"
 *     menu={
 *       <DropdownMenuContent aria-label="Pages beside Projects">
 *         <DropdownMenuItem href="/reports">Reports</DropdownMenuItem>
 *       </DropdownMenuContent>
 *     }
 *   >
 *     Projects
 *   </BreadcrumbItem>
 *
 * The menu opens on hover, on keyboard focus after the same short wait, or at once with the
 * down arrow, which also moves into it. A crumb with an href is still a link, so on touch
 * screens its menu opens with a long press. A crumb without one is a button, so a tap opens it.
 */

/** How long the pointer or keyboard focus rests on a crumb before its menu opens, so passing over the trail doesn't open menus. */
const MENU_DELAY = 300;

/** How long the pointer has to come back after a menu item took focus behind it, before the menu closes. */
const LATE_FOCUS_DELAY = 200;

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
  /** Pages to jump to from this crumb, such as its siblings: a DropdownMenuContent with DropdownMenuItems that have an `href`. */
  menu?: React.ReactElement;
  children: React.ReactNode;
  className?: string;
};

export function BreadcrumbItem({ href, icon, menu, children, className, ...props }: BreadcrumbItemProps) {
  const crumbClassName = cn(
    "focus-ring flex min-h-6 min-w-6 items-center justify-center gap-1.25 rounded-md px-1.25 text-text-default no-underline",
    icon != null && "ps-0.75",
  );
  const content = (
    <>
      {icon != null ? (
        <span aria-hidden className="flex shrink-0 text-icon-strong [&_svg]:size-4.5">
          {icon}
        </span>
      ) : null}
      <span title={typeof children === "string" ? children : undefined} className="max-w-40 truncate group-last/crumb:max-w-60">
        {children}
      </span>
    </>
  );
  return (
    <BreadcrumbPrimitive data-slot="breadcrumb-item" className={cn("group/crumb flex min-w-0 items-center", className)} {...props}>
      {({ isCurrent }) => (
        <>
          {menu ? (
            <CrumbWithMenu href={isCurrent ? undefined : href} isCurrent={isCurrent} menu={menu} className={crumbClassName}>
              {content}
            </CrumbWithMenu>
          ) : (
            <Link
              href={href}
              className={cn(
                crumbClassName,
                "not-data-current:cursor-pointer not-data-current:hover:bg-action-ghost-bg-hover not-data-current:data-pressed:bg-action-ghost-bg-hover",
              )}
            >
              {content}
            </Link>
          )}
          <span aria-hidden className="text-sm text-border-control select-none group-last/crumb:hidden">
            /
          </span>
        </>
      )}
    </BreadcrumbPrimitive>
  );
}

type CrumbWithMenuProps = {
  href?: LinkProps["href"];
  isCurrent: boolean;
  menu: React.ReactElement;
  className: string;
  children: React.ReactNode;
};

function CrumbWithMenu({ href, isCurrent, menu, className, children }: CrumbWithMenuProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [focusOnOpen, setFocusOnOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLElement>(null);

  // Following the crumb's own link closes its menu and stops a pending hover from opening it.
  const followedLink = React.useRef(false);
  const resetFollowedLink = () => {
    followedLink.current = false;
  };

  const onOpenChange = (open: boolean) => {
    if (open && followedLink.current) return;
    setIsOpen(open);
    if (!open) setFocusOnOpen(false);
  };

  // Hovering a menu item focuses it. When the pointer leaves fast, that focus arrives after the pointer has gone, and
  // React Aria cancels the close. Close the menu then, unless the pointer or the keyboard has come back to it.
  React.useEffect(() => {
    if (!isOpen) return;
    let pointerLeft = false;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const onPointerMove = (event: PointerEvent) => {
      const menu = menuRef.current;
      if (menu && event.pointerType === "mouse") pointerLeft = !menu.contains(event.target as Node);
    };
    const onFocusIn = (event: FocusEvent) => {
      if (!pointerLeft || !menuRef.current?.contains(event.target as Node)) return;
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        const isUsed = triggerRef.current?.matches(":hover") || menuRef.current?.querySelector("[data-focus-visible]");
        if (pointerLeft && !isUsed) setIsOpen(false);
      }, LATE_FOCUS_DELAY);
    };
    document.addEventListener("pointermove", onPointerMove, true);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      clearTimeout(timeout);
      document.removeEventListener("pointermove", onPointerMove, true);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [isOpen]);

  const trigger = {
    className: cn(
      className,
      "cursor-pointer hover:bg-action-ghost-bg-hover data-pressed:bg-action-ghost-bg-hover",
      // Stays filled while its menu is open, to show which crumb the menu belongs to.
      isOpen && "bg-action-ghost-bg-hover",
    ),
    onKeyDown: (event: { key: string; preventDefault: () => void; continuePropagation: () => void }) => {
      if (event.key !== "ArrowDown") {
        event.continuePropagation();
        return;
      }
      event.preventDefault();
      if (isOpen) {
        menuRef.current?.querySelector<HTMLElement>("[role^=menuitem]:not([aria-disabled=true])")?.focus();
      } else {
        setFocusOnOpen(true);
        setIsOpen(true);
      }
    },
  };

  return (
    <PreviewTrigger isOpen={isOpen} onOpenChange={onOpenChange} delay={MENU_DELAY}>
      {href != null ? (
        <Link
          ref={triggerRef as React.Ref<HTMLAnchorElement>}
          href={href}
          onPress={() => {
            followedLink.current = true;
            onOpenChange(false);
          }}
          onHoverEnd={resetFollowedLink}
          onBlur={resetFollowedLink}
          {...trigger}
        >
          {children}
        </Link>
      ) : (
        <Button ref={triggerRef as React.Ref<HTMLButtonElement>} aria-current={isCurrent ? "page" : undefined} onPress={() => setIsOpen(true)} {...trigger}>
          {children}
        </Button>
      )}
      <MenuContext.Provider value={{ ref: menuRef, autoFocus: focusOnOpen ? "first" : undefined, onClose: () => onOpenChange(false) }}>
        <AlwaysFade>{menu}</AlwaysFade>
      </MenuContext.Provider>
    </PreviewTrigger>
  );
}
