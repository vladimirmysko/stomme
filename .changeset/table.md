---
'stomme': minor
---

Add `Table`: Radix Themes' Table (`Table.Root`, `Header`, `Body`, `Row`, `Cell`, `ColumnHeaderCell`, `RowHeaderCell`) with its `size`, `variant`, `layout`, row `align`, cell `justify`, width and padding props. `trim` on the root (`start`, `end`, `both`, responsive) drops the padding before the first column or after the last, so a table lines up with the text around it. A wide table scrolls sideways inside its frame, in Base UI's ScrollArea. Only `Table.Root` is a client component; the parts inside it render on the server. `aria-label`, `aria-labelledby` and `aria-describedby` on the root name the `table` itself.
