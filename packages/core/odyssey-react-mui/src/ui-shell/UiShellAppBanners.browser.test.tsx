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

import { renderWithOdysseyProvider } from "@okta/odyssey-test-tooling/browser";
import { memo, useCallback, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";
import { beforeEach, onTestFinished } from "vitest";
import { renderHook } from "vitest-browser-react";
import { page, userEvent } from "vitest/browser";

import { translate as odysseyTranslate } from "../i18n.generated/i18n.js";
import {
  createBrowserMessageBus,
  createUiShellBannerHost,
  createUiShellBannerMessageBus,
  uiShellBannerMessageChannel,
} from "../message-bus/index.js";
import { appendToSandbox } from "../test-utils/appendToSandbox.js";
import { UiShellBanner } from "../ui-shell-banners/UiShellBanner.js";
import { UiShellAppBanners } from "./UiShellAppBanners.js";

const DismissibleApp = memo(() => {
  const [isBannerVisible, setIsBannerVisible] = useState(true);

  const closeBanner = useCallback(() => {
    setIsBannerVisible(false);
  }, []);

  return isBannerVisible ? (
    <UiShellBanner
      onClose={closeBanner}
      severity="warning"
      text="Maintenance starts at 5pm."
    />
  ) : null;
});
DismissibleApp.displayName = "DismissibleApp";

// A layout effect runs before any passive effect, so this removes the app's container before the banner's own effects can see it connected.
const ContainerRemovingApp = memo(
  ({ containerElement }: { containerElement: Element }) => {
    useLayoutEffect(() => {
      containerElement.remove();
    }, [containerElement]);

    return (
      <UiShellBanner
        severity="warning"
        text="Banner from an app removed at once."
      />
    );
  },
);
ContainerRemovingApp.displayName = "ContainerRemovingApp";

const bannerTranslateModes = { yes: "yes", no: "no" } as const;

// Falling back to the main window would build the bus there and quietly test the wrong window, so a missing frame window fails the test instead.
const getIframeWindow = (iframeElement: HTMLIFrameElement) => {
  const { contentWindow } = iframeElement;

  if (!contentWindow) {
    throw new Error("The iframe has no window to run an app in.");
  }

  return contentWindow;
};

describe(UiShellAppBanners.displayName!, () => {
  beforeEach(() => {
    const bannerMessageBus = createBrowserMessageBus({
      messageChannel: uiShellBannerMessageChannel,
    });
    const bannerHost = createUiShellBannerHost({ bannerMessageBus });
    onTestFinished(async () => {
      bannerHost.getBanners().forEach(({ bannerId }) => {
        bannerMessageBus.publish(
          uiShellBannerMessageChannel.messageCreators.removed({ bannerId }),
        );
      });
      await expect.poll(() => bannerHost.getBanners()).toStrictEqual([]);
      bannerHost.destroy();
    });
  });
  test.each(Object.values(bannerTranslateModes))(
    "a migrating app supplies testId and translate=%s",
    async (translate) => {
      const { container } = await renderWithOdysseyProvider(
        <>
          <UiShellAppBanners />
          <UiShellBanner
            linkText="Status page"
            linkUrl="https://status.example.com"
            severity="warning"
            testId="maintenance-banner"
            text="Scheduled maintenance."
            translate={translate}
          />
        </>,
      );

      await expect
        .element(page.getByRole("alert"))
        .toHaveAttribute("data-se", "maintenance-banner");
      await expect
        .element(page.getByText("Scheduled maintenance."))
        .toHaveAttribute("translate", translate);
      await expect
        .element(
          page.getByText(odysseyTranslate("severity.warning"), { exact: true }),
        )
        .toHaveAttribute("translate", translate);
      await expect
        .element(page.getByRole("link", { name: "Status page" }))
        .toHaveAttribute("translate", translate);
      await expect(container).toBeAccessible();
    },
  );

  test("an app shows a banner", async () => {
    const { container } = await renderWithOdysseyProvider(
      <>
        <UiShellAppBanners />
        <UiShellBanner
          linkText="Status page"
          linkUrl="https://status.example.com"
          severity="info"
          text="Maintenance starts at 5pm."
        />
      </>,
    );

    await expect
      .element(page.getByText("Maintenance starts at 5pm."))
      .toBeVisible();

    await expect
      .element(page.getByRole("link", { name: "Status page" }))
      .toHaveAttribute("href", "https://status.example.com");

    await expect
      .element(page.getByRole("button", { name: "Close" }))
      .not.toBeInTheDocument();

    await expect(container).toBeAccessible();
  });

  test("the app unmounts its banner in the additional close callback", async () => {
    const { container } = await renderWithOdysseyProvider(
      <>
        <UiShellAppBanners />
        <DismissibleApp />
      </>,
    );

    await expect
      .element(page.getByText("Maintenance starts at 5pm."))
      .toBeVisible();

    await expect(container).toBeAccessible();

    await userEvent.click(page.getByRole("button", { name: "Close" }));

    await expect
      .element(page.getByText("Maintenance starts at 5pm."))
      .not.toBeInTheDocument();

    await expect(container).toBeAccessible();
  });

  test("the close callback leaves the component mounted", async () => {
    const onClose = vi.fn();

    const { container, rerender } = await renderWithOdysseyProvider(
      <>
        <UiShellAppBanners />
        <UiShellBanner
          onClose={onClose}
          severity="error"
          text="Your trial has ended."
        />
      </>,
    );

    await userEvent.click(page.getByRole("button", { name: "Close" }));

    await expect.poll(() => onClose.mock.calls.length).toBe(1);

    await expect
      .element(page.getByText("Your trial has ended."))
      .not.toBeInTheDocument();

    await rerender(
      <>
        <UiShellAppBanners key="remounted-shell" />
        <UiShellBanner
          onClose={onClose}
          severity="error"
          text="Your trial has ended."
        />
      </>,
    );
    await expect
      .element(page.getByText("Your trial has ended."))
      .not.toBeInTheDocument();

    await expect(container).toBeAccessible();
  });

  test("the link is clicked", async () => {
    const onLinkClick = vi.fn();

    // A route in the hash shows that the click left the URL alone. Starting from an empty hash would pass even if the link followed its `#` fallback.
    window.history.replaceState(null, "", "#current-route");

    const { container } = await renderWithOdysseyProvider(
      <>
        <UiShellAppBanners />
        <UiShellBanner
          linkText="Review changes"
          onLinkClick={onLinkClick}
          severity="info"
          text="Your policies changed."
        />
      </>,
    );

    await userEvent.click(page.getByRole("link", { name: "Review changes" }));

    await expect.poll(() => onLinkClick.mock.calls.length).toBe(1);

    expect(window.location.hash).toBe("#current-route");

    await expect(container).toBeAccessible();

    window.history.replaceState(null, "", window.location.pathname);
  });

  test("an app sends a link URL and listens for clicks", async () => {
    const bannerMessageBus = createBrowserMessageBus({
      messageChannel: uiShellBannerMessageChannel,
    });

    await renderWithOdysseyProvider(<UiShellAppBanners />);

    // Only a hand-written or older app can send both, since `showBanner`'s types don't allow it.
    bannerMessageBus.publish(
      uiShellBannerMessageChannel.messageCreators.shown({
        bannerDetails: {
          bannerId: "both-link-kinds",
          hasCloseButton: false,
          hasLinkClickListener: true,
          linkText: "Review changes",
          linkUrl: "https://example.com/changes",
          severity: "info",
          text: "Your policies changed.",
        },
      }),
    );

    await expect
      .element(page.getByRole("link", { name: "Review changes" }))
      .toHaveAttribute("href", "#");

    bannerMessageBus.publish(
      uiShellBannerMessageChannel.messageCreators.removed({
        bannerId: "both-link-kinds",
      }),
    );
  });

  test("a host page attaches the app's element after rendering, then removes it", async () => {
    const { act } = await renderHook(() => undefined);
    await renderWithOdysseyProvider(<UiShellAppBanners />);

    const appContainerElement = document.createElement("div");
    // The test library's `render` locates its container on the page, so a container that isn't attached yet needs React's own root.
    const appRoot = createRoot(appContainerElement);

    await act(() => {
      appRoot.render(
        <UiShellBanner severity="warning" text="Banner from a late app." />,
      );
    });

    await expect
      .element(page.getByText("Banner from a late app."))
      .toBeVisible();

    appendToSandbox(appContainerElement);

    await expect.poll(() => appContainerElement.isConnected).toBe(true);

    appContainerElement.remove();

    await expect
      .element(page.getByText("Banner from a late app."))
      .not.toBeInTheDocument();

    await act(() => {
      appRoot.unmount();
    });
  });

  test("a host page attaches and removes the app's element in the same task", async () => {
    const { act } = await renderHook(() => undefined);
    await renderWithOdysseyProvider(<UiShellAppBanners />);

    const appContainerElement = document.createElement("div");
    // The test library's `render` locates its container on the page, so a container that isn't attached yet needs React's own root.
    const appRoot = createRoot(appContainerElement);

    await act(() => {
      appRoot.render(
        <UiShellBanner severity="warning" text="Banner from a brief app." />,
      );
    });

    await expect
      .element(page.getByText("Banner from a brief app."))
      .toBeVisible();

    appendToSandbox(appContainerElement);
    appContainerElement.remove();

    await expect
      .element(page.getByText("Banner from a brief app."))
      .not.toBeInTheDocument();

    await act(() => {
      appRoot.unmount();
    });
  });

  test("a host page attaches the app's container, then empties it in the same task", async () => {
    const { act } = await renderHook(() => undefined);
    await renderWithOdysseyProvider(<UiShellAppBanners />);

    const appContainerElement = document.createElement("div");
    // The test library's `render` locates its container on the page, so a container that isn't attached yet needs React's own root.
    const appRoot = createRoot(appContainerElement);

    await act(() => {
      appRoot.render(
        <UiShellBanner severity="warning" text="Banner from an emptied app." />,
      );
    });

    await expect
      .element(page.getByText("Banner from an emptied app."))
      .toBeVisible();

    const hostElement = document.createElement("div");

    hostElement.append(appContainerElement);

    // By the time the observer reads its records, the added host no longer holds the banner's element. Only the removal record still does.
    appendToSandbox(hostElement);
    hostElement.replaceChildren();

    await expect
      .element(page.getByText("Banner from an emptied app."))
      .not.toBeInTheDocument();

    await act(() => {
      appRoot.unmount();
    });
  });

  test("a host page removes the app's element before the app's effects run", async () => {
    const { act } = await renderHook(() => undefined);
    await renderWithOdysseyProvider(<UiShellAppBanners />);

    const appContainerElement = appendToSandbox(document.createElement("div"));
    // The test library's `render` locates its container on the page after rendering, and this app removes its container while rendering.
    const appRoot = createRoot(appContainerElement);

    await act(() => {
      appRoot.render(
        <ContainerRemovingApp containerElement={appContainerElement} />,
      );
    });

    // Messages arrive in order, so once a later banner shows, anything the removed app sent has arrived too.
    await renderWithOdysseyProvider(
      <UiShellBanner severity="info" text="Banner from a later app." />,
    );

    await expect
      .element(page.getByText("Banner from a later app."))
      .toBeVisible();

    await expect
      .element(page.getByText("Banner from an app removed at once."))
      .not.toBeInTheDocument();

    await act(() => {
      appRoot.unmount();
    });
  });

  test("an app renders its banner into a same-origin iframe that is removed", async () => {
    await renderWithOdysseyProvider(<UiShellAppBanners />);

    const iframeElement = appendToSandbox(document.createElement("iframe"));
    const iframeBodyElement = iframeElement.contentDocument?.body ?? null;

    await renderWithOdysseyProvider(
      <>
        {iframeBodyElement &&
          createPortal(
            <UiShellBanner
              severity="info"
              text="Banner portaled into an iframe."
            />,
            iframeBodyElement,
          )}
      </>,
    );

    await expect
      .element(page.getByText("Banner portaled into an iframe."))
      .toBeVisible();

    iframeElement.remove();

    await expect
      .element(page.getByText("Banner portaled into an iframe."))
      .not.toBeInTheDocument();
  });

  test("the app's banner changes", async () => {
    const { container, rerender } = await renderWithOdysseyProvider(
      <>
        <UiShellAppBanners />
        <UiShellBanner severity="info" text="Saving." />
      </>,
    );

    await expect.element(page.getByText("Saving.")).toBeVisible();

    await rerender(
      <>
        <UiShellAppBanners />
        <UiShellBanner severity="success" text="Saved." />
      </>,
    );

    await expect.element(page.getByText("Saved.")).toBeVisible();

    await expect.element(page.getByText("Saving.")).not.toBeInTheDocument();

    expect(page.getByRole("alert").elements()).toHaveLength(1);

    await expect(container).toBeAccessible();
  });

  test("a host page removes the app's element without unmounting it", async () => {
    await renderWithOdysseyProvider(<UiShellAppBanners />);

    const appContainerElement = appendToSandbox(document.createElement("div"));

    await renderWithOdysseyProvider(
      <UiShellBanner severity="warning" text="Banner from a removed app." />,
      { container: appContainerElement },
    );

    await expect
      .element(page.getByText("Banner from a removed app."))
      .toBeVisible();

    appContainerElement.remove();

    await expect
      .element(page.getByText("Banner from a removed app."))
      .not.toBeInTheDocument();
  });

  test("a cached app's element returns repeatedly without a React remount", async () => {
    const { act } = await renderHook(() => undefined);
    const bannerHost = createUiShellBannerHost();
    onTestFinished(() => bannerHost.destroy());
    const onClose = vi.fn();
    const { container } = await renderWithOdysseyProvider(
      <UiShellAppBanners />,
    );
    const appContainerElement = appendToSandbox(document.createElement("div"));
    const { rerender } = await renderWithOdysseyProvider(
      <UiShellBanner
        onClose={onClose}
        severity="warning"
        text="Cached app banner."
      />,
      { container: appContainerElement },
    );

    await expect.element(page.getByText("Cached app banner.")).toBeVisible();
    const initialBanners = bannerHost.getBanners();
    expect(initialBanners).toHaveLength(1);
    await expect(container).toBeAccessible();

    await act(async () => {
      appContainerElement.remove();
      await Promise.resolve();
    });
    await expect.element(page.getByText("Cached app banner.")).toBeVisible();
    await expect(container).toBeAccessible();

    await rerender(
      <UiShellBanner
        onClose={onClose}
        severity="success"
        text="Updated cached app banner."
      />,
    );
    await expect
      .element(page.getByText("Updated cached app banner."))
      .toBeVisible();

    await act(async () => {
      appendToSandbox(appContainerElement);
      await Promise.resolve();
    });
    await expect
      .element(page.getByText("Updated cached app banner."))
      .toBeVisible();
    expect(bannerHost.getBanners()).toStrictEqual(
      initialBanners.map((bannerDetails) => ({
        ...bannerDetails,
        severity: "success",
        text: "Updated cached app banner.",
      })),
    );
    expect(page.getByRole("alert").elements()).toHaveLength(1);
    await expect(container).toBeAccessible();

    await act(async () => {
      appContainerElement.remove();
      await Promise.resolve();
    });
    await expect
      .element(page.getByText("Updated cached app banner."))
      .toBeVisible();
    await expect(container).toBeAccessible();
    await act(async () => {
      appendToSandbox(appContainerElement);
      await Promise.resolve();
    });
    await expect
      .element(page.getByText("Updated cached app banner."))
      .toBeVisible();
    expect(page.getByRole("alert").elements()).toHaveLength(1);
    await userEvent.click(page.getByRole("button", { name: "Close" }));
    await expect.poll(() => onClose.mock.calls.length).toBe(1);
    await expect(container).toBeAccessible();
  });

  test("a cached app without a close button returns repeatedly", async () => {
    const { act } = await renderHook(() => undefined);
    const bannerHost = createUiShellBannerHost();
    onTestFinished(() => bannerHost.destroy());
    const { container } = await renderWithOdysseyProvider(
      <UiShellAppBanners />,
    );
    const appContainerElement = appendToSandbox(document.createElement("div"));
    const { rerender } = await renderWithOdysseyProvider(
      <UiShellBanner severity="info" text="Cached app banner." />,
      { container: appContainerElement },
    );

    await expect.element(page.getByText("Cached app banner.")).toBeVisible();
    const initialBanners = bannerHost.getBanners();
    expect(initialBanners).toHaveLength(1);
    await expect(container).toBeAccessible();

    await act(async () => {
      appContainerElement.remove();
      await Promise.resolve();
    });
    await expect
      .element(page.getByText("Cached app banner."))
      .not.toBeInTheDocument();
    await expect(container).toBeAccessible();
    await rerender(
      <UiShellBanner severity="success" text="Updated cached app banner." />,
    );
    await expect
      .element(page.getByText("Updated cached app banner."))
      .not.toBeInTheDocument();

    await act(async () => {
      appendToSandbox(appContainerElement);
      await Promise.resolve();
    });
    await expect
      .element(page.getByText("Updated cached app banner."))
      .toBeVisible();
    const updatedBanners = initialBanners.map((bannerDetails) => ({
      ...bannerDetails,
      severity: "success",
      text: "Updated cached app banner.",
    }));
    expect(bannerHost.getBanners()).toStrictEqual(updatedBanners);
    await expect(container).toBeAccessible();

    await act(async () => {
      appContainerElement.remove();
      await Promise.resolve();
    });
    await expect
      .element(page.getByText("Updated cached app banner."))
      .not.toBeInTheDocument();
    await expect(container).toBeAccessible();
    await act(async () => {
      appendToSandbox(appContainerElement);
      await Promise.resolve();
    });
    await expect
      .element(page.getByText("Updated cached app banner."))
      .toBeVisible();
    expect(bannerHost.getBanners()).toStrictEqual(updatedBanners);
    expect(page.getByRole("alert").elements()).toHaveLength(1);
    await expect(container).toBeAccessible();
  });

  test.each([true, false])(
    "a banner changes close-button presence to %s before unmount",
    async (hasCloseButton) => {
      const onClose = vi.fn();
      const { container, rerender } = await renderWithOdysseyProvider(
        <>
          <UiShellAppBanners />
          <UiShellBanner
            onClose={hasCloseButton ? undefined : onClose}
            severity="info"
            text="Changing banner."
          />
        </>,
      );
      await expect.element(page.getByText("Changing banner.")).toBeVisible();
      await expect(container).toBeAccessible();
      await rerender(
        <>
          <UiShellAppBanners />
          <UiShellBanner
            onClose={hasCloseButton ? onClose : undefined}
            severity="info"
            text="Changing banner."
          />
        </>,
      );
      await expect.element(page.getByText("Changing banner.")).toBeVisible();
      expect(
        page.getByRole("button", { name: "Close" }).elements(),
      ).toHaveLength(hasCloseButton ? 1 : 0);
      await expect(container).toBeAccessible();
      await rerender(<UiShellAppBanners />);
      if (hasCloseButton) {
        await expect.element(page.getByText("Changing banner.")).toBeVisible();
        await expect(container).toBeAccessible();
        await userEvent.click(page.getByRole("button", { name: "Close" }));
      }
      await expect
        .element(page.getByText("Changing banner."))
        .not.toBeInTheDocument();
      expect(onClose).not.toHaveBeenCalled();
      await expect(container).toBeAccessible();
    },
  );

  test("a detached app changes its close button before returning", async () => {
    const { act } = await renderHook(() => undefined);
    const onClose = vi.fn();
    const { container } = await renderWithOdysseyProvider(
      <UiShellAppBanners />,
    );
    const appContainerElement = appendToSandbox(document.createElement("div"));
    const { rerender } = await renderWithOdysseyProvider(
      <UiShellBanner
        onClose={onClose}
        severity="info"
        text="Changing banner."
      />,
      { container: appContainerElement },
    );
    await expect.element(page.getByText("Changing banner.")).toBeVisible();
    await expect(container).toBeAccessible();
    await act(async () => {
      appContainerElement.remove();
      await Promise.resolve();
    });
    await expect.element(page.getByText("Changing banner.")).toBeVisible();
    await expect(container).toBeAccessible();

    await rerender(<UiShellBanner severity="info" text="Changing banner." />);
    await expect
      .element(page.getByText("Changing banner."))
      .not.toBeInTheDocument();
    await expect(container).toBeAccessible();
    await rerender(
      <UiShellBanner
        onClose={onClose}
        severity="info"
        text="Changing banner."
      />,
    );
    await expect.element(page.getByText("Changing banner.")).toBeVisible();
    await expect(container).toBeAccessible();

    await act(async () => {
      appendToSandbox(appContainerElement);
      await Promise.resolve();
    });
    await rerender(<UiShellBanner severity="info" text="Changing banner." />);
    await expect.element(page.getByText("Changing banner.")).toBeVisible();
    await expect
      .element(page.getByRole("button", { name: "Close" }))
      .not.toBeInTheDocument();
    await expect(container).toBeAccessible();
    await act(async () => {
      appContainerElement.remove();
      await Promise.resolve();
    });
    await expect
      .element(page.getByText("Changing banner."))
      .not.toBeInTheDocument();
    await expect(container).toBeAccessible();
    await act(async () => {
      appendToSandbox(appContainerElement);
      await Promise.resolve();
    });
    await expect.element(page.getByText("Changing banner.")).toBeVisible();
    await expect(container).toBeAccessible();
  });

  test("a cached app unmounts while its element is detached", async () => {
    const { act } = await renderHook(() => undefined);
    const { container } = await renderWithOdysseyProvider(
      <UiShellAppBanners />,
    );
    const appContainerElement = appendToSandbox(document.createElement("div"));
    const { unmount } = await renderWithOdysseyProvider(
      <UiShellBanner severity="warning" text="Cached app banner." />,
      { container: appContainerElement },
    );
    await expect.element(page.getByText("Cached app banner.")).toBeVisible();
    await expect(container).toBeAccessible();
    await act(async () => {
      appContainerElement.remove();
      await Promise.resolve();
    });
    await expect
      .element(page.getByText("Cached app banner."))
      .not.toBeInTheDocument();
    await expect(container).toBeAccessible();
    await unmount();
    await act(async () => {
      appendToSandbox(appContainerElement);
      await Promise.resolve();
    });
    await renderWithOdysseyProvider(
      <UiShellBanner severity="info" text="Banner from a later app." />,
    );
    await expect
      .element(page.getByText("Banner from a later app."))
      .toBeVisible();
    await expect
      .element(page.getByText("Cached app banner."))
      .not.toBeInTheDocument();
    expect(page.getByRole("alert").elements()).toHaveLength(1);
    await expect(container).toBeAccessible();
  });

  test("an app in a same-origin iframe is removed", async () => {
    const { container } = await renderWithOdysseyProvider(
      <UiShellAppBanners />,
    );

    const iframeElement = appendToSandbox(document.createElement("iframe"));
    const iframeWindow = getIframeWindow(iframeElement);
    const onClose = vi.fn();
    const appMessageBus = createUiShellBannerMessageBus({
      ownerWindow: iframeWindow,
    });

    appMessageBus.showBanner({
      severity: "info",
      text: "Banner from an iframe.",
    });
    appMessageBus.showBanner({
      onClose,
      severity: "warning",
      text: "Closeable banner from an iframe.",
    });

    await expect
      .element(page.getByText("Banner from an iframe.", { exact: true }))
      .toBeVisible();
    await expect
      .element(page.getByText("Closeable banner from an iframe."))
      .toBeVisible();
    await expect(container).toBeAccessible();

    // Removing an iframe unloads its document, as a reload does, and no React cleanup runs inside it.
    iframeElement.remove();

    await expect
      .element(page.getByText("Banner from an iframe.", { exact: true }))
      .not.toBeInTheDocument();
    await expect
      .element(page.getByText("Closeable banner from an iframe."))
      .toBeVisible();
    await expect(container).toBeAccessible();
    await userEvent.click(page.getByRole("button", { name: "Close" }));
    await expect
      .element(page.getByText("Closeable banner from an iframe."))
      .not.toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
    await expect(container).toBeAccessible();
  });

  test("a banner without a close button unmounts", async () => {
    const { container, rerender } = await renderWithOdysseyProvider(
      <>
        <UiShellAppBanners />
        <UiShellBanner severity="info" text="App-scoped message." />
      </>,
    );
    await expect.element(page.getByText("App-scoped message.")).toBeVisible();
    await expect(container).toBeAccessible();
    await rerender(<UiShellAppBanners />);
    await expect
      .element(page.getByText("App-scoped message."))
      .not.toBeInTheDocument();
    await expect(container).toBeAccessible();
  });

  test("the app's banner unmounts", async () => {
    const onClose = vi.fn();
    const { container, rerender } = await renderWithOdysseyProvider(
      <>
        <UiShellAppBanners />
        <UiShellBanner onClose={onClose} severity="success" text="Saved." />
      </>,
    );

    await expect.element(page.getByText("Saved.")).toBeVisible();
    await expect(container).toBeAccessible();

    await rerender(<UiShellAppBanners />);

    await expect.element(page.getByText("Saved.")).toBeVisible();
    await expect(container).toBeAccessible();
    await userEvent.click(page.getByRole("button", { name: "Close" }));
    await expect.element(page.getByText("Saved.")).not.toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
    await expect(container).toBeAccessible();
  });

  test("UI Shell renders after an app showed a banner", async () => {
    const appBannerMessageBus = createUiShellBannerMessageBus();

    appBannerMessageBus.showBanner({
      severity: "info",
      text: "Shown before UI Shell.",
    });

    await renderWithOdysseyProvider(<UiShellAppBanners />);

    await expect
      .element(page.getByText("Shown before UI Shell."))
      .toBeVisible();

    appBannerMessageBus.destroy();
  });
});
