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

import { useCallback, useEffect, useState } from "react";

import {
  createUiShellBannerId,
  createUiShellBannerMessageBus,
  getUiShellBannerLink,
  type UiShellBannerContent,
  type UiShellBannerMessageBus,
  watchElementDisconnection,
} from "../message-bus/index.js";
import { createStore } from "../tools/createStore.js";
import { useStableCallback } from "../useStableCallback.js";

/**
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type UseUiShellBannerArgs = UiShellBannerContent;

/**
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type UseUiShellBannerResult = {
  /**
   * The id of the banner shown in UI Shell.
   */
  bannerId: string;
  /**
   * Attach to an element the calling component renders. Banners without a close button disappear when that element leaves the document and return when it reconnects. `UiShellBanner` attaches this automatically.
   */
  bannerOwnerRef: (bannerOwnerElement: Element | null) => void;
};

const sharedConnectionStore = createStore<{
  connection: { uiShellBannerMessageBus?: UiShellBannerMessageBus };
}>({ connection: {} });

/**
 * One message bus per bundle, created on first use rather than on import, so importing Odyssey never touches `window`. It listens for messages only while it shows a banner, so keeping it costs nothing, and the page has one `message` listener per bundle no matter how many banners render.
 */
const getSharedUiShellBannerMessageBus = () => {
  const openUiShellBannerMessageBus =
    sharedConnectionStore.getState("connection")?.uiShellBannerMessageBus;

  if (openUiShellBannerMessageBus) {
    return openUiShellBannerMessageBus;
  }

  const uiShellBannerMessageBus = createUiShellBannerMessageBus();

  sharedConnectionStore.setState("connection", { uiShellBannerMessageBus });

  return uiShellBannerMessageBus;
};

/**
 * Show a banner at the top of Unified UI Shell. Changing an argument updates the banner in place.
 *
 * UI Shell bundles its own copy of Odyssey, so the banner travels over `window.postMessage`. Banners with a close button remain after the app goes away; unmounting releases their callbacks. Banners without a close button disappear on unmount. Attach `bannerOwnerRef` to an app element to also handle DOM removal and restore the banner when the same element returns.
 *
 * UI Shell removes the banner when its close button is clicked, then calls `onClose` while the app is mounted. `UiShellBanner` uses this hook automatically.
 *
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export const useUiShellBanner = ({
  linkRel,
  linkTarget,
  linkText,
  linkUrl,
  onClose,
  onLinkClick,
  role,
  severity,
  testId,
  text,
  translate,
}: UseUiShellBannerArgs): UseUiShellBannerResult => {
  const [bannerId] = useState(createUiShellBannerId);
  const [bannerOwner, setBannerOwner] = useState<{
    element?: Element;
    isInitiallyConnected: boolean;
  }>({ isInitiallyConnected: false });
  const [isBannerOwnerRemoved, setIsBannerOwnerRemoved] = useState(false);

  const stableOnClose = useStableCallback(onClose);
  const stableOnLinkClick = useStableCallback(onLinkClick);

  const hasCloseButton = onClose !== undefined;
  const hasLinkClickListener = onLinkClick !== undefined;

  useEffect(() => {
    if (!hasCloseButton && isBannerOwnerRemoved) {
      return;
    }

    getSharedUiShellBannerMessageBus().showBanner({
      ...getUiShellBannerLink({
        linkRel,
        linkTarget,
        linkText,
        linkUrl,
        onLinkClick: hasLinkClickListener ? stableOnLinkClick : undefined,
      }),
      bannerId,
      onClose: hasCloseButton ? stableOnClose : undefined,
      role,
      severity,
      testId,
      text,
      translate,
    });
  }, [
    bannerId,
    hasCloseButton,
    hasLinkClickListener,
    isBannerOwnerRemoved,
    linkRel,
    linkTarget,
    linkText,
    linkUrl,
    role,
    severity,
    stableOnClose,
    stableOnLinkClick,
    testId,
    text,
    translate,
  ]);

  // Release uses the bus's latest close-button flag, so changing onClose does not run teardown for the previous props.
  useEffect(
    () => () => {
      getSharedUiShellBannerMessageBus().releaseBanner({ bannerId });
    },
    [bannerId],
  );

  useEffect(() => {
    if (hasCloseButton) {
      setIsBannerOwnerRemoved(false);
      return;
    }
    if (!bannerOwner.element) {
      return;
    }
    return watchElementDisconnection({
      element: bannerOwner.element,
      isInitiallyConnected: bannerOwner.isInitiallyConnected,
      onDisconnected: () => {
        setIsBannerOwnerRemoved(true);
        getSharedUiShellBannerMessageBus().removeBanner({ bannerId });
      },
      onReconnected: () => {
        setIsBannerOwnerRemoved(false);
      },
    });
  }, [bannerId, bannerOwner, hasCloseButton]);

  // Parent layout effects can remove the app before passive effects run, so capture its initial connection when React attaches the ref.
  const bannerOwnerRef = useCallback((bannerOwnerElement: Element | null) => {
    setBannerOwner(
      bannerOwnerElement
        ? {
            element: bannerOwnerElement,
            isInitiallyConnected: bannerOwnerElement.isConnected,
          }
        : { isInitiallyConnected: false },
    );
  }, []);

  return { bannerId, bannerOwnerRef };
};
