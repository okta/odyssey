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

import { createMessageBus } from "../../tools/createMessageBus.js";
import { createUiShellBannerHost } from "./createUiShellBannerHost.js";
import { createUiShellBannerMessageBus } from "./createUiShellBannerMessageBus.js";
import {
  type UiShellBannerMessage,
  uiShellBannerMessageChannel,
} from "./uiShellBannerMessageChannel.js";

/**
 * Stands in for the app's `window` so a node test can unload it. Only `pagehide` is ever registered.
 */
const createFakeOwnerWindow = () => {
  const pageEventTarget = new EventTarget();

  return {
    ownerWindow: pageEventTarget as unknown as Window,
    unload: ({ isPersisted }: { isPersisted: boolean }) => {
      const pageHideEvent = new Event("pagehide");

      Object.defineProperty(pageHideEvent, "persisted", {
        value: isPersisted,
      });

      pageEventTarget.dispatchEvent(pageHideEvent);
    },
  };
};

const renderPage = () => {
  const bannerMessageBus = createMessageBus<UiShellBannerMessage>();
  const fakeOwnerWindow = createFakeOwnerWindow();

  const bannerHost = createUiShellBannerHost({ bannerMessageBus });
  const appMessageBus = createUiShellBannerMessageBus({
    bannerMessageBus,
    ownerWindow: fakeOwnerWindow.ownerWindow,
  });

  return { appMessageBus, bannerHost, bannerMessageBus, fakeOwnerWindow };
};

describe(createUiShellBannerMessageBus.name, () => {
  test("showing a banner", () => {
    const { appMessageBus, bannerHost } = renderPage();

    appMessageBus.showBanner({
      bannerId: "maintenance",
      linkText: "Status page",
      linkUrl: "https://status.example.com",
      severity: "warning",
      text: "Maintenance starts at 5pm.",
    });

    expect(bannerHost.getBanners()).toStrictEqual([
      {
        bannerId: "maintenance",
        hasCloseButton: false,
        hasLinkClickListener: false,
        linkText: "Status page",
        linkUrl: "https://status.example.com",
        severity: "warning",
        text: "Maintenance starts at 5pm.",
      },
    ]);
  });

  test("showing a banner without an id", () => {
    const { appMessageBus, bannerHost } = renderPage();

    const { bannerId } = appMessageBus.showBanner({
      severity: "info",
      text: "Welcome back.",
    });

    expect(bannerHost.getBanners()).toStrictEqual([
      {
        bannerId,
        hasCloseButton: false,
        hasLinkClickListener: false,
        severity: "info",
        text: "Welcome back.",
      },
    ]);
  });

  test("showing a banner again with the same id", () => {
    const { appMessageBus, bannerHost } = renderPage();

    appMessageBus.showBanner({
      bannerId: "first",
      severity: "info",
      text: "First",
    });
    appMessageBus.showBanner({
      bannerId: "second",
      severity: "info",
      text: "Second",
    });
    appMessageBus.showBanner({
      bannerId: "first",
      severity: "error",
      text: "First, updated",
    });

    expect(bannerHost.getBanners()).toStrictEqual([
      {
        bannerId: "first",
        hasCloseButton: false,
        hasLinkClickListener: false,
        severity: "error",
        text: "First, updated",
      },
      {
        bannerId: "second",
        hasCloseButton: false,
        hasLinkClickListener: false,
        severity: "info",
        text: "Second",
      },
    ]);
  });

  test("UI Shell clicks the close button", () => {
    const { appMessageBus, bannerHost } = renderPage();

    const onClose = vi.fn();

    appMessageBus.showBanner({
      bannerId: "dismissible",
      onClose,
      severity: "info",
      text: "Dismiss me.",
    });

    bannerHost.sendBannerCloseClick({ bannerId: "dismissible" });

    expect(onClose).toHaveBeenCalledTimes(1);

    expect(bannerHost.getBanners()).toStrictEqual([]);
    bannerHost.requestBanners();
    expect(bannerHost.getBanners()).toStrictEqual([]);
  });

  test("the app removes its banner after a close click", () => {
    const { appMessageBus, bannerHost } = renderPage();

    appMessageBus.showBanner({
      bannerId: "dismissible",
      onClose: () => {
        appMessageBus.removeBanner({ bannerId: "dismissible" });
      },
      severity: "info",
      text: "Dismiss me.",
    });

    bannerHost.sendBannerCloseClick({ bannerId: "dismissible" });

    expect(bannerHost.getBanners()).toStrictEqual([]);
  });

  test("UI Shell clicks the link", () => {
    const { appMessageBus, bannerHost } = renderPage();

    const onLinkClick = vi.fn();

    appMessageBus.showBanner({
      bannerId: "linked",
      linkText: "Learn more",
      onLinkClick,
      severity: "info",
      text: "Something changed.",
    });

    bannerHost.sendBannerLinkClick({ bannerId: "linked" });

    expect(onLinkClick).toHaveBeenCalledTimes(1);
  });

  test("a click on another app's banner", () => {
    const {
      appMessageBus: firstAppMessageBus,
      bannerHost,
      bannerMessageBus,
    } = renderPage();
    const secondAppMessageBus = createUiShellBannerMessageBus({
      bannerMessageBus,
      ownerWindow: createFakeOwnerWindow().ownerWindow,
    });

    const firstAppOnClose = vi.fn();
    const secondAppOnClose = vi.fn();

    firstAppMessageBus.showBanner({
      bannerId: "first-app",
      onClose: firstAppOnClose,
      severity: "info",
      text: "First app",
    });
    secondAppMessageBus.showBanner({
      bannerId: "second-app",
      onClose: secondAppOnClose,
      severity: "info",
      text: "Second app",
    });

    bannerHost.sendBannerCloseClick({ bannerId: "second-app" });

    expect(firstAppOnClose).not.toHaveBeenCalled();
    expect(secondAppOnClose).toHaveBeenCalledTimes(1);
  });

  test("removing another app's banner", () => {
    const {
      appMessageBus: firstAppMessageBus,
      bannerHost,
      bannerMessageBus,
    } = renderPage();
    const secondAppMessageBus = createUiShellBannerMessageBus({
      bannerMessageBus,
      ownerWindow: createFakeOwnerWindow().ownerWindow,
    });

    firstAppMessageBus.showBanner({
      bannerId: "first-app",
      severity: "info",
      text: "First app",
    });

    secondAppMessageBus.removeBanner({ bannerId: "first-app" });

    expect(bannerHost.getBanners()).toStrictEqual([
      {
        bannerId: "first-app",
        hasCloseButton: false,
        hasLinkClickListener: false,
        severity: "info",
        text: "First app",
      },
    ]);
  });

  test("UI Shell loads after the app showed a banner", () => {
    const bannerMessageBus = createMessageBus<UiShellBannerMessage>();

    const appMessageBus = createUiShellBannerMessageBus({
      bannerMessageBus,
      ownerWindow: createFakeOwnerWindow().ownerWindow,
    });

    appMessageBus.showBanner({
      bannerId: "early",
      severity: "success",
      text: "Saved.",
    });

    const bannerHost = createUiShellBannerHost({ bannerMessageBus });

    expect(bannerHost.getBanners()).toStrictEqual([]);

    bannerHost.requestBanners();

    expect(bannerHost.getBanners()).toStrictEqual([
      {
        bannerId: "early",
        hasCloseButton: false,
        hasLinkClickListener: false,
        severity: "success",
        text: "Saved.",
      },
    ]);
  });

  test("destroying the message bus", () => {
    const { appMessageBus, bannerHost, bannerMessageBus } = renderPage();
    const onClose = vi.fn();
    appMessageBus.showBanner({
      bannerId: "first",
      onClose,
      severity: "info",
      text: "First",
    });
    appMessageBus.showBanner({
      bannerId: "second",
      severity: "info",
      text: "Second",
    });
    const initialBanners = bannerHost.getBanners();
    const publish = vi.fn();
    const unsubscribe = bannerMessageBus.subscribe(publish);
    appMessageBus.destroy();
    appMessageBus.destroy();
    expect(bannerHost.getBanners()).toStrictEqual(
      initialBanners.filter(({ hasCloseButton }) => hasCloseButton),
    );
    expect(publish.mock.calls).toStrictEqual([
      [
        uiShellBannerMessageChannel.messageCreators.removed({
          bannerId: "second",
        }),
      ],
    ]);
    bannerHost.sendBannerCloseClick({ bannerId: "first" });
    expect(onClose).not.toHaveBeenCalled();
    unsubscribe();
  });

  test("the app's window unloads", () => {
    const { appMessageBus, bannerHost, fakeOwnerWindow } = renderPage();
    const onClose = vi.fn();
    appMessageBus.showBanner({
      bannerId: "from-iframe",
      onClose,
      severity: "info",
      text: "From an iframe",
    });
    appMessageBus.showBanner({
      bannerId: "app-scoped",
      severity: "info",
      text: "Until the app leaves",
    });
    const initialBanners = bannerHost.getBanners();
    fakeOwnerWindow.unload({ isPersisted: false });
    expect(bannerHost.getBanners()).toStrictEqual(
      initialBanners.filter(({ hasCloseButton }) => hasCloseButton),
    );
    bannerHost.requestBanners();
    expect(bannerHost.getBanners()).toStrictEqual(
      initialBanners.filter(({ hasCloseButton }) => hasCloseButton),
    );
    bannerHost.sendBannerCloseClick({ bannerId: "from-iframe" });
    expect(bannerHost.getBanners()).toStrictEqual([]);
    expect(onClose).not.toHaveBeenCalled();
  });

  test("the app's window goes into the back/forward cache", () => {
    const { appMessageBus, bannerHost, fakeOwnerWindow } = renderPage();

    appMessageBus.showBanner({
      bannerId: "cached",
      severity: "info",
      text: "Cached",
    });

    fakeOwnerWindow.unload({ isPersisted: true });

    expect(bannerHost.getBanners()).toStrictEqual([
      {
        bannerId: "cached",
        hasCloseButton: false,
        hasLinkClickListener: false,
        severity: "info",
        text: "Cached",
      },
    ]);
  });

  test("showing a banner after destroying the message bus", () => {
    const { appMessageBus, bannerHost, bannerMessageBus } = renderPage();
    const subscribe = vi.fn(bannerMessageBus.subscribe);
    const terminalMessageBus = createUiShellBannerMessageBus({
      bannerMessageBus: { publish: bannerMessageBus.publish, subscribe },
      ownerWindow: createFakeOwnerWindow().ownerWindow,
    });
    appMessageBus.showBanner({
      bannerId: "before",
      severity: "info",
      text: "Before",
    });
    const initialBanners = bannerHost.getBanners();
    terminalMessageBus.destroy();
    expect(() =>
      terminalMessageBus.showBanner({
        bannerId: "after",
        severity: "info",
        text: "After",
      }),
    ).toThrow("Cannot show a banner after destroying its message bus.");
    expect(subscribe).not.toHaveBeenCalled();
    expect(bannerHost.getBanners()).toStrictEqual(initialBanners);
  });

  test("an app that shows no banner", () => {
    const bannerMessageBus = createMessageBus<UiShellBannerMessage>();
    const subscribe = vi.fn(bannerMessageBus.subscribe);

    createUiShellBannerMessageBus({
      bannerMessageBus: { publish: bannerMessageBus.publish, subscribe },
      ownerWindow: createFakeOwnerWindow().ownerWindow,
    });

    expect(subscribe).not.toHaveBeenCalled();
  });

  test("UI Shell loads after the app showed banners with number-like ids", () => {
    const bannerMessageBus = createMessageBus<UiShellBannerMessage>();

    const appMessageBus = createUiShellBannerMessageBus({
      bannerMessageBus,
      ownerWindow: createFakeOwnerWindow().ownerWindow,
    });

    appMessageBus.showBanner({ bannerId: "2", severity: "info", text: "Two" });
    appMessageBus.showBanner({ bannerId: "1", severity: "info", text: "One" });

    const bannerHost = createUiShellBannerHost({ bannerMessageBus });

    bannerHost.requestBanners();

    expect(
      bannerHost.getBanners().map(({ bannerId }) => bannerId),
    ).toStrictEqual(["2", "1"]);
  });

  test("removing an id that matches an inherited property", () => {
    const {
      appMessageBus: firstAppMessageBus,
      bannerHost,
      bannerMessageBus,
    } = renderPage();
    const secondAppMessageBus = createUiShellBannerMessageBus({
      bannerMessageBus,
      ownerWindow: createFakeOwnerWindow().ownerWindow,
    });

    firstAppMessageBus.showBanner({
      bannerId: "constructor",
      severity: "info",
      text: "First app",
    });

    secondAppMessageBus.removeBanner({ bannerId: "constructor" });

    expect(bannerHost.getBanners()).toStrictEqual([
      {
        bannerId: "constructor",
        hasCloseButton: false,
        hasLinkClickListener: false,
        severity: "info",
        text: "First app",
      },
    ]);
  });

  test("UI Shell replies to a removal by showing the app another banner", () => {
    const { appMessageBus, bannerHost, bannerMessageBus } = renderPage();

    const onClose = vi.fn();

    appMessageBus.showBanner({
      bannerId: "first",
      severity: "info",
      text: "First",
    });

    const unsubscribe = bannerMessageBus.subscribe((bannerMessage) => {
      if (bannerMessage.type === "banner/removed") {
        unsubscribe();

        appMessageBus.showBanner({
          bannerId: "replacement",
          onClose,
          severity: "info",
          text: "Replacement",
        });
      }
    });

    appMessageBus.removeBanner({ bannerId: "first" });

    bannerHost.sendBannerCloseClick({ bannerId: "replacement" });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test("a component releases a banner without a close button", () => {
    const { appMessageBus, bannerHost } = renderPage();
    appMessageBus.showBanner({
      bannerId: "app-scoped",
      severity: "info",
      text: "App-scoped message",
    });
    appMessageBus.releaseBanner({ bannerId: "app-scoped" });
    expect(bannerHost.getBanners()).toStrictEqual([]);
    bannerHost.requestBanners();
    expect(bannerHost.getBanners()).toStrictEqual([]);
  });

  test.each([true, false])(
    "a component changes close-button presence to %s before release",
    (hasCloseButton) => {
      const { appMessageBus, bannerHost } = renderPage();
      const onClose = vi.fn();
      appMessageBus.showBanner({
        bannerId: "changing",
        onClose: hasCloseButton ? undefined : onClose,
        severity: "info",
        text: "Changing banner",
      });
      appMessageBus.showBanner({
        bannerId: "changing",
        onClose: hasCloseButton ? onClose : undefined,
        severity: "info",
        text: "Changing banner",
      });
      const currentBanners = bannerHost.getBanners();
      appMessageBus.releaseBanner({ bannerId: "changing" });
      const expectedBanners = currentBanners.filter(
        ({ hasCloseButton }) => hasCloseButton,
      );
      expect(bannerHost.getBanners()).toStrictEqual(expectedBanners);
      bannerHost.requestBanners();
      expect(bannerHost.getBanners()).toStrictEqual(expectedBanners);
      bannerHost.sendBannerCloseClick({ bannerId: "changing" });
      expect(bannerHost.getBanners()).toStrictEqual([]);
      expect(onClose).not.toHaveBeenCalled();
    },
  );

  test("a component releases its callbacks before UI Shell loads", () => {
    const { appMessageBus, bannerHost, bannerMessageBus } = renderPage();
    const onClose = vi.fn();
    const onLinkClick = vi.fn();
    appMessageBus.showBanner({
      bannerId: "retained",
      onClose,
      linkText: "Details",
      onLinkClick,
      severity: "info",
      text: "Retained message",
    });
    const initialBanners = bannerHost.getBanners();
    appMessageBus.releaseBanner({ bannerId: "retained" });
    expect(bannerHost.getBanners()).toStrictEqual(initialBanners);
    const laterHost = createUiShellBannerHost({ bannerMessageBus });
    laterHost.requestBanners();
    expect(laterHost.getBanners()).toStrictEqual(initialBanners);
    bannerHost.sendBannerLinkClick({ bannerId: "retained" });
    bannerHost.sendBannerCloseClick({ bannerId: "retained" });
    expect(onClose).not.toHaveBeenCalled();
    expect(onLinkClick).not.toHaveBeenCalled();
    laterHost.destroy();
  });

  test("UI Shell removes a banner while the app replays its banners", () => {
    const bannerMessageBus = createMessageBus<UiShellBannerMessage>();

    const appMessageBus = createUiShellBannerMessageBus({
      bannerMessageBus,
      ownerWindow: createFakeOwnerWindow().ownerWindow,
    });

    appMessageBus.showBanner({
      bannerId: "first",
      severity: "info",
      text: "A",
    });
    appMessageBus.showBanner({
      bannerId: "second",
      severity: "info",
      text: "B",
    });

    const bannerHost = createUiShellBannerHost({ bannerMessageBus });

    const unsubscribe = bannerHost.subscribeToBanners(() => {
      unsubscribe();
      appMessageBus.removeBanner({ bannerId: "second" });
    });

    bannerHost.requestBanners();

    expect(bannerHost.getBanners()).toStrictEqual([
      {
        bannerId: "first",
        hasCloseButton: false,
        hasLinkClickListener: false,
        severity: "info",
        text: "A",
      },
    ]);
  });
});
