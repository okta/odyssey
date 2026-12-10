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

import { createPrefixedUniqueId } from "../../createUniqueId.js";
import {
  createMessageChannel,
  type MessageOf,
} from "../createMessageChannel.js";
import {
  createHasStringField,
  createIsOneOf,
  isEmptyPayload,
  isOptionalString,
  isRecord,
} from "../messageGuards.js";

// Frozen at protocol version 1 rather than read from `Banner`, so the wire format never changes because a component did, and this folder never imports MUI.
/**
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export const uiShellBannerSeverityValues = [
  "success",
  "info",
  "warning",
  "error",
] as const;

/**
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export const uiShellBannerRoleValues = ["status", "alert"] as const;

const uiShellBannerTranslateValues = { yes: "yes", no: "no" } as const;

/**
 * What an app sends UI Shell so it can render a `Banner`. Every field survives `postMessage`, so callbacks are replaced by flags saying whether the app listens for them.
 *
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type UiShellBannerDetails = {
  /**
   * Identifies the banner across every app on the page, so a close or link click only reaches the app that owns it. Generated ids are random, not guaranteed unique, and a caller-chosen id must not be reused by another app.
   */
  bannerId: string;
  /**
   * If `true`, UI Shell shows a close button that removes the banner and tells the app when it's clicked. The banner remains after app teardown. Without a close button, the app removes it on teardown.
   */
  hasCloseButton: boolean;
  /**
   * If `true`, UI Shell renders the link as a button-like link that tells the app when it's clicked and never navigates, and ignores `linkUrl`.
   */
  hasLinkClickListener: boolean;
  /** The `rel` attribute of the link. */
  linkRel?: string;
  /** The `target` attribute of the link (e.g., `"_blank"`). */
  linkTarget?: string;
  /** Visible label for the link rendered after the banner text. */
  linkText?: string;
  /** The URL the link navigates to. */
  linkUrl?: string;
  /**
   * Sets the ARIA live-region role.
   * - If `'status'`, announces updates politely; use for non-critical dynamic messages.
   * - If `'alert'`, announces updates assertively; use for errors or urgent information.
   */
  role?: (typeof uiShellBannerRoleValues)[number];
  /** Visual severity level that controls the banner's color and icon. */
  severity: (typeof uiShellBannerSeverityValues)[number];
  /**
   * Sets `data-se` on the shell-rendered banner for existing consumer tests.
   * @deprecated Prefer semantic selectors for new tests.
   */
  testId?: string;
  /** Primary message text displayed inside the banner. */
  text: string;
  /** Controls browser translation of the banner's text, severity label, and link. */
  translate?: (typeof uiShellBannerTranslateValues)[keyof typeof uiShellBannerTranslateValues];
};

const isBannerIdPayload = createHasStringField({ fieldName: "bannerId" });

const isBannerSeverity = createIsOneOf(uiShellBannerSeverityValues);

const isBannerRole = createIsOneOf(uiShellBannerRoleValues);
const isBannerTranslate = createIsOneOf(
  Object.values(uiShellBannerTranslateValues),
);

const isUiShellBannerDetails = (
  value: unknown,
): value is UiShellBannerDetails =>
  isRecord(value) &&
  typeof value.bannerId === "string" &&
  typeof value.hasCloseButton === "boolean" &&
  typeof value.hasLinkClickListener === "boolean" &&
  isBannerSeverity(value.severity) &&
  typeof value.text === "string" &&
  isOptionalString(value.testId) &&
  (value.translate === undefined || isBannerTranslate(value.translate)) &&
  (value.role === undefined || isBannerRole(value.role)) &&
  isOptionalString(value.linkRel) &&
  isOptionalString(value.linkTarget) &&
  isOptionalString(value.linkText) &&
  isOptionalString(value.linkUrl);

/**
 * The messages every Odyssey app on the page and Unified UI Shell send each other about banners.
 *
 * Apps send `shown` and `removed`. UI Shell sends the rest.
 *
 * **This is a cross-version contract.** Each app and UI Shell can bundle a different version of Odyssey, so a message type or payload field can be added but never renamed, removed, or given a new meaning without raising `protocolVersion`.
 *
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export const uiShellBannerMessageChannel = createMessageChannel({
  channelName: "odyssey-ui-shell-banners",
  messageDomain: "banner",
  payloadGuards: {
    /**
     * UI Shell asks every app to send its banners again, since an app may have shown one before UI Shell existed.
     */
    allRequested: isEmptyPayload,
    /**
     * UI Shell tells the owning app its banner's close button was clicked after removing it.
     */
    closeClicked: isBannerIdPayload,
    /**
     * UI Shell tells the owning app its banner's link was clicked.
     */
    linkClicked: isBannerIdPayload,
    /**
     * An app removes a banner it showed.
     */
    removed: isBannerIdPayload,
    /**
     * An app shows a banner, or changes one already showing with the same id.
     */
    shown: (
      payload: unknown,
    ): payload is { bannerDetails: UiShellBannerDetails } =>
      isRecord(payload) && isUiShellBannerDetails(payload.bannerDetails),
  },
  protocolVersion: 1,
});

/**
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export type UiShellBannerMessage = MessageOf<
  typeof uiShellBannerMessageChannel
>;

/**
 * Create a random banner id. Each app bundles its own copy of Odyssey, so a prefix keeps these ids apart from other `createUniqueId` values in the same document. Six random characters make a collision between apps unlikely, not impossible.
 *
 * @experimental The UI Shell banner API is in alpha and may change in a future release.
 */
export const createUiShellBannerId = createPrefixedUniqueId({
  prefix: "odyssey-ui-shell-banner",
});
