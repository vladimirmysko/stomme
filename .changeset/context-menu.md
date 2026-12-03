---
'stomme': minor
---

Add `ContextMenu`, on Base UI's ContextMenu with Radix Themes' API and look: `Root`, `Trigger`, `Content`, `Item`, `LinkItem`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `Label`, `Separator`, `Sub`, `SubTrigger` and `SubContent`. The trigger is an area that opens the menu on a right click or a long press; the menu opens 2px past the pointer, towards the end of the line, its first item level with it, 10px from the viewport's edges, and to the pointer's other side where there is no room. Content, items and submenus take the same props and look as `DropdownMenu`'s: `size` (`1` or `2`, responsive), `variant` (`solid` or `soft`), `color`, `highContrast`, the width and height props, and `color` and `shortcut` on items.
