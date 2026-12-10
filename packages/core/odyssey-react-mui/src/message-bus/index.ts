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

export {
  createMessageBus,
  type MessageBus,
  type MessageHandler,
  type MessageSubscription,
  type PublishMessage,
  type UnsubscribeMessageSubscription,
} from "../tools/createMessageBus.js";
export {
  type BrowserMessageEnvelope,
  createBrowserMessageBus,
  type CreateBrowserMessageBusArgs,
  getTopMessageWindow,
} from "./createBrowserMessageBus.js";
export {
  type ChannelMessage,
  createMessageChannel,
  type CreateMessageChannelArgs,
  type DefinedMessageChannel,
  type MessageChannel,
  type MessageCreators,
  type MessageOf,
  type PayloadGuard,
  type PayloadGuards,
  type PayloadOf,
} from "./createMessageChannel.js";
export {
  createFullscreenId,
  getFullscreenElementId,
} from "./fullscreen/createFullscreenId.js";
export {
  createFullscreenModeHost,
  type CreateFullscreenModeHostArgs,
  type FullscreenModeHost,
} from "./fullscreen/createFullscreenModeHost.js";
export {
  createFullscreenModeMessageBus,
  type CreateFullscreenModeMessageBusArgs,
  type FullscreenModeMessageBus,
} from "./fullscreen/createFullscreenModeMessageBus.js";
export {
  type FullscreenMessage,
  fullscreenMessageChannel,
} from "./fullscreen/fullscreenMessageChannel.js";
export {
  emptyFullscreenState,
  type FullscreenIdArgs,
  type FullscreenState,
  getActiveFullscreenId,
  getFullscreenStackIndex,
  getHasActiveFullscreen,
  getIsFullscreen,
  getIsInFullscreenStack,
} from "./fullscreen/fullscreenState.js";
export {
  createUiShellBannerHost,
  type CreateUiShellBannerHostArgs,
  type UiShellBannerHost,
} from "./ui-shell-banners/createUiShellBannerHost.js";
export {
  createUiShellBannerMessageBus,
  type CreateUiShellBannerMessageBusArgs,
  getUiShellBannerLink,
  type ShowUiShellBannerArgs,
  type UiShellBannerContent,
  type UiShellBannerLink,
  type UiShellBannerMessageBus,
} from "./ui-shell-banners/createUiShellBannerMessageBus.js";
export {
  createUiShellBannerId,
  type UiShellBannerDetails,
  type UiShellBannerMessage,
  uiShellBannerMessageChannel,
  uiShellBannerRoleValues,
  uiShellBannerSeverityValues,
} from "./ui-shell-banners/uiShellBannerMessageChannel.js";
export {
  type StopWatchingElementDisconnection,
  watchElementDisconnection,
  type WatchElementDisconnectionArgs,
} from "./watchElementDisconnection.js";
export {
  watchPageUnload,
  type WatchPageUnloadArgs,
} from "./watchPageUnload.js";
