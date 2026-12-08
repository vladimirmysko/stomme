---
'@vladimirmysko/stomme': patch
---

Autocomplete.Content no longer passes its `size` and `contentVariant` defaults to the positioner's element, which made React warn about an unknown `contentVariant` prop.
