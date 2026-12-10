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

import { createStore } from "./createStore.js";

export type SharedConnectionHolderArgs = {
  /**
   * Who keeps the connection open, such as one subscriber or one banner id. Holding with an id that already holds does nothing, so one holder can't keep the connection open twice.
   */
  holderId: unknown;
};

export type SharedConnection<Connection extends object> = {
  /** The open connection, or `undefined` while nothing holds it. */
  getConnection: () => Connection | undefined;
  /** Keep the connection open for a holder, opening it for the first one. */
  hold: (args: SharedConnectionHolderArgs) => Connection;
  /** Let go of the connection for a holder, closing it after the last one. Nothing happens for an id that doesn't hold it. */
  release: (args: SharedConnectionHolderArgs) => void;
  /** Close the connection now, whoever still holds it. */
  releaseAll: () => void;
};

export type CreateSharedConnectionArgs<Connection extends object> = {
  closeConnection: (connection: Connection) => void;
  openConnection: () => Connection;
};

/**
 * Share one connection between holders: the first holder opens it, and it closes after the last one lets go. A message bus uses this so a page keeps one `message` listener per bundle, and none at all while nothing needs one.
 *
 * State is settled before a connection opens or closes. Opening or closing can publish a message, and a synchronous bus runs its subscribers inside `publish`, so a subscriber that holds or releases in reply sees the new state.
 */
export const createSharedConnection = <Connection extends object>({
  closeConnection,
  openConnection,
}: CreateSharedConnectionArgs<Connection>): SharedConnection<Connection> => {
  const store = createStore<{
    holderIds: unknown[];
    openState: { connection?: Connection };
  }>({ holderIds: [], openState: {} });

  const getConnection = () => store.getState("openState")?.connection;

  const getHolderIds = () => store.getState("holderIds") ?? [];

  const releaseAll = () => {
    const connection = getConnection();

    store.setState("holderIds", []);
    store.setState("openState", {});

    if (connection) {
      closeConnection(connection);
    }
  };

  const hold: SharedConnection<Connection>["hold"] = ({ holderId }) => {
    if (!getHolderIds().includes(holderId)) {
      store.setState("holderIds", getHolderIds().concat([holderId]));
    }

    const openedConnection = getConnection();

    if (openedConnection) {
      return openedConnection;
    }

    const connection = openConnection();

    store.setState("openState", { connection });

    return connection;
  };

  const release: SharedConnection<Connection>["release"] = ({ holderId }) => {
    if (!getHolderIds().includes(holderId)) {
      return;
    }

    const remainingHolderIds = getHolderIds().filter(
      (existingHolderId) => existingHolderId !== holderId,
    );

    if (remainingHolderIds.length === 0) {
      releaseAll();
    } else {
      store.setState("holderIds", remainingHolderIds);
    }
  };

  return { getConnection, hold, release, releaseAll };
};
