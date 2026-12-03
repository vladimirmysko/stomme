---
'stomme': minor
---

Add `Accordion`, on Base UI's Accordion with a look in Radix Themes' manner (Radix Themes has none): `Root`, `Item`, `Header`, `Trigger` and `Content`. The root takes `size` (`1` to `3`, responsive), `variant` (`ghost`, the default, rules the items apart; `surface` frames them in a panel, as Table does), `trim` (`start`, `end`, `both` or `normal`, responsive, as Table's), `radius` and the margin props, with Base UI's `value`, `defaultValue`, `onValueChange`, `multiple`, `disabled`, `keepMounted` and `hiddenUntilFound`. Each trigger is a full-width `button` in an `h3`, with a chevron that turns while its item is open; content opens to its height and closes to none.
