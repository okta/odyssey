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
  playwright,
  type PlaywrightProviderOptions,
} from "@vitest/browser-playwright";

/**
 * The environment variable that slows every Playwright step, in milliseconds.
 */
export const SLOW_MO_ENVIRONMENT_VARIABLE = "ODYSSEY_SLOW_MO";

/**
 * Returns the Playwright options Odyssey adds to a browser project, read from the environment.
 *
 * With `ODYSSEY_SLOW_MO` set to a number of milliseconds, the result is `{ launchOptions: { slowMo } }`, so each Playwright step waits that long while the component's timers run in real time. That reproduces a failure a slow CI machine shows. Unset, empty, or not a positive number, the result is `{}`.
 */
export const createPlaywrightLaunchOptions = (
  environment: NodeJS.ProcessEnv = process.env,
): Pick<PlaywrightProviderOptions, "launchOptions"> => {
  const slowMo = Number(environment[SLOW_MO_ENVIRONMENT_VARIABLE]);

  return slowMo > 0 ? { launchOptions: { slowMo } } : {};
};

/**
 * Returns Odyssey's default Playwright provider for a browser project. `createVitestProject` uses it when no `provider` is given.
 *
 * The given options pass through to `playwright()`. Their `launchOptions` merge with `createPlaywrightLaunchOptions()`, so a package that sets its own options, such as clipboard permissions, keeps the `ODYSSEY_SLOW_MO` switch.
 *
 * To reproduce a test that fails only on a slow CI machine, run a test file with `ODYSSEY_SLOW_MO=500`, or a little above the component's wait when it is longer. See `docs/runbooks/reproduce-flaky-browser-test.md`.
 */
export const createPlaywrightProvider = (
  options: PlaywrightProviderOptions = {},
) => {
  const { launchOptions: environmentLaunchOptions } =
    createPlaywrightLaunchOptions();

  return playwright({
    ...options,
    launchOptions: { ...environmentLaunchOptions, ...options.launchOptions },
  });
};
