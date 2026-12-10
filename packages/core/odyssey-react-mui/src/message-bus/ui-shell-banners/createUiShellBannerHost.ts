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
  createMessageBus,
  type MessageBus,
  type MessageSubscription,
} from "../../tools/createMessageBus.js";
import { createStore } from "../../tools/createStore.js";
import { getReplacedOrAppended } from "../../tools/getReplacedOrAppended.js";
import { createBrowserMessageBus } from "../createBrowserMessageBus.js";
import {
  type UiShellBannerDetails,
  type UiShellBannerMessage,
  uiShellBannerMessageChannel,
} from "./uiShellBannerMessageChannel.js";

const { messageCreators } = uiShellBannerMessageChannel;

/**
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type UiShellBannerHost = {
  /**
   * Stop listening for messages and forget every banner.
   */
  destroy: () => void;
  /**
   * Every banner on the page, in the order this host first received each one. A host that starts late receives each app's banners together, so banners from different apps can come out in a different order than an earlier host showed them.
   */
  getBanners: () => UiShellBannerDetails[];
  /**
   * Ask every app on the page to send its banners again. Call this after loading, since an app may have shown a banner before UI Shell existed.
   */
  requestBanners: () => void;
  /**
   * Remove the banner and tell its owning app its close button was clicked.
   */
  sendBannerCloseClick: (args: Pick<UiShellBannerDetails, "bannerId">) => void;
  /**
   * Tell the app that owns a banner its link was clicked.
   */
  sendBannerLinkClick: (args: Pick<UiShellBannerDetails, "bannerId">) => void;
  subscribeToBanners: MessageSubscription<UiShellBannerDetails[]>;
};

/**
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type CreateUiShellBannerHostArgs = {
  /**
   * Carries banner messages between every app on the page and UI Shell.
   * @default a `createBrowserMessageBus` on `uiShellBannerMessageChannel`
   */
  bannerMessageBus?: MessageBus<UiShellBannerMessage>;
};

type UiShellBannerHostStore = {
  banners: UiShellBannerDetails[];
};

/**
 * Create the UI Shell side of banners: it collects the banners every app on the page sends and sends close and link clicks back to the app that owns each one.
 *
 * A banner keeps its place when its app changes it, so an update doesn't move it to the bottom of the list.
 *
 * The host retains banners with a close button after their apps go away. Apps send removals for banners without one. Clicking a banner's close button removes it here, even when its owning app no longer listens for messages.
 *
 * Unified UI Shell runs one for you.
 *
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export const createUiShellBannerHost = ({
  bannerMessageBus = createBrowserMessageBus({
    messageChannel: uiShellBannerMessageChannel,
  }),
}: CreateUiShellBannerHostArgs = {}): UiShellBannerHost => {
  const store = createStore<UiShellBannerHostStore>({ banners: [] });

  const bannersBus = createMessageBus<UiShellBannerDetails[]>();

  const getBanners = () => store.getState("banners") ?? [];

  const updateBanners = (nextBanners: UiShellBannerDetails[]) => {
    store.setState("banners", nextBanners);
    bannersBus.publish(nextBanners);
  };

  const unsubscribeFromBannerMessages = bannerMessageBus.subscribe(
    (bannerMessage) => {
      if (bannerMessage.type === "banner/shown") {
        const { bannerDetails } = bannerMessage.payload;

        updateBanners(
          getReplacedOrAppended({
            getIsSameEntry: ({ bannerId }) =>
              bannerId === bannerDetails.bannerId,
            list: getBanners(),
            nextEntry: bannerDetails,
          }),
        );
      }

      if (
        (bannerMessage.type === "banner/removed" ||
          bannerMessage.type === "banner/closeClicked") &&
        getBanners().some(
          ({ bannerId }) => bannerId === bannerMessage.payload.bannerId,
        )
      ) {
        updateBanners(
          getBanners().filter(
            ({ bannerId }) => bannerId !== bannerMessage.payload.bannerId,
          ),
        );
      }
    },
  );

  const sendBannerCloseClick: UiShellBannerHost["sendBannerCloseClick"] = ({
    bannerId,
  }) => {
    updateBanners(
      getBanners().filter((banner) => banner.bannerId !== bannerId),
    );
    bannerMessageBus.publish(messageCreators.closeClicked({ bannerId }));
  };

  const sendBannerLinkClick: UiShellBannerHost["sendBannerLinkClick"] = ({
    bannerId,
  }) => {
    bannerMessageBus.publish(messageCreators.linkClicked({ bannerId }));
  };

  const requestBanners = () => {
    bannerMessageBus.publish(messageCreators.allRequested({}));
  };

  const destroy = () => {
    unsubscribeFromBannerMessages();
    store.setState("banners", []);
  };

  return {
    destroy,
    getBanners,
    requestBanners,
    sendBannerCloseClick,
    sendBannerLinkClick,
    subscribeToBanners: bannersBus.subscribe,
  };
};
