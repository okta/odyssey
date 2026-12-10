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

import {
  memo,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Banner } from "../Banner.js";
import {
  createUiShellBannerHost,
  getUiShellBannerLink,
  type UiShellBannerDetails,
  type UiShellBannerHost,
} from "../message-bus/index.js";

const UiShellAppBanner = memo(
  ({
    bannerId,
    bannerHostRef,
    hasCloseButton,
    hasLinkClickListener,
    linkRel,
    linkTarget,
    linkText,
    linkUrl,
    role,
    severity,
    testId,
    text,
    translate,
  }: UiShellBannerDetails & {
    bannerHostRef: RefObject<UiShellBannerHost | undefined>;
  }) => {
    const closeBanner = useCallback(() => {
      bannerHostRef.current?.sendBannerCloseClick({ bannerId });
    }, [bannerHostRef, bannerId]);
    const sendBannerLinkClick = useCallback(() => {
      bannerHostRef.current?.sendBannerLinkClick({ bannerId });
    }, [bannerHostRef, bannerId]);
    return (
      <Banner
        {...getUiShellBannerLink({
          linkRel,
          linkTarget,
          linkText,
          linkUrl,
          onLinkClick: hasLinkClickListener ? sendBannerLinkClick : undefined,
        })}
        onClose={hasCloseButton ? closeBanner : undefined}
        role={role}
        severity={severity}
        testId={testId}
        text={text}
        translate={translate}
      />
    );
  },
);
UiShellAppBanner.displayName = "UiShellAppBanner";

/**
 * Renders the banners apps send with `UiShellBanner`, `useUiShellBanner`, or `createUiShellBannerMessageBus`.
 *
 * Every UI Shell renders this, with no opt-out. It costs one `message` listener and one `banner/allRequested` when the shell mounts, and a shell that skipped it would silently drop every app's banners, which an app has no way to notice.
 */
const UiShellAppBanners = () => {
  const bannerHostRef = useRef<UiShellBannerHost>(undefined);

  const [banners, setBanners] = useState<UiShellBannerDetails[]>([]);

  // The host is created in an effect, not during render, so StrictMode's second mount gets a fresh host instead of one that was already destroyed.
  useEffect(() => {
    const bannerHost = createUiShellBannerHost();

    bannerHostRef.current = bannerHost;

    const unsubscribeFromBanners = bannerHost.subscribeToBanners(setBanners);

    bannerHost.requestBanners();

    return () => {
      unsubscribeFromBanners();
      bannerHost.destroy();
      bannerHostRef.current = undefined;
    };
  }, []);

  return banners.map((bannerDetails) => (
    <UiShellAppBanner
      key={bannerDetails.bannerId}
      {...bannerDetails}
      bannerHostRef={bannerHostRef}
    />
  ));
};

const MemoizedUiShellAppBanners = memo(UiShellAppBanners);
MemoizedUiShellAppBanners.displayName = "UiShellAppBanners";

export { MemoizedUiShellAppBanners as UiShellAppBanners };
