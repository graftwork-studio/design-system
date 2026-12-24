---
"@graftwork/ui": patch
---

Fix keyboard and focus problems across components.

- **HoverCard, Tooltip:** moving straight from one to another no longer leaves an invisible copy behind.
- **MessageScroller:** the focus ring is visible instead of being cut off.
- **Pagination, DataTable, Carousel:** focus is no longer lost when Next or Previous is disabled at either end. It moves to the current page, or to the carousel's other arrow.
- **Carousel:** arrow keys pressed in Tabs, ToggleGroup and similar controls inside a slide no longer change the slide.
- **ContextMenu:** Enter and Space open the menu.
- **Sidebar:** on phones, following a link closes the sidebar. Ctrl or ⌘ + B does nothing behind an open dialog, and keeps focus when it hides the sidebar.
- **NavigationMenu:** following a link in a panel returns focus to the panel's button.
- **DatePicker, InputGroup:** a button inside the field shows one focus ring, not two.
