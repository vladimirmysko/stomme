---
'stomme': patch
---

Every font weight now comes from the `--font-weight-*` tokens. Text typed into a Field, Kbd, IconButton and Table cells used `normal` or `bold` and ignored a changed `--font-weight-regular` or `--font-weight-bold`; cards read a `--font-weight-normal` token that doesn't exist and inherited their weight from the parent instead of resetting it.
