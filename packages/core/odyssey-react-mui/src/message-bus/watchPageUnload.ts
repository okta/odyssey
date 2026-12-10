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

export type WatchPageUnloadArgs = {
  /** Called once the window really unloads. */
  onUnload: () => void;
  /** The window whose page is watched. */
  ownerWindow: Window;
};

/**
 * Call `onUnload` when a window's page really unloads, and return a function that stops watching.
 *
 * A page going into the back/forward cache fires `pagehide` with `persisted` set, then comes back with its code still running, so that case is not an unload.
 */
export const watchPageUnload = ({
  onUnload,
  ownerWindow,
}: WatchPageUnloadArgs) => {
  const handlePageHide = (pageTransitionEvent: PageTransitionEvent) => {
    if (!pageTransitionEvent.persisted) {
      onUnload();
    }
  };

  ownerWindow.addEventListener("pagehide", handlePageHide);

  return () => {
    ownerWindow.removeEventListener("pagehide", handlePageHide);
  };
};
