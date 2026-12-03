---
'stomme': minor
---

Add `DropdownMenu`, on Base UI's Menu with Radix Themes' API and look: `Root`, `Trigger`, `TriggerIcon`, `Content`, `Item`, `LinkItem`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `Label`, `Separator`, `Sub`, `SubTrigger`, `SubContent` and `createHandle`. The content sits 4px below the trigger, aligned to its start, scrolls in a ScrollArea at the viewport's edge, and takes `size` (`1` or `2`, responsive), `variant` (`solid`, the default, or `soft`), `color`, `highContrast` and the width and height props; submenus take the same look unless given their own, their first item level with their trigger. Items take `color` and `shortcut`; checkbox and radio items show Radix Themes' check, and the menu makes room for it only when it has them. A `Label` in a `Group` or `RadioGroup` names it; outside one it is plain text, as in Radix.
