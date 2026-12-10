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
import {
  type UiShellBannerDetails,
  type UiShellBannerMessage,
  uiShellBannerMessageChannel,
} from "./uiShellBannerMessageChannel.js";

const { messageCreators } = uiShellBannerMessageChannel;

const createBannerDetails = ({
  bannerId,
  text,
}: Pick<UiShellBannerDetails, "bannerId" | "text">): UiShellBannerDetails => ({
  bannerId,
  hasCloseButton: true,
  hasLinkClickListener: false,
  severity: "info",
  text,
});

const renderHost = () => {
  const bannerMessageBus = createMessageBus<UiShellBannerMessage>();
  const bannerHost = createUiShellBannerHost({ bannerMessageBus });

  return { bannerHost, bannerMessageBus };
};

describe(createUiShellBannerHost.name, () => {
  test("an app shows two banners, then changes the first", () => {
    const { bannerHost, bannerMessageBus } = renderHost();

    bannerMessageBus.publish(
      messageCreators.shown({
        bannerDetails: createBannerDetails({ bannerId: "first", text: "One" }),
      }),
    );
    bannerMessageBus.publish(
      messageCreators.shown({
        bannerDetails: createBannerDetails({ bannerId: "second", text: "Two" }),
      }),
    );
    bannerMessageBus.publish(
      messageCreators.shown({
        bannerDetails: createBannerDetails({
          bannerId: "first",
          text: "Changed",
        }),
      }),
    );

    expect(bannerHost.getBanners()).toStrictEqual([
      createBannerDetails({ bannerId: "first", text: "Changed" }),
      createBannerDetails({ bannerId: "second", text: "Two" }),
    ]);
  });

  test("an app removes a banner the host never received", () => {
    const { bannerHost, bannerMessageBus } = renderHost();
    const publishedBanners = vi.fn();

    bannerHost.subscribeToBanners(publishedBanners);
    bannerMessageBus.publish(messageCreators.removed({ bannerId: "unknown" }));

    expect(publishedBanners).not.toHaveBeenCalled();
  });

  test("the user clicks a banner's close button and link", () => {
    const { bannerHost, bannerMessageBus } = renderHost();
    const publishedMessages = vi.fn();

    bannerMessageBus.publish(
      messageCreators.shown({
        bannerDetails: createBannerDetails({ bannerId: "first", text: "One" }),
      }),
    );
    bannerMessageBus.subscribe(publishedMessages);
    bannerHost.sendBannerLinkClick({ bannerId: "first" });
    bannerHost.sendBannerCloseClick({ bannerId: "first" });

    expect(bannerHost.getBanners()).toStrictEqual([]);
    expect(publishedMessages.mock.calls).toStrictEqual([
      [messageCreators.linkClicked({ bannerId: "first" })],
      [messageCreators.closeClicked({ bannerId: "first" })],
    ]);
  });

  test("the host asks for banners, then is destroyed", () => {
    const { bannerHost, bannerMessageBus } = renderHost();
    const publishedMessages = vi.fn();

    bannerMessageBus.subscribe(publishedMessages);
    bannerHost.requestBanners();
    bannerHost.destroy();
    bannerMessageBus.publish(
      messageCreators.shown({
        bannerDetails: createBannerDetails({ bannerId: "late", text: "Late" }),
      }),
    );

    expect(bannerHost.getBanners()).toStrictEqual([]);
    expect(publishedMessages.mock.calls).toStrictEqual([
      [messageCreators.allRequested({})],
      [
        messageCreators.shown({
          bannerDetails: createBannerDetails({
            bannerId: "late",
            text: "Late",
          }),
        }),
      ],
    ]);
  });
});
