---
'@vladimirmysko/stomme': minor
---

Add Drawer, on Base UI's Drawer with the look of Dialog: a panel that slides in from an edge and is swiped away. `Drawer.Root`'s `swipeDirection` picks the edge (`down` for a bottom sheet, the default, `up`, `left` or `right`); `Drawer.Content` bundles the portal, backdrop, viewport, popup and scrolling body, and takes `size` (`1` to `4`, responsive) and the width and height props. `snapPoints`, nested drawers, `modal={false}`, `Drawer.SwipeArea` to swipe one open, `Drawer.Provider` with `Drawer.Indent` and `Drawer.IndentBackground` for the page stepping back, and `Drawer.VirtualKeyboardProvider` work as in Base UI. Root, Trigger, Close, Content, Title, Description, SwipeArea, Provider, Indent, IndentBackground and VirtualKeyboardProvider, with `createHandle`.
