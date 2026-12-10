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

import { createSharedConnection } from "./createSharedConnection.js";

const renderSharedConnection = () => {
  const closeConnection = vi.fn();
  const openConnection = vi.fn(() => ({ connectionName: "page" }));

  const sharedConnection = createSharedConnection({
    closeConnection,
    openConnection,
  });

  return { closeConnection, openConnection, sharedConnection };
};

describe(createSharedConnection.name, () => {
  test("two holders, released one at a time", () => {
    const { closeConnection, openConnection, sharedConnection } =
      renderSharedConnection();

    const firstConnection = sharedConnection.hold({ holderId: "first" });
    const secondConnection = sharedConnection.hold({ holderId: "second" });

    expect(secondConnection).toBe(firstConnection);
    expect(openConnection).toHaveBeenCalledTimes(1);

    sharedConnection.release({ holderId: "first" });

    expect(closeConnection).toHaveBeenCalledTimes(0);
    expect(sharedConnection.getConnection()).toBe(firstConnection);

    sharedConnection.release({ holderId: "second" });

    expect(closeConnection.mock.calls).toStrictEqual([[firstConnection]]);
    expect(sharedConnection.getConnection()).toBe(undefined);
  });

  test("one holder holds twice", () => {
    const { closeConnection, sharedConnection } = renderSharedConnection();

    sharedConnection.hold({ holderId: "banner" });
    sharedConnection.hold({ holderId: "banner" });
    sharedConnection.release({ holderId: "banner" });

    expect(closeConnection).toHaveBeenCalledTimes(1);
  });

  test("an id that doesn't hold the connection is released", () => {
    const { closeConnection, sharedConnection } = renderSharedConnection();

    sharedConnection.release({ holderId: "unknown" });
    sharedConnection.hold({ holderId: "banner" });
    sharedConnection.release({ holderId: "unknown" });

    expect(closeConnection).toHaveBeenCalledTimes(0);
  });

  test("releasing every holder at once", () => {
    const { closeConnection, openConnection, sharedConnection } =
      renderSharedConnection();

    sharedConnection.hold({ holderId: "first" });
    sharedConnection.hold({ holderId: "second" });
    sharedConnection.releaseAll();
    sharedConnection.releaseAll();

    expect(closeConnection).toHaveBeenCalledTimes(1);

    sharedConnection.hold({ holderId: "first" });

    expect(openConnection).toHaveBeenCalledTimes(2);
  });

  test("closing the connection holds it again", () => {
    const openConnection = vi.fn(() => ({ connectionName: "page" }));

    const sharedConnection = createSharedConnection({
      // A synchronous bus can run a subscriber inside close that holds again, and it gets a new connection.
      closeConnection: () => {
        sharedConnection.hold({ holderId: "reply" });
      },
      openConnection,
    });

    sharedConnection.hold({ holderId: "first" });
    sharedConnection.release({ holderId: "first" });

    expect(openConnection).toHaveBeenCalledTimes(2);
    expect(sharedConnection.getConnection()).toStrictEqual({
      connectionName: "page",
    });
  });
});
