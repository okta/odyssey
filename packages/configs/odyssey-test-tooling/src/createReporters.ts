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

/**
 * Where every package writes its JUnit report, relative to the package root. The Nx `test` target declares it as an output, so a cache hit restores it, and `scripts/unit-test.sh` hands it to Bacon.
 */
export const JUNIT_REPORT_PATH = "reports/junit.xml";

/**
 * Returns Odyssey's default Vitest reporters. Set the result as the root `test.reporters`. Vitest ignores reporters set on a project.
 *
 * The result is:
 * ```ts
 * [
 *   "default",
 *   [
 *     "junit",
 *     {
 *       classnameTemplate: "<package name> {filename}",
 *       outputFile: "reports/junit.xml",
 *       suiteNameTemplate: "<package name> {filename}",
 *     },
 *   ],
 * ]
 * ```
 * - `"default"` prints Vitest's usual console output.
 * - `"junit"` writes one testcase per test to {@link JUNIT_REPORT_PATH}. The Test suite hands that file to Bacon.
 * - `<package name>` is `npm_package_name`, which Yarn sets when it runs a package script. Without it, both templates are `{filename}`.
 *
 * The package name keeps two packages' `src/index.test.ts` apart in one Bacon report.
 *
 * To add a reporter, extend the result: `createReporters().concat("json")`. To drop the JUnit report, write the list yourself. Bacon then shows the package as one testcase instead of one per test.
 *
 * A `--reporter` CLI flag replaces this whole list, so a package's `test` script passes none.
 */
export const createReporters = (): NonNullable<InlineConfig["reporters"]> => {
  const packageName = process.env.npm_package_name;
  const fileTemplate = packageName ? `${packageName} {filename}` : "{filename}";

  return [
    "default",
    [
      "junit",
      {
        classnameTemplate: fileTemplate,
        outputFile: JUNIT_REPORT_PATH,
        suiteNameTemplate: fileTemplate,
      },
    ],
  ];
};
