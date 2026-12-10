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

// Render helpers and types only. The setup file is `/browser-setup`, so a test file that imports a helper from here does not register the shared hooks a second time.
export { enableMotion } from "./browserSetup.js";
export { noTransitionsTheme } from "./noTransitionsTheme.js";
export {
  renderHookWithOdysseyProvider,
  type RenderHookWithOdysseyProviderOptions,
  renderWithOdysseyProvider,
  type RenderWithOdysseyProviderOptions,
  type TestProviderProps,
} from "./renderWithOdysseyProvider.js";

// Declared in this entry because consumers list `/browser` in `compilerOptions.types`.
declare module "vitest" {
  interface Assertion {
    toBeAccessible(options?: { disabledRules?: string[] }): Promise<void>;
  }
  interface AsymmetricMatchersContaining {
    toBeAccessible(options?: { disabledRules?: string[] }): unknown;
  }
}

declare module "vitest/browser" {
  interface BrowserCommands {
    parkPointer: () => Promise<void>;
    setReducedMotion: (isReduced: boolean) => Promise<void>;
  }
}
