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

export type GetReplacedOrAppendedArgs<ListEntry> = {
  /** Checks whether an existing entry is the one `nextEntry` replaces. */
  getIsSameEntry: (existingEntry: ListEntry) => boolean;
  list: ListEntry[];
  nextEntry: ListEntry;
};

/**
 * A copy of `list` with the matching entry replaced in place by `nextEntry`, or with `nextEntry` appended when nothing matches. Replacing in place keeps an updated entry where it was instead of moving it to the end.
 */
export const getReplacedOrAppended = <ListEntry>({
  getIsSameEntry,
  list,
  nextEntry,
}: GetReplacedOrAppendedArgs<ListEntry>) =>
  list.some(getIsSameEntry)
    ? list.map((existingEntry) =>
        getIsSameEntry(existingEntry) ? nextEntry : existingEntry,
      )
    : list.concat([nextEntry]);
