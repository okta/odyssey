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

import { type MessageBus } from "../../tools/createMessageBus.js";
import { createSharedConnection } from "../../tools/createSharedConnection.js";
import { createStore } from "../../tools/createStore.js";
import { getReplacedOrAppended } from "../../tools/getReplacedOrAppended.js";
import { createBrowserMessageBus } from "../createBrowserMessageBus.js";
import { watchPageUnload } from "../watchPageUnload.js";
import {
  createUiShellBannerId,
  type UiShellBannerDetails,
  type UiShellBannerMessage,
  uiShellBannerMessageChannel,
} from "./uiShellBannerMessageChannel.js";

const { messageCreators } = uiShellBannerMessageChannel;

type UiShellBannerLinkDetails = Pick<
  UiShellBannerDetails,
  "linkRel" | "linkTarget" | "linkText" | "linkUrl"
>;

/**
 * The banner's optional link. It either navigates to `linkUrl` or calls `onLinkClick`, never both.
 *
 * A click reaches the app over `window.postMessage`, which is asynchronous, so a link that also navigated the page could unload it before the app heard about the click. To run code and then navigate, navigate from `onLinkClick`.
 *
 * `OnLinkClick` lets UI Shell reuse the same shape for the `Banner` it renders.
 *
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type UiShellBannerLink<OnLinkClick = () => void> =
  | ({
      onLinkClick?: never;
    } & Pick<UiShellBannerLinkDetails, "linkRel" | "linkTarget"> &
      Required<Pick<UiShellBannerLinkDetails, "linkText" | "linkUrl">>)
  | ({
      linkRel?: never;
      linkTarget?: never;
      linkUrl?: never;
      /**
       * Called when the user clicks the link. The link doesn't navigate.
       */
      onLinkClick: OnLinkClick;
    } & Required<Pick<UiShellBannerLinkDetails, "linkText">>)
  | {
      [LinkKey in keyof UiShellBannerLinkDetails | "onLinkClick"]?: never;
    };

/**
 * Pair loose link fields into a `UiShellBannerLink`. A callback wins over a URL, and a link without `linkText` is dropped, because neither half renders on its own.
 *
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export const getUiShellBannerLink = <OnLinkClick>({
  linkRel,
  linkTarget,
  linkText,
  linkUrl,
  onLinkClick,
}: UiShellBannerLinkDetails & {
  onLinkClick?: OnLinkClick;
}): UiShellBannerLink<OnLinkClick> => {
  if (linkText !== undefined && onLinkClick !== undefined) {
    return { linkText, onLinkClick };
  }

  if (linkText !== undefined && linkUrl !== undefined) {
    return { linkRel, linkTarget, linkText, linkUrl };
  }

  return {};
};

/**
 * What an app passes to show a banner in UI Shell.
 *
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type UiShellBannerContent = {
  /**
   * Called after UI Shell removes the banner when its close button is clicked. Use this additional callback to remember dismissal or update app state. When undefined, the close button is not shown.
   */
  onClose?: () => void;
} & Pick<
  UiShellBannerDetails,
  "role" | "severity" | "testId" | "text" | "translate"
> &
  UiShellBannerLink;

/**
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type ShowUiShellBannerArgs = Partial<
  Pick<UiShellBannerDetails, "bannerId">
> &
  UiShellBannerContent;

/**
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type UiShellBannerMessageBus = {
  /**
   * Permanently stop listening and release callbacks. Remove banners without a close button; banners with one remain in UI Shell. Create a new message bus to show more banners.
   */
  destroy: () => void;
  /**
   * Release a banner's app callbacks. Keep messages with a close button available for replay and remove banners without one. React consumers release automatically on unmount.
   */
  releaseBanner: (args: Pick<UiShellBannerDetails, "bannerId">) => void;
  /**
   * Remove a banner this message bus showed. Nothing happens for any other id.
   */
  removeBanner: (args: Pick<UiShellBannerDetails, "bannerId">) => void;
  /**
   * Show a banner at the top of UI Shell, or change one that's already showing. Pass the id it returned to change that banner; leave `bannerId` out to show a new one.
   */
  showBanner: (
    args: ShowUiShellBannerArgs,
  ) => Pick<UiShellBannerDetails, "bannerId">;
};

/**
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type CreateUiShellBannerMessageBusArgs = {
  /**
   * Carries banner messages between every app on the page and UI Shell.
   * @default a `createBrowserMessageBus` on `uiShellBannerMessageChannel`
   */
  bannerMessageBus?: MessageBus<UiShellBannerMessage>;
  /**
   * The window this code runs in. Unloading permanently disconnects this message bus and removes banners without a close button. Banners with a close button remain rendered.
   * @default window
   */
  ownerWindow?: Window;
};

type OwnedBanner = {
  bannerDetails: UiShellBannerDetails;
  onClose?: () => void;
  onLinkClick?: () => void;
};

// An array rather than a record keyed by id, so a replay keeps the order banners were first shown in, and an id such as `"constructor"` can't match an inherited property.
type UiShellBannerMessageBusStore = {
  isDestroyed: boolean;
  ownedBanners: OwnedBanner[];
};

/**
 * Create an app's connection for showing banners in Unified UI Shell, even though the app and UI Shell each bundle their own copy of Odyssey.
 *
 * UI Shell renders the banners and removes a banner when its close button is clicked. The app can remember dismissal through the additional `onClose` callback. Banners with a close button remain rendered when the app unloads or this connection is destroyed; banners without one are removed.
 *
 * Banners shown before UI Shell loads still appear, because UI Shell asks for them when it starts. It listens for messages only while it shows a banner, so an idle one costs nothing.
 *
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export const createUiShellBannerMessageBus = ({
  ownerWindow = window,
  bannerMessageBus = createBrowserMessageBus({
    messageChannel: uiShellBannerMessageChannel,
    ownerWindow,
  }),
}: CreateUiShellBannerMessageBusArgs = {}): UiShellBannerMessageBus => {
  const store = createStore<UiShellBannerMessageBusStore>({
    isDestroyed: false,
    ownedBanners: [],
  });

  const getOwnedBanners = () => store.getState("ownedBanners") ?? [];

  const getOwnedBanner = ({
    bannerId,
  }: Pick<UiShellBannerDetails, "bannerId">) =>
    getOwnedBanners().find(
      (ownedBanner) => ownedBanner.bannerDetails.bannerId === bannerId,
    );

  const handleBannerMessage = (bannerMessage: UiShellBannerMessage) => {
    if (bannerMessage.type === "banner/removed") {
      forgetBanner(bannerMessage.payload);
    }

    if (bannerMessage.type === "banner/allRequested") {
      // Read again before each send, because a synchronous bus can run a subscriber that removes or changes a banner partway through.
      getOwnedBanners().forEach(({ bannerDetails: { bannerId } }) => {
        const ownedBanner = getOwnedBanner({ bannerId });

        if (ownedBanner) {
          bannerMessageBus.publish(
            messageCreators.shown({ bannerDetails: ownedBanner.bannerDetails }),
          );
        }
      });
    }

    if (bannerMessage.type === "banner/closeClicked") {
      const onClose = getOwnedBanner(bannerMessage.payload)?.onClose;
      forgetBanner(bannerMessage.payload);
      onClose?.();
    }

    if (bannerMessage.type === "banner/linkClicked") {
      getOwnedBanner(bannerMessage.payload)?.onLinkClick?.();
    }
  };

  const destroy = () => {
    const removedBannerIds = getOwnedBanners()
      .filter(({ bannerDetails }) => !bannerDetails.hasCloseButton)
      .map(({ bannerDetails }) => bannerDetails.bannerId);

    store.setState("isDestroyed", true);
    store.setState("ownedBanners", []);
    sharedConnection.releaseAll();
    removedBannerIds.forEach((bannerId) => {
      bannerMessageBus.publish(messageCreators.removed({ bannerId }));
    });
  };

  // Each banner this message bus owns holds the connection, so it listens only while it shows one.
  const sharedConnection = createSharedConnection({
    closeConnection: ({ stopListening }) => stopListening(),
    openConnection: () => {
      const unsubscribeFromBannerMessages =
        bannerMessageBus.subscribe(handleBannerMessage);

      // A cached page can return with the same app, so its callback connection survives a back/forward cache pagehide.
      const stopWatchingPageUnload = watchPageUnload({
        onUnload: destroy,
        ownerWindow,
      });

      return {
        stopListening: () => {
          unsubscribeFromBannerMessages();
          stopWatchingPageUnload();
        },
      };
    },
  });

  const showBanner: UiShellBannerMessageBus["showBanner"] = ({
    bannerId = createUiShellBannerId(),
    onClose,
    onLinkClick,
    ...bannerContent
  }) => {
    if (store.getState("isDestroyed")) {
      throw new Error("Cannot show a banner after destroying its message bus.");
    }

    const bannerDetails: UiShellBannerDetails = {
      ...bannerContent,
      bannerId,
      hasCloseButton: onClose !== undefined,
      hasLinkClickListener: onLinkClick !== undefined,
    };

    sharedConnection.hold({ holderId: bannerId });

    const shownBanner = { bannerDetails, onClose, onLinkClick };

    store.setState(
      "ownedBanners",
      getReplacedOrAppended({
        getIsSameEntry: (ownedBanner) =>
          ownedBanner.bannerDetails.bannerId === bannerId,
        list: getOwnedBanners(),
        nextEntry: shownBanner,
      }),
    );

    bannerMessageBus.publish(messageCreators.shown({ bannerDetails }));

    return { bannerId };
  };

  const removeBanner: UiShellBannerMessageBus["removeBanner"] = ({
    bannerId,
  }) => {
    if (getOwnedBanner({ bannerId })) {
      forgetBanner({ bannerId });
      bannerMessageBus.publish(messageCreators.removed({ bannerId }));
    }
  };

  const forgetBanner = ({
    bannerId,
  }: Pick<UiShellBannerDetails, "bannerId">) => {
    store.setState(
      "ownedBanners",
      getOwnedBanners().filter(
        (ownedBanner) => ownedBanner.bannerDetails.bannerId !== bannerId,
      ),
    );
    sharedConnection.release({ holderId: bannerId });
  };

  const releaseBanner: UiShellBannerMessageBus["releaseBanner"] = ({
    bannerId,
  }) => {
    if (!getOwnedBanner({ bannerId })?.bannerDetails.hasCloseButton) {
      removeBanner({ bannerId });
      return;
    }

    store.setState(
      "ownedBanners",
      getOwnedBanners().map((ownedBanner) =>
        ownedBanner.bannerDetails.bannerId === bannerId
          ? { bannerDetails: ownedBanner.bannerDetails }
          : ownedBanner,
      ),
    );
  };

  return {
    destroy,
    releaseBanner,
    removeBanner,
    showBanner,
  };
};
