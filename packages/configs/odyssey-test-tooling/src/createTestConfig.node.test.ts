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

import { createCoverage } from "./createCoverage.js";
import { createReporters } from "./createReporters.js";
import { createTestConfig } from "./createTestConfig.js";
import { createVitestProject } from "./createVitestProject.js";

describe(createTestConfig.name, () => {
  test("package coverage excludes and two projects", () => {
    expect(
      createTestConfig({
        coverage: { exclude: ["src/cli.ts"] },
        projects: [
          { type: "node" },
          { type: "node", name: "integration", testTimeout: 60_000 },
        ],
      }),
    ).toStrictEqual({
      coverage: createCoverage({ exclude: ["src/cli.ts"] }),
      projects: [
        createVitestProject({ type: "node" }),
        createVitestProject({
          type: "node",
          name: "integration",
          testTimeout: 60_000,
        }),
      ],
      reporters: createReporters(),
    });
  });
});
