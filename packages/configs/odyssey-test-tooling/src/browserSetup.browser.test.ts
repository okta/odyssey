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

import { page, server } from "vitest/browser";

import { registerBrowserHooks } from "./browserSetup.js";

// Vitest leaves setup files out of coverage, so the setup file's call is not counted. Registering the hooks here again lets coverage see them.
registerBrowserHooks();

type RenderButtonArgs = {
  label: string;
};

const renderButton = ({ label }: RenderButtonArgs) => {
  const button = document.createElement("button");
  button.setAttribute("type", "button");
  button.textContent = label;
  document.body.append(button);
  return button;
};

describe("toBeAccessible", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  test("element without violations", async () => {
    await expect(renderButton({ label: "Save" })).toBeAccessible();
  });

  test("element with a violation", async () => {
    await expect(
      expect(renderButton({ label: "" })).toBeAccessible(),
    ).rejects.toThrow("[a11y - button-name]");
  });

  test("violation whose rule is disabled", async () => {
    await expect(renderButton({ label: "" })).toBeAccessible({
      disabledRules: ["button-name"],
    });
  });
});

// Each pair checks one reset hook. The first test leaves something on the page and the second checks the hook removed it, so keep each pair in this order with nothing between them.
describe("reset hooks", () => {
  const leftoverFetch = () => Promise.reject(new Error("Left by a test"));

  test("setup: focus left on an input", () => {
    const input = document.createElement("input");
    input.setAttribute("aria-label", "Leftover");
    document.body.append(input);
    input.focus();

    expect(document.activeElement).toBe(input);
  });

  test("focus after the previous test", () => {
    expect(document.activeElement).toBe(document.body);
    document.body.replaceChildren();
  });

  test("setup: values left in storage", () => {
    window.localStorage.setItem("leftover", "value");
    window.sessionStorage.setItem("leftover", "value");
  });

  test("storage after the previous test", () => {
    expect([
      Object.keys(window.localStorage),
      Object.keys(window.sessionStorage),
    ]).toStrictEqual([[], []]);
  });

  test("setup: attribute added to the root element", () => {
    document.documentElement.setAttribute("dir", "rtl");
  });

  test("root element attributes after the previous test", () => {
    expect(document.documentElement.getAttribute("dir")).toBeNull();
  });

  test("setup: spy and stubbed global left in place", () => {
    vi.spyOn(console, "info").mockImplementation(() => undefined);
    vi.stubGlobal("fetch", leftoverFetch);
  });

  test("spy and stubbed global after the previous test", () => {
    expect([
      vi.isMockFunction(console.info),
      globalThis.fetch === leftoverFetch,
    ]).toStrictEqual([false, false]);
  });

  test("setup: viewport changed", async () => {
    await page.viewport(400, 300);

    expect([window.innerWidth, window.innerHeight]).toStrictEqual([400, 300]);
  });

  test("viewport after the previous test", () => {
    expect([window.innerWidth, window.innerHeight]).toStrictEqual([
      server.config.browser.viewport.width,
      server.config.browser.viewport.height,
    ]);
  });
});
