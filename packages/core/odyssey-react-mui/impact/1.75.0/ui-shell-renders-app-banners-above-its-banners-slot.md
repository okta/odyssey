---
commit: 3ba0227d1311841e06bc45986394ca05f69a38e8
summary: UI Shell renders banners that apps send, above its `banners` slot
affectedExports:
  - UiShell
  - renderUiShell
  - NarrowUiShellContent
  - WideUiShellContent
  - watchElementDisconnection
files:
  - packages/core/odyssey-react-mui/src/Banner.tsx
  - packages/core/odyssey-react-mui/src/createUniqueId.ts
  - packages/core/odyssey-react-mui/src/fullscreen/useFullscreen.ts
  - packages/core/odyssey-react-mui/src/index.ts
  - packages/core/odyssey-react-mui/src/message-bus/createBrowserMessageBus.ts
  - packages/core/odyssey-react-mui/src/message-bus/fullscreen/createFullscreenId.ts
  - packages/core/odyssey-react-mui/src/message-bus/fullscreen/fullscreenMessageChannel.ts
  - packages/core/odyssey-react-mui/src/message-bus/fullscreen/watchElementDisconnection.ts
  - packages/core/odyssey-react-mui/src/message-bus/index.ts
  - packages/core/odyssey-react-mui/src/message-bus/messageGuards.ts
  - packages/core/odyssey-react-mui/src/message-bus/ui-shell-banners/createUiShellBannerHost.ts
  - packages/core/odyssey-react-mui/src/message-bus/ui-shell-banners/createUiShellBannerMessageBus.ts
  - packages/core/odyssey-react-mui/src/message-bus/ui-shell-banners/uiShellBannerMessageChannel.ts
  - packages/core/odyssey-react-mui/src/message-bus/watchElementDisconnection.ts
  - packages/core/odyssey-react-mui/src/message-bus/watchPageUnload.ts
  - packages/core/odyssey-react-mui/src/tools/createSharedConnection.ts
  - packages/core/odyssey-react-mui/src/tools/getReplacedOrAppended.ts
  - packages/core/odyssey-react-mui/src/ui-shell-banners/UiShellBanner.tsx
  - packages/core/odyssey-react-mui/src/ui-shell-banners/useUiShellBanner.ts
  - packages/core/odyssey-react-mui/src/ui-shell/NarrowUiShellContent.tsx
  - packages/core/odyssey-react-mui/src/ui-shell/UiShellAppBanners.tsx
  - packages/core/odyssey-react-mui/src/ui-shell/WideUiShellContent.tsx
---

UI Shell, in both its wide and narrow layouts, now always renders the banners that apps on the page send with the new `UiShellBanner`, `useUiShellBanner`, or `createUiShellBannerMessageBus`. They appear in the banners container before anything passed in the `banners` slot, and hide with it in fullscreen. With no app sending banners, nothing new renders. On mount, each shell adds one `message` listener to its window and posts one `banner/allRequested` message with `window.postMessage`. Check tests that assert on posted messages or on the banners container's children, and pages that render both a shell banner and the same banner in the `banners` slot, which now shows it twice.

`watchElementDisconnection` from the `message-bus` subpath now also calls `onDisconnected` when an element in another window, such as an iframe, has its window unload. A detached element still calls `onDisconnected` right away unless the new `isInitiallyConnected: false` is passed.

`Banner` is deprecated in favor of `UiShellBanner` and still works.
