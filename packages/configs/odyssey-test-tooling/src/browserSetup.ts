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

import axe from "axe-core";
import { afterAll, afterEach, beforeAll, beforeEach, expect } from "vitest";
import { cleanup } from "vitest-browser-react";
import { commands, page, server } from "vitest/browser";

const MOTION_DISABLING_STYLE_ID = "odyssey-test-tooling-no-motion";

// Only keyframe animations: spinners, skeleton pulses, and the like. Transitions are left alone, because overriding every element's `transition` changes when components see `transitionend`, and `noTransitionsTheme` already zeroes MUI's.
const motionDisablingStyles = `
  *, *::before, *::after {
    animation: none !important;
  }
`;

/**
 * Turns motion back on for the rest of the test file that calls it. Call it at the top level of the file. Inside a `describe`, motion also stays on for every later block. Use it only when the motion is the behavior under test. The shared setup turns motion off again before the next file.
 */
export const enableMotion = () => {
  // Registered after the shared setup's own `beforeAll`, so it runs after motion is turned off.
  beforeAll(async () => {
    await commands.setReducedMotion(false);
    document.getElementById(MOTION_DISABLING_STYLE_ID)?.remove();
  });
};

/**
 * Registers the hooks every browser test needs. `browserHooks.ts`, the `/browser-setup` setup file, calls it each time it loads.
 *
 * Browser projects run every file on one shared page (`isolate: false`). Vitest reloads the setup file for each test file, but the page keeps every module that file imports, so hooks written at the top level of this module would be registered for the first file only.
 */
// Read once, when the page first loads this module, so it holds the attributes the page started with.
const initialRootAttributeNames = new Set(
  document.documentElement.getAttributeNames(),
);

export const registerBrowserHooks = () => {
  // Animations and their delays make a test wait on timing that a slow CI machine stretches. A file that tests the motion itself calls `enableMotion`.
  // Emulating `prefers-reduced-motion: reduce` makes Odyssey's `AnimationProvider` report no animations, and the stylesheet turns off CSS keyframe animations. This runs before each file, so a file that called `enableMotion` does not leave motion on for the next one.
  beforeAll(async () => {
    await commands.setReducedMotion(true);

    if (document.getElementById(MOTION_DISABLING_STYLE_ID)) {
      return;
    }

    const styleElement = document.createElement("style");
    styleElement.id = MOTION_DISABLING_STYLE_ID;
    styleElement.append(document.createTextNode(motionDisablingStyles));
    document.head.append(styleElement);
  });

  // vitest-browser-react registers its own cleanup hook only when it is first imported, so every later file would start with the previous file's renders still mounted.
  beforeEach(async () => {
    await cleanup();
  });

  // The next file's module code runs before its first `beforeEach`. Without this, it would run with this file's last render still mounted, inside whatever providers that render set up.
  afterAll(async () => {
    await cleanup();
  });

  // The shared page also keeps focus, so a test that presses Tab would start from what the previous test focused.
  beforeEach(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  });

  // Playwright's pointer stays where the last test left it. A test that renders an element under it gets a real mouseenter, so a tooltip opens that the test never hovered. Parking before each test, not after, also covers the first test of a file.
  beforeEach(async () => {
    await commands.parkPointer();
  });

  // Values one test writes to storage must not leak into another.
  afterEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  // A test that sets `dir` or `lang` on the root element would change how every later test lays out. This removes attributes a test added. It does not restore the value of an attribute the page started with.
  afterEach(() => {
    document.documentElement
      .getAttributeNames()
      .filter((attributeName) => !initialRootAttributeNames.has(attributeName))
      .forEach((attributeName) => {
        document.documentElement.removeAttribute(attributeName);
      });
  });

  afterEach(async () => {
    await page.viewport(
      server.config.browser.viewport.width,
      server.config.browser.viewport.height,
    );
  });
};

type BuildAxeViolationSummaryArgs = {
  disabledRules?: string[];
  element: Element;
};

const buildAxeViolationSummary = async ({
  disabledRules = [],
  element,
}: BuildAxeViolationSummaryArgs): Promise<string> => {
  const results = await axe.run(element, {
    runOnly: {
      type: "tag",
      values: [
        "section508",
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
      ],
    },
    // Disabled rules are turned off inside axe, not filtered from its results afterwards, so a rule that throws or runs slowly on a given tree cannot affect the test.
    rules: disabledRules.reduce<Record<string, { enabled: false }>>(
      (disabledRulesById, ruleId) => ({
        ...disabledRulesById,
        [ruleId]: { enabled: false },
      }),
      {},
    ),
  });

  // axe returns "incomplete" when it can't definitively determine the outcome (e.g. color-contrast when background traversal is ambiguous). Log these
  // as warnings so they surface for manual review without failing the test.
  if (results.incomplete.length > 0) {
    console.warn(
      `[a11y incomplete, manual review needed] ${results.incomplete.map((result) => result.id).join(", ")}`,
    );
  }

  return results.violations
    .map((violation) => {
      const nodeDetails = violation.nodes
        .map(
          (node, index) =>
            `  (${index + 1}/${violation.nodes.length}) ${node.html}\n    ${node.failureSummary?.split("\n").join("\n    ")}`,
        )
        .join("\n");
      return `[a11y - ${violation.id}] ${violation.description}\n${nodeDetails}`;
    })
    .join("\n\n");
};

/**
 * Asserts that a DOM element passes axe-core accessibility checks.
 * Rules listed in `disabledRules` are skipped (logged as warnings) rather than causing the test to fail.
 *
 * Usage: `await expect(element).toBeAccessible()`
 *        `await expect.element(getByRole("button")).toBeAccessible({ disabledRules: ["button-name"] })`
 */
expect.extend({
  async toBeAccessible(
    element: Element,
    options: { disabledRules?: string[] } = {},
  ) {
    const { disabledRules = [] } = options;
    if (disabledRules.length > 0) {
      console.warn(`[a11y] skipped rules: ${disabledRules.join(", ")}`);
    }

    const violationSummary = await buildAxeViolationSummary({
      disabledRules,
      element,
    });

    return violationSummary === ""
      ? { pass: true, message: () => "" }
      : {
          pass: false,
          message: () =>
            `expected element to pass accessibility checks\n\n${violationSummary}`,
        };
  },
});
