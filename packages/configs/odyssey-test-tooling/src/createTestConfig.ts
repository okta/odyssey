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

import type { InlineConfig } from "vitest/node";

import { createCoverage, type CreateCoverageArgs } from "./createCoverage.js";
import { createReporters } from "./createReporters.js";
import {
  createVitestProject,
  type CreateVitestProjectArgs,
} from "./createVitestProject.js";

export type CreateTestConfigArgs = {
  /**
   * Passed to `createCoverage`. Omit it to use the shared coverage options as they are.
   */
  coverage?: CreateCoverageArgs;
  /**
   * Each entry is passed to `createVitestProject`. The result keeps this order.
   */
  projects: CreateVitestProjectArgs[];
};

/**
 * Returns Odyssey's default Vitest `test` config. Odyssey packages use these settings in local runs and in CI. They are defaults, not requirements. A package that needs something different builds its config from the parts instead.
 *
 * The result has exactly three keys, each built by one of the parts:
 * - `reporters`: `createReporters()`. It prints the console output and writes a JUnit report to `reports/junit.xml`.
 * - `coverage`: `createCoverage(coverage)`. It covers the `.ts` and `.tsx` files under `src` and fails below 80%.
 * - `projects`: one `createVitestProject(project)` per entry in `projects`, in the same order.
 *
 * So this call:
 * ```ts
 * createTestConfig({
 *   coverage: { exclude: ["src/cli.ts"] },
 *   projects: [{ type: "node" }, { type: "browser" }],
 * });
 * ```
 * returns the same config as:
 * ```ts
 * {
 *   coverage: createCoverage({ exclude: ["src/cli.ts"] }),
 *   projects: [
 *     createVitestProject({ type: "node" }),
 *     createVitestProject({ type: "browser" }),
 *   ],
 *   reporters: createReporters(),
 * }
 * ```
 *
 * To add other `test` options, spread the result: `test: { ...createTestConfig({ projects }), restoreMocks: true }`. A key written after the spread replaces the default with the same name.
 *
 * To change one part, write the second form above and swap that part. For example, a package with its own reporter keeps `createCoverage` and `createVitestProject` and sets `reporters` itself. Keep `createReporters()` in that list if the package should still show per-test rows in Bacon.
 *
 * Each part's own documentation lists its exact output.
 */
export const createTestConfig = ({
  coverage,
  projects,
}: CreateTestConfigArgs): Pick<
  InlineConfig,
  "coverage" | "projects" | "reporters"
> => ({
  coverage: createCoverage(coverage),
  projects: projects.map(createVitestProject),
  reporters: createReporters(),
});
