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

import { createStore } from "../tools/createStore.js";
import { watchPageUnload } from "./watchPageUnload.js";

export type WatchElementDisconnectionArgs = {
  element: Element;
  /**
   * Whether the element was in the document when the caller first had it. A caller that reads the element later, such as from a React ref in an effect, passes what it saw when the ref attached. When `false`, a detached element is waited on until it first connects, because an app can render into a container before the host page attaches it.
   * @default true
   */
  isInitiallyConnected?: boolean;
  /**
   * Called when the element leaves the document or its window unloads. Called only the first time, unless `onReconnected` is passed.
   */
  onDisconnected: () => void;
  /**
   * Called when the same element comes back after leaving, such as a cached view the host page shows again without remounting it. Passing it keeps the watcher running after a disconnection.
   */
  onReconnected?: () => void;
};

/**
 * Stops watching. Safe to call more than once.
 */
export type StopWatchingElementDisconnection = () => void;

/**
 * Every root `node` sits under, innermost first: its shadow root, that shadow root's host's root, and so on up to the document. A removal inside a shadow root is never reported to an observer on the document, so each root needs its own observer.
 */
const getRootNodes = (node: Node): Node[] => {
  const rootNode = node.getRootNode();

  return rootNode instanceof ShadowRoot
    ? Array.of<Node>(rootNode).concat(getRootNodes(rootNode.host))
    : [rootNode];
};

// Mutation records keep removed nodes even if a host empties its container before the observer reads them.
const getIsTouchedByMutations = ({
  element,
  mutationRecords,
}: {
  element: Element;
  mutationRecords: MutationRecord[];
}) =>
  mutationRecords.some(({ addedNodes, removedNodes }) =>
    Array.from(addedNodes)
      .concat(Array.from(removedNodes))
      .some((changedNode) => changedNode.contains(element)),
  );

/**
 * Calls `onDisconnected` once `element` leaves the document, even when nothing unmounts it.
 *
 * A host page can remove the container a React app renders into without calling `root.unmount()`, such as a Backbone view's `.remove()` or a router that caches a route's DOM. The app's cleanup then never runs, so watching the element is the only way to notice.
 *
 * Moving an element is not leaving: removing and re-adding it in the same task reads as still connected, because observers report after the task ends. The roots are read again on every report, so an element moved into a different shadow root is still watched. A detached element that is later attached inside a shadow root is noticed on the next change to its document.
 */
export const watchElementDisconnection = ({
  element,
  isInitiallyConnected = true,
  onDisconnected,
  onReconnected,
}: WatchElementDisconnectionArgs): StopWatchingElementDisconnection => {
  const store = createStore<{ observer: { stopObserving?: () => void } }>({
    observer: {},
  });

  const replaceObserver = (stopObserving?: () => void) => {
    store.getState("observer")?.stopObserving?.();
    store.setState("observer", { stopObserving });
  };

  const elementWindow = element.ownerDocument.defaultView;

  // A bus watches its own window, so this only covers an element that lives in a different window, such as one portaled into an iframe. Its observers would otherwise stay on a document that no longer runs.
  const stopWatchingPageUnload =
    elementWindow && elementWindow !== window
      ? watchPageUnload({
          onUnload: () => {
            stopWatching();
            onDisconnected();
          },
          ownerWindow: elementWindow,
        })
      : () => {};

  const stopWatching = () => {
    replaceObserver();
    stopWatchingPageUnload();
  };

  const handleDisconnection = () => {
    if (onReconnected) {
      watchConnection({ isReconnection: true });
    } else {
      stopWatching();
    }

    onDisconnected();
  };

  const watchDisconnection = () => {
    const observeRootNodes = () => {
      getRootNodes(element).forEach((rootNode) => {
        disconnectionObserver.observe(rootNode, {
          childList: true,
          subtree: true,
        });
      });
    };

    // Each report is one `isConnected` read, so watching the whole document stays cheap.
    const disconnectionObserver = new MutationObserver(() => {
      disconnectionObserver.disconnect();

      if (element.isConnected) {
        observeRootNodes();
      } else {
        handleDisconnection();
      }
    });

    observeRootNodes();
    replaceObserver(() => disconnectionObserver.disconnect());
  };

  const watchConnection = ({ isReconnection }: { isReconnection: boolean }) => {
    // Also one `isConnected` read per report. It runs only until the element attaches, or until the caller stops watching an element that never does.
    const connectionObserver = new MutationObserver((mutationRecords) => {
      if (element.isConnected) {
        watchDisconnection();

        if (isReconnection) {
          onReconnected?.();
        }
      } else if (
        !isReconnection &&
        getIsTouchedByMutations({ element, mutationRecords })
      ) {
        // Attached and removed again within one task, so it never reads as connected here.
        handleDisconnection();
      }
    });

    connectionObserver.observe(element.ownerDocument, {
      childList: true,
      subtree: true,
    });
    replaceObserver(() => connectionObserver.disconnect());
  };

  if (element.isConnected) {
    watchDisconnection();
  } else if (isInitiallyConnected) {
    handleDisconnection();
  } else {
    watchConnection({ isReconnection: false });
  }

  return stopWatching;
};
