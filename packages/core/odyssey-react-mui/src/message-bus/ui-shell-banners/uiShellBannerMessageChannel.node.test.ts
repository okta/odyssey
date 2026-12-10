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

import { expectTypeOf } from "vitest";

import type { BannerProps } from "../../Banner.js";
import type { UiShellBannerProps } from "../../ui-shell-banners/UiShellBanner.js";

import {
  createUiShellBannerId,
  type UiShellBannerDetails,
  uiShellBannerMessageChannel,
} from "./uiShellBannerMessageChannel.js";

// The banner prefix followed by a `createUniqueId` value: up to six lowercase letters or digits, starting with a letter. Up to, not exactly, because `Math.random().toString(36)` can come out shorter. Anchored so a second id or a stray suffix can't pass.
const UI_SHELL_BANNER_ID = /^odyssey-ui-shell-banner-[a-z][a-z0-9]{0,5}$/;

const { isMessage } = uiShellBannerMessageChannel;

describe("uiShellBannerMessageChannel", () => {
  // The wire format copies these instead of importing them, to keep MUI out of the message bus, so this catches the two drifting apart.
  test("severity and role match the existing Banner API", () => {
    expectTypeOf<UiShellBannerDetails["severity"]>().toEqualTypeOf<
      BannerProps["severity"]
    >();
    expectTypeOf<UiShellBannerDetails["role"]>().toEqualTypeOf<
      BannerProps["role"]
    >();
  });

  test("migration attributes match the existing Banner API", () => {
    expectTypeOf<
      Pick<UiShellBannerProps, "testId" | "translate">
    >().toEqualTypeOf<Pick<BannerProps, "testId" | "translate">>();
  });

  test.each([
    {
      attributes: { testId: "existing-selector", translate: "yes" },
      isValid: true,
      scenario: "existing selector with translation enabled",
    },
    {
      attributes: { translate: "no" },
      isValid: true,
      scenario: "translation disabled",
    },
    {
      attributes: {},
      isValid: true,
      scenario: "an older message without migration attributes",
    },
    {
      attributes: { testId: 42 },
      isValid: false,
      scenario: "a non-string selector",
    },
    {
      attributes: { translate: true },
      isValid: false,
      scenario: "a boolean translation setting",
    },
    {
      attributes: { translate: "auto" },
      isValid: false,
      scenario: "an unknown translation setting",
    },
  ])("$scenario", ({ attributes, isValid }) => {
    expect(
      isMessage({
        payload: {
          bannerDetails: {
            bannerId: "migration-banner",
            hasCloseButton: false,
            hasLinkClickListener: false,
            severity: "info",
            text: "Text",
            ...attributes,
          },
        },
        type: "banner/shown",
      }),
    ).toBe(isValid);
  });

  test("a banner id", () => {
    expect(createUiShellBannerId()).toMatch(UI_SHELL_BANNER_ID);
  });

  test.each([
    {
      payload: {
        bannerDetails: {
          bannerId: "id",
          hasCloseButton: true,
          hasLinkClickListener: false,
          linkText: "Learn more",
          linkUrl: "https://example.com",
          role: "status",
          severity: "info",
          text: "Text",
        },
      },
      type: "banner/shown",
    },
    { payload: { bannerId: "id" }, type: "banner/removed" },
    { payload: { bannerId: "id" }, type: "banner/closeClicked" },
    { payload: { bannerId: "id" }, type: "banner/linkClicked" },
    { payload: {}, type: "banner/allRequested" },
  ])("message of type $type", (message) => {
    expect(isMessage(message)).toBe(true);
  });

  test.each([
    {
      message: {
        payload: {
          bannerDetails: {
            bannerId: "id",
            hasCloseButton: false,
            hasLinkClickListener: false,
            severity: "danger",
            text: "Text",
          },
        },
        type: "banner/shown",
      },
      scenario: "unknown severity",
    },
    {
      message: {
        payload: {
          bannerDetails: {
            bannerId: "id",
            hasCloseButton: false,
            hasLinkClickListener: false,
            linkUrl: 42,
            severity: "info",
            text: "Text",
          },
        },
        type: "banner/shown",
      },
      scenario: "non-string link URL",
    },
    {
      message: {
        payload: {
          bannerDetails: {
            bannerId: "id",
            severity: "info",
            text: "Text",
          },
        },
        type: "banner/shown",
      },
      scenario: "missing listener flags",
    },
    {
      message: { payload: {}, type: "banner/removed" },
      scenario: "removal without an id",
    },
    {
      message: { payload: { bannerId: "id" }, type: "banner/hidden" },
      scenario: "unknown type",
    },
    { message: null, scenario: "null" },
    { message: "banner/allRequested", scenario: "bare string" },
    {
      message: { bannerId: "id", type: "banner/removed" },
      scenario: "fields outside the payload",
    },
  ])("$scenario", ({ message }) => {
    expect(isMessage(message)).toBe(false);
  });
});
