---
"@graftwork/ui": minor
---

Add a skip link to AppShell, and fix keyboard, focus and overlap problems across components.

- **AppShell:** the first press of Tab shows a "Skip to content" link past the sidebar. Set its text with `skipLinkLabel`. If the page already has its own skip link, remove that one or pass `skipLinkLabel={null}`.
- **Toast:** toasts show above dialogs and side panels instead of behind them. On wide screens they sit beside a Sheet at the same edge.
- **AvatarGroup:** avatars overlap less, so they no longer cover each other's initials.
- **Breadcrumb:** a menu no longer stays open when the pointer leaves it very quickly.
- **HoverCard, Tooltip:** moving straight from one to another no longer leaves an invisible copy behind.
- **MessageScroller:** the focus ring is visible instead of being cut off.
- **Pagination, DataTable, Carousel:** focus is no longer lost when Next or Previous is disabled at either end. It moves to the current page, or to the carousel's other arrow.
- **Carousel:** arrow keys pressed in Tabs, ToggleGroup and similar controls inside a slide no longer change the slide.
- **ContextMenu:** Enter and Space open the menu.
- **Sidebar:** on phones, following a link closes the sidebar. Ctrl or ⌘ + B does nothing behind an open dialog, and keeps focus when it hides the sidebar.
- **NavigationMenu:** following a link in a panel returns focus to the panel's button.
- **DatePicker, InputGroup:** a button inside the field shows one focus ring, not two. Your own buttons inside an InputGroup need the `focus-ring` class, which every Graftwork button has.
