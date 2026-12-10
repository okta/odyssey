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

import {
  configDefaults,
  type TestProjectInlineConfiguration,
} from "vitest/config";

import { parkPointer, setReducedMotion } from "./browserCommands.js";
import { createPlaywrightProvider } from "./createPlaywrightProvider.js";

type ProjectTestConfig = NonNullable<TestProjectInlineConfiguration["test"]>;

type BrowserConfig = NonNullable<ProjectTestConfig["browser"]>;

export const VITEST_PROJECT_TYPES = {
  browser: "browser",
  node: "node",
} as const;

type NodeProjectOptions = Omit<ProjectTestConfig, "browser">;

export type NodeProjectArgs = NodeProjectOptions & {
  type: typeof VITEST_PROJECT_TYPES.node;
};

type BrowserProjectOptions = Omit<ProjectTestConfig, "browser"> & {
  /**
   * Commands to register next to `parkPointer` and `setReducedMotion`, which the shared browser setup calls.
   */
  commands?: BrowserConfig["commands"];
  /**
   * Dependencies to prebundle at startup, added to `SHARED_OPTIMIZE_DEPS_INCLUDE`.
   */
  optimizeDepsInclude?: string[];
  provider?: BrowserConfig["provider"];
  resolve?: TestProjectInlineConfiguration["resolve"];
  /**
   * Browser setup files for this package. They run after the shared setup from `@okta/odyssey-test-tooling/browser`, so put only package-specific setup in them. Stack packages already pass their `vitest-browser-setup.project.ts`.
   */
  setupFiles?: ProjectTestConfig["setupFiles"];
};

export type BrowserProjectArgs = BrowserProjectOptions & {
  type: typeof VITEST_PROJECT_TYPES.browser;
};

export type CreateVitestProjectArgs = NodeProjectArgs | BrowserProjectArgs;

// Prebundled at startup because the first test that renders imports them, and a dependency found mid-run makes Vite reload the page. The startup scan misses the Emotion JSX runtime because only the compiled test files import it, and every Odyssey package compiles JSX with `jsxImportSource: "@emotion/react"`. The scan also misses `axe-core`, which the shared setup imports. A reload matters more with `isolate: false`, because every later file runs on the reloaded page.
const SHARED_OPTIMIZE_DEPS_INCLUDE = [
  "@emotion/react/jsx-dev-runtime",
  "axe-core",
  "react/jsx-runtime",
  "react-dom/client",
  "vitest-browser-react",
];

// Registers `toBeAccessible`, the motion hook, and the shared reset hooks before any of the package's own setup files run.
const SHARED_BROWSER_SETUP_FILE = "@okta/odyssey-test-tooling/browser-setup";

const createNodeProject = (
  overrides: NodeProjectOptions,
): TestProjectInlineConfiguration => ({
  test: {
    environment: "node",
    // A package's `dist` holds the compiled `*.node.test.js` files, which would run a second time next to their sources.
    exclude: configDefaults.exclude.concat("**/dist/**"),
    globals: true,
    include: ["**/*.node.test.{ts,tsx}"],
    name: "unit",
    ...overrides,
  },
});

const createBrowserProject = ({
  commands = {},
  optimizeDepsInclude = [],
  provider = createPlaywrightProvider(),
  resolve,
  setupFiles = [],
  ...overrides
}: BrowserProjectOptions): TestProjectInlineConfiguration => ({
  optimizeDeps: {
    include: SHARED_OPTIMIZE_DEPS_INCLUDE.concat(optimizeDepsInclude),
    // See docs/decisions/2026-10-23-disable-rolldown-inline-const-in-browser-tests.md.
    rolldownOptions: {
      optimization: { inlineConst: false },
    },
  },
  resolve,
  test: {
    browser: {
      commands: { ...commands, parkPointer, setReducedMotion },
      enabled: true,
      headless: true,
      instances: [
        {
          browser: "chromium",
          screenshotDirectory: "__vitest-screenshots",
          viewport: {
            height: 768,
            width: 1024,
          },
        },
      ],
      provider,
    },
    attachmentsDir: "__vitest-screenshots",
    clearMocks: true,
    globals: true,
    include: ["**/*.browser.test.{ts,tsx}"],
    // Spies and stubbed globals would otherwise carry into later files on the shared page.
    restoreMocks: true,
    unstubGlobals: true,
    // Files share one page instead of each loading a new iframe, which was most of a browser run's time. The shared setup unmounts what each test rendered.
    isolate: false,
    name: "browser",
    ...overrides,
    setupFiles: [SHARED_BROWSER_SETUP_FILE].concat(setupFiles),
  },
});

// `type` picks the builder and is not a Vitest option, so it must not reach the spread into `test`.
const getProjectOptions = <ProjectArgs extends CreateVitestProjectArgs>(
  projectArgs: ProjectArgs,
): Omit<ProjectArgs, "type"> =>
  Object.fromEntries(
    Object.entries(projectArgs).filter(([optionName]) => optionName !== "type"),
  ) as Omit<ProjectArgs, "type">;

/**
 * Returns an Odyssey Vitest project for `test.projects`. `type` picks a node or a browser project. Every other option is a Vitest `test` option, and it replaces the default with the same name.
 *
 * A `node` project runs in Node:
 * - `name`: `"unit"`.
 * - `environment`: `"node"`. `globals`: `true`.
 * - `include`: files named `*.node.test.ts` or `*.node.test.tsx`.
 * - `exclude`: Vitest's default excludes plus `dist`. The `dist` folder holds compiled copies of the tests.
 *
 * A `browser` project runs in headless Chromium through Playwright:
 * - `name`: `"browser"`. `globals`: `true`. `clearMocks`, `restoreMocks`, and `unstubGlobals`: `true`.
 * - `isolate`: `false`. Every file in the project runs on one shared page, so a test must not leave state behind.
 * - `include`: files named `*.browser.test.ts` or `*.browser.test.tsx`.
 * - The viewport is 1024 by 768. Screenshots and attachments go to `__vitest-screenshots`.
 * - `provider`: `createPlaywrightProvider()`, Playwright with the `ODYSSEY_SLOW_MO` switch. A given `provider` replaces it; build it with `createPlaywrightProvider(options)` to keep the switch.
 * - `setupFiles`: `@okta/odyssey-test-tooling/browser-setup` first, then the given `setupFiles`. The shared setup registers `toBeAccessible`, the motion hook, and the hooks that reset the pointer, viewport, focus, storage, and root element attributes.
 * - `commands`: the given `commands` plus `parkPointer` and `setReducedMotion`. The shared setup calls `parkPointer` before each test and `setReducedMotion` before each file.
 * - `optimizeDeps.include`: the Emotion and React JSX runtimes, `axe-core`, `react-dom/client`, and `vitest-browser-react`, then the given `optimizeDepsInclude`.
 * - Rolldown's `inlineConst` is off in the dependency optimizer.
 * - `resolve`: the given `resolve`, set on the project rather than on `test`.
 *
 * `setupFiles`, `commands`, and `optimizeDepsInclude` add to the shared values instead of replacing them.
 *
 * A project this function cannot build can be written by hand. A hand-written browser project must register `parkPointer` and `setReducedMotion`, and turn off `inlineConst` itself.
 */
export const createVitestProject = (
  projectArgs: CreateVitestProjectArgs,
): TestProjectInlineConfiguration =>
  projectArgs.type === VITEST_PROJECT_TYPES.browser
    ? createBrowserProject(getProjectOptions(projectArgs))
    : createNodeProject(getProjectOptions(projectArgs));
