---
summary: Persistent Drawer stops rendering a `slotprops` attribute and logging a React warning
affectedExports:
  - Drawer
files:
  - packages/core/odyssey-react-mui/src/Drawer.tsx
onlyRelevantIf: a Drawer with `variant="persistent"`
commit: dd37c2be3
---

A persistent Drawer used to render `slotprops="[object Object]"` on its outer `div` and log "React does not recognize the `slotProps` prop on a DOM element" each time it opened. It now renders neither. A temporary Drawer is unchanged. Check tests that fail on unexpected console errors and allow this warning, and any test or selector that reads the `slotprops` attribute.
