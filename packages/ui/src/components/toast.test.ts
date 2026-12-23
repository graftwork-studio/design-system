import { afterEach, describe, expect, it } from "vitest";
import { toast, toastQueue } from "./toast.js";

describe("toast", () => {
  afterEach(() => toastQueue.clear());

  it.each([
    ["a plain toast", { title: "Saved" }],
    ["a toast with an action", { title: "Archived", action: "Undo" }],
    ["an error", { title: "Sync failed", variant: "error" as const }],
    ["an error with an action", { title: "Sync failed", variant: "error" as const, action: "Retry" }],
  ])("dismisses %s after 8 seconds", (_, content) => {
    const key = toast(content);
    expect(toastQueue.visibleToasts.find((item) => item.key === key)?.timeout).toBe(8000);
  });
});
