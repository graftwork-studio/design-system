"use client";

import { CircleAlertIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import * as React from "react";
import {
  Button as ButtonPrimitive,
  Text,
  UNSTABLE_Toast as ToastPrimitive,
  UNSTABLE_ToastContent as ToastContentPrimitive,
  UNSTABLE_ToastQueue as ToastQueue,
  UNSTABLE_ToastRegion as ToastRegion,
} from "react-aria-components";
import { cn } from "../lib/utils.js";

/*
 * Built on React Aria's Toast rather than shadcn's Sonner, so it needs no extra
 * dependency or theme provider. React Aria still marks this API UNSTABLE_;
 * react-aria-components is pinned, so a change shows up as a failing update.
 *
 * Figma contract: Toast { variant: info | success | warning | error; title; description; action }
 *
 * Shares Alert's variants, icons, coloured title, layout and action, on a
 * plain overlay card with a border and shadow, because it floats over the page.
 *
 * Render <Toaster /> once, near the root of the app, then call
 * toast({ title: "Saved" }) from anywhere. Toasts are announced to screen
 * readers, sit in a landmark you can reach with F6, and pause while hovered or
 * focused. Every toast goes after 8 seconds, including errors and toasts with an
 * action. Don't put the only way to do something in a toast.
 */

export type ToastVariant = "info" | "success" | "warning" | "error";

export type ToastContent = {
  title: string;
  description?: string;
  /** Sets the icon and title colour. Defaults to info. */
  variant?: ToastVariant;
  /** A Button shown at the end, e.g. "Undo". Close the toast when it's pressed, with toastQueue.close(key). */
  action?: React.ReactNode;
};

/** The app-wide queue <Toaster /> shows. */
export const toastQueue = new ToastQueue<ToastContent>({ maxVisibleToasts: 3 });

const TIMEOUT = 8000;

export type ToastOptions = {
  /** @deprecated Every toast goes after 8 seconds. This will be removed in the next major version. */
  timeout?: number;
};

/** Shows a toast for 8 seconds, pausing while it's hovered or focused. Returns its key, for toastQueue.close(key). */
export function toast(content: ToastContent, options: ToastOptions = {}) {
  return toastQueue.add(content, { timeout: options.timeout ?? TIMEOUT });
}

// Same icons and text colours as Alert, so the two read as one family.
const variants: Record<ToastVariant, { icon: React.ElementType; text: string }> = {
  info: { icon: InfoIcon, text: "text-text-info" },
  success: { icon: CircleCheckIcon, text: "text-text-success" },
  warning: { icon: TriangleAlertIcon, text: "text-text-warning" },
  error: { icon: CircleAlertIcon, text: "text-text-error" },
};

export type ToasterProps = {
  /** Names the landmark. Defaults to "Notifications". */
  "aria-label"?: string;
  className?: string;
};

const subscribe = (onChange: () => void) => {
  const unsubscribe = toastQueue.subscribe(onChange);
  return () => void unsubscribe();
};

export function Toaster({ "aria-label": label = "Notifications", className }: ToasterProps) {
  // Mount the region with its first toast and unmount it with its last. React Aria doesn't register
  // a region that mounts empty as a landmark, so F6 couldn't reach it.
  const hasToasts = React.useSyncExternalStore(
    subscribe,
    () => toastQueue.visibleToasts.length > 0,
    () => false,
  );
  if (!hasToasts) return null;

  return (
    <ToastRegion
      queue={toastQueue}
      aria-label={label}
      data-slot="toaster"
      className={cn(
        // Above modals, so a message is never hidden behind one.
        "fixed end-4 bottom-4 z-60 flex w-[min(24rem,calc(100vw-2rem))] flex-col-reverse gap-2 outline-none",
        "data-focus-visible:focus-ring-drawn rounded-lg",
        // On wide screens, beside a Sheet (24rem wide) at the same edge, so it doesn't cover the Sheet's buttons.
        "lg:ltr:in-[body:has([data-slot=sheet][data-side=right])]:end-[25rem] lg:rtl:in-[body:has([data-slot=sheet][data-side=left])]:end-[25rem]",
        className,
      )}
    >
      {({ toast: item }) => {
        const variant = item.content.variant ?? "info";
        const { icon: Icon, text } = variants[variant];
        return (
          <ToastPrimitive
            toast={item}
            data-slot="toast"
            data-variant={variant}
            className={cn(
              "flex items-start gap-2 rounded-lg border border-border-overlay bg-surface-overlay px-2.5 py-2 text-body text-text-default shadow-lg outline-none",
              "data-focus-visible:focus-ring-drawn",
            )}
          >
            <Icon aria-hidden className={cn("mt-0.5 size-4 shrink-0", text)} />
            {/* Only the text and the action wrap, so the close button stays top right. */}
            <div className="flex min-w-0 flex-1 flex-wrap items-start gap-2">
              <ToastContentPrimitive className="flex min-w-0 flex-1 basis-40 flex-col gap-0.5">
                <Text slot="title" className={cn("font-medium", text)}>
                  {item.content.title}
                </Text>
                {item.content.description ? <Text slot="description">{item.content.description}</Text> : null}
              </ToastContentPrimitive>
              {item.content.action ? (
                <div className="flex shrink-0 items-center gap-2 self-center">{item.content.action}</div>
              ) : null}
            </div>
            <ButtonPrimitive
              slot="close"
              aria-label="Dismiss"
              className="focus-ring hit-area -my-0.5 -me-1 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-icon-default hover:bg-action-ghost-bg-hover"
            >
              <XIcon aria-hidden className="size-4" />
            </ButtonPrimitive>
          </ToastPrimitive>
        );
      }}
    </ToastRegion>
  );
}
