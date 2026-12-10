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

import { enableMotion } from "./browserSetup.js";

const renderSpinningBox = () => {
  const box = document.createElement("div");
  box.setAttribute("style", "animation: spin 5s infinite;");
  document.body.append(box);
  return box;
};

afterEach(() => {
  document.body.replaceChildren();
});

// The default block runs first: Vitest runs blocks in file order, and motion
// stays on once `enableMotion` turns it on.
describe("motion defaults", () => {
  test("prefers-reduced-motion media query", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(
      true,
    );
  });

  test("element with a CSS animation", () => {
    const box = renderSpinningBox();

    expect(getComputedStyle(box).animationName).toBe("none");
  });
});

describe(enableMotion.name, () => {
  enableMotion();

  test("prefers-reduced-motion media query", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(
      false,
    );
  });

  test("element with a CSS animation", () => {
    const box = renderSpinningBox();

    expect(getComputedStyle(box).animationName).toBe("spin");
  });
});
