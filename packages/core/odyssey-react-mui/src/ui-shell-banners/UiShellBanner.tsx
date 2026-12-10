/*!
 * Copyright (c) 2026-present, Okta, Inc. and/or its affiliates. All rights reserved.
 * The Okta software accompanied by this notice is provided pursuant to the Apache License, Version 2.0 (the "License.")
 *
 * You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0.
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 *
 * See the License for the specific language governing permissions and limitations under the License.
 */

import { memo } from "react";

import {
  useUiShellBanner,
  type UseUiShellBannerArgs,
} from "./useUiShellBanner.js";

/**
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type UiShellBannerProps = UseUiShellBannerArgs;

/**
 * Show an app banner in Unified UI Shell's top banner area, above the host's banners slot. Use this component in place of the deprecated `Banner` to keep banners in the shell's banner area rather than inside app content. Nothing shows where you place it.
 *
 * This component uses `useUiShellBanner` and the bundle's shared message bus automatically. UI Shell bundles its own copy of Odyssey, so the banner travels over `window.postMessage`.
 *
 * Banners with a close button remain after this component unmounts, the app's DOM is removed, or its window unloads. The hook releases callbacks on unmount. Banners without a close button disappear when the app goes away, and return with their latest props if its DOM reconnects without a React remount. Clicking a close button removes the banner in UI Shell and invokes `onClose` as an additional callback while the app is mounted.
 *
 * Requires a UI Shell host with banner support. Without one, the banner does not appear. Use `useUiShellBanner` for the same behavior as a hook, or `createUiShellBannerMessageBus` from `@okta/odyssey-react-mui/message-bus` outside React.
 *
 * @example
 * ```tsx
 * import { UiShellBanner } from "@okta/odyssey-react-mui";
 *
 * <UiShellBanner
 *   severity="warning"
 *   text="Scheduled maintenance starts at 5pm."
 *   linkText="Status page"
 *   linkUrl="https://status.okta.com"
 * />
 * ```
 *
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
const UiShellBanner = (uiShellBannerProps: UiShellBannerProps) => {
  const { bannerOwnerRef } = useUiShellBanner(uiShellBannerProps);

  // A template is valid in lists and tables without adding displayed or accessible content; it lets non-dismissible banners notice an app removed without React cleanup.
  return <template ref={bannerOwnerRef} />;
};

const MemoizedUiShellBanner = memo(UiShellBanner);
MemoizedUiShellBanner.displayName = "UiShellBanner";

export { MemoizedUiShellBanner as UiShellBanner };
