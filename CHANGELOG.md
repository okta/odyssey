## 1.75.2 (2026-12-16)

### 🩹 Fixes

- bump vite to 8.3.7 ([#1350](https://github.com/atko-eng/odyssey-design-system/pull/1350))

### ❤️ Thank You

- Ricardo Joenck

## 1.75.1 (2026-12-14)

This was a version bump only, there were no code changes.

## 1.75.0 (2026-12-10)

### 🚀 Features

- let apps show banners in UI Shell ([#932](https://github.com/atko-eng/odyssey-design-system/pull/932))
- add ariaLabel to SelectOption ([#1290](https://github.com/atko-eng/odyssey-design-system/pull/1290))
- add yarn start:affected to start the Storybook for your changes ([#1282](https://github.com/atko-eng/odyssey-design-system/pull/1282))
- Translations for odyssey-design-system:enduser ([#1184](https://github.com/atko-eng/odyssey-design-system/pull/1184))
- **opa-components:** add ToggleButtonGroup ([#1229](https://github.com/atko-eng/odyssey-design-system/pull/1229))
- **opa-components:** add option tooltips to ToggleButtonGroup ([#1318](https://github.com/atko-eng/odyssey-design-system/pull/1318))
- ⚠️  **policy-rules-components:** use fetch 2.x ([#1222](https://github.com/atko-eng/odyssey-design-system/pull/1222))
- **ud-components:** add fourWay layout ([#1227](https://github.com/atko-eng/odyssey-design-system/pull/1227))
- **ud-components:** add fourWay navigation ([#1234](https://github.com/atko-eng/odyssey-design-system/pull/1234))
- **ud-components:** open a collated card into its members ([#1226](https://github.com/atko-eng/odyssey-design-system/pull/1226))
- **upgrade-tools:** label upgrade PRs for ui-stats ([#1319](https://github.com/atko-eng/odyssey-design-system/pull/1319))

### 🩹 Fixes

- keep .agents/ out of the public mirror sync (OKTA-1339639) ([#1236](https://github.com/atko-eng/odyssey-design-system/pull/1236))
- clear config-level warnings from the CI logs ([#1244](https://github.com/atko-eng/odyssey-design-system/pull/1244))
- load Storybook fonts from @okta/font ([#1268](https://github.com/atko-eng/odyssey-design-system/pull/1268))
- **odyssey-build-tooling:** publish coverage to Faros default graph ([#1252](https://github.com/atko-eng/odyssey-design-system/pull/1252))
- **odyssey-react-mui:** drop slotProps off docked Drawer ([#1261](https://github.com/atko-eng/odyssey-design-system/pull/1261))
- **policy-rules-components:** add summary labels ([#1323](https://github.com/atko-eng/odyssey-design-system/pull/1323))
- **ud-components:** take Odyssey, MUI and Emotion from the host app ([#1291](https://github.com/atko-eng/odyssey-design-system/pull/1291))
- **ud-components:** bundle Odyssey, MUI and Emotion again ([#1291](https://github.com/atko-eng/odyssey-design-system/pull/1291), [#1303](https://github.com/atko-eng/odyssey-design-system/pull/1303))

### ⚠️  Breaking Changes

- **policy-rules-components:** use fetch 2.x  ([#1222](https://github.com/atko-eng/odyssey-design-system/pull/1222))
  the @okta/ui-libraries-fetch peer dependency is now
  ^2.0.0. Consumers must upgrade fetch to 2.x.

### ❤️ Thank You

- Ahmed Al Koasmh
- Cooper Leong
- Ganesh Somasundaram
- Kevin Ghadyani
- Matthew Shortt
- Oren Berkovich
- Ricardo Joenck
- Waswa Olunga

# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [1.74.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.73.1...v1.74.0) (2026-11-26)

### Bug Fixes

* add useStableCallback, apply to DataView ([#740](https://github.com/atko-eng/odyssey-design-system/issues/740)) ([b4a97e3](https://github.com/atko-eng/odyssey-design-system/commit/b4a97e3788afd05367faf94a661eca337b9a7550))
* handle Unknown coverage in Faros publish ([#1166](https://github.com/atko-eng/odyssey-design-system/issues/1166)) ([3883267](https://github.com/atko-eng/odyssey-design-system/commit/3883267b18c3fffd1e123f86aa2f676d1ac62af8))
* keep Babel-style CJS interop in UMD builds ([#1182](https://github.com/atko-eng/odyssey-design-system/issues/1182)) ([802e204](https://github.com/atko-eng/odyssey-design-system/commit/802e2044e4e37ba5af99bbb874d20898e07cdc55))
* **odyssey-react-mui:** align Banner layout with design spec ([#1005](https://github.com/atko-eng/odyssey-design-system/issues/1005)) ([e570d29](https://github.com/atko-eng/odyssey-design-system/commit/e570d29c2fbf268f63fd562b53d5f60f7e46faab))
* **odyssey-react-mui:** DataView getRowId for card selection and reorder ([#1215](https://github.com/atko-eng/odyssey-design-system/issues/1215)) ([d432047](https://github.com/atko-eng/odyssey-design-system/commit/d432047fc70f53c02500db873a3539af135397cb))
* **odyssey-react-mui:** DataView Select all keeps other pages ([#1221](https://github.com/atko-eng/odyssey-design-system/issues/1221)) ([d926e9a](https://github.com/atko-eng/odyssey-design-system/commit/d926e9a0738807f00b5d55484dc9247e2fb1bb57))
* **odyssey-react-mui:** preserve TagList item semantics ([#635](https://github.com/atko-eng/odyssey-design-system/issues/635)) ([90ec5c3](https://github.com/atko-eng/odyssey-design-system/commit/90ec5c35d0aa6a3a3341cdd47496f5d55a4ec733))
* **odyssey-storybook-preset:** turn off motion for Applitools ([#1206](https://github.com/atko-eng/odyssey-design-system/issues/1206)) ([6b43b9e](https://github.com/atko-eng/odyssey-design-system/commit/6b43b9e7c3e760cb36b7b3186950d3c11a33e888))
* reset sidenav state between UiShell stories ([#1176](https://github.com/atko-eng/odyssey-design-system/issues/1176)) ([e979b01](https://github.com/atko-eng/odyssey-design-system/commit/e979b01754f88fba218a4e4c9596f93b4ab88b61))
* **storybook-preset:** bundle react in builds ([#1172](https://github.com/atko-eng/odyssey-design-system/issues/1172)) ([ef9af0b](https://github.com/atko-eng/odyssey-design-system/commit/ef9af0b08e421deea06fc8eda3825e6a5015695a))
* translate hardcoded labels ([#1170](https://github.com/atko-eng/odyssey-design-system/issues/1170)) ([3ddc7e3](https://github.com/atko-eng/odyssey-design-system/commit/3ddc7e33a0c36b8ed3e2d6dfea360469fe1bada2))

### Features

* check visual changes against master locally (Surveyor) ([#1053](https://github.com/atko-eng/odyssey-design-system/issues/1053)) ([d3a9803](https://github.com/atko-eng/odyssey-design-system/commit/d3a9803bec676004ac7719c6b0f284eb207632a2)), closes [#915](https://github.com/atko-eng/odyssey-design-system/issues/915)
* move charts to odyssey-labs ([#1180](https://github.com/atko-eng/odyssey-design-system/issues/1180)) ([af9b6c9](https://github.com/atko-eng/odyssey-design-system/commit/af9b6c96accf11ee6f01949711f6883e8cff5831))
* **odyssey-react-mui:** add UUID mode ([#1064](https://github.com/atko-eng/odyssey-design-system/issues/1064)) ([17bc37b](https://github.com/atko-eng/odyssey-design-system/commit/17bc37b0f2a43ed2d67f01ae4658ee7f0bfb5496))
* **opa-components:** add MultilinePasswordField ([#1201](https://github.com/atko-eng/odyssey-design-system/issues/1201)) ([7732cc9](https://github.com/atko-eng/odyssey-design-system/commit/7732cc974f383902daaada722a5ab7e9602c3242))
* **opa-components:** add Skeleton ([#1189](https://github.com/atko-eng/odyssey-design-system/issues/1189)) ([ba5538f](https://github.com/atko-eng/odyssey-design-system/commit/ba5538fd64339fc364844c7e58d43a50c7c6bafa))
* **opa-components:** add Stepper ([#1202](https://github.com/atko-eng/odyssey-design-system/issues/1202)) ([20d159e](https://github.com/atko-eng/odyssey-design-system/commit/20d159e7262c739b23a5becdf5c1921021db4876))
* **ud-components:** add a "Show edge labels" setting ([#1208](https://github.com/atko-eng/odyssey-design-system/issues/1208)) ([fde9d7d](https://github.com/atko-eng/odyssey-design-system/commit/fde9d7dffbaf0c1ff9934955a47946fa4a3ca38f))
* **ud-components:** add a "Show one path at a time" setting ([#1209](https://github.com/atko-eng/odyssey-design-system/issues/1209)) ([7988200](https://github.com/atko-eng/odyssey-design-system/commit/7988200519fd9e209a09231b8d5a4ccdbce3a717))
* **ud-components:** add a conflictPolicy resolver ([#1225](https://github.com/atko-eng/odyssey-design-system/issues/1225)) ([9f3a7ba](https://github.com/atko-eng/odyssey-design-system/commit/9f3a7baf57f960edf6e597c2eb9a47bb3adfa031))
* **ud-components:** add Customizations popover ([#1207](https://github.com/atko-eng/odyssey-design-system/issues/1207)) ([69771d3](https://github.com/atko-eng/odyssey-design-system/commit/69771d39961cfbea3b3a51d68512a46daeac6eb5))
* **ud-components:** add getNodePlacement ([#1224](https://github.com/atko-eng/odyssey-design-system/issues/1224)) ([1b7ff44](https://github.com/atko-eng/odyssey-design-system/commit/1b7ff44442f5f4b2509a23a1ca532eb900292728))
* **ud-components:** add GraphCanvas ([#1181](https://github.com/atko-eng/odyssey-design-system/issues/1181)) ([911d7c8](https://github.com/atko-eng/odyssey-design-system/commit/911d7c8cabb5da01750c44c679e0b4c34a385045))
* **ud-components:** add GraphCanvas layout config ([#1216](https://github.com/atko-eng/odyssey-design-system/issues/1216)) ([4c5b105](https://github.com/atko-eng/odyssey-design-system/commit/4c5b1051bf5333be1b3945d76d85ddc9dff3206d))
* **ud-components:** add GraphCanvas node classes ([#1197](https://github.com/atko-eng/odyssey-design-system/issues/1197)) ([7e073c0](https://github.com/atko-eng/odyssey-design-system/commit/7e073c018c0aeafa1cb6a211a5de35916d1aafa1))
* **ud-components:** add rightToLeft layout ([#1218](https://github.com/atko-eng/odyssey-design-system/issues/1218)) ([b20bd98](https://github.com/atko-eng/odyssey-design-system/commit/b20bd9861363e73cf06f4d7e6b7f221e067d734b))
* **ud-components:** add vertical layout types ([#1219](https://github.com/atko-eng/odyssey-design-system/issues/1219)) ([5d957b0](https://github.com/atko-eng/odyssey-design-system/commit/5d957b02cc10857a3d68f818731fdfd5928f4ed2))
* **ud-components:** draw a stack layer behind collated GraphCanvas cards ([#1205](https://github.com/atko-eng/odyssey-design-system/issues/1205)) ([239bfb5](https://github.com/atko-eng/odyssey-design-system/commit/239bfb54def841f9d086429d152fc26906bf46c6))
* **ud-components:** make GraphControls a toolbar ([#1198](https://github.com/atko-eng/odyssey-design-system/issues/1198)) ([52c6307](https://github.com/atko-eng/odyssey-design-system/commit/52c630750026b18af948afcd293cb1db52f41d5e))
* **ud-components:** pan selection clear of the action drawer ([#1199](https://github.com/atko-eng/odyssey-design-system/issues/1199)) ([5d45109](https://github.com/atko-eng/odyssey-design-system/commit/5d4510924899264197eb747527570175159c6c25))
* **ud-components:** show the connections button on hover, on the card's bottom edge ([#1204](https://github.com/atko-eng/odyssey-design-system/issues/1204)) ([ebe0f33](https://github.com/atko-eng/odyssey-design-system/commit/ebe0f338c1fe49350c399155a8806b601cf5dc2a))
* **ud-components:** sync GraphCanvas with wp-components on master ([#1195](https://github.com/atko-eng/odyssey-design-system/issues/1195)) ([8b97ede](https://github.com/atko-eng/odyssey-design-system/commit/8b97ede2ff84eab3cbf555db917c57220fd141f6))
* **upgrade-tools:** notify owner channel of PRs ([#1144](https://github.com/atko-eng/odyssey-design-system/issues/1144)) ([f0baf5d](https://github.com/atko-eng/odyssey-design-system/commit/f0baf5d2cf2abeaa7ad2ae20f4f386b165bb21dc))
* **wp-components:** land the Post RR line ([#1193](https://github.com/atko-eng/odyssey-design-system/issues/1193)) ([2cd940a](https://github.com/atko-eng/odyssey-design-system/commit/2cd940a268fad2222b656a65c4056be55f2b79e7))
* write impact entries in the PR ([#1196](https://github.com/atko-eng/odyssey-design-system/issues/1196)) ([b90ce1c](https://github.com/atko-eng/odyssey-design-system/commit/b90ce1c3d974dc7f37bb4bdc473ba682e22d5dc8))


# [1.73.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.72.0...v1.73.0) (2026-11-12)

### Bug Fixes

* announce app switcher name and loading state ([#1020](https://github.com/atko-eng/odyssey-design-system/issues/1020)) ([1a4b892](https://github.com/atko-eng/odyssey-design-system/commit/1a4b8923c49e1fb17445e907a5f62c7271f4fd63))
* **cartographer:** isolate validation fields ([#1104](https://github.com/atko-eng/odyssey-design-system/issues/1104)) ([6071674](https://github.com/atko-eng/odyssey-design-system/commit/6071674d038e4608313959e220541735a61ef514)), closes [#1093](https://github.com/atko-eng/odyssey-design-system/issues/1093)
* keep jira_number out of branch names ([#1063](https://github.com/atko-eng/odyssey-design-system/issues/1063)) ([01c0402](https://github.com/atko-eng/odyssey-design-system/commit/01c0402a7b06accd1abf0e6869f7640003b462fb))
* **odyssey-react-mui:** commit pagination inputs the same on Enter ([#933](https://github.com/atko-eng/odyssey-design-system/issues/933)) ([7039713](https://github.com/atko-eng/odyssey-design-system/commit/7039713219c71a98106f53b522f311578485e829))
* scope claude rules with paths ([#1073](https://github.com/atko-eng/odyssey-design-system/issues/1073)) ([47f7e51](https://github.com/atko-eng/odyssey-design-system/commit/47f7e513905ef0a5c7604dc903f2a79eb512f0dc))
* **storybook-preset:** support older pinned exports ([#1115](https://github.com/atko-eng/odyssey-design-system/issues/1115)) ([a8bc1b2](https://github.com/atko-eng/odyssey-design-system/commit/a8bc1b231a501cc7b509d9a76c8ccea7ccd06dc2))
* wrap long Drawer and Dialog titles ([#1080](https://github.com/atko-eng/odyssey-design-system/issues/1080)) ([b74d1b2](https://github.com/atko-eng/odyssey-design-system/commit/b74d1b2b3362c0286a51ee89545d8dc42b7faf44))

### Features

* **cartographer:** add --include and --exclude ([#1093](https://github.com/atko-eng/odyssey-design-system/issues/1093)) ([e57ab65](https://github.com/atko-eng/odyssey-design-system/commit/e57ab65ab4aeb3289fe64cf4c619e27391b7d55a))
* **cartographer:** default to claude-opus-5-5 ([#1019](https://github.com/atko-eng/odyssey-design-system/issues/1019)) ([3596b10](https://github.com/atko-eng/odyssey-design-system/commit/3596b10c90136baa3a7f870a2536ec4c10412ca6))
* **cartographer:** rewrite the pipeline skill ([#1022](https://github.com/atko-eng/odyssey-design-system/issues/1022)) ([1a50080](https://github.com/atko-eng/odyssey-design-system/commit/1a50080d9684a6a7d0ef18a85d96854f8630a815)), closes [#1019](https://github.com/atko-eng/odyssey-design-system/issues/1019) [#1019](https://github.com/atko-eng/odyssey-design-system/issues/1019) [#1019](https://github.com/atko-eng/odyssey-design-system/issues/1019) [#1019](https://github.com/atko-eng/odyssey-design-system/issues/1019)
* extractor cost optimization ([#1096](https://github.com/atko-eng/odyssey-design-system/issues/1096)) ([7dc982d](https://github.com/atko-eng/odyssey-design-system/commit/7dc982de0828434fbf713f39cb6e962a500fa7fc)), closes [#1093](https://github.com/atko-eng/odyssey-design-system/issues/1093)
* **odyssey-react-mui:** add colorScheme for dark mode ([#959](https://github.com/atko-eng/odyssey-design-system/issues/959)) ([0c120c0](https://github.com/atko-eng/odyssey-design-system/commit/0c120c0ca8b17fde548c99be7a0640c49e5550a0)), closes [#storybook-root](https://github.com/atko-eng/odyssey-design-system/issues/storybook-root) [high-contrast](https://github.com/hi/issues/contrast)
* **odyssey-upgrade-tools:** add the upgrade config ([#1055](https://github.com/atko-eng/odyssey-design-system/issues/1055)) ([e9a3a1f](https://github.com/atko-eng/odyssey-design-system/commit/e9a3a1f2faec8876162b34f35169d63f2c7d11ce))
* skip generated codegen output ([#1084](https://github.com/atko-eng/odyssey-design-system/issues/1084)) ([4227263](https://github.com/atko-eng/odyssey-design-system/commit/422726395134a503aed2db2a4957bed0b260eb72))
* Translations for odyssey-design-system:enduser ([#1095](https://github.com/atko-eng/odyssey-design-system/issues/1095)) ([99f80dc](https://github.com/atko-eng/odyssey-design-system/commit/99f80dc5f265f1b850f50123b5f3019a823cc905))


# [1.72.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.71.1...v1.72.0) (2026-10-28)

### Bug Fixes

* drop --with-deps from Permiso and Spera playwright-install ([#1033](https://github.com/atko-eng/odyssey-design-system/issues/1033)) ([a86051c](https://github.com/atko-eng/odyssey-design-system/commit/a86051cac7d30a9e000aa67e9a1facf241f1e555)), closes [#895](https://github.com/atko-eng/odyssey-design-system/issues/895)
* hide scrollbars while fullscreen animates ([#1010](https://github.com/atko-eng/odyssey-design-system/issues/1010)) ([5f04df0](https://github.com/atko-eng/odyssey-design-system/commit/5f04df0538e04b7fd9f0d2afcb5780f54a794871))
* **odyssey-react-mui:** keep dialogs usable in fullscreen ([#1008](https://github.com/atko-eng/odyssey-design-system/issues/1008)) ([e854c4e](https://github.com/atko-eng/odyssey-design-system/commit/e854c4e906ffe66ae1929cb84017188c2674e14d))
* **odyssey-react-mui:** use one overlay container per app ([#1014](https://github.com/atko-eng/odyssey-design-system/issues/1014)) ([ce377e6](https://github.com/atko-eng/odyssey-design-system/commit/ce377e69d03f307381467e21a52282ae7267609a))
* paint only the top overlay backdrop ([#1013](https://github.com/atko-eng/odyssey-design-system/issues/1013)) ([849e874](https://github.com/atko-eng/odyssey-design-system/commit/849e87418534a97aee5c0f1bd3c0df73e714e4c9))
* publish packages from one Bacon suite ([#964](https://github.com/atko-eng/odyssey-design-system/issues/964)) ([cc63c5c](https://github.com/atko-eng/odyssey-design-system/commit/cc63c5cd93aaa3c37f25c7f90606d3d818ec2acf))
* ship translation files in npm package ([#966](https://github.com/atko-eng/odyssey-design-system/issues/966)) ([96a8c62](https://github.com/atko-eng/odyssey-design-system/commit/96a8c62e10b99c5fc255b29bdd98516734f6e40d))
* upgrade Node to 24.22.1 ([#1004](https://github.com/atko-eng/odyssey-design-system/issues/1004)) ([91e5068](https://github.com/atko-eng/odyssey-design-system/commit/91e50686d5b79fb98faf7bd0f4be801f17d485ab))
* use odyssey-react-mui 1.71.1 in ui shell ([#1003](https://github.com/atko-eng/odyssey-design-system/issues/1003)) ([dc8a578](https://github.com/atko-eng/odyssey-design-system/commit/dc8a5784278b71cf3f26ed4c9d62f5c28c90df77))
* use odyssey-react-mui 1.71.2 in ui shell ([#1015](https://github.com/atko-eng/odyssey-design-system/issues/1015)) ([dc70d79](https://github.com/atko-eng/odyssey-design-system/commit/dc70d79665f3b8edaaf3df8ca6f06d668ce72c1a)), closes [#1008](https://github.com/atko-eng/odyssey-design-system/issues/1008)
* **wp-components:** caps graph fit zoom ([#965](https://github.com/atko-eng/odyssey-design-system/issues/965)) ([d7dd604](https://github.com/atko-eng/odyssey-design-system/commit/d7dd604aefe7f44cdbda4da37b6480d9d7fe284e))
* **wp-components:** centers children on parent ([#978](https://github.com/atko-eng/odyssey-design-system/issues/978)) ([c21a90c](https://github.com/atko-eng/odyssey-design-system/commit/c21a90c8ac64ab3b76832f946e8313da4fe9b93c))
* **wp-components:** closes the fullscreen button's tooltip on click ([#1007](https://github.com/atko-eng/odyssey-design-system/issues/1007)) ([6cfc003](https://github.com/atko-eng/odyssey-design-system/commit/6cfc003e00b1d82cc9749bd8f1ab703718ee3d95))
* **wp-components:** collapses cut-off nodes ([#1011](https://github.com/atko-eng/odyssey-design-system/issues/1011)) ([f0b1370](https://github.com/atko-eng/odyssey-design-system/commit/f0b13708fe2c4e816bf227adeb716de18f5abd88))
* **wp-components:** fans parallel edges in oval ([#974](https://github.com/atko-eng/odyssey-design-system/issues/974)) ([5c5bacd](https://github.com/atko-eng/odyssey-design-system/commit/5c5bacd1d3ca898bb5bb090e662adc77c4269425))
* **wp-components:** gates hint banner on load ([#972](https://github.com/atko-eng/odyssey-design-system/issues/972)) ([ef1e34f](https://github.com/atko-eng/odyssey-design-system/commit/ef1e34f555a6d152442ae6c4f64f15823a4626d6))
* **wp-components:** rename reload button to Reload graph ([#999](https://github.com/atko-eng/odyssey-design-system/issues/999)) ([e412ef0](https://github.com/atko-eng/odyssey-design-system/commit/e412ef032c5b3e5c14dd18ee032cc41c1cb571e1))
* **wp-components:** reorders to avoid overlaps ([#985](https://github.com/atko-eng/odyssey-design-system/issues/985)) ([d0bcd5a](https://github.com/atko-eng/odyssey-design-system/commit/d0bcd5a6cfa97250d523c2ba23112ecb96005ed8))
* **wp-components:** restyles inactive edge label ([#992](https://github.com/atko-eng/odyssey-design-system/issues/992)) ([abbfd9d](https://github.com/atko-eng/odyssey-design-system/commit/abbfd9d3d315796e4c7e7d809112f13f602cb0ce))
* **wp-components:** routes edges around nodes ([#993](https://github.com/atko-eng/odyssey-design-system/issues/993)) ([2734916](https://github.com/atko-eng/odyssey-design-system/commit/27349169d5f5d78841b969d1bcb83d31133acde8))
* **wp-components:** tokenizes graph background dots ([#975](https://github.com/atko-eng/odyssey-design-system/issues/975)) ([c96823d](https://github.com/atko-eng/odyssey-design-system/commit/c96823d5960c8798c7fa1d94a54c174d705c1ec4))
* **wp-components:** trims graph exports ([#971](https://github.com/atko-eng/odyssey-design-system/issues/971)) ([c484876](https://github.com/atko-eng/odyssey-design-system/commit/c484876649f057f45c21f7438885c2bbf0898f24))

### Features

* add formId prop to Button ([#1040](https://github.com/atko-eng/odyssey-design-system/issues/1040)) ([2654157](https://github.com/atko-eng/odyssey-design-system/commit/2654157f6fbf4496a6984f00521ce9ea91a1fe27))
* add fullscreen mode to ui shell ([#914](https://github.com/atko-eng/odyssey-design-system/issues/914)) ([41d823b](https://github.com/atko-eng/odyssey-design-system/commit/41d823baa74de31430cbe8d7d3c7935fafe31f99))
* add Permiso components contribution ([#969](https://github.com/atko-eng/odyssey-design-system/issues/969)) ([e59b08c](https://github.com/atko-eng/odyssey-design-system/commit/e59b08c22bcffeb901e55b230c4be0e126a863a5))
* add Spera components contribution ([#968](https://github.com/atko-eng/odyssey-design-system/issues/968)) ([79574d5](https://github.com/atko-eng/odyssey-design-system/commit/79574d5586e4738d8850479421210c481a42b4a2))
* add thin file-level test selector ([#901](https://github.com/atko-eng/odyssey-design-system/issues/901)) ([a815469](https://github.com/atko-eng/odyssey-design-system/commit/a81546970ebb725c646b17593521e8c84580edcc))
* agent upgrade prompt, raise peers and pins ([#1001](https://github.com/atko-eng/odyssey-design-system/issues/1001)) ([665e6bd](https://github.com/atko-eng/odyssey-design-system/commit/665e6bd8d071329fc8d540c02f6f890ff72ff41d))
* **cartographer:** establish what a scenario needs ([#981](https://github.com/atko-eng/odyssey-design-system/issues/981)) ([22e3787](https://github.com/atko-eng/odyssey-design-system/commit/22e37870ccd66924bcc3ff2fb7c81a9216b4cc52)), closes [#942](https://github.com/atko-eng/odyssey-design-system/issues/942)
* **iga-components:** add Actions header and optional hidden reorder menu items to DataView ([#1006](https://github.com/atko-eng/odyssey-design-system/issues/1006)) ([aff7b5d](https://github.com/atko-eng/odyssey-design-system/commit/aff7b5d909af3e99f334e883422f1335017f865e))
* **opa-components:** add TruncatedTextWithTooltip ([#1021](https://github.com/atko-eng/odyssey-design-system/issues/1021)) ([f1cce7f](https://github.com/atko-eng/odyssey-design-system/commit/f1cce7f5e2ad486bcaaea6af30ad4e3e01ae8f9f))
* **policy-rules-components:** add description slot to RuleEditor.Actions ([#984](https://github.com/atko-eng/odyssey-design-system/issues/984)) ([44589a3](https://github.com/atko-eng/odyssey-design-system/commit/44589a3874669de7ab1cdd8aa09260b31d8bcfb0))
* select and run upgrade codemods ([#995](https://github.com/atko-eng/odyssey-design-system/issues/995)) ([d1d453c](https://github.com/atko-eng/odyssey-design-system/commit/d1d453c6178d2adf7eb2fe6ae22c23809ea8a052)), closes [#934](https://github.com/atko-eng/odyssey-design-system/issues/934) [#935](https://github.com/atko-eng/odyssey-design-system/issues/935) [#946](https://github.com/atko-eng/odyssey-design-system/issues/946) [#950](https://github.com/atko-eng/odyssey-design-system/issues/950) [#954](https://github.com/atko-eng/odyssey-design-system/issues/954) [#952](https://github.com/atko-eng/odyssey-design-system/issues/952) [#973](https://github.com/atko-eng/odyssey-design-system/issues/973) [#982](https://github.com/atko-eng/odyssey-design-system/issues/982) [#983](https://github.com/atko-eng/odyssey-design-system/issues/983) [#987](https://github.com/atko-eng/odyssey-design-system/issues/987) [#988](https://github.com/atko-eng/odyssey-design-system/issues/988) [#989](https://github.com/atko-eng/odyssey-design-system/issues/989) [#990](https://github.com/atko-eng/odyssey-design-system/issues/990)
* Translations for odyssey-design-system:enduser ([#1035](https://github.com/atko-eng/odyssey-design-system/issues/1035)) ([edab9f3](https://github.com/atko-eng/odyssey-design-system/commit/edab9f38cdf1cec8bfb22f275942aa16e5720484))
* Translations for odyssey-design-system:enduser ([#996](https://github.com/atko-eng/odyssey-design-system/issues/996)) ([9b48a3a](https://github.com/atko-eng/odyssey-design-system/commit/9b48a3a6cae41ee0a7cc2424dabc612f7a569762))
* walk 1.70 to 1.71.0, add upgrade checks ([#1024](https://github.com/atko-eng/odyssey-design-system/issues/1024)) ([1d22702](https://github.com/atko-eng/odyssey-design-system/commit/1d227029790c716e6465016fca4d52b7b4edc9da)), closes [#1033](https://github.com/atko-eng/odyssey-design-system/issues/1033)
* **wp-components:** adds GraphCanvas error banner ([#998](https://github.com/atko-eng/odyssey-design-system/issues/998)) ([2462163](https://github.com/atko-eng/odyssey-design-system/commit/2462163c3ed743d1496de32c3195e637b2278bea))
* **wp-components:** canvas owns node expansion ([#976](https://github.com/atko-eng/odyssey-design-system/issues/976)) ([3e4781f](https://github.com/atko-eng/odyssey-design-system/commit/3e4781fad7f42026f28b0623c027a9e6512a097d))
* **wp-components:** shows full text in tooltips ([#994](https://github.com/atko-eng/odyssey-design-system/issues/994)) ([c62d459](https://github.com/atko-eng/odyssey-design-system/commit/c62d4593c31fafb6c11542bdb1a46d22c7ea2226))
* **wp-components:** takes isFullScreen prop ([#1000](https://github.com/atko-eng/odyssey-design-system/issues/1000)) ([f6e9d16](https://github.com/atko-eng/odyssey-design-system/commit/f6e9d16715492a5a7bfc6690c5bc67b69f5daa54))


# [1.71.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.70.1...v1.71.0) (2026-10-14)

### Bug Fixes

* allow React 19 as a peer of odyssey-react-mui ([#937](https://github.com/atko-eng/odyssey-design-system/issues/937)) ([db30004](https://github.com/atko-eng/odyssey-design-system/commit/db3000441ec5982d9a642c278251dc98e2fa612e))
* **cartographer:** cap browser workers ([#938](https://github.com/atko-eng/odyssey-design-system/issues/938)) ([880ac26](https://github.com/atko-eng/odyssey-design-system/commit/880ac26beb439b3170441c5078a1c386e4e8ba80))
* **cartographer:** detect React overlay openers ([#940](https://github.com/atko-eng/odyssey-design-system/issues/940)) ([2901341](https://github.com/atko-eng/odyssey-design-system/commit/290134160ff412d31b2a17e0863e9d3fa91397b0))
* **cartographer:** open surfaces at host route ([#939](https://github.com/atko-eng/odyssey-design-system/issues/939)) ([79435e0](https://github.com/atko-eng/odyssey-design-system/commit/79435e0b78b91bef9a8e1e62b273787e8b313833))
* **cartographer:** pair mutations with outcomes ([#917](https://github.com/atko-eng/odyssey-design-system/issues/917)) ([60726f8](https://github.com/atko-eng/odyssey-design-system/commit/60726f8b0aef7f3751168f78340b5e43368ed2c0)), closes [#919](https://github.com/atko-eng/odyssey-design-system/issues/919)
* **cartographer:** stop guessing save() methods ([#919](https://github.com/atko-eng/odyssey-design-system/issues/919)) ([318b5c0](https://github.com/atko-eng/odyssey-design-system/commit/318b5c0179ea3a264f57e64df537b029848350a0))
* close IGA MenuButton when a MenuItem is clicked ([#911](https://github.com/atko-eng/odyssey-design-system/issues/911)) ([67c6792](https://github.com/atko-eng/odyssey-design-system/commit/67c6792de60269fce3a3b55620e99080b1bec47b))
* DatePicker spacing across calendar views ([#893](https://github.com/atko-eng/odyssey-design-system/issues/893)) ([026a18c](https://github.com/atko-eng/odyssey-design-system/commit/026a18c0c5201c8c3ff4f4f9bc9078fab64913c0))
* ship package storybooks in host dist ([#929](https://github.com/atko-eng/odyssey-design-system/issues/929)) ([8d48ac2](https://github.com/atko-eng/odyssey-design-system/commit/8d48ac29f73a7c00a42b02fd364d0eafad65c3e9))
* **storybook-preset:** render markdown tables in docs ([#947](https://github.com/atko-eng/odyssey-design-system/issues/947)) ([5ef66f2](https://github.com/atko-eng/odyssey-design-system/commit/5ef66f215b632fe34af5f09e370b8062401836b4))
* truncate long IGA DataView headers with an ellipsis ([#909](https://github.com/atko-eng/odyssey-design-system/issues/909)) ([9638bf0](https://github.com/atko-eng/odyssey-design-system/commit/9638bf0e40f3e8a87587c015e405abbdda02c9bc))

### Features

* add browser message bus ([#931](https://github.com/atko-eng/odyssey-design-system/issues/931)) ([604e350](https://github.com/atko-eng/odyssey-design-system/commit/604e35079c63f8d8364d44aa543294313871e6d7))
* **cartographer:** assert prefill, review echo ([#918](https://github.com/atko-eng/odyssey-design-system/issues/918)) ([fe014c7](https://github.com/atko-eng/odyssey-design-system/commit/fe014c71bf13b8fcd980a32382b78f91a4210ee8))
* **cartographer:** detect new tabs, host events ([#920](https://github.com/atko-eng/odyssey-design-system/issues/920)) ([c0e3e4d](https://github.com/atko-eng/odyssey-design-system/commit/c0e3e4d9c47ee16a71b2cde5055e5a6bdd810b49))
* **cartographer:** pin host page data in a fixture ([#902](https://github.com/atko-eng/odyssey-design-system/issues/902)) ([283d5fa](https://github.com/atko-eng/odyssey-design-system/commit/283d5fabba9180661c615ac59532540fa13baae1))
* **cartographer:** read Courage row-action visibility guards ([#899](https://github.com/atko-eng/odyssey-design-system/issues/899)) ([38240b0](https://github.com/atko-eng/odyssey-design-system/commit/38240b063d4d2141a4ee3c8cb026eed9dab68388))
* Translations for odyssey-design-system:enduser ([#925](https://github.com/atko-eng/odyssey-design-system/issues/925)) ([c4b9f98](https://github.com/atko-eng/odyssey-design-system/commit/c4b9f98a5f8fcce103d80b0843a78f2b0f9c437f))
* Translations for odyssey-design-system:enduser ([#948](https://github.com/atko-eng/odyssey-design-system/issues/948)) ([e8d3056](https://github.com/atko-eng/odyssey-design-system/commit/e8d30563a6ce4f84ce1b579f8d8a96538289c39b))
* **wp-components:** add attribute tooltip ([#945](https://github.com/atko-eng/odyssey-design-system/issues/945)) ([f75a906](https://github.com/atko-eng/odyssey-design-system/commit/f75a906e2ab07443e8965cf7ebef0e3d184cca0f))
* **wp-components:** adds drawer size config ([#923](https://github.com/atko-eng/odyssey-design-system/issues/923)) ([f94ab7b](https://github.com/atko-eng/odyssey-design-system/commit/f94ab7b1e563193b2de9fae2088a3e0bfe9df2f7))
* **wp-components:** fix graph node card widths ([#953](https://github.com/atko-eng/odyssey-design-system/issues/953)) ([d2aad40](https://github.com/atko-eng/odyssey-design-system/commit/d2aad4065dee61fa170cfa9b5658940240e628c0))
* **wp-components:** spread parallel edges ([#956](https://github.com/atko-eng/odyssey-design-system/issues/956)) ([77cfee1](https://github.com/atko-eng/odyssey-design-system/commit/77cfee129ab474195de27b1269196ec9812e3d8a))


# [1.70.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.69.0...v1.70.0) (2026-09-30)

### Bug Fixes

* await validation error description ([#859](https://github.com/atko-eng/odyssey-design-system/issues/859)) ([26cebd6](https://github.com/atko-eng/odyssey-design-system/commit/26cebd6f1b32295f0cf6c3d7539e83e3725ba4d6))
* **cartographer:** decline ambiguous urlRoot resolution ([#862](https://github.com/atko-eng/odyssey-design-system/issues/862)) ([ad6b3a6](https://github.com/atko-eng/odyssey-design-system/commit/ad6b3a6c501b11ddbf812d937d3226dde2984c17))
* **cartographer:** derive gherkin scenario tags ([#867](https://github.com/atko-eng/odyssey-design-system/issues/867)) ([5e7c222](https://github.com/atko-eng/odyssey-design-system/commit/5e7c2222a14b0574dc1904831f8362285717f5ae))
* **cartographer:** format scaffolded harness ([#897](https://github.com/atko-eng/odyssey-design-system/issues/897)) ([62589d4](https://github.com/atko-eng/odyssey-design-system/commit/62589d4b9bc97666f685981ee51bfb1dc43bb1b9))
* **cartographer:** ground navigation targets ([#898](https://github.com/atko-eng/odyssey-design-system/issues/898)) ([eeb12a1](https://github.com/atko-eng/odyssey-design-system/commit/eeb12a177d4e98e885e38cb71badcf90b46f244d))
* **cartographer:** key golden diff by content ([#872](https://github.com/atko-eng/odyssey-design-system/issues/872)) ([52a250c](https://github.com/atko-eng/odyssey-design-system/commit/52a250c9d18838d1b0444218055197ccc265dfa6))
* **cartographer:** raise the vitest test timeout ([#855](https://github.com/atko-eng/odyssey-design-system/issues/855)) ([74ae8db](https://github.com/atko-eng/odyssey-design-system/commit/74ae8db9b28a5b9a315a153d01996d336d3207a5))
* **cartographer:** refuse an ambiguous step label ([#900](https://github.com/atko-eng/odyssey-design-system/issues/900)) ([abf5e87](https://github.com/atko-eng/odyssey-design-system/commit/abf5e87c58219a7e31ad3abbb580224c417508f9))
* **cartographer:** refuse ungrounded synthesis pairings ([#904](https://github.com/atko-eng/odyssey-design-system/issues/904)) ([058f1ab](https://github.com/atko-eng/odyssey-design-system/commit/058f1abb0b8c05f0fb87ef029aa50b5c70c204d3))
* correct chart hover and animation ([#913](https://github.com/atko-eng/odyssey-design-system/issues/913)) ([0aaebf2](https://github.com/atko-eng/odyssey-design-system/commit/0aaebf2d09884c5522811e719e1eb9342ff02b0a))
* correct Orpheus codeowner team ([#887](https://github.com/atko-eng/odyssey-design-system/issues/887)) ([c3ad929](https://github.com/atko-eng/odyssey-design-system/commit/c3ad9295182c6b746c335927824bea9f1b409e49))
* **odyssey-cartographer:** report unmapped value tokens at end of run ([#868](https://github.com/atko-eng/odyssey-design-system/issues/868)) ([69e5e4f](https://github.com/atko-eng/odyssey-design-system/commit/69e5e4f3dde54b487e1ab750ae33ae2b6ad095af))
* **odyssey-i18n:** resolve the show-keys repo name ([#836](https://github.com/atko-eng/odyssey-design-system/issues/836)) ([ec47365](https://github.com/atko-eng/odyssey-design-system/commit/ec47365df904de3f05f426439ac76efac13e1693)), closes [#840](https://github.com/atko-eng/odyssey-design-system/issues/840) [#807](https://github.com/atko-eng/odyssey-design-system/issues/807) [#829](https://github.com/atko-eng/odyssey-design-system/issues/829) [#831](https://github.com/atko-eng/odyssey-design-system/issues/831)
* point BarChart story at preset helpers ([#891](https://github.com/atko-eng/odyssey-design-system/issues/891)) ([2c43f1b](https://github.com/atko-eng/odyssey-design-system/commit/2c43f1bcc45e596803677b3adbabc0e10a18c7e5))
* raise a host's vitest below the scaffolded config floor ([#840](https://github.com/atko-eng/odyssey-design-system/issues/840)) ([7b7c4f5](https://github.com/atko-eng/odyssey-design-system/commit/7b7c4f57a43be30994f5c0ff3827de905488d142))
* remove stale WP GraphEdge story ([#889](https://github.com/atko-eng/odyssey-design-system/issues/889)) ([96b0f73](https://github.com/atko-eng/odyssey-design-system/commit/96b0f73e47057a7bf7d653ae677f67ef81f3ba58))
* **wp-components:** externalizes Odyssey/MUI/Emotion in build ([#826](https://github.com/atko-eng/odyssey-design-system/issues/826)) ([3fe48f6](https://github.com/atko-eng/odyssey-design-system/commit/3fe48f661920bbfd29523c3d487c777c220bf411))
* **wp-components:** refit graph on canvas resize ([#905](https://github.com/atko-eng/odyssey-design-system/issues/905)) ([46b0fdb](https://github.com/atko-eng/odyssey-design-system/commit/46b0fdbb6790f6d63234d7ebf4847d9ab0442c8d))

### Features

* add --base-branch flag to /workon ([#820](https://github.com/atko-eng/odyssey-design-system/issues/820)) ([094ec82](https://github.com/atko-eng/odyssey-design-system/commit/094ec8259ffa11e2d6860be722a16e6aeee6d80c))
* add BarChart to odyssey-react-mui ([#824](https://github.com/atko-eng/odyssey-design-system/issues/824)) ([e348517](https://github.com/atko-eng/odyssey-design-system/commit/e348517087ba25babdd894da01fb6e4fff4ace7b))
* add Odyssey variant of Cartographer fixture ([#871](https://github.com/atko-eng/odyssey-design-system/issues/871)) ([03559ed](https://github.com/atko-eng/odyssey-design-system/commit/03559ed1389d7814b9380020c56866e8c0401702))
* byte-compare committed feature files ([#866](https://github.com/atko-eng/odyssey-design-system/issues/866)) ([f7fb7fe](https://github.com/atko-eng/odyssey-design-system/commit/f7fb7fe1e912cffbcbb0bc66c580adab198952b1))
* **cartographer:** gherkin complete-cache flag ([#863](https://github.com/atko-eng/odyssey-design-system/issues/863)) ([3eca7b9](https://github.com/atko-eng/odyssey-design-system/commit/3eca7b9a896ae78b6f50db4fc2dac7473114bde0))
* extractor assert exact table contents ([#828](https://github.com/atko-eng/odyssey-design-system/issues/828)) ([e3c3b28](https://github.com/atko-eng/odyssey-design-system/commit/e3c3b28b256518045cd0c0dfc6b46c90cea5d2e9)), closes [#768](https://github.com/atko-eng/odyssey-design-system/issues/768) [#821](https://github.com/atko-eng/odyssey-design-system/issues/821) [#814](https://github.com/atko-eng/odyssey-design-system/issues/814)
* **extractor:** select models and await controls ([#809](https://github.com/atko-eng/odyssey-design-system/issues/809)) ([cbe06c1](https://github.com/atko-eng/odyssey-design-system/commit/cbe06c15444af97ea412c0adf9c6fbfd6aa2c4c3))
* gate synthesized features on known-bad shapes ([#821](https://github.com/atko-eng/odyssey-design-system/issues/821)) ([c318a2c](https://github.com/atko-eng/odyssey-design-system/commit/c318a2c8edc5c0c227d9baf8c63fdf0f7a079c1e))
* improve courage extraction ([#842](https://github.com/atko-eng/odyssey-design-system/issues/842)) ([4615180](https://github.com/atko-eng/odyssey-design-system/commit/4615180a91e8a3dcad6f6f30b43a66f2f1d745f3)), closes [#18](https://github.com/atko-eng/odyssey-design-system/issues/18) [#40](https://github.com/atko-eng/odyssey-design-system/issues/40) [#40](https://github.com/atko-eng/odyssey-design-system/issues/40)
* make condition-gated scenarios runnable and falsifiable ([#843](https://github.com/atko-eng/odyssey-design-system/issues/843)) ([6cc0be1](https://github.com/atko-eng/odyssey-design-system/commit/6cc0be1093d4275b5a4e4f52a796c4312688b29d))
* migrate contribution packages to package-owned Storybooks ([#759](https://github.com/atko-eng/odyssey-design-system/issues/759)) ([5b44489](https://github.com/atko-eng/odyssey-design-system/commit/5b4448917fbe3056b301f5e764f74a96a2813547)), closes [#858](https://github.com/atko-eng/odyssey-design-system/issues/858)
* **odyssey-react-mui:** forward refs and export MuiPropsContext ([#807](https://github.com/atko-eng/odyssey-design-system/issues/807)) ([a77505c](https://github.com/atko-eng/odyssey-design-system/commit/a77505cd15b3febee2d47ad6e70b3115bc1e11af))
* read a Backbone events hash as gestures ([#865](https://github.com/atko-eng/odyssey-design-system/issues/865)) ([99918e9](https://github.com/atko-eng/odyssey-design-system/commit/99918e9406d813626b55f5a53ba12394d6227a2f))
* resolve courage model urls in api nodes ([#844](https://github.com/atko-eng/odyssey-design-system/issues/844)) ([68ce115](https://github.com/atko-eng/odyssey-design-system/commit/68ce1157ab33004e5d85e9fd87c5679ef30d0dee))
* style every Storybook from design tokens ([#888](https://github.com/atko-eng/odyssey-design-system/issues/888)) ([4971ffe](https://github.com/atko-eng/odyssey-design-system/commit/4971ffe4c9fca5c16cebe6aefef6a0c5276fe302))
* Translations for odyssey-design-system:enduser ([#853](https://github.com/atko-eng/odyssey-design-system/issues/853)) ([697dd59](https://github.com/atko-eng/odyssey-design-system/commit/697dd59cae201d79ab01124125744b1cef9d40b5))
* **wp-components:** add GraphCanvas layout pipeline and ReactFlow adapter ([#876](https://github.com/atko-eng/odyssey-design-system/issues/876)) ([ba36c5e](https://github.com/atko-eng/odyssey-design-system/commit/ba36c5e2290d73cc07282838d82931a395466184))
* **wp-components:** add GraphNodeProps root type and canvas state hooks ([#870](https://github.com/atko-eng/odyssey-design-system/issues/870)) ([fb20337](https://github.com/atko-eng/odyssey-design-system/commit/fb20337024286d0d6bc678d47f64fcd39a90f5ec))
* **wp-components:** allow ReactNode edge labels ([#912](https://github.com/atko-eng/odyssey-design-system/issues/912)) ([a89d05c](https://github.com/atko-eng/odyssey-design-system/commit/a89d05c93fe2e2093caf968c37f14dcf9bb6f92f))
* **wp-components:** decompose GraphEdge and add GraphCanvas types ([#875](https://github.com/atko-eng/odyssey-design-system/issues/875)) ([0f766eb](https://github.com/atko-eng/odyssey-design-system/commit/0f766eb7638a5682f8d528cea337aeb931e7150e))
* **wp-components:** document isLoading default value ([#906](https://github.com/atko-eng/odyssey-design-system/issues/906)) ([13c664e](https://github.com/atko-eng/odyssey-design-system/commit/13c664e2bf21c6a0e7d6960698f0dc347f4b201c))
* **wp-components:** GraphCanvas component ([#892](https://github.com/atko-eng/odyssey-design-system/issues/892)) ([9166854](https://github.com/atko-eng/odyssey-design-system/commit/91668545a2cc175d76593987f56f6784aabe22d5))


# [1.69.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.68.0...v1.69.0) (2026-09-16)

### Bug Fixes

* add typecheck target to five untyped packages ([#816](https://github.com/atko-eng/odyssey-design-system/issues/816)) ([54a9ee4](https://github.com/atko-eng/odyssey-design-system/commit/54a9ee4e59258e2044399e3460f2c4662d9349ad))
* bump rimraf to drop vulnerable brace-expansion ([#799](https://github.com/atko-eng/odyssey-design-system/issues/799)) ([5aad66f](https://github.com/atko-eng/odyssey-design-system/commit/5aad66f6a0400e9c4db32c7d0ce685ff374fab6b))
* **contributions:** report React act warnings (OKTA-1245133) ([#770](https://github.com/atko-eng/odyssey-design-system/issues/770)) ([feff7ff](https://github.com/atko-eng/odyssey-design-system/commit/feff7ff249b01fa24087eee138ab9f8c86e9c9c2))
* default OKTA_HOME in the release sync stage ([#781](https://github.com/atko-eng/odyssey-design-system/issues/781)) ([5f98cda](https://github.com/atko-eng/odyssey-design-system/commit/5f98cda6dd549733d1da3472f38fc257a17597ba))
* detect a signature by its header, not %G? ([#815](https://github.com/atko-eng/odyssey-design-system/issues/815)) ([c7c7cee](https://github.com/atko-eng/odyssey-design-system/commit/c7c7cee229196758392c4421f33c361cf6bb5d23))
* drawer reflows at compact viewport width ([#725](https://github.com/atko-eng/odyssey-design-system/issues/725)) ([5dedf14](https://github.com/atko-eng/odyssey-design-system/commit/5dedf14bea5f5852a5d914aacee1d7627cfe8c3c))
* externalize React sub-paths in contributions builds ([#812](https://github.com/atko-eng/odyssey-design-system/issues/812)) ([a129202](https://github.com/atko-eng/odyssey-design-system/commit/a129202845d4e9ec58be4d47f490b3ce312b0264))
* gh --attach needs a user token, not an App token ([#805](https://github.com/atko-eng/odyssey-design-system/issues/805)) ([b5b9336](https://github.com/atko-eng/odyssey-design-system/commit/b5b933651519c91b6360d2cf18f2e29c7ad4ce7c))
* make DatePicker follow its value prop (OKTA-1252948) ([#734](https://github.com/atko-eng/odyssey-design-system/issues/734)) ([9f9d1e8](https://github.com/atko-eng/odyssey-design-system/commit/9f9d1e8448a1c1a715f8b2efa10fbecfb75a6f5b))
* model a legacy Router child as a region ([#814](https://github.com/atko-eng/odyssey-design-system/issues/814)) ([a6276f5](https://github.com/atko-eng/odyssey-design-system/commit/a6276f5c695168b53cdadfd94a18b84c8c82652b))
* pass language code to the odyssey provider ([#780](https://github.com/atko-eng/odyssey-design-system/issues/780)) ([bf02678](https://github.com/atko-eng/odyssey-design-system/commit/bf026785aefdfe5603bead0908fc371282896a12))
* raise the artifacts project test timeout ([#782](https://github.com/atko-eng/odyssey-design-system/issues/782)) ([de1b73b](https://github.com/atko-eng/odyssey-design-system/commit/de1b73b176123f6d1b87cda9c4bfa4865170bc52))
* require async fs and migrate the extractor ([#771](https://github.com/atko-eng/odyssey-design-system/issues/771)) ([2305bde](https://github.com/atko-eng/odyssey-design-system/commit/2305bde6227f3d649995fca2722d5906bdbdd43a))
* reword and register the backbone mount step ([#787](https://github.com/atko-eng/odyssey-design-system/issues/787)) ([701cd22](https://github.com/atko-eng/odyssey-design-system/commit/701cd2235347bf8d8ce93ae0c4e08c3e89608ac3))
* **storybook:** pin picker story date zones (OKTA-1265996) ([#778](https://github.com/atko-eng/odyssey-design-system/issues/778)) ([0ee4a1a](https://github.com/atko-eng/odyssey-design-system/commit/0ee4a1a7b4fb592769b187df6b24e5920b277a2d))
* undo i18n overrides on provider unmount ([#756](https://github.com/atko-eng/odyssey-design-system/issues/756)) ([1b67b62](https://github.com/atko-eng/odyssey-design-system/commit/1b67b62509a2d8a9588265e8de02f276a84605b3))
* wire wp-components translation provider ([#775](https://github.com/atko-eng/odyssey-design-system/issues/775)) ([8c1ee59](https://github.com/atko-eng/odyssey-design-system/commit/8c1ee5902d799776b0c600952a37f53611f07e36))

### Features

* add charts entrypoint and LineChart ([#692](https://github.com/atko-eng/odyssey-design-system/issues/692)) ([9c467d5](https://github.com/atko-eng/odyssey-design-system/commit/9c467d5387cfec61060713df005f4141b387a6c1))
* add CollapsibleCard to opa-components ([#774](https://github.com/atko-eng/odyssey-design-system/issues/774)) ([920a013](https://github.com/atko-eng/odyssey-design-system/commit/920a013ce214292514a5f7d3910b7a12cc5cb184))
* add overflowWrap prop to Typography ([#817](https://github.com/atko-eng/odyssey-design-system/issues/817)) ([948893d](https://github.com/atko-eng/odyssey-design-system/commit/948893db9104121d7e5a0fd6f4bd1d2bebb66d99))
* **blueprint:** accept translation keys on prose ([#810](https://github.com/atko-eng/odyssey-design-system/issues/810)) ([22c42fc](https://github.com/atko-eng/odyssey-design-system/commit/22c42fccda6d433a099874c235001e403347682c))
* extractor name mounts from rendered titles ([#788](https://github.com/atko-eng/odyssey-design-system/issues/788)) ([7ea49bb](https://github.com/atko-eng/odyssey-design-system/commit/7ea49bb87f3266cfff2dfdf009cefd0804b88104))
* extractor reads courage source ([#806](https://github.com/atko-eng/odyssey-design-system/issues/806)) ([743dbde](https://github.com/atko-eng/odyssey-design-system/commit/743dbdea9387a1e3b0e9579fe47676be712720e2)), closes [#811](https://github.com/atko-eng/odyssey-design-system/issues/811)
* Translations for odyssey-design-system:enduser ([#679](https://github.com/atko-eng/odyssey-design-system/issues/679)) ([34db929](https://github.com/atko-eng/odyssey-design-system/commit/34db929e34ca81d50a08d3aa1b2dc732c6217e2f))
* **workflow-components:** adds GraphActionDrawer component ([#819](https://github.com/atko-eng/odyssey-design-system/issues/819)) ([9afb415](https://github.com/atko-eng/odyssey-design-system/commit/9afb415c066b32ca2aac3e311c2e76b46106d4da))
* **workflow-components:** adds GraphCanvasHeader, MaximizeIcon, MinimizeIcon ([#803](https://github.com/atko-eng/odyssey-design-system/issues/803)) ([db8b4f8](https://github.com/atko-eng/odyssey-design-system/commit/db8b4f8ce09a357cec55318507583ab3710dbb38))
* **workflow-components:** adds GraphControls and FitViewIcon ([#802](https://github.com/atko-eng/odyssey-design-system/issues/802)) ([53121f3](https://github.com/atko-eng/odyssey-design-system/commit/53121f384f47d3cc33778c94ca100208e488a32c))
* **workflow-components:** adds GraphEdge components ([#818](https://github.com/atko-eng/odyssey-design-system/issues/818)) ([6dbd451](https://github.com/atko-eng/odyssey-design-system/commit/6dbd451fe69a2ccaa350761f6ca86d00fec45dd6))
* **workflow-components:** adds GraphHintBanner component ([#804](https://github.com/atko-eng/odyssey-design-system/issues/804)) ([32ab398](https://github.com/atko-eng/odyssey-design-system/commit/32ab3984592a873607593c779b6ddf4605c469d0))
* **workflow-components:** moves graph/icon components from workflows-components to wp-components ([#823](https://github.com/atko-eng/odyssey-design-system/issues/823)) ([59c9699](https://github.com/atko-eng/odyssey-design-system/commit/59c9699f4133b45f9f5923d4b9755d538049441d))
* **workflows-components:** adds GraphCanvasStateProvider, GraphNodeAttribute and GraphNodeCard ([#773](https://github.com/atko-eng/odyssey-design-system/issues/773)) ([3e10296](https://github.com/atko-eng/odyssey-design-system/commit/3e10296388591493a60540433e39d33906009ba8))
* **workflows-components:** adds per type GraphNodeCard implementations ([#795](https://github.com/atko-eng/odyssey-design-system/issues/795)) ([ee4e372](https://github.com/atko-eng/odyssey-design-system/commit/ee4e3723cf727d9e69a1039019cceb483b44ac24))


# [1.68.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.67.0...v1.68.0) (2026-09-02)

### Bug Fixes

- add plain-language agent guidance ([#766](https://github.com/atko-eng/odyssey-design-system/issues/766)) ([522a049](https://github.com/atko-eng/odyssey-design-system/commit/522a049593f4d097907f183db81a11d4aa8634c3))
- close row-action menu on select in App Instance List ([#732](https://github.com/atko-eng/odyssey-design-system/issues/732)) ([33e47d7](https://github.com/atko-eng/odyssey-design-system/commit/33e47d7d3f76f4c8c6775239a82c967ba1323077))
- Drawer width, header alignment and treat Odyssey/emotion/MUI as peers ([#737](https://github.com/atko-eng/odyssey-design-system/issues/737)) ([18391ed](https://github.com/atko-eng/odyssey-design-system/commit/18391ed33b21355c66e267b268e93750474ec481))
- harden release preflight and checkpoints ([#730](https://github.com/atko-eng/odyssey-design-system/issues/730)) ([5799d74](https://github.com/atko-eng/odyssey-design-system/commit/5799d74954e68e41aff50cdbf776fcd9fb5fffd2))
- keep workspace agent CLIs current via daily rebuild ([#727](https://github.com/atko-eng/odyssey-design-system/issues/727)) ([e2551dd](https://github.com/atko-eng/odyssey-design-system/commit/e2551dddc90ddc4f4ac711a897c3aaa09e73d38d))
- make extractor artifacts reproducible ([#768](https://github.com/atko-eng/odyssey-design-system/issues/768)) ([fd444d4](https://github.com/atko-eng/odyssey-design-system/commit/fd444d458b10f47cc9f4dc853b1423ad1f1540a0))
- mount the app once per extractor scenario ([#752](https://github.com/atko-eng/odyssey-design-system/issues/752)) ([bd4c261](https://github.com/atko-eng/odyssey-design-system/commit/bd4c2613b5bb98fcd0149ea432909109c8459c0c)), closes [#25](https://github.com/atko-eng/odyssey-design-system/issues/25)
- probe legacy package for i18n bundles ([#744](https://github.com/atko-eng/odyssey-design-system/issues/744)) ([d6716e6](https://github.com/atko-eng/odyssey-design-system/commit/d6716e68af4edc551ff47d46a8659f9a52d38c1c))
- restore node export condition in odyssey-react-mui (OKTA-1249837) ([#680](https://github.com/atko-eng/odyssey-design-system/issues/680)) ([f44c778](https://github.com/atko-eng/odyssey-design-system/commit/f44c778544874407823573ef0fa75abd9d627181))
- unwrap cjs namespace in tokens generator (OKTA-1260379) ([#745](https://github.com/atko-eng/odyssey-design-system/issues/745)) ([d398cc5](https://github.com/atko-eng/odyssey-design-system/commit/d398cc5c007d9431f980a9f16da5476c61fae049))

### Features

- add app-element container-query hooks ([#644](https://github.com/atko-eng/odyssey-design-system/issues/644)) ([d31daa4](https://github.com/atko-eng/odyssey-design-system/commit/d31daa4ba970f1b1400a35923b186ab33200ffba))
- add blueprint app and page-template blocks ([#715](https://github.com/atko-eng/odyssey-design-system/issues/715)) ([6490875](https://github.com/atko-eng/odyssey-design-system/commit/6490875745f529ef6043af772969932a585affad))
- add blueprint button blocks (OKTA-1252912) ([#711](https://github.com/atko-eng/odyssey-design-system/issues/711)) ([4a0152e](https://github.com/atko-eng/odyssey-design-system/commit/4a0152ec4e172e149dde2be654d550fb13b8fde6))
- add blueprint choice fields at parity ([#701](https://github.com/atko-eng/odyssey-design-system/issues/701)) ([767a0b2](https://github.com/atko-eng/odyssey-design-system/commit/767a0b2b5fecc948bd894382eb3079c00bca6b64))
- add blueprint data view blocks ([#716](https://github.com/atko-eng/odyssey-design-system/issues/716)) ([426c635](https://github.com/atko-eng/odyssey-design-system/commit/426c635f27161e5034978f052c420913aee6eb4b))
- add blueprint data-table blocks ([#709](https://github.com/atko-eng/odyssey-design-system/issues/709)) ([3bc5cea](https://github.com/atko-eng/odyssey-design-system/commit/3bc5cea350eb1fcbf4fcf157e15a9dac570055bb))
- add blueprint dateTime field blocks (OKTA-1252868) ([#703](https://github.com/atko-eng/odyssey-design-system/issues/703)) ([3caca6f](https://github.com/atko-eng/odyssey-design-system/commit/3caca6ff4809c786d94f5bdf5a0267ea8ff4f6d0))
- add blueprint display primitive blocks (OKTA-1252872) ([#713](https://github.com/atko-eng/odyssey-design-system/issues/713)) ([470c399](https://github.com/atko-eng/odyssey-design-system/commit/470c39951c416c9eb2436899f6f360ca08fc546a))
- add blueprint file field block ([#700](https://github.com/atko-eng/odyssey-design-system/issues/700)) ([dec3760](https://github.com/atko-eng/odyssey-design-system/commit/dec3760def633d051d9e34cbfe6cfc76ab622544))
- add blueprint icon and logo blocks ([#712](https://github.com/atko-eng/odyssey-design-system/issues/712)) ([fcb3037](https://github.com/atko-eng/odyssey-design-system/commit/fcb30371bc9fec99e109f35f7cc9b2c8292f33e2)), closes [#699](https://github.com/atko-eng/odyssey-design-system/issues/699)
- add blueprint overlay building blocks (OKTA-1252873) ([#706](https://github.com/atko-eng/odyssey-design-system/issues/706)) ([7e38b51](https://github.com/atko-eng/odyssey-design-system/commit/7e38b516bcaccc108f07141057230f986908ded8))
- add blueprint pagination block at prop parity ([#705](https://github.com/atko-eng/odyssey-design-system/issues/705)) ([5870451](https://github.com/atko-eng/odyssey-design-system/commit/587045194697811c3ae8c13e4e1cd34ae9474524))
- add blueprint picker blocks ([#714](https://github.com/atko-eng/odyssey-design-system/issues/714)) ([b21a0e7](https://github.com/atko-eng/odyssey-design-system/commit/b21a0e7dcdeaa11e0c142b89a3776156f48efba9))
- add blueprint select family blocks ([#702](https://github.com/atko-eng/odyssey-design-system/issues/702)) ([e0bf986](https://github.com/atko-eng/odyssey-design-system/commit/e0bf98653ff1ed5eafdbe30ec50398b4c7f2383d))
- add loading state to Button ([#708](https://github.com/atko-eng/odyssey-design-system/issues/708)) ([b3ab584](https://github.com/atko-eng/odyssey-design-system/commit/b3ab584fa38bfe5ff6e8167b6ead92bddb7e5101))
- add OinComponentsProvider with built-in oin-components i18n support ([#738](https://github.com/atko-eng/odyssey-design-system/issues/738)) ([d77bc57](https://github.com/atko-eng/odyssey-design-system/commit/d77bc57b35ff5c2378f1f90d7b9ced4cbaac1b4f))
- add remaining blueprint building blocks (OKTA-1252874) ([#704](https://github.com/atko-eng/odyssey-design-system/issues/704)) ([8d4968b](https://github.com/atko-eng/odyssey-design-system/commit/8d4968b909056c81af6c6dc59497bbf270aff062))
- bump blueprint core pin to 1.67.0 ([#699](https://github.com/atko-eng/odyssey-design-system/issues/699)) ([efa8f16](https://github.com/atko-eng/odyssey-design-system/commit/efa8f16087d33ea4e896487743c75bf82ecb0878))
- commit extractor-fixture pipeline artifacts and caches ([#720](https://github.com/atko-eng/odyssey-design-system/issues/720)) ([db00032](https://github.com/atko-eng/odyssey-design-system/commit/db00032b0388e6c73f15d74483fc2cc206392dff))
- extract surfaces from legacy backbone mounts ([#739](https://github.com/atko-eng/odyssey-design-system/issues/739)) ([afb2798](https://github.com/atko-eng/odyssey-design-system/commit/afb2798ef7952f7e02daef9a24181f27b1cff6d3))
- make gherkin synthesis backbone-aware ([#747](https://github.com/atko-eng/odyssey-design-system/issues/747)) ([11c5f18](https://github.com/atko-eng/odyssey-design-system/commit/11c5f18b538d548f3d9bce7d99632f370b6012dc)), closes [#root](https://github.com/atko-eng/odyssey-design-system/issues/root)
- model action outcomes for confirmations ([#719](https://github.com/atko-eng/odyssey-design-system/issues/719)) ([3c34e05](https://github.com/atko-eng/odyssey-design-system/commit/3c34e05064c0ce8ae8c06f1bcec9133fb99ec749))
- satisfy control-assigned conditions ([#742](https://github.com/atko-eng/odyssey-design-system/issues/742)) ([419756b](https://github.com/atko-eng/odyssey-design-system/commit/419756b8b1018aa8f24ec192f4e90b4475dc2b4b))
- seed backbone mount anchors in the harness ([#746](https://github.com/atko-eng/odyssey-design-system/issues/746)) ([71b2edd](https://github.com/atko-eng/odyssey-design-system/commit/71b2edd8d89fbd00e6e0b824e97f5365c2866fb9))
- show selected count in text ([#750](https://github.com/atko-eng/odyssey-design-system/issues/750)) ([16bca33](https://github.com/atko-eng/odyssey-design-system/commit/16bca33916df6c12795e6962d7b82afc03b54eab))
- **tokens:** export SCSS via ./scss subpath ([#751](https://github.com/atko-eng/odyssey-design-system/issues/751)) ([53dfc21](https://github.com/atko-eng/odyssey-design-system/commit/53dfc219f50a6767de7fa3d985ecf30bf3e116a0))

# [1.67.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.66.1...v1.67.0) (2026-08-19)

### Bug Fixes

- archive vitest failure screenshots per pkg ([#665](https://github.com/atko-eng/odyssey-design-system/issues/665)) ([7b43623](https://github.com/atko-eng/odyssey-design-system/commit/7b4362347929584c77ace256e3614715d6e9d2be))
- derive ModifiedSideNavItem from SideNavItem ([#660](https://github.com/atko-eng/odyssey-design-system/issues/660)) ([435e640](https://github.com/atko-eng/odyssey-design-system/commit/435e640bd7fe657b016870536aa488230e699436))
- give Drawer close button accessible name ([#634](https://github.com/atko-eng/odyssey-design-system/issues/634)) ([c0896f2](https://github.com/atko-eng/odyssey-design-system/commit/c0896f293ecdc5f6d5a2e4a42c43547ca9de2d70))
- install husky hooks via postinstall ([#726](https://github.com/atko-eng/odyssey-design-system/issues/726)) ([771e9df](https://github.com/atko-eng/odyssey-design-system/commit/771e9df4c1b72818201e9fd5673d67daf144e7c9))
- **odyssey-ai-tooling:** untrack generated artifacts ([#677](https://github.com/atko-eng/odyssey-design-system/issues/677)) ([7ff0973](https://github.com/atko-eng/odyssey-design-system/commit/7ff0973c117bebe8e3067aab78610987fafa4c9a))
- pin orpheus date range picker story dates ([#721](https://github.com/atko-eng/odyssey-design-system/issues/721)) ([155c9c6](https://github.com/atko-eng/odyssey-design-system/commit/155c9c63d651d8871139a9acd1732b1a71bd97d2))
- release script sync and stage failure bugs ([#685](https://github.com/atko-eng/odyssey-design-system/issues/685)) ([37d88c8](https://github.com/atko-eng/odyssey-design-system/commit/37d88c809a6990a65456c0678ee581aa1af98ac7))
- skip contributions dirs lacking package.json ([#676](https://github.com/atko-eng/odyssey-design-system/issues/676)) ([fbbc369](https://github.com/atko-eng/odyssey-design-system/commit/fbbc369cc7af2949437ee1f3c01cd5503aec720c))
- stabilize lazy-icon shell tests and harden getIcon against icon load failures ([#663](https://github.com/atko-eng/odyssey-design-system/issues/663)) ([4d608c7](https://github.com/atko-eng/odyssey-design-system/commit/4d608c7ff856e0086b6638176b05f5a00e2ecb11))
- thin CircularProgress stroke to a 1:12 ratio ([#707](https://github.com/atko-eng/odyssey-design-system/issues/707)) ([ea5395c](https://github.com/atko-eng/odyssey-design-system/commit/ea5395cad54bd09ec1dac68232eb5cdce63449ba))
- unsilence VRT server, add dev-shm flag ([#690](https://github.com/atko-eng/odyssey-design-system/issues/690)) ([01cea9e](https://github.com/atko-eng/odyssey-design-system/commit/01cea9e2484c8a98d91c0f456a7bf822e020d22e))
- update oin-components ImageUploader's button text from Confirm -> Upload ([#698](https://github.com/atko-eng/odyssey-design-system/issues/698)) ([d0a72a9](https://github.com/atko-eng/odyssey-design-system/commit/d0a72a971d56f94562fb5a4baee982f772ea97e8))
- use lerna built-in changelog preset ([#729](https://github.com/atko-eng/odyssey-design-system/issues/729)) ([bfdc51f](https://github.com/atko-eng/odyssey-design-system/commit/bfdc51f8668cacf8a939920bbabf3a9091a9bdfa))
- yarn.lock conflict ([#669](https://github.com/atko-eng/odyssey-design-system/issues/669)) ([2cb048b](https://github.com/atko-eng/odyssey-design-system/commit/2cb048b6d576331e9c1be190d3b66ce3a05993ff))

### Features

- add @okta/extractor pipeline package ([#678](https://github.com/atko-eng/odyssey-design-system/issues/678)) ([bfc3777](https://github.com/atko-eng/odyssey-design-system/commit/bfc3777ad43ee81a66bdf673e3fda4da7c64b980)), closes [post-#674](https://github.com/post-/issues/674) [post-#674](https://github.com/post-/issues/674) [#674](https://github.com/atko-eng/odyssey-design-system/issues/674)
- add blueprint text fields and parity guard (OKTA-1249838) ([#681](https://github.com/atko-eng/odyssey-design-system/issues/681)) ([c87140f](https://github.com/atko-eng/odyssey-design-system/commit/c87140f149c1dc7ca3f8fea2592f783fe10930ff))
- add DataView to ud-components with maxSelectedRows and i18n ([#659](https://github.com/atko-eng/odyssey-design-system/issues/659)) ([dd82212](https://github.com/atko-eng/odyssey-design-system/commit/dd82212658a859d4841ae2affb427ba7df485806))
- add extractor-fixture synthetic test app ([#674](https://github.com/atko-eng/odyssey-design-system/issues/674)) ([d2daa7a](https://github.com/atko-eng/odyssey-design-system/commit/d2daa7ac53a706e80d5aac4ce9a3bc88dd743bcf))
- add odyssey-upgrade-tools package ([#518](https://github.com/atko-eng/odyssey-design-system/issues/518)) ([8166f18](https://github.com/atko-eng/odyssey-design-system/commit/8166f18be901fcd338d86a4357e3dddc50b98e5d)), closes [#odyssey-notifications](https://github.com/atko-eng/odyssey-design-system/issues/odyssey-notifications)
- add unique IDs to image uploader buttons for testing ([#718](https://github.com/atko-eng/odyssey-design-system/issues/718)) ([ab0a4c1](https://github.com/atko-eng/odyssey-design-system/commit/ab0a4c1df9d095f4201d02d340e7e908eae09eb7))
- Adds self-hosted Nx remote cache ([#671](https://github.com/atko-eng/odyssey-design-system/issues/671)) ([e908e5f](https://github.com/atko-eng/odyssey-design-system/commit/e908e5f189d898f996cc3a1f9c320a65d827e3b7))
- bump odyssey-react-mui to 1.66.1 in shell ([#662](https://github.com/atko-eng/odyssey-design-system/issues/662)) ([cf9095b](https://github.com/atko-eng/odyssey-design-system/commit/cf9095b9106804377297d1edadccb4bf393731d3))
- expose search query to DataView cells ([#613](https://github.com/atko-eng/odyssey-design-system/issues/613)) ([00c2b57](https://github.com/atko-eng/odyssey-design-system/commit/00c2b578cd65cc5bfe04e2c1fdbe2743057893c7))
- figma make setup, rename prototype skills ([#717](https://github.com/atko-eng/odyssey-design-system/issues/717)) ([eec046d](https://github.com/atko-eng/odyssey-design-system/commit/eec046d42aa04c170344023092c4b8d6415ed18c))
- IGA dataview fixes and features ([#631](https://github.com/atko-eng/odyssey-design-system/issues/631)) ([7523549](https://github.com/atko-eng/odyssey-design-system/commit/75235497246271028d6b29c781a2662ba2fbeee1))
- migrate MCP package to skills ([#653](https://github.com/atko-eng/odyssey-design-system/issues/653)) ([f773fb3](https://github.com/atko-eng/odyssey-design-system/commit/f773fb3eb2df7f1f0095d84063585df8b3a2de78))
- Node 24 upgrade + dockerized claude sandbox (throwaway + persistent) ([#569](https://github.com/atko-eng/odyssey-design-system/issues/569)) ([26d88e3](https://github.com/atko-eng/odyssey-design-system/commit/26d88e3d9da9fd54adbc6a2db870ffe27d58dac3)), closes [#593](https://github.com/atko-eng/odyssey-design-system/issues/593) [#641](https://github.com/atko-eng/odyssey-design-system/issues/641) [#647](https://github.com/atko-eng/odyssey-design-system/issues/647) [#649](https://github.com/atko-eng/odyssey-design-system/issues/649) [#645](https://github.com/atko-eng/odyssey-design-system/issues/645) [#661](https://github.com/atko-eng/odyssey-design-system/issues/661)
- Translations for odyssey-design-system:enduser ([#652](https://github.com/atko-eng/odyssey-design-system/issues/652)) ([54d837d](https://github.com/atko-eng/odyssey-design-system/commit/54d837d3c20ab74bdb5280bdf10688e3cafb77ee))
- translations for odyssey-design-system:enduser ([#723](https://github.com/atko-eng/odyssey-design-system/issues/723)) ([2dfe63b](https://github.com/atko-eng/odyssey-design-system/commit/2dfe63b19bd1014c41d577ea3cb86ffdcb5927ce))

## [1.66.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.65.0...v1.66.0) (2026-08-05)

### Features

- add DataView row-selection disabling ([#595](https://github.com/atko-eng/odyssey-design-system/issues/595)) ([9658290](https://github.com/atko-eng/odyssey-design-system/commit/9658290bb43320f16c0c23f932b3f6b2e29f4231))
- add Okto coding agent onboarding config ([#626](https://github.com/atko-eng/odyssey-design-system/issues/626)) ([e6f8d06](https://github.com/atko-eng/odyssey-design-system/commit/e6f8d06e5b70928ceb8172ccab54b5806e8c57bf))
- add orpheus-components contribution package ([#614](https://github.com/atko-eng/odyssey-design-system/issues/614)) ([ede8189](https://github.com/atko-eng/odyssey-design-system/commit/ede8189f392ade4d7cfddc316d0c627980f386fd))
- expose filterOptions on Autocomplete and pickers ([#648](https://github.com/atko-eng/odyssey-design-system/issues/648)) ([8f7f9ad](https://github.com/atko-eng/odyssey-design-system/commit/8f7f9adccec0b11ff45e1fa2459e485b362d29e4))
- Fix translation and update README for policies-contribution ([#601](https://github.com/atko-eng/odyssey-design-system/issues/601)) ([2283923](https://github.com/atko-eng/odyssey-design-system/commit/22839231321159e16a7266f79ae357c5bfc55874))
- refactor lerna to use NX caching ([#603](https://github.com/atko-eng/odyssey-design-system/issues/603)) ([c8bcd10](https://github.com/atko-eng/odyssey-design-system/commit/c8bcd1045a62ebf3a8200fcf6d8886bd09a7d555))
- simplify policy-rules compound API and i18n ([#596](https://github.com/atko-eng/odyssey-design-system/issues/596)) ([f062745](https://github.com/atko-eng/odyssey-design-system/commit/f062745eea4cdac08dfc66b526a94c83282da198))
- update the version of @okta/odyssey-react-mui to the latest ([#628](https://github.com/atko-eng/odyssey-design-system/issues/628)) ([70d1bb8](https://github.com/atko-eng/odyssey-design-system/commit/70d1bb8703ee466ea9083b69bebfcc5a2018c128))
- update the version of odyssey-react-mui in unified-ui-shell ([#622](https://github.com/atko-eng/odyssey-design-system/issues/622)) ([f330386](https://github.com/atko-eng/odyssey-design-system/commit/f330386ce4c9d48967e7671b49ff4a291e86fa89))

### Bug Fixes

- backport 1.65.1 release to master ([#620](https://github.com/atko-eng/odyssey-design-system/issues/620)) ([8e699f6](https://github.com/atko-eng/odyssey-design-system/commit/8e699f6b013e6c98f0456a8a8f3a2c0c37154fe9))
- backport 1.65.2 release to master ([#627](https://github.com/atko-eng/odyssey-design-system/issues/627)) ([af2b4a5](https://github.com/atko-eng/odyssey-design-system/commit/af2b4a52b48bcdd143eccbc8e9d51b943b6bae88))
- broken yarn lock ([#629](https://github.com/atko-eng/odyssey-design-system/issues/629)) ([741dc23](https://github.com/atko-eng/odyssey-design-system/commit/741dc23ef676ff68b4f9fa4be2b96369b388ed33))
- callout title hidden in workflows components ([#623](https://github.com/atko-eng/odyssey-design-system/issues/623)) ([3ab74c1](https://github.com/atko-eng/odyssey-design-system/commit/3ab74c1796195b6939e5765d041ccfc05983babd))
- chevron colour on sidenav toggle button ([#598](https://github.com/atko-eng/odyssey-design-system/issues/598)) ([ab5640a](https://github.com/atko-eng/odyssey-design-system/commit/ab5640ab83e97e297d7b639461b1dc339948bb1e))
- correct Accordion Multi story controls ([#600](https://github.com/atko-eng/odyssey-design-system/issues/600)) ([7e145e5](https://github.com/atko-eng/odyssey-design-system/commit/7e145e5d00e2c40540139a961d9162846275bae4))
- DataView in iga contributions ([#624](https://github.com/atko-eng/odyssey-design-system/issues/624)) ([7ca2609](https://github.com/atko-eng/odyssey-design-system/commit/7ca2609f35a4ee7f43a5f74e4bad0318b1825f08))
- expose Callout title to screen readers ([#609](https://github.com/atko-eng/odyssey-design-system/issues/609)) ([74681d3](https://github.com/atko-eng/odyssey-design-system/commit/74681d3762245451334a2d77f800d57a74a22ca3))
- expose SideNav disabled leaf state to AT ([#616](https://github.com/atko-eng/odyssey-design-system/issues/616)) ([1d2c506](https://github.com/atko-eng/odyssey-design-system/commit/1d2c506d15a9e66ed9a580c0af7a86e0898786b1))
- fail deps cache cleanly without ods.dev creds ([#639](https://github.com/atko-eng/odyssey-design-system/issues/639)) ([bf65b27](https://github.com/atko-eng/odyssey-design-system/commit/bf65b27196bd7ffbd783d28f04749824dd857e9b))
- hardcode IS_CI=true in Bacon setup ([#638](https://github.com/atko-eng/odyssey-design-system/issues/638)) ([33d3661](https://github.com/atko-eng/odyssey-design-system/commit/33d36614f70496163472d9e08443b4dee1491ccc))
- reflow content at compact viewport in dialog and sidenav ([#611](https://github.com/atko-eng/odyssey-design-system/issues/611)) ([6bea16a](https://github.com/atko-eng/odyssey-design-system/commit/6bea16a6a2a6ef1f6036f9e4c791030444d3bac1))
- shim react 18-only hooks for react 17 ([#625](https://github.com/atko-eng/odyssey-design-system/issues/625)) ([90cd607](https://github.com/atko-eng/odyssey-design-system/commit/90cd6078e415e233db01c5961b9cb160f74d9d77))
- stop DataFilters debounce test racing real timer ([#597](https://github.com/atko-eng/odyssey-design-system/issues/597)) ([8acae42](https://github.com/atko-eng/odyssey-design-system/commit/8acae420ac16e608f0ae782ebc81f5d26c8cbbdf))
- trim rule name whitespace and localize catch-all rule name (OKTA-1238273) ([#633](https://github.com/atko-eng/odyssey-design-system/issues/633)) ([2442b6d](https://github.com/atko-eng/odyssey-design-system/commit/2442b6defef7bcde21c965039cc15e03eeccf5fc))
- unblock Okto sandbox yarn install ([#642](https://github.com/atko-eng/odyssey-design-system/issues/642)) ([3dff1de](https://github.com/atko-eng/odyssey-design-system/commit/3dff1de51a6a125378aa83e6ae2ddb7c65ec7f81))
- update vulnerable packages ([#618](https://github.com/atko-eng/odyssey-design-system/issues/618)) ([2933ec1](https://github.com/atko-eng/odyssey-design-system/commit/2933ec1c2d8d683276c5c70e410e32c2056f1f5b))

## [1.65.2](https://github.com/atko-eng/odyssey-design-system/compare/v1.65.1...v1.65.2) (2026-07-29)

### Bug Fixes

- shim react 18-only hooks for react 17 ([#625](https://github.com/atko-eng/odyssey-design-system/issues/625)) ([043fb2e](https://github.com/atko-eng/odyssey-design-system/commit/043fb2e513480c12bf9ea64fb9268c5b4dcf39e6))

## [1.65.1](https://github.com/atko-eng/odyssey-design-system/compare/v1.65.0...v1.65.1) (2026-07-28)

### Bug Fixes

- expose Callout title to screen readers ([#609](https://github.com/atko-eng/odyssey-design-system/issues/609)) ([e73e3e2](https://github.com/atko-eng/odyssey-design-system/commit/e73e3e216d81d9f82e97f7e49daa42b7e32e8d51))
- expose SideNav disabled leaf state to AT ([#616](https://github.com/atko-eng/odyssey-design-system/issues/616)) ([5838afe](https://github.com/atko-eng/odyssey-design-system/commit/5838afed271aadaeb4df5a60f0ea70507d044d15))
- reflow content at compact viewport in dialog and sidenav ([#611](https://github.com/atko-eng/odyssey-design-system/issues/611)) ([361c97a](https://github.com/atko-eng/odyssey-design-system/commit/361c97ac3fdaaa19aaf0e84889ad65271068e61d))

## [1.65.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.64.0...v1.65.0) (2026-07-22)

### Features

- add controlled row selection to wp-components DataView ([#556](https://github.com/atko-eng/odyssey-design-system/issues/556)) ([f3c40ca](https://github.com/atko-eng/odyssey-design-system/commit/f3c40ca7336c4f0797aab6f5540d237fc15a66af)), closes [#450](https://github.com/atko-eng/odyssey-design-system/issues/450)
- add index.ts export files, storybook stories, and simplify policy-rules compound public API ([#585](https://github.com/atko-eng/odyssey-design-system/issues/585)) ([0729d3e](https://github.com/atko-eng/odyssey-design-system/commit/0729d3e845baf527ac7e59d1e3337b004fd85959))
- add PasswordField toggle aria-label prop ([#565](https://github.com/atko-eng/odyssey-design-system/issues/565)) ([fd45530](https://github.com/atko-eng/odyssey-design-system/commit/fd45530b1fad28e6a9e179099425276d9aa4d536))
- policy-rules hook-consuming leaf components ([#573](https://github.com/atko-eng/odyssey-design-system/issues/573)) ([1ef9190](https://github.com/atko-eng/odyssey-design-system/commit/1ef9190d0379d0558353ae2ac994eac9b7695ea2))
- Translations for odyssey-design-system:enduser ([#592](https://github.com/atko-eng/odyssey-design-system/issues/592)) ([82a6ac1](https://github.com/atko-eng/odyssey-design-system/commit/82a6ac127efbc2380584e1228da55a8e52f3936d))

### Bug Fixes

- add initialSorting prop to DataView ([#579](https://github.com/atko-eng/odyssey-design-system/issues/579)) ([3bac40c](https://github.com/atko-eng/odyssey-design-system/commit/3bac40c3e299ab86fd47bd5c199f58fc6e568a8e))
- add new-tab hint to SideNav external links ([#580](https://github.com/atko-eng/odyssey-design-system/issues/580)) ([882c852](https://github.com/atko-eng/odyssey-design-system/commit/882c852021007e545376bb88c9eb6b486a582577))
- align form label optional indicator to baseline ([#510](https://github.com/atko-eng/odyssey-design-system/issues/510)) ([67174a3](https://github.com/atko-eng/odyssey-design-system/commit/67174a352b0d49c1c97fb73c1e8027fd15fc9f15))
- bump api-extractor to ^7.58.9 ([#575](https://github.com/atko-eng/odyssey-design-system/issues/575)) ([f054634](https://github.com/atko-eng/odyssey-design-system/commit/f054634056f2ff76a44b4dd40e64336b17c143b8))
- export VRT branch vars for Applitools baselines ([#589](https://github.com/atko-eng/odyssey-design-system/issues/589)) ([495d55b](https://github.com/atko-eng/odyssey-design-system/commit/495d55bbaddef464509fefae861f8b9381d280e5))
- expose SideNav nav as accessible list ([#572](https://github.com/atko-eng/odyssey-design-system/issues/572)) ([78ed29e](https://github.com/atko-eng/odyssey-design-system/commit/78ed29e9c60f097c69dccb93489997e2f8db72ce))
- hide collapsed SideNav content from a11y tree ([#561](https://github.com/atko-eng/odyssey-design-system/issues/561)) ([d63f17e](https://github.com/atko-eng/odyssey-design-system/commit/d63f17ef28612a4bb47542e630a318455fd2f2a5))
- lazy-load icons in unified-ui-shell ([#559](https://github.com/atko-eng/odyssey-design-system/issues/559)) ([6afc6d5](https://github.com/atko-eng/odyssey-design-system/commit/6afc6d5cfa00c6389a561e0ed90fcf704dd01935))
- make /workon before/after worktree-safe ([#574](https://github.com/atko-eng/odyssey-design-system/issues/574)) ([7c5f22f](https://github.com/atko-eng/odyssey-design-system/commit/7c5f22f75ba5430c3667ea191714d86d3a6d493a))
- move SideNav aria-current to interactive item ([#571](https://github.com/atko-eng/odyssey-design-system/issues/571)) ([d845590](https://github.com/atko-eng/odyssey-design-system/commit/d845590520117b06d6d49a6b0adf70e9117b8c73))
- narrow shell hamburger a11y state and focus ([#557](https://github.com/atko-eng/odyssey-design-system/issues/557)) ([45111ca](https://github.com/atko-eng/odyssey-design-system/commit/45111ca3fa6c0c05c87a9f9199c507049b767a44))
- portal ToastStack above Dialog backdrop ([#564](https://github.com/atko-eng/odyssey-design-system/issues/564)) ([64f4f07](https://github.com/atko-eng/odyssey-design-system/commit/64f4f07bfa92ff4d395259c5101def1280748015))
- remove h5 margin-bottom in DrawerHeader ([#582](https://github.com/atko-eng/odyssey-design-system/issues/582)) ([4eee547](https://github.com/atko-eng/odyssey-design-system/commit/4eee54731514d7eeff9839bf5f00c9d175ad6f1a))
- restore keyboard focus on DataFilters escape and submit ([#588](https://github.com/atko-eng/odyssey-design-system/issues/588)) ([5c3b3b3](https://github.com/atko-eng/odyssey-design-system/commit/5c3b3b3084921a1494d06272e7b3ffa18e222714))
- side nav drag handle contrast in grabbed state ([#591](https://github.com/atko-eng/odyssey-design-system/issues/591)) ([a860992](https://github.com/atko-eng/odyssey-design-system/commit/a8609929bffd8e5189c9e5595844f9149548e8aa))
- static import in renderReactInWebComponent ([#563](https://github.com/atko-eng/odyssey-design-system/issues/563)) ([84e42db](https://github.com/atko-eng/odyssey-design-system/commit/84e42db0a35ac3239db25b3af61be4e6b6d484fe))
- unique drag handle names in SideNav ([#566](https://github.com/atko-eng/odyssey-design-system/issues/566)) ([f425943](https://github.com/atko-eng/odyssey-design-system/commit/f425943f13695e877c111b43ce2564b819f92a56))

## [1.64.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.63.0...v1.64.0) (2026-07-08)

### Features

- add a new optional buttonComponent to Callout ([#528](https://github.com/atko-eng/odyssey-design-system/issues/528)) ([afccbab](https://github.com/atko-eng/odyssey-design-system/commit/afccbab23059f23289d557b4131c24dad073e538))
- add odyssey-blueprint core package ([#527](https://github.com/atko-eng/odyssey-design-system/issues/527)) ([e1ec32a](https://github.com/atko-eng/odyssey-design-system/commit/e1ec32a7a0bdc2ba251c832c039f9d7b73ab7ead))

### Bug Fixes

- add sticky header and max height to data view ([#530](https://github.com/atko-eng/odyssey-design-system/issues/530)) ([384dbc7](https://github.com/atko-eng/odyssey-design-system/commit/384dbc7608630aaf1c43664282b1cf22568d31a9))
- added column pinning support for OIN data view ([#532](https://github.com/atko-eng/odyssey-design-system/issues/532)) ([2c0cab1](https://github.com/atko-eng/odyssey-design-system/commit/2c0cab110886a609d84e310e72f1d00281d13f1f))
- controlled switch corrected ([#529](https://github.com/atko-eng/odyssey-design-system/issues/529)) ([bd49333](https://github.com/atko-eng/odyssey-design-system/commit/bd493334f585bf0872c5b1fcfeb73aeb0691d701))
- **odyssey-react-mui:** add aria-expanded to button nav items ([#524](https://github.com/atko-eng/odyssey-design-system/issues/524)) ([7e38134](https://github.com/atko-eng/odyssey-design-system/commit/7e38134229cf03ef4d61f7ef0a4af3177616f354))
- remove MenuItem maxWidth cap for Select dropdown width ([#531](https://github.com/atko-eng/odyssey-design-system/issues/531)) ([23c4102](https://github.com/atko-eng/odyssey-design-system/commit/23c41021603373ba408978ce5fc00d9333a05c65))

## [1.63.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.62.2...v1.63.0) (2026-06-25)

### Features

- add Claude settings and shipit PR linking ([#470](https://github.com/atko-eng/odyssey-design-system/issues/470)) ([a409266](https://github.com/atko-eng/odyssey-design-system/commit/a4092669e63d73a59d185c356e532e11b7068df9))
- add contribution setup, update stack, Playwright MCP, and shipi… ([#503](https://github.com/atko-eng/odyssey-design-system/issues/503)) ([3a004d5](https://github.com/atko-eng/odyssey-design-system/commit/3a004d549d1300a4424167788bcf1e4b0728fe25))
- add createOdysseyStyledComponent with codemod ([#486](https://github.com/atko-eng/odyssey-design-system/issues/486)) ([3a4fa82](https://github.com/atko-eng/odyssey-design-system/commit/3a4fa82ebcee790be3bc339538a2ea88933232e3))
- add migrateContent helper and fix styled import ([#484](https://github.com/atko-eng/odyssey-design-system/issues/484)) ([9d86c98](https://github.com/atko-eng/odyssey-design-system/commit/9d86c987f652c60e3b8eedf056a730dc907736de))
- add value/defaultValue to FileUploader ([#489](https://github.com/atko-eng/odyssey-design-system/issues/489)) ([be7fd60](https://github.com/atko-eng/odyssey-design-system/commit/be7fd60d89d7b1e66f4095e8f39837c7ba357768))
- Translations for odyssey-design-system:enduser ([#483](https://github.com/atko-eng/odyssey-design-system/issues/483)) ([5ffffe6](https://github.com/atko-eng/odyssey-design-system/commit/5ffffe6f2cc35092b136f0afbad012a38be18fc1))

### Bug Fixes

- add odyssey team as co-owner on contributions dirs ([#473](https://github.com/atko-eng/odyssey-design-system/issues/473)) ([e26545c](https://github.com/atko-eng/odyssey-design-system/commit/e26545c1167078ab2331fc47b0df2a81e3a58c42))
- bump odyssey-react-mui in unified-ui-shell ([#463](https://github.com/atko-eng/odyssey-design-system/issues/463)) ([cd0c388](https://github.com/atko-eng/odyssey-design-system/commit/cd0c388ff23f5a1a9de77e7dd80b5006d070a359))
- bump vitest for CVE-2026-47429 ([#471](https://github.com/atko-eng/odyssey-design-system/issues/471)) ([f0cb9d5](https://github.com/atko-eng/odyssey-design-system/commit/f0cb9d5733dd25fb53c7be680b8161ed794dc3a4))
- change optionLabel for DataFilters to return label from option when variant is select ([#482](https://github.com/atko-eng/odyssey-design-system/issues/482)) ([3768c6b](https://github.com/atko-eng/odyssey-design-system/commit/3768c6bcd0fcc412c20594d405eb3b4ca2952f68))
- dialog a11y close button bug ([#517](https://github.com/atko-eng/odyssey-design-system/issues/517)) ([7b03ca5](https://github.com/atko-eng/odyssey-design-system/commit/7b03ca50cbc33c4fd7b67f15cd5a4724e3b6b801))
- size DatePicker calendar to its content ([#459](https://github.com/atko-eng/odyssey-design-system/issues/459)) ([d8eb6b8](https://github.com/atko-eng/odyssey-design-system/commit/d8eb6b8bf11e367c5afa22ad545addc2748d3f48))
- stabilize flaky Picker VRT popover edge ([#479](https://github.com/atko-eng/odyssey-design-system/issues/479)) ([17443e2](https://github.com/atko-eng/odyssey-design-system/commit/17443e241fc430c3af7da85272c54fb582db06e8))
- switch update contrast values to pass WCAG 1.4.11 ([#507](https://github.com/atko-eng/odyssey-design-system/issues/507)) ([1348ec6](https://github.com/atko-eng/odyssey-design-system/commit/1348ec679e66469581e8d3fc71a56c33015940ba))
- update accordion alignment and enhance image uploader file name display ([#516](https://github.com/atko-eng/odyssey-design-system/issues/516)) ([cf7d312](https://github.com/atko-eng/odyssey-design-system/commit/cf7d3123a3761abf2becaf9d91b4c0f6b7aadebb))

## [1.62.0](///compare/v1.61.0...v1.62.0) (2026-06-11)

### Features

- allow odyssey-react-mui consumer override ([#448](undefined/undefined/undefined/issues/448)) 3fdd312
- forward languageCode to UI Shell (OKTA-1193069) ([#406](undefined/undefined/undefined/issues/406)) 01b1044
- migrate iga to v3 contributions stack ([#436](undefined/undefined/undefined/issues/436)) 13680f5
- migrate rap to v3 contributions stack ([#438](undefined/undefined/undefined/issues/438)) 6af8904
- migrate unified-ui-shell to v3 contributions stack ([#439](undefined/undefined/undefined/issues/439)) 5700dc1
- migrate workflows to v3 contributions stack ([#437](undefined/undefined/undefined/issues/437)) 1e76ebd
- unified-ui-shell publish workaround ([#341](undefined/undefined/undefined/issues/341)) 4d91cd3

### Bug Fixes

- add screen reader text for Link external icon ([#407](undefined/undefined/undefined/issues/407)) 256b78c
- datepicker calendar overflow in narrow containers ([#445](undefined/undefined/undefined/issues/445)) 7f91aaf
- exclude contributions template from vitest scan ([#443](undefined/undefined/undefined/issues/443)) deb7b13
- keep detail panel visible with column resizing [OKTA-1195804] ([#444](undefined/undefined/undefined/issues/444)) 2472b5d, closes #446

## [1.61.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.60.0...v1.61.0) (2026-05-28)

### Features

- add promote-contribution skill and supporting migration tooling ([#302](https://github.com/atko-eng/odyssey-design-system/issues/302)) ([b06547c](https://github.com/atko-eng/odyssey-design-system/commit/b06547ce6d30bc0cf5f2e5ac13645273ce0c30a3))
- adds support for header icon ([#299](https://github.com/atko-eng/odyssey-design-system/issues/299)) ([f5559ba](https://github.com/atko-eng/odyssey-design-system/commit/f5559ba5a502767a9ec5b26a1acfd8b544438e1b))
- Translations for odyssey-design-system:enduser ([#333](https://github.com/atko-eng/odyssey-design-system/issues/333)) ([75fbde9](https://github.com/atko-eng/odyssey-design-system/commit/75fbde9c5bc0577088eee0d937e89e9e0c80530f))

### Bug Fixes

- pin shell-quote to 1.8.4, sync lockfile ([#335](https://github.com/atko-eng/odyssey-design-system/issues/335)) ([302ed72](https://github.com/atko-eng/odyssey-design-system/commit/302ed7269705c275c75d5a913ad65e9dee7a90de))

## [1.60.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.59.0...v1.60.0) (2026-05-13)

### Features

- adds playwright to odyssey-prototype ([#282](https://github.com/atko-eng/odyssey-design-system/issues/282)) ([934ad89](https://github.com/atko-eng/odyssey-design-system/commit/934ad89e155752e47a243a127f1cbb86299e20d3))
- Fix isLoading in Oin Accordion ([#276](https://github.com/atko-eng/odyssey-design-system/issues/276)) ([bfd11de](https://github.com/atko-eng/odyssey-design-system/commit/bfd11def618b73c5d8005d7f1a94580c65204f67))
- implement ImageUploader component with cropping functionality and styles ([#272](https://github.com/atko-eng/odyssey-design-system/issues/272)) ([97ec506](https://github.com/atko-eng/odyssey-design-system/commit/97ec506f4f9760b2c8020f186eb65da126a09307))
- move tests to vitest 4 browser mode ([#258](https://github.com/atko-eng/odyssey-design-system/issues/258)) ([baff3b8](https://github.com/atko-eng/odyssey-design-system/commit/baff3b8d07995859298f5ee9745010064149294e))
- split icons and logos into separate folders ([#284](https://github.com/atko-eng/odyssey-design-system/issues/284)) ([2457134](https://github.com/atko-eng/odyssey-design-system/commit/2457134a3c49f77505712ad566f3a2fb5caa5799))

### Bug Fixes

- add webkit autofill border-radius reset ([#288](https://github.com/atko-eng/odyssey-design-system/issues/288)) ([11a2ac4](https://github.com/atko-eng/odyssey-design-system/commit/11a2ac4145b30311f541911fa60acf311870ac7a))
- adds languages support and exports for providers ([#285](https://github.com/atko-eng/odyssey-design-system/issues/285)) ([c804094](https://github.com/atko-eng/odyssey-design-system/commit/c8040941e461c10ea59fe9a192bcfa1cf8d54109))
- autocomplete bottom margin spacing ([#291](https://github.com/atko-eng/odyssey-design-system/issues/291)) ([70ef35a](https://github.com/atko-eng/odyssey-design-system/commit/70ef35ae0c3474e4b53b243f827d876381bcfbf4))
- DataView Select All respects getRowId ([#294](https://github.com/atko-eng/odyssey-design-system/issues/294)) ([d42d428](https://github.com/atko-eng/odyssey-design-system/commit/d42d42854e1666dbee9c6c30b6147cf820bf067f))
- pin vite to 7.x to drop rolldown binaries ([#281](https://github.com/atko-eng/odyssey-design-system/issues/281)) ([a51a959](https://github.com/atko-eng/odyssey-design-system/commit/a51a959e7802c7ab1e6422b662d36e74e76532a4))
- pin wp-components to odyssey-react-mui@1.59.0 ([#277](https://github.com/atko-eng/odyssey-design-system/issues/277)) ([874d0af](https://github.com/atko-eng/odyssey-design-system/commit/874d0afde7665774ab8f2d4e94e16e91f00f9966))
- Radio & Checkbox disable state ([#289](https://github.com/atko-eng/odyssey-design-system/issues/289)) ([9d49e26](https://github.com/atko-eng/odyssey-design-system/commit/9d49e26f8a5d9aff7b12dac23e6ec6540408867c))
- release script deletes its own working dir ([#280](https://github.com/atko-eng/odyssey-design-system/issues/280)) ([766de9b](https://github.com/atko-eng/odyssey-design-system/commit/766de9b5567812daff30436cc7e790e1f11db92d))
- remove sx prop in Stack component's type ([#287](https://github.com/atko-eng/odyssey-design-system/issues/287)) ([4c4206a](https://github.com/atko-eng/odyssey-design-system/commit/4c4206a182cd35ac2110e68b2deb7e24c9127ecf))
- select not forwarding isDisabled to MUI ([#290](https://github.com/atko-eng/odyssey-design-system/issues/290)) ([26ba26b](https://github.com/atko-eng/odyssey-design-system/commit/26ba26bc5d481e805000e9b9048b3e2e430462db))
- shorten long picker adornment story descriptions ([#292](https://github.com/atko-eng/odyssey-design-system/issues/292)) ([50aeeea](https://github.com/atko-eng/odyssey-design-system/commit/50aeeea81a8e480412aa9edbb5cfaebc36a721ff))
- update disabled button so it is keyboard tabbable ([#295](https://github.com/atko-eng/odyssey-design-system/issues/295)) ([f1eb8ae](https://github.com/atko-eng/odyssey-design-system/commit/f1eb8ae6b00c50b135e934b165bfb1f11f2cbeb7))

## [1.59.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.58.0...v1.59.0) (2026-04-29)

### Features

- add @okta/odyssey-prompts package ([#250](https://github.com/atko-eng/odyssey-design-system/issues/250)) ([d000ae9](https://github.com/atko-eng/odyssey-design-system/commit/d000ae9726232f4eaeac39508976291bcafda6ed))
- add contribution promotion check script ([#226](https://github.com/atko-eng/odyssey-design-system/issues/226)) ([f190064](https://github.com/atko-eng/odyssey-design-system/commit/f19006445952059b31ea33784a7caa03996bb72f))
- Add Custom Accordion Component to OIN Contributions Package ([#254](https://github.com/atko-eng/odyssey-design-system/issues/254)) ([a17074b](https://github.com/atko-eng/odyssey-design-system/commit/a17074bba4640468890d099214a6d861ba94a01e))
- add description prop to DataFilter (OKTA-1146774) ([#264](https://github.com/atko-eng/odyssey-design-system/issues/264)) ([1531f73](https://github.com/atko-eng/odyssey-design-system/commit/1531f731e31463a2e4b5b3d7dc35f8f6ceea1669))
- add script for contributions promotion check with JSON output ([#248](https://github.com/atko-eng/odyssey-design-system/issues/248)) ([52450bd](https://github.com/atko-eng/odyssey-design-system/commit/52450bdb7548c75021a53ba49fde36a73342f400))
- add searchFieldLabel prop to DataFilters ([#263](https://github.com/atko-eng/odyssey-design-system/issues/263)) ([59d96a4](https://github.com/atko-eng/odyssey-design-system/commit/59d96a41c861a5a531f7c1ea71c2c7852029c818))
- add SkipToContent accessibility button to UI Shell ([#242](https://github.com/atko-eng/odyssey-design-system/issues/242)) ([b248311](https://github.com/atko-eng/odyssey-design-system/commit/b248311394a486e1d2ae8d3d17b3fe2b548a04db))
- create contribution sync command in odyssey-cli ([#259](https://github.com/atko-eng/odyssey-design-system/issues/259)) ([d6fdfc8](https://github.com/atko-eng/odyssey-design-system/commit/d6fdfc81596680c7762de1361312aa090492da2d))
- enhance Stepper component to support custom content in steps ([#252](https://github.com/atko-eng/odyssey-design-system/issues/252)) ([39777a6](https://github.com/atko-eng/odyssey-design-system/commit/39777a611113124ecf271b1d10f5bca4f6e5af7f))
- expose initialColumnVisibility and onColumnVisibilityChange for… ([#262](https://github.com/atko-eng/odyssey-design-system/issues/262)) ([ddf206f](https://github.com/atko-eng/odyssey-design-system/commit/ddf206fc614a11872e03b39fdc604895c8900788))
- fork DataView and DataFilters into wp-components ([#271](https://github.com/atko-eng/odyssey-design-system/issues/271)) ([26b7fa6](https://github.com/atko-eng/odyssey-design-system/commit/26b7fa66016e095c9ca8a163474d37499b8749cc))
- verify contributions metadata eslint ([#261](https://github.com/atko-eng/odyssey-design-system/issues/261)) ([5ce3245](https://github.com/atko-eng/odyssey-design-system/commit/5ce3245b447557508f5a2963c93a8c8b2c2b042f))

### Bug Fixes

- Change Padding in AccordionSummary ([#268](https://github.com/atko-eng/odyssey-design-system/issues/268)) ([9da7b76](https://github.com/atko-eng/odyssey-design-system/commit/9da7b7692bb48dbb667e4c3e4bb3129cfc77db84))
- Custom odyssey accordion oin fix margin and update isLoading ([#266](https://github.com/atko-eng/odyssey-design-system/issues/266)) ([13f46be](https://github.com/atko-eng/odyssey-design-system/commit/13f46be40cac9ae00ddad27e7203bbc1f16a985c))
- add StyledStepContent component to improve step content styling ([#269](https://github.com/atko-eng/odyssey-design-system/issues/269)) ([d7de0ae](https://github.com/atko-eng/odyssey-design-system/commit/d7de0aec6e05b2f7ac0ffe17cd15d57cdf7dd59d))
- address dependency vulns ([#274](https://github.com/atko-eng/odyssey-design-system/issues/274)) ([eadb239](https://github.com/atko-eng/odyssey-design-system/commit/eadb2398322b40bd573fee774652062668eee4ed))
- contributions-promotion-check script improvements ([#257](https://github.com/atko-eng/odyssey-design-system/issues/257)) ([0fc7e66](https://github.com/atko-eng/odyssey-design-system/commit/0fc7e664cfd4764ff11a851b71678de74c953b87))
- correct terminus path for UI_STATS_API_URL ([#255](https://github.com/atko-eng/odyssey-design-system/issues/255)) ([ab25f7f](https://github.com/atko-eng/odyssey-design-system/commit/ab25f7ffd56bf8d457606c038800b8944245cb94))
- debug contributions-promotion-check ([#256](https://github.com/atko-eng/odyssey-design-system/issues/256)) ([923897a](https://github.com/atko-eng/odyssey-design-system/commit/923897a3969a2cbbdeed42c84f0e1c3dcd27a73d))
- improve contrast mode detection — flicker, shadow DOM, and nested containers ([#222](https://github.com/atko-eng/odyssey-design-system/issues/222)) ([7e09c12](https://github.com/atko-eng/odyssey-design-system/commit/7e09c12d1af19fe9a688357e8a6d10cbf53b1b24))
- remove unnecessary repo path from scripts/contributions-promotion-check.sh ([#249](https://github.com/atko-eng/odyssey-design-system/issues/249)) ([560f5ec](https://github.com/atko-eng/odyssey-design-system/commit/560f5ec83bb6335adf6998b55a0b936aeff7a168))
- skip workspace install in promotion check ([#253](https://github.com/atko-eng/odyssey-design-system/issues/253)) ([66c464f](https://github.com/atko-eng/odyssey-design-system/commit/66c464f7e1ef00cf00de650a59cb25eb6e10c699))
- tag component accessibility and rendering fixes ([#251](https://github.com/atko-eng/odyssey-design-system/issues/251)) ([ac3112b](https://github.com/atko-eng/odyssey-design-system/commit/ac3112bd2111ea4dc2a9a24d7d90cf7b0cc025cc))

## [1.58.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.57.0...v1.58.0) (2026-04-15)

### Features

- add resolutions for flatted & svgo packages ([#237](https://github.com/atko-eng/odyssey-design-system/issues/237)) ([816f1e9](https://github.com/atko-eng/odyssey-design-system/commit/816f1e92a2c93e255e6ada8785dfe28a175ee682))
- move packages to new platform directory ([#233](https://github.com/atko-eng/odyssey-design-system/issues/233)) ([35057b6](https://github.com/atko-eng/odyssey-design-system/commit/35057b66a8de600ce104eaa027ce1c819d1fb55e))
- update autocomplete story props to include translate attribute options ([437697e](https://github.com/atko-eng/odyssey-design-system/commit/437697ecd82812f0d9df3b7c87a954e517004c7f))

### Bug Fixes

- add props to autocomplete stories ([11526a7](https://github.com/atko-eng/odyssey-design-system/commit/11526a7b1819972552545b54084518a303437c8c))
- dataview controlled props ([#247](https://github.com/atko-eng/odyssey-design-system/issues/247)) ([100e6e6](https://github.com/atko-eng/odyssey-design-system/commit/100e6e642a4a6c3119477d5aa00410a98cee13aa))
- dev build scripts for some contributions ([#243](https://github.com/atko-eng/odyssey-design-system/issues/243)) ([136f906](https://github.com/atko-eng/odyssey-design-system/commit/136f9067a8ac95337729b60f544c0bbf52c355d0))
- disable virtualization when DataTable is empty ([#244](https://github.com/atko-eng/odyssey-design-system/issues/244)) ([051a432](https://github.com/atko-eng/odyssey-design-system/commit/051a4328cf7ec9123dc89b72e3d6b20a08882a03))
- improve setup skill with scope detection, parallelization, and clearer pass criteria ([102cf09](https://github.com/atko-eng/odyssey-design-system/commit/102cf099486b4f687285fd353f2ff2dae1dc10e6))
- mark breadcrumb separator as translate="no" ([#245](https://github.com/atko-eng/odyssey-design-system/issues/245)) ([5af8854](https://github.com/atko-eng/odyssey-design-system/commit/5af88546da6c7a63cb6cbf441717b2b1569c9176))
- prevent Autocomplete crash on hasMultipleChoices toggle ([#246](https://github.com/atko-eng/odyssey-design-system/issues/246)) ([9ecf4fe](https://github.com/atko-eng/odyssey-design-system/commit/9ecf4fe7a804320c458557ca9a61c6ba26ecf9c8))
- update setup skill to execute commands instead of summarizing ([85ae48f](https://github.com/atko-eng/odyssey-design-system/commit/85ae48f24e5bef5990ca179f265b7afef3ba9ad0))

## [1.57.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.56.0...v1.57.0) (2026-04-01)

### Features

- add min, max, step props to TextField for type="number" ([#223](https://github.com/atko-eng/odyssey-design-system/issues/223)) ([221d2c1](https://github.com/atko-eng/odyssey-design-system/commit/221d2c17724b7bf7b75ffeb62cc9ec5e92a2af88))
- adds contributionsMetadata.json to all contributions ([#220](https://github.com/atko-eng/odyssey-design-system/issues/220)) ([ff523d2](https://github.com/atko-eng/odyssey-design-system/commit/ff523d25f381890caa6d4d35af681d0a2193ca0a))
- odyssey-build-tooling & updated ui-component-identifier ([#219](https://github.com/atko-eng/odyssey-design-system/issues/219)) ([46a81c0](https://github.com/atko-eng/odyssey-design-system/commit/46a81c08495adf6dfcef9b9ca17f6d29766c0d22))
- Translations for odyssey-design-system:enduser ([#217](https://github.com/atko-eng/odyssey-design-system/issues/217)) ([44b6324](https://github.com/atko-eng/odyssey-design-system/commit/44b63248279314821592454600b620f36ed53a21))

### Bug Fixes

- add aria-readonly to all field components ([#213](https://github.com/atko-eng/odyssey-design-system/issues/213)) ([6674e6a](https://github.com/atko-eng/odyssey-design-system/commit/6674e6a1e5071ba313e844b4f67b2c6b57c49fa4))
- update odyssey-prototype setup.md ([#228](https://github.com/atko-eng/odyssey-design-system/issues/228)) ([0a37e91](https://github.com/atko-eng/odyssey-design-system/commit/0a37e9153e2fe2e0e9534b7fb000143f2d8aaa2e))
- update references to AGENTS.md to all tools ([#229](https://github.com/atko-eng/odyssey-design-system/issues/229)) ([950e789](https://github.com/atko-eng/odyssey-design-system/commit/950e789060f27dc783366b9f07e15e48f6f0506e))

## [1.56.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.55.0...v1.56.0) (2026-03-18)

### Features

- add lg (800px) maxWidth option to UD Dialog and fix FullScreenOverlay import ([#203](https://github.com/atko-eng/odyssey-design-system/issues/203)) ([2c247e5](https://github.com/atko-eng/odyssey-design-system/commit/2c247e51b5fa42094a33fa47c684ce3c82e80048))
- add skip to downstream test when no core changes found ([#209](https://github.com/atko-eng/odyssey-design-system/issues/209)) ([5e5b9f8](https://github.com/atko-eng/odyssey-design-system/commit/5e5b9f83d9ac41753a87b656ebe34baa77f9bfbe))
- bumps Odyssey to 1.55.0 for Escape key functionality ([#210](https://github.com/atko-eng/odyssey-design-system/issues/210)) ([437596a](https://github.com/atko-eng/odyssey-design-system/commit/437596a36838a087d686bd8d213750ad7c581c48))
- first-pass on shared Odyssey demo environment for prototyping ([#211](https://github.com/atko-eng/odyssey-design-system/issues/211)) ([ef06d00](https://github.com/atko-eng/odyssey-design-system/commit/ef06d0056e805bc11a8a62066f471f473c72d3d8))
- implement useMemo/useCallback wrapper for inline objects and arrays ([#207](https://github.com/atko-eng/odyssey-design-system/issues/207)) ([5caa9f6](https://github.com/atko-eng/odyssey-design-system/commit/5caa9f6152ea27508f4699e9cf878674c0870b99))

### Bug Fixes

- Added setup files to help AI instruct team when they are trying to ru… ([#214](https://github.com/atko-eng/odyssey-design-system/issues/214)) ([4ed2166](https://github.com/atko-eng/odyssey-design-system/commit/4ed2166927248a7e25095c90171aa5bd09e1a159))
- alias odyssey-react-mui in storybook dev ([#208](https://github.com/atko-eng/odyssey-design-system/issues/208)) ([7f15dd8](https://github.com/atko-eng/odyssey-design-system/commit/7f15dd81ef845ee336eb6893167956e7056e6399))

## [1.55.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.54.0...v1.55.0) (2026-03-04)

### Features

- add component migration codemod & CLI ([#199](https://github.com/atko-eng/odyssey-design-system/issues/199)) ([bfa08bf](https://github.com/atko-eng/odyssey-design-system/commit/bfa08bf6e5aadbc132b5c71f76e76ed870110148))
- add FullScreenOverlay to \_\_internal exports ([#201](https://github.com/atko-eng/odyssey-design-system/issues/201)) ([820152e](https://github.com/atko-eng/odyssey-design-system/commit/820152efbf94ad568a24a3b905324093796a82d3))
- adds AI Instructions ([#194](https://github.com/atko-eng/odyssey-design-system/issues/194)) ([e5ecdcd](https://github.com/atko-eng/odyssey-design-system/commit/e5ecdcd4fb084275c13770bc846482f5441751bb))
- close UI Shell menus when pressing Escape in narrow view ([#198](https://github.com/atko-eng/odyssey-design-system/issues/198)) ([f1ecafa](https://github.com/atko-eng/odyssey-design-system/commit/f1ecafa8b8afb0435fce1562fddc9f455e2ec92d))
- make Downstream tests non-blocking ([#195](https://github.com/atko-eng/odyssey-design-system/issues/195)) ([6ab2d4b](https://github.com/atko-eng/odyssey-design-system/commit/6ab2d4bd433a6db6cc26f7c78042970b9199866b))
- migrate odyssey-cli to ESM by updating imports and adding module type ([#202](https://github.com/atko-eng/odyssey-design-system/issues/202)) ([938894a](https://github.com/atko-eng/odyssey-design-system/commit/938894a657c16e17411005a9d6d3e564aa7af0bc))
- update i18n configuration and add Japanese translations; remove unused language files ([#204](https://github.com/atko-eng/odyssey-design-system/issues/204)) ([776cdbd](https://github.com/atko-eng/odyssey-design-system/commit/776cdbdb3fdee5680b56b2643aef4ab6056b3e57))
- update odyssey-react-mui to v1.54.0 in unified-ui-shell ([#192](https://github.com/atko-eng/odyssey-design-system/issues/192)) ([7228d9e](https://github.com/atko-eng/odyssey-design-system/commit/7228d9ef234639171d287049cdea02c120a9aa10))

### Bug Fixes

- update data filter value handling ([#193](https://github.com/atko-eng/odyssey-design-system/issues/193)) ([981a0f3](https://github.com/atko-eng/odyssey-design-system/commit/981a0f3286a44ac109941c79694cebd2c77511e4))
- update disabled multi Select to match read only case ([#206](https://github.com/atko-eng/odyssey-design-system/issues/206)) ([d47fec5](https://github.com/atko-eng/odyssey-design-system/commit/d47fec5a49d3d0ab5c70f170a47079141877164e))
- update TypedTFunction typing to correctly verify unknown keys ([#200](https://github.com/atko-eng/odyssey-design-system/issues/200)) ([5fee1cd](https://github.com/atko-eng/odyssey-design-system/commit/5fee1cdbba85ada5b8f650c23852e0c00953be05))

## [1.54.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.53.0...v1.54.0) (2026-02-17)

### Features

- Add custom Dialog component with flexible width ([#155](https://github.com/atko-eng/odyssey-design-system/issues/155)) ([39c81da](https://github.com/atko-eng/odyssey-design-system/commit/39c81da060aa6c8a89cce3f82189daabc9863f62))
- add EmptyState and support icons ([#188](https://github.com/atko-eng/odyssey-design-system/issues/188)) ([7360b6a](https://github.com/atko-eng/odyssey-design-system/commit/7360b6a6416de23f574a0186be0f2d29af46c2ef))
- add optional id to FullScreenOverlay ([#189](https://github.com/atko-eng/odyssey-design-system/issues/189)) ([f639632](https://github.com/atko-eng/odyssey-design-system/commit/f6396329867a680ee1778c10e64eea6ebdb6559a))

### Bug Fixes

- prevent activeStep and stepIndex props from forwarding to DOM ([#191](https://github.com/atko-eng/odyssey-design-system/issues/191)) ([972456b](https://github.com/atko-eng/odyssey-design-system/commit/972456b605f4368d0a9648c44d64d2b5dab00dae))

## [1.52.1](https://github.com/atko-eng/odyssey-design-system/compare/v1.51.0...v1.52.1) (2026-01-29)

### Bug Fixes

- fix: correct return statement structure in FullScreenOverlay component ([#181](https://github.com/atko-eng/odyssey-design-system/issues/181)) ([41f74c](https://github.com/atko-eng/odyssey-design-system/commit/41f74cc0ad69108e8bdf70a7466ef4cc65c3c2b2))

## [1.52.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.51.0...v1.52.0) (2026-01-21)

### Features

- add variant prop to Dialog ([#164](https://github.com/atko-eng/odyssey-design-system/issues/164)) ([503aba4](https://github.com/atko-eng/odyssey-design-system/commit/503aba43f6c380cefb873b52596a3eb4ef103cd3))
- adds logoProps to UiShell ([#165](https://github.com/atko-eng/odyssey-design-system/issues/165)) ([5b39f67](https://github.com/atko-eng/odyssey-design-system/commit/5b39f67d8b2360363fa18fdc7ae66c44e48be15d))
- create wp-components contribution package ([#169](https://github.com/atko-eng/odyssey-design-system/issues/169)) ([41c2757](https://github.com/atko-eng/odyssey-design-system/commit/41c2757340e77aa369d2942a5697947f3b3d0573))
- show tooltip on disabled Button/MenuButton/MenuItem ([#167](https://github.com/atko-eng/odyssey-design-system/issues/167)) ([ca0ac54](https://github.com/atko-eng/odyssey-design-system/commit/ca0ac54e22e8469eaaf1643fb7d4dedd5f33e2eb))
- update playwright version to latest ([#175](https://github.com/atko-eng/odyssey-design-system/issues/175)) ([1afc2a7](https://github.com/atko-eng/odyssey-design-system/commit/1afc2a7bd312f963e72ec391f5cde0567f9a3f44))
- updates Storybook to v10 ([#170](https://github.com/atko-eng/odyssey-design-system/issues/170)) ([e357522](https://github.com/atko-eng/odyssey-design-system/commit/e3575222203a0ae1fc77b2dd8a4952fb90e8ab5e))

### Bug Fixes

- changes default background from white to gray ([#153](https://github.com/atko-eng/odyssey-design-system/issues/153)) ([c5e1864](https://github.com/atko-eng/odyssey-design-system/commit/c5e1864e9f0e0525bbd87868e275764e88aeb221))
- fixes broken stories ([#176](https://github.com/atko-eng/odyssey-design-system/issues/176)) ([3da92b1](https://github.com/atko-eng/odyssey-design-system/commit/3da92b1ec97335eb5fa91cef88a4b598ae94b49e))

## [1.51.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.50.1...v1.51.0) (2026-01-07)

### Features

- conditionally wrap Translation Provider ([#162](https://github.com/atko-eng/odyssey-design-system/issues/162)) ([2201266](https://github.com/atko-eng/odyssey-design-system/commit/2201266218cf6cf47346513c3a6ed63de773c955))
- full screen overlay selector attr ([#159](https://github.com/atko-eng/odyssey-design-system/issues/159)) ([61481a8](https://github.com/atko-eng/odyssey-design-system/commit/61481a8a59287e2bfc0feffcefe7de7aa36c2a72))

### Bug Fixes

- properly pass testId to page-header box ([#163](https://github.com/atko-eng/odyssey-design-system/issues/163)) ([12a4f87](https://github.com/atko-eng/odyssey-design-system/commit/12a4f87a3647e2825fe723fd6df6ddf2529b3aa6))
- update @okta/odyssey-react-mui to version 1.50.1 ([#158](https://github.com/atko-eng/odyssey-design-system/issues/158)) ([52e32b3](https://github.com/atko-eng/odyssey-design-system/commit/52e32b302045b051a0960b06c39335457a5b396b))
- update font weight for active and completed step labels, adjust maxWidth for step description ([#160](https://github.com/atko-eng/odyssey-design-system/issues/160)) ([e9a7e0d](https://github.com/atko-eng/odyssey-design-system/commit/e9a7e0d99673f497fad50d3a079e93f48637ffae))

## [1.50.1](https://github.com/atko-eng/odyssey-design-system/compare/v1.50.0...v1.50.1) (2025-12-11)

### Bug Fixes

- This reverts commit fba4fc1c9a38eb5ae4780c0aee677a836b208635. ([cd68ec](https://github.com/atko-eng/odyssey-design-system/commit/cd68ec7ff62ff06416aa3d98d5f87cb0f44d7eca))

## [1.50.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.49.0...v1.50.0) (2025-12-11)

### Features

- add onLinkClick functionality to Banner and Callout components ([#142](https://github.com/atko-eng/odyssey-design-system/issues/142)) ([d7adb0a](https://github.com/atko-eng/odyssey-design-system/commit/d7adb0a211cecb0c43bd5f9864220da7d00dbcf9))
- Add Stepper Component to Contributions Package ([#151](https://github.com/atko-eng/odyssey-design-system/issues/151)) ([11c748d](https://github.com/atko-eng/odyssey-design-system/commit/11c748d80819e5ec3de537b85f7b1aed722e2668))
- cleanup odyssey-cli commands ([#143](https://github.com/atko-eng/odyssey-design-system/issues/143)) ([9f7af0d](https://github.com/atko-eng/odyssey-design-system/commit/9f7af0d1239b3152ccca3e74157bb8ffd7d72425))
- update Node to 22.21.1 ([#149](https://github.com/atko-eng/odyssey-design-system/issues/149)) ([01bdfd5](https://github.com/atko-eng/odyssey-design-system/commit/01bdfd59042d1dbc5cfc9013bdbb7a298fabae81))

### Bug Fixes

- add await for dialog in datepicker story ([#144](https://github.com/atko-eng/odyssey-design-system/issues/144)) ([f21727d](https://github.com/atko-eng/odyssey-design-system/commit/f21727d8d28bd1fbc017b7ae33095f96991fcbb0))
- add new icons and adjust viewbox to 16x16 ([#130](https://github.com/atko-eng/odyssey-design-system/issues/130)) ([d606673](https://github.com/atko-eng/odyssey-design-system/commit/d606673837136aa1fd043a0e573bdc709654f04b))
- adds 101 z-index for top nav ([#154](https://github.com/atko-eng/odyssey-design-system/issues/154)) ([8dae2d4](https://github.com/atko-eng/odyssey-design-system/commit/8dae2d4489619deab1cbec0556c68a39d8f665e9))
- prevent layout shift from time picker scrollbars ([#148](https://github.com/atko-eng/odyssey-design-system/issues/148)) ([50fdc10](https://github.com/atko-eng/odyssey-design-system/commit/50fdc1001ef267fa971ec36ae189523ccb7e39ec))
- removes vulnerable React v19 ([#152](https://github.com/atko-eng/odyssey-design-system/issues/152)) ([62ed631](https://github.com/atko-eng/odyssey-design-system/commit/62ed631b976ac68d6621b2a1c9bfb33587933dfa))

## [1.49.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.48.0...v1.49.0) (2025-11-26)

### Features

- add i18n init script ([#137](https://github.com/atko-eng/odyssey-design-system/issues/137)) ([6ef92bb](https://github.com/atko-eng/odyssey-design-system/commit/6ef92bb6ef7202e69274170226ce4d1afb4cca1c))
- add new component ProgressBar ([#140](https://github.com/atko-eng/odyssey-design-system/issues/140)) ([2ec02eb](https://github.com/atko-eng/odyssey-design-system/commit/2ec02ebdea561dc4c3f29070de6df353e72b4478))
- adds @okta/fonts package to Odyssey ([#126](https://github.com/atko-eng/odyssey-design-system/issues/126)) ([f81200c](https://github.com/atko-eng/odyssey-design-system/commit/f81200cf39c88ea7dceae4906e17c887293ce429))
- filter storybook VRT by section changed ([#133](https://github.com/atko-eng/odyssey-design-system/issues/133)) ([2a8b348](https://github.com/atko-eng/odyssey-design-system/commit/2a8b34849497c916b6514424f122e48be7485f39))
- improve visual regression test script to handle only unresolved tests ([#141](https://github.com/atko-eng/odyssey-design-system/issues/141)) ([316b4cc](https://github.com/atko-eng/odyssey-design-system/commit/316b4ccbd09484957d0d973cdef4ac549640afd0))
- relocate & upgrade odyssey contributions stack ([#134](https://github.com/atko-eng/odyssey-design-system/issues/134)) ([b2eb9e1](https://github.com/atko-eng/odyssey-design-system/commit/b2eb9e1f176f57dffeb4b753bcf938ca957d4eef))
- restructure packages ([#139](https://github.com/atko-eng/odyssey-design-system/issues/139)) ([dcad1a4](https://github.com/atko-eng/odyssey-design-system/commit/dcad1a4f621c3b52f6eba9bfaf21428440a12e3c))

### Bug Fixes

- peer dep issue in Unified UI Shell for Aerial team ([#132](https://github.com/atko-eng/odyssey-design-system/issues/132)) ([7955114](https://github.com/atko-eng/odyssey-design-system/commit/7955114f9f2300168ac6106a1d21c5000b826dfd))
- update lerna config and scripts for odyssey release ([#145](https://github.com/atko-eng/odyssey-design-system/issues/145)) ([ed9ef66](https://github.com/atko-eng/odyssey-design-system/commit/ed9ef66d4261011ef5bdd72d75d5f1beaa859504))

## [1.48.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.47.0...v1.48.0) (2025-11-13)

### Features

- add api-extractor to bundle ts correctly ([#121](https://github.com/atko-eng/odyssey-design-system/issues/121)) ([c4daedf](https://github.com/atko-eng/odyssey-design-system/commit/c4daedf040fde5bfd5fa70fe2bb533d9841050db))
- adds TURN_OFF_APP_SWITCHER from Odyssey for Admin UI ([#115](https://github.com/atko-eng/odyssey-design-system/issues/115)) ([a7f262c](https://github.com/atko-eng/odyssey-design-system/commit/a7f262c255fcbceebaff7110da737a75edb01228))
- **odyssey-react-mui:** configurable nonce in renderReactInWebComponent ([#123](https://github.com/atko-eng/odyssey-design-system/issues/123)) ([330509b](https://github.com/atko-eng/odyssey-design-system/commit/330509b0b2c9d441e48ba491e4ef89e174484ea6))
- Odyssey: DataView missing ability to change row background color ([#120](https://github.com/atko-eng/odyssey-design-system/issues/120)) ([0a528db](https://github.com/atko-eng/odyssey-design-system/commit/0a528db069c2c3b2a2e465511cb8d786632b590d))
- Odyssey: DataView missing ability to conditionally pin columns ([#122](https://github.com/atko-eng/odyssey-design-system/issues/122)) ([e54011e](https://github.com/atko-eng/odyssey-design-system/commit/e54011e012c75ee6ac4319b0d67a11b215856a47))
- Odyssey: Ensure IGA DataView component styles match Core DataView component styles ([#108](https://github.com/atko-eng/odyssey-design-system/issues/108)) ([eae8467](https://github.com/atko-eng/odyssey-design-system/commit/eae8467c38ab065775b48a08f551dc7d22a22690))
- update \_\_internal exports ([#104](https://github.com/atko-eng/odyssey-design-system/issues/104)) ([0b734d8](https://github.com/atko-eng/odyssey-design-system/commit/0b734d8b9667b4708c102695158c49572243ea1d))
- update example-components to be used by new ok-ui create command ([#106](https://github.com/atko-eng/odyssey-design-system/issues/106)) ([3c11ba0](https://github.com/atko-eng/odyssey-design-system/commit/3c11ba0a07fd5268c8e01cd6018d0a805decb2ca))
- use \_\_internals instead of local copies ([#113](https://github.com/atko-eng/odyssey-design-system/issues/113)) ([5adddf3](https://github.com/atko-eng/odyssey-design-system/commit/5adddf344fd5256d79c3e475c60c831443d9e302))

### Bug Fixes

- fix downstream version fetch for master/release branches ([#129](https://github.com/atko-eng/odyssey-design-system/issues/129)) ([8da4c7d](https://github.com/atko-eng/odyssey-design-system/commit/8da4c7dd5dcd0b2189b89f74db956737a81e6b77))
- prevent Drawer content from overlapping header during scroll ([#114](https://github.com/atko-eng/odyssey-design-system/issues/114)) ([e4664f7](https://github.com/atko-eng/odyssey-design-system/commit/e4664f78f019bf0bd26e823dbe03fe1b0a81497b))
- refine package.json file search and dependency extraction in version check script ([#111](https://github.com/atko-eng/odyssey-design-system/issues/111)) ([d594789](https://github.com/atko-eng/odyssey-design-system/commit/d594789172d4866393d2bf9cf346364b20c1d91a))
- remove \_\_internal changes ([#124](https://github.com/atko-eng/odyssey-design-system/issues/124)) ([c7fe027](https://github.com/atko-eng/odyssey-design-system/commit/c7fe0279902a5ba0b7b7ff85fac8f4459b2299d6))
- Remove duplicate code in Custom Theming example OKTA-1055171 ([#127](https://github.com/atko-eng/odyssey-design-system/issues/127)) ([a0b3d9d](https://github.com/atko-eng/odyssey-design-system/commit/a0b3d9dc2a1502a3d3b5c5a835d992c7d01e0f5a))
- specify error class for hint text in Radio component ([#119](https://github.com/atko-eng/odyssey-design-system/issues/119)) ([da4a55f](https://github.com/atko-eng/odyssey-design-system/commit/da4a55f5841052bf9879e7da76d180457a333191))

## [1.47.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.46.0...v1.47.0) (2025-10-28)

### Features

- allow recursive SideNav ([#65](https://github.com/atko-eng/odyssey-design-system/issues/65)) ([3fe2409](https://github.com/atko-eng/odyssey-design-system/commit/3fe24091c0b8a889f2d8106ad55bc5f0bce3dc6a))
- upgrades Odyssey to 1.46.1 ([#96](https://github.com/atko-eng/odyssey-design-system/issues/96)) ([f70aa25](https://github.com/atko-eng/odyssey-design-system/commit/f70aa25d576bfb3dd5606a043704319634b7602e))
- upgrades Odyssey version in Unified UI Shell ([#94](https://github.com/atko-eng/odyssey-design-system/issues/94)) ([5d9b8e6](https://github.com/atko-eng/odyssey-design-system/commit/5d9b8e6c8e10ebb84bd159643b9f7e3f1423858f))

### Bug Fixes

- add internal module for component exports and utilities ([#112](https://github.com/atko-eng/odyssey-design-system/issues/112)) ([c95f002](https://github.com/atko-eng/odyssey-design-system/commit/c95f002f8edc73841ff0757adeeaf89621cc2875))
- adds code to remove global CSS from Shadow DOM ([#105](https://github.com/atko-eng/odyssey-design-system/issues/105)) ([9d9d714](https://github.com/atko-eng/odyssey-design-system/commit/9d9d714f4285f7434e6ee1e60c5c2b1e5627bc2b))
- avoids infinite loading spinner on AppSwitcher error with Symbol ([#95](https://github.com/atko-eng/odyssey-design-system/issues/95)) ([b907918](https://github.com/atko-eng/odyssey-design-system/commit/b907918af6dc43985dcafa21cb29df7cc9dc615a))
- bumps Unified UI Shell now that Semantic Versioning is fixed! ([#100](https://github.com/atko-eng/odyssey-design-system/issues/100)) ([661726f](https://github.com/atko-eng/odyssey-design-system/commit/661726f384b315d6ba0d20bff6c99391905f71ad))
- bundle size of odyssey-react-mui ([#97](https://github.com/atko-eng/odyssey-design-system/issues/97)) ([d69f672](https://github.com/atko-eng/odyssey-design-system/commit/d69f6728e6d01bb5489df8a9443a0f5c792c24ba))
- fixes React v19 forward-compatibility ([#102](https://github.com/atko-eng/odyssey-design-system/issues/102)) ([5e20038](https://github.com/atko-eng/odyssey-design-system/commit/5e2003829a19e43bfb0d94b4b8437c7ae9204d7c))
- trying to force Unified UI Shell to bump its version ([#98](https://github.com/atko-eng/odyssey-design-system/issues/98)) ([0e132d4](https://github.com/atko-eng/odyssey-design-system/commit/0e132d447f381033df8c751e3e0faff0ed30f515))

## [1.46.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.45.2...v1.46.0) (2025-10-16)

### Bug Fixes

- add missing peerDeps to contribution tooling ([#93](https://github.com/atko-eng/odyssey-design-system/issues/93)) ([4f465dd](https://github.com/atko-eng/odyssey-design-system/commit/4f465ddd7249f31a0ad1b002adbb2c6e98341eb2))
- fixes Odyssey overlays styling when used in Shadow DOM ([#87](https://github.com/atko-eng/odyssey-design-system/issues/87)) ([c7f8746](https://github.com/atko-eng/odyssey-design-system/commit/c7f87461f156d6968472344f3d5f4bd93f116ff4))
- fixes Safari not rendering right-side menu with scrollbar in UI … ([#89](https://github.com/atko-eng/odyssey-design-system/issues/89)) ([944a0c3](https://github.com/atko-eng/odyssey-design-system/commit/944a0c3fbae6a41f98e9fbcefaf64de5d2e09229))
- image logo in Picker ([#88](https://github.com/atko-eng/odyssey-design-system/issues/88)) ([23e5a99](https://github.com/atko-eng/odyssey-design-system/commit/23e5a9988167a3773545fd0ad2deb2f4530a4890))

## [1.45.2](https://github.com/atko-eng/odyssey-design-system/compare/v1.45.1...v1.45.2) (2025-10-03)

### Reverts

- update z-index values for shadow and app container styles ed79ddb ([#82](https://github.com/atko-eng/odyssey-design-system/issues/82)) ([c773d8e](https://github.com/atko-eng/odyssey-design-system/commit/c773d8ecf19db835b43c1a54863b12d9fcfc01a5))

## [1.45.1](https://github.com/atko-eng/odyssey-design-system/compare/v1.45.0...v1.45.1) (2025-09-26)

### Bug Fixes

- fix: remove zIndex property from useMatchAppElementToUiShellAppArea ([#81](https://github.com/atko-eng/odyssey-design-system/issues/81)) ([a9cab01](https://github.com/atko-eng/odyssey-design-system/commit/a9cab01afd9f1151d8407d2a268700ec376fb36b))

## [1.45.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.44.0...v1.45.0) (2025-09-17)

### Features

- add odyssey version check to bacon ([#54](https://github.com/atko-eng/odyssey-design-system/issues/54)) ([b19dcd8](https://github.com/atko-eng/odyssey-design-system/commit/b19dcd852459bf404868bdd1120a7f3bde4b4f2d))
- add semantic release for contribution packages ([#68](https://github.com/atko-eng/odyssey-design-system/issues/68)) ([686c1bd](https://github.com/atko-eng/odyssey-design-system/commit/686c1bd61516e146d492bb197046e07296326f2f))
- adds example Contributions to Storybook ([#64](https://github.com/atko-eng/odyssey-design-system/issues/64)) ([2fdac63](https://github.com/atko-eng/odyssey-design-system/commit/2fdac63a894759feb2c1501efe95b289aba1aa75))
- adds Odyssey Contributions builds stack and Unified UI Shell ([#61](https://github.com/atko-eng/odyssey-design-system/issues/61)) ([ca817cd](https://github.com/atko-eng/odyssey-design-system/commit/ca817cd456b32177709b4685d0908e55becad24e))
- adds PageHeader contribution for Resource Access Policy ([#71](https://github.com/atko-eng/odyssey-design-system/issues/71)) ([875faf3](https://github.com/atko-eng/odyssey-design-system/commit/875faf3bf4fe9e0a191836dc72e62fd01b35221d))

### Bug Fixes

- pin @applitoons/eye-storybook to version 3.58.2 ([#62](https://github.com/atko-eng/odyssey-design-system/issues/62)) ([65ab725](https://github.com/atko-eng/odyssey-design-system/commit/65ab725d946353670e539ed91528cd705eb066ad))
- rename Storybook to include export label ([#72](https://github.com/atko-eng/odyssey-design-system/issues/72)) ([4de9c9a](https://github.com/atko-eng/odyssey-design-system/commit/4de9c9a0270254cada6c4d88e44bea8899acc0c6))
- renames Contributions package names in Storybook sidenav ([#66](https://github.com/atko-eng/odyssey-design-system/issues/66)) ([4351e02](https://github.com/atko-eng/odyssey-design-system/commit/4351e02249c46bd1375ad88e323353a655a3fe94))
- update guardian and commitPrefix in i18n config file ([#69](https://github.com/atko-eng/odyssey-design-system/issues/69)) ([a0faf17](https://github.com/atko-eng/odyssey-design-system/commit/a0faf17b618c5a778ebf10ad967e90ba4a612cfa))
- update package paths in lerna.json ([#74](https://github.com/atko-eng/odyssey-design-system/issues/74)) ([87a56f5](https://github.com/atko-eng/odyssey-design-system/commit/87a56f5c72e8f4d7351e31f6c00a7b4e1bfe97e7))

## [1.44.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.43.0...v1.44.0) (2025-09-03)

### Features

- **odyssey-icons:** add send icon ([#57](https://github.com/atko-eng/odyssey-design-system/issues/57)) ([b66430a](https://github.com/atko-eng/odyssey-design-system/commit/b66430ae346921164c169dfc9d053d37878303d0))
- remove commitlint from odyssey repository ([#55](https://github.com/atko-eng/odyssey-design-system/issues/55)) ([f255359](https://github.com/atko-eng/odyssey-design-system/commit/f2553590acc883cbb5ceb72e0e7d6eaa31287c0b))

### Bug Fixes

- add missing translations ([#53](https://github.com/atko-eng/odyssey-design-system/issues/53)) ([2d3adbc](https://github.com/atko-eng/odyssey-design-system/commit/2d3adbc11fa4455c97bcf927bfe4eaab7c030414))
- support id in date and datetime picker ([#58](https://github.com/atko-eng/odyssey-design-system/issues/58)) ([3dcdc83](https://github.com/atko-eng/odyssey-design-system/commit/3dcdc835b6886d34ead1eb44c7ca76f53cc5bace))

## [1.43.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.42.0...v1.43.0) (2025-08-20)

### Features

- add ariaDescribedBy to Status component and id to Typography ([#47](https://github.com/atko-eng/odyssey-design-system/issues/47)) ([a2ac757](https://github.com/atko-eng/odyssey-design-system/commit/a2ac7571366c0164ef136b8baeb33e47e990447b))
- moves Odyssey packages to core/ and adds contributions/ ([#46](https://github.com/atko-eng/odyssey-design-system/issues/46)) ([c9c0663](https://github.com/atko-eng/odyssey-design-system/commit/c9c0663d819b9a21456750e97ee8359a97d34428))

### Bug Fixes

- add disabled state to filter's search button ([#44](https://github.com/atko-eng/odyssey-design-system/issues/44)) ([f12d7d6](https://github.com/atko-eng/odyssey-design-system/commit/f12d7d64ed9f0e5432c6d8557a9031758224f2fe))
- add Info variants for Lamp Status component ([#39](https://github.com/atko-eng/odyssey-design-system/issues/39)) ([79f226e](https://github.com/atko-eng/odyssey-design-system/commit/79f226e9610caff1aef1b3639d48d4cba1439d2d))
- add missing pseudo locale translations ([#40](https://github.com/atko-eng/odyssey-design-system/issues/40)) ([f3c5bd4](https://github.com/atko-eng/odyssey-design-system/commit/f3c5bd470b6965fdafadc3db54e3fe9224262b76))
- add MuiThemeDecorator as a decorator in storybook preview.ts and remove from all other stories ([#48](https://github.com/atko-eng/odyssey-design-system/issues/48)) ([ff7c385](https://github.com/atko-eng/odyssey-design-system/commit/ff7c3858a54b8f5003ca6bc53cd8765d49430654))
- adjust margin properties for both chip containers ([#42](https://github.com/atko-eng/odyssey-design-system/issues/42)) ([8a51f69](https://github.com/atko-eng/odyssey-design-system/commit/8a51f693dd53d2d2596a01ea2cee616114a82814))
- adornment shrinking on picker with option adornment ([#50](https://github.com/atko-eng/odyssey-design-system/issues/50)) ([2b772c9](https://github.com/atko-eng/odyssey-design-system/commit/2b772c9ee1a173908809404ab4e5ae346f925a42))
- change aria-label to always use "show" text ([#45](https://github.com/atko-eng/odyssey-design-system/issues/45)) ([847f845](https://github.com/atko-eng/odyssey-design-system/commit/847f845c942f1b1a99e2cf8c9ccf5049cfdb0adb))
- flashing on design token storybook page ([#38](https://github.com/atko-eng/odyssey-design-system/issues/38)) ([dba628e](https://github.com/atko-eng/odyssey-design-system/commit/dba628e7aa4713347e87714ff98916de3b06bec2))
- set width for SideNav toggle button container ([#43](https://github.com/atko-eng/odyssey-design-system/issues/43)) ([963882f](https://github.com/atko-eng/odyssey-design-system/commit/963882fcf993a19f7c45bf9de3b739743463d0f3))
- truncation issue in DataTable ([#18](https://github.com/atko-eng/odyssey-design-system/issues/18)) ([36f1708](https://github.com/atko-eng/odyssey-design-system/commit/36f1708e777db9f9a46a97d62723250f833082f1))
- update key prop in Picker component to use value instead ([#49](https://github.com/atko-eng/odyssey-design-system/issues/49)) ([557d27b](https://github.com/atko-eng/odyssey-design-system/commit/557d27bcbaa8f35951bfdfa211c64fcbcb6de80d))
- update shouldForwardProp in DrawerFooter to include showDividers ([#41](https://github.com/atko-eng/odyssey-design-system/issues/41)) ([f5d3f08](https://github.com/atko-eng/odyssey-design-system/commit/f5d3f0819eebcfa78b3eaed9af0775a13a16e684))

## [1.42.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.41.1...v1.42.0) (2025-08-06)

### Features

- implement sync script for public Odyssey repositories ([#21](https://github.com/atko-eng/odyssey-design-system/issues/21)) ([82cbe3b](https://github.com/atko-eng/odyssey-design-system/commit/82cbe3b1ac70162e3de7aa28f02a2da7e53ad024))
- improve bacon scripts logging ([#30](https://github.com/atko-eng/odyssey-design-system/issues/30)) ([83353e1](https://github.com/atko-eng/odyssey-design-system/commit/83353e1c9528f5ebb13278575cd82373c4d965e7))

### Bug Fixes

- prevent drawer animation in PageTemplate when drawer is initially closed or non-existent ([#22](https://github.com/atko-eng/odyssey-design-system/issues/22)) ([b15d7a5](https://github.com/atko-eng/odyssey-design-system/commit/b15d7a5970256366b3e62ab0119fe223aa4cd46d))
- side nav contrast comes from passed-in value ([#33](https://github.com/atko-eng/odyssey-design-system/issues/33)) ([4172a58](https://github.com/atko-eng/odyssey-design-system/commit/4172a58f6d42c1a673e9733a07c4642469aa207e))
- side nav neighboring content awareness ([#31](https://github.com/atko-eng/odyssey-design-system/issues/31)) ([8184481](https://github.com/atko-eng/odyssey-design-system/commit/818448169331cc1c4a38eccde552c3252f59e70e))
- sidenav visual bugs ([#35](https://github.com/atko-eng/odyssey-design-system/issues/35)) ([d6a7e2d](https://github.com/atko-eng/odyssey-design-system/commit/d6a7e2dd97512cd957b42be7cc72c5d23e5c34e1))
- SideNav wraps long text ([#36](https://github.com/atko-eng/odyssey-design-system/issues/36)) ([6e3d56a](https://github.com/atko-eng/odyssey-design-system/commit/6e3d56ae8a7004ae43a580b2b0c3a0fb76df2d85))

## [1.41.1](https://github.com/atko-eng/odyssey-design-system/compare/v1.41.0...v1.41.1) (2025-07-23)

**Note:** Version bump only for package odyssey

## [1.41.0](https://github.com/atko-eng/odyssey-design-system/compare/v1.40.0...v1.41.0) (2025-07-21)

### Bug Fixes

- add translation for remove tag and implement tests for delete icon ([#24](https://github.com/atko-eng/odyssey-design-system/issues/24)) ([e9f9a30](https://github.com/atko-eng/odyssey-design-system/commit/e9f9a3053becc76a3e1e3aaa6c4aab1c48b95082))
- ensure button creation is safe in non-browser environments ([#15](https://github.com/atko-eng/odyssey-design-system/issues/15)) ([93b6e3b](https://github.com/atko-eng/odyssey-design-system/commit/93b6e3bb6c625002174d164a2aec0af04660b05d))
- ensure lamp status chip dot is not cutoff when label overflows ([#17](https://github.com/atko-eng/odyssey-design-system/issues/17)) ([6472887](https://github.com/atko-eng/odyssey-design-system/commit/64728879eb2937668ca974ca4d1df9d60a39b6d0))
- update Breadcrumb component to use 'component="a"' for menu items ([#23](https://github.com/atko-eng/odyssey-design-system/issues/23)) ([1b1ca07](https://github.com/atko-eng/odyssey-design-system/commit/1b1ca075776325e548b4a5eb71d9dd091ccf8860))

## 1.40.0 (2025-07-09)

### Miscellaneous Chores

- Move okta/Odyssey PRs to atko ([4c1f869](https://github.com/atko-eng/odyssey-design-system/commit/4c1f869a9ec300fecc1e10bf6b16e67807b77681))
- update dependencies to latest secure versions ([0293eed](https://github.com/atko-eng/odyssey-design-system/commit/83a5fc093cd7d7bc8073862207f2c549714563a6))
- Add dependency scan test suite and script ([2e2db39](https://github.com/atko-eng/odyssey-design-system/commit/0293eed141360b893c19aaf601699f0ec1981610))
- Correct typo in pull request template and README ([5b537c9](https://github.com/atko-eng/odyssey-design-system/commit/2e2db39195126857bf048757fd91b8555850fd77))
- Add missing .yarnrc registry configuration ([f945ce6](https://github.com/atko-eng/odyssey-design-system/commit/5b537c9ffce47d455081822c7200e313071f4d54))
- fixes old odyssey urls in documentation ([be3d8ae](https://github.com/atko-eng/odyssey-design-system/commit/f945ce6c6ebfe05263bd82e42b3f1f6337e83363))
- import outstanding odyssey files ([be3d8ae](https://github.com/atko-eng/odyssey-design-system/commit/be3d8aee7ea9705df2be1a4efb5308f18f8dcd72))
- wipe and import odyssey ([8627d29](https://github.com/atko-eng/odyssey-design-system/commit/8627d292d4ff9086094411e75ecd14c1d691f021))

## [1.39.1](https://github.com/okta/odyssey/compare/v1.39.0...v1.39.1) (2025-07-02)

### Bug Fixes

- improve scroll detection for longer lists with useScrollState ([#2566](https://github.com/okta/odyssey/issues/2566)) ([baf0785](https://github.com/okta/odyssey/commit/baf07858493074c911b1fe65227d0214de29ca88))

## 1.39.0(2025-07-02)

### ⚠ BREAKING CHANGES

- remove `kbd` variant from Typography component

- refactor(odyssey-storybook): storybook now relies on MUI theme for correct story font-size

- docs(odyssey-storybook): add docs for CssBaseline, update Typography and Elements

- refactor: improve describedby aria element

- fix: update RadioGroup params in other stories

- fix: remove unneeded import

- feat(odyssey-react-mui): add element styles to ScopedCssBaseline

- docs(odyssey-storybook): add stories for all new elements

- docs(odyssey-storybook): remove unnec elements inventory

- chore: clean up IDE insertion

- fix(odyssey-react-mui): provide safety dec for input box-shadow

- fix: onClose prop type

- fix: adjusted boolean prop names in RadioGroup

- fix: adjusted boolean prop names in Radio

- docs(odyssey-storybook): update Checkbox examples

- fix(odyssey-react-mui): make figcaption styles a fallback

- docs(odyssey-storybook): add ScopedCss to stories for accurate VRT

- docs(odyssey-storybook): add titles and captions to table stories

- docs(odyssey-storybook): update radio content

- chore: ignore MUI ts error

- feat: updated Radio and fixed types on TextField and Banner

- fix: minor update to Radio template name

- fix: converted types to new Storybook component versions

- fix: banner having string function defined
- remove `kbd` variant from Typography component

- refactor(odyssey-storybook): storybook now relies on MUI theme for correct story font-size

- docs(odyssey-storybook): add docs for CssBaseline, update Typography and Elements

- refactor: improve describedby aria element

- fix: update RadioGroup params in other stories

- fix: remove unneeded import

- feat(odyssey-react-mui): add element styles to ScopedCssBaseline

- docs(odyssey-storybook): add stories for all new elements

- docs(odyssey-storybook): remove unnec elements inventory

- chore: clean up IDE insertion

- fix(odyssey-react-mui): provide safety dec for input box-shadow

- fix: onClose prop type

- fix: adjusted boolean prop names in RadioGroup

- fix: adjusted boolean prop names in Radio

- docs(odyssey-storybook): update Checkbox examples

- fix(odyssey-react-mui): make figcaption styles a fallback

- docs(odyssey-storybook): add ScopedCss to stories for accurate VRT

- docs(odyssey-storybook): add titles and captions to table stories

- docs(odyssey-storybook): update radio content

- chore: ignore MUI ts error

- feat: updated Radio and fixed types on TextField and Banner

- fix: minor update to Radio template name

- fix: converted types to new Storybook component versions

- fix: banner having string function defined
- remove `kbd` variant from Typography component

- refactor(odyssey-storybook): storybook now relies on MUI theme for correct story font-size

- docs(odyssey-storybook): add docs for CssBaseline, update Typography and Elements

- refactor: improve describedby aria element

- fix: update RadioGroup params in other stories

- fix: remove unneeded import

- feat(odyssey-react-mui): add element styles to ScopedCssBaseline

- docs(odyssey-storybook): add stories for all new elements

- docs(odyssey-storybook): remove unnec elements inventory

- chore: clean up IDE insertion

- fix(odyssey-react-mui): provide safety dec for input box-shadow

- fix: onClose prop type

- fix: adjusted boolean prop names in RadioGroup

- fix: adjusted boolean prop names in Radio

- docs(odyssey-storybook): update Checkbox examples

- fix(odyssey-react-mui): make figcaption styles a fallback

- docs(odyssey-storybook): add ScopedCss to stories for accurate VRT

- docs(odyssey-storybook): add titles and captions to table stories

- docs(odyssey-storybook): update radio content

- chore: ignore MUI ts error

- feat: updated Radio and fixed types on TextField and Banner

- fix: minor update to Radio template name

- fix: converted types to new Storybook component versions

- fix: banner having string function defined
- remove `kbd` variant from Typography component

- refactor(odyssey-storybook): storybook now relies on MUI theme for correct story font-size

- docs(odyssey-storybook): add docs for CssBaseline, update Typography and Elements

- refactor: improve describedby aria element

- fix: update RadioGroup params in other stories

- fix: remove unneeded import

- feat(odyssey-react-mui): add element styles to ScopedCssBaseline

- docs(odyssey-storybook): add stories for all new elements

- docs(odyssey-storybook): remove unnec elements inventory

- chore: clean up IDE insertion

- fix(odyssey-react-mui): provide safety dec for input box-shadow

- fix: onClose prop type

- fix: adjusted boolean prop names in RadioGroup

- fix: adjusted boolean prop names in Radio

- docs(odyssey-storybook): update Checkbox examples

- fix(odyssey-react-mui): make figcaption styles a fallback

- docs(odyssey-storybook): add ScopedCss to stories for accurate VRT

- docs(odyssey-storybook): add titles and captions to table stories

- docs(odyssey-storybook): update radio content

- chore: ignore MUI ts error

- feat: updated Radio and fixed types on TextField and Banner

- fix: minor update to Radio template name

- fix: converted types to new Storybook component versions

- fix: banner having string function defined
- **odyssey-react-mui:** remove `kbd` variant from Typography component
- **odyssey-react-mui:** removes `body` and `caption` variants in favor of MUI's `body1` and `subtitle`
- **odyssey-react:** removes heading prop, ability to add headings to banner
- **odyssey-react:** removes ability to theme Infobox width
- Deprecates "Clear" Button style in favor of "Floating"
- **odyssey-react:** removes `FloatingLineHeight` and `FloatingPadding`
  tokens
- **odyssey-react:** Button - "dismiss" variant renamed to "floating"
- **odyssey-design-tokens:** Shadow tokens now utilize a scale palette, matching
  color, spacing, and type.
- **odyssey-react:** "primary" is now "default"; "secondary" is now
  "monochrome"
- **odyssey-react:** Toat's "Caution" variant now utilizes the same style
  API; theme tokens unique to Caution have been removed. HeadingPadding is
  no longer themeable.
- **odyssey-react:** Heading now applies standard line-heights for each
  semantic and visual heading level. If custom line-heights are desired
  for these headings, they can now be themed. Alternately, Text may be
  used to generate custom font-size/line-height combinations.
- **odyssey-react:** removes "normal" and "heading" line height props in
  favor of "body" and "heading"s 1-6; (e.g. "heading3")
- **odyssey-design-tokens:** set space scale under "scale"
- **odyssey-design-tokens:** removes prior space tokens from dict
- **odyssey-react:** utilizes new type tokens
- **odyssey-design-tokens:** updates type tokens to match new scale
- **odyssey-react:** icons deleted and renamed
- **odyssey-icons:** icons deleted and renamed
- **odyssey-design-tokens:** migrates all focus tokens under Focus; renames outlines
  tokens
- **odyssey-design-tokens:** define explicit exports and module type
- **odyssey-react:** define explicit exports and module type
- **odyssey-react-theme:** define explicit exports and module type
- **odyssey-react:** rename TextInput inputRef prop to ref
- **odyssey-react:** rename TextArea textareaRef prop to ref, forward spread rest props
- **odyssey-react:** renames "title" props to "heading"
- **odyssey-react:** renames FieldGroup "title" prop to "legend"
- **odyssey-react:** renames Table "heading" and "caption" props
- **odyssey:** renames "title" variables to "heading"
- **odyssey-design-tokens:** renames "title" tokens to "heading"
- **odyssey-react:** The Tag component renders a List (tags) of items (tag).
  It is being renamed from Tag to TagList to better represent what it does.
- **odyssey-react:** rename Table prop "title" to "heading"
- **odyssey-react:** remove odyssey-deprecated-global.css stylesheet. Odyssey consumers should now use component composition.
- **odyssey-react:** remove data-testid="ods-toast-pen" from Toast
- **odyssey-react:** remove data-testid="ods-tabs" from Tabs
- **odyssey-react:** Text prop fontWeight "regular" renamed to "normal"
- **odyssey-react:** Text props color "heading" "danger-disabled" and "code" removed
- **odyssey-react:** Text prop fontSize "lede" removed
- **odyssey-react:** Text props textTransform "full-width" and "full-size-kana" removed
- **odyssey-react:** Text prop lineHeight "font" removed
- **odyssey-react:** Text prop overflowWrap "anywhere" removed
- **odyssey-react:** required form input components must now declare
  true prop for `required`
- **odyssey-react:** non-required form input components must now declare
  translated string prop for `optionalLabel`
- **odyssey-react:** rename Text props and values to match standard css, remove text interaction props
- **odyssey-react:** hoverBorderColor valid value has changed from 'interactive' to 'ui'
- **odyssey-react:** requires updating children
- **odyssey:** inputs now rely on :invalid or .is-x-invalid to indicate invalid input state
- "yellow"/"alert" semantic hue is now "caution"
- "yellow"/"alert" semantic hue is now "caution"
- all components that rely on unapproved styles will no
  longer render as expected
- all components that rely on unapproved styles will no
  longer render as expected
- "yellow"/"alert" semantic hue is now "caution"
- **component:** "yellow"/"alert" semantic hue is now "caution"
- "yellow"/"alert" semantic hue is now "caution"
- all components that rely on unapproved styles will no
  longer render as expected
- "yellow"/"alert" semantic hue is now "caution"
- "yellow"/"alert" semantic hue is now "caution"
- all components that rely on unapproved styles will no
  longer render as expected
- "yellow"/"alert" semantic hue is now "caution"

- Release v0.19.0 (#1690) ([caf1565](https://github.com/okta/odyssey/commit/caf156543f1b4b3716b9ca15789ba4a3ef1b763d)), closes [#1690](https://github.com/okta/odyssey/issues/1690) [#1672](https://github.com/okta/odyssey/issues/1672) [#1686](https://github.com/okta/odyssey/issues/1686) [#1689](https://github.com/okta/odyssey/issues/1689)
- Release/v0.18.0 (#1678) ([f257b0a](https://github.com/okta/odyssey/commit/f257b0a179b981129e1a1a8f10f531569f236f86)), closes [#1678](https://github.com/okta/odyssey/issues/1678) [#1672](https://github.com/okta/odyssey/issues/1672)
- Release/v0.18.0 (#1677) ([2e3bd2e](https://github.com/okta/odyssey/commit/2e3bd2e20aa59bbd9b245b9a05d966cfa2b0553f)), closes [#1677](https://github.com/okta/odyssey/issues/1677) [#1672](https://github.com/okta/odyssey/issues/1672)
- Release/v0.18.0 (#1676) ([7cf5f30](https://github.com/okta/odyssey/commit/7cf5f304fd180a68c836ff6abcc889a67c19313e)), closes [#1676](https://github.com/okta/odyssey/issues/1676) [#1672](https://github.com/okta/odyssey/issues/1672)
- feat!(odyssey-react): Update Button variant styling ([7f3ef6c](https://github.com/okta/odyssey/commit/7f3ef6c48c0d16c9d49a1f8bc70f8a405ba99dd9))
- Sync master to develop (#557) ([769d351](https://github.com/okta/odyssey/commit/769d3511327f6006dfe37a5b4dec717342b7f5ac)), closes [#557](https://github.com/okta/odyssey/issues/557) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#512](https://github.com/okta/odyssey/issues/512) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#486](https://github.com/okta/odyssey/issues/486) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#487](https://github.com/okta/odyssey/issues/487) [#484](https://github.com/okta/odyssey/issues/484) [#499](https://github.com/okta/odyssey/issues/499) [#515](https://github.com/okta/odyssey/issues/515) [#452](https://github.com/okta/odyssey/issues/452) [#470](https://github.com/okta/odyssey/issues/470) [#486](https://github.com/okta/odyssey/issues/486) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#487](https://github.com/okta/odyssey/issues/487) [#499](https://github.com/okta/odyssey/issues/499) [#516](https://github.com/okta/odyssey/issues/516) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#512](https://github.com/okta/odyssey/issues/512) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#486](https://github.com/okta/odyssey/issues/486) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#487](https://github.com/okta/odyssey/issues/487) [#484](https://github.com/okta/odyssey/issues/484) [#499](https://github.com/okta/odyssey/issues/499) [#515](https://github.com/okta/odyssey/issues/515) [#534](https://github.com/okta/odyssey/issues/534)
- Sync release-0.2.0 to develop (#516) ([69c5c50](https://github.com/okta/odyssey/commit/69c5c507a255f623e75551549db3e08e057c335f)), closes [#516](https://github.com/okta/odyssey/issues/516) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#512](https://github.com/okta/odyssey/issues/512) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#486](https://github.com/okta/odyssey/issues/486) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#487](https://github.com/okta/odyssey/issues/487) [#484](https://github.com/okta/odyssey/issues/484) [#499](https://github.com/okta/odyssey/issues/499) [#515](https://github.com/okta/odyssey/issues/515)
- Release/0.3.0 (#558) ([0753297](https://github.com/okta/odyssey/commit/0753297f7974f97ac53a0935e5546dcd3a6a6702)), closes [#558](https://github.com/okta/odyssey/issues/558) [#452](https://github.com/okta/odyssey/issues/452) [#470](https://github.com/okta/odyssey/issues/470) [#486](https://github.com/okta/odyssey/issues/486) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#487](https://github.com/okta/odyssey/issues/487) [#499](https://github.com/okta/odyssey/issues/499) [#516](https://github.com/okta/odyssey/issues/516) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#512](https://github.com/okta/odyssey/issues/512) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#486](https://github.com/okta/odyssey/issues/486) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#487](https://github.com/okta/odyssey/issues/487) [#484](https://github.com/okta/odyssey/issues/484) [#499](https://github.com/okta/odyssey/issues/499) [#515](https://github.com/okta/odyssey/issues/515) [#534](https://github.com/okta/odyssey/issues/534) [#557](https://github.com/okta/odyssey/issues/557) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#512](https://github.com/okta/odyssey/issues/512) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#486](https://github.com/okta/odyssey/issues/486) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#487](https://github.com/okta/odyssey/issues/487) [#484](https://github.com/okta/odyssey/issues/484) [#499](https://github.com/okta/odyssey/issues/499) [#515](https://github.com/okta/odyssey/issues/515) [#452](https://github.com/okta/odyssey/issues/452) [#470](https://github.com/okta/odyssey/issues/470) [#486](https://github.com/okta/odyssey/issues/486) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#487](https://github.com/okta/odyssey/issues/487) [#499](https://github.com/okta/odyssey/issues/499) [#516](https://github.com/okta/odyssey/issues/516) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#512](https://github.com/okta/odyssey/issues/512) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#486](https://github.com/okta/odyssey/issues/486) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#487](https://github.com/okta/odyssey/issues/487) [#484](https://github.com/okta/odyssey/issues/484) [#499](https://github.com/okta/odyssey/issues/499) [#515](https://github.com/okta/odyssey/issues/515) [#534](https://github.com/okta/odyssey/issues/534)
- Odyssey 0.2.0 (#512) ([691539e](https://github.com/okta/odyssey/commit/691539ee10efde1c21eae752227b4d974d88d789)), closes [#512](https://github.com/okta/odyssey/issues/512) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#486](https://github.com/okta/odyssey/issues/486) [#467](https://github.com/okta/odyssey/issues/467) [#471](https://github.com/okta/odyssey/issues/471) [#452](https://github.com/okta/odyssey/issues/452) [#453](https://github.com/okta/odyssey/issues/453) [#470](https://github.com/okta/odyssey/issues/470) [#482](https://github.com/okta/odyssey/issues/482) [#487](https://github.com/okta/odyssey/issues/487) [#484](https://github.com/okta/odyssey/issues/484) [#499](https://github.com/okta/odyssey/issues/499) [#515](https://github.com/okta/odyssey/issues/515)

### Features

- abstract Radio and RadioGroup ([6b34afa](https://github.com/okta/odyssey/commit/6b34afaa83ce0043731ff8d111d3114fabd9ecf7))
- add additional action button and menu slot to table ([#2334](https://github.com/okta/odyssey/issues/2334)) ([52b3f38](https://github.com/okta/odyssey/commit/52b3f3832adc442e0219be16fe8a4d96cf100a4e))
- add backwards compatible empty state export ([#2266](https://github.com/okta/odyssey/issues/2266)) ([0fe3203](https://github.com/okta/odyssey/commit/0fe3203629dc85f7c91c58e3ff078c9a89360407))
- add context to Banner and Infobox ([18b277c](https://github.com/okta/odyssey/commit/18b277c949065ad659508a75e04125637bc5308c))
- add custom theming to Odyssey labs ([8c954cc](https://github.com/okta/odyssey/commit/8c954cc3e232d21cbf9f72c61c548766bb75614a))
- add DatePicker styles to Labs ([#1672](https://github.com/okta/odyssey/issues/1672)) ([f8d8b5e](https://github.com/okta/odyssey/commit/f8d8b5e4f8d30f8bce346e4dca47f88c8350a26b))
- add drawer component ([563655c](https://github.com/okta/odyssey/commit/563655c793968734aa2bbde1f5bf359267526404))
- add hint prop to Checkbox ([#2050](https://github.com/okta/odyssey/issues/2050)) ([1fdc55e](https://github.com/okta/odyssey/commit/1fdc55e667c89b7768f300a160d550a62e6e8eb0))
- add initial search prop to DataTable ([#2265](https://github.com/okta/odyssey/issues/2265)) ([5829534](https://github.com/okta/odyssey/commit/582953472b9a4e9946a57c852b78cd890a6ab674))
- add labs theme ([8f45e5d](https://github.com/okta/odyssey/commit/8f45e5d4d74eb664b4f7ce73e08fdafd1e8da2cb))
- add Migrations and Code Styling docs to Storybook ([#1750](https://github.com/okta/odyssey/issues/1750)) ([09412ae](https://github.com/okta/odyssey/commit/09412aed12b0eb25202f34bfbb384062eec36300))
- add missing autoFocus from TextField ([d01dcd4](https://github.com/okta/odyssey/commit/d01dcd4120017d16677ae870c3d1e0f7d1b13b47))
- add name and defaultValue attributes ([1eb7608](https://github.com/okta/odyssey/commit/1eb76081f528ebf3d529d667593d105f2c4d266d))
- add noninteractive mode to breadcrumb item (by making href optional) ([#2504](https://github.com/okta/odyssey/issues/2504)) ([fcc235c](https://github.com/okta/odyssey/commit/fcc235c19eaba1efde4eeff958e16645d28b6b8f))
- add Odyssey styles to Radio and Checkbox ([39ebde0](https://github.com/okta/odyssey/commit/39ebde08d4cb83f933a98d79000ac23ad15c12c9))
- add odyssey token override support ([#1797](https://github.com/okta/odyssey/issues/1797)) ([52543cc](https://github.com/okta/odyssey/commit/52543cc5bc37ab5ad639434d80faa4683a1e8061))
- add odyssey-babel-loader package ([baa6128](https://github.com/okta/odyssey/commit/baa6128d82c33e6eca5c12b02d23eb4ffcccc785))
- add on blur for radio and checkbox OKTA-670768 ([#2049](https://github.com/okta/odyssey/issues/2049)) ([a08fe5d](https://github.com/okta/odyssey/commit/a08fe5dcbb9805e6466f00d709ddb0e32607d0d2))
- add onclick prop to link component ([#2003](https://github.com/okta/odyssey/issues/2003)) ([7ae351e](https://github.com/okta/odyssey/commit/7ae351edb3001de752ffc292133a05a9b64c57be))
- add option to control sidenav collapse state ([#2475](https://github.com/okta/odyssey/issues/2475)) ([c7aa5cb](https://github.com/okta/odyssey/commit/c7aa5cbab0b054895b6a447e2494a15633b2f54d))
- add SearchDropdown component ([#2517](https://github.com/okta/odyssey/issues/2517)) ([41eed3d](https://github.com/okta/odyssey/commit/41eed3d6a39c70083a03c9f59b6b7e5776107f04))
- add TextInput ([fa5a033](https://github.com/okta/odyssey/commit/fa5a03309263a1239c1902c86eef04d5ba4c4774))
- add uniqueId to MenuButton button ([a06377b](https://github.com/okta/odyssey/commit/a06377b1c10c49b5e68722b0bb775b8277cac781))
- add withStyles to RadioButton ([4b872b2](https://github.com/okta/odyssey/commit/4b872b20123d74128563a3c07ec238ddf8507014))
- added @mui/lab ([379a077](https://github.com/okta/odyssey/commit/379a077c82ed4c020d75b07a5d0d66b60b7c319e))
- added customTheme property to OdysseyThemeProvider ([4207c4b](https://github.com/okta/odyssey/commit/4207c4b0079bd19f637d5ad83c8c8d188598cdf1))
- added direnv compatibility ([04d0a45](https://github.com/okta/odyssey/commit/04d0a459779882a7c5c4ae6130d17fe2516bc0b6))
- added Emotion CacheProvider as part of ThemeProvider ([4c00a59](https://github.com/okta/odyssey/commit/4c00a591f8e1c237eec74758d4d8a13fd7a5499a))
- added forwardRef to Link ([5598ff8](https://github.com/okta/odyssey/commit/5598ff872a2bd9cf2e3e3a9898ddbbbe9c05ce38))
- added Husky compatibility with nvm ([9d5be9f](https://github.com/okta/odyssey/commit/9d5be9f3de925ce7256642faa5021206de13f211))
- added information about ThemeProvider and useTheme to README ([2b2490e](https://github.com/okta/odyssey/commit/2b2490e402bbfb492752a030333871f9a5f8b561))
- added missing `"sideEffects": false` to all packages ([61ee25b](https://github.com/okta/odyssey/commit/61ee25b461f27a473f1a82dcc1647e044fed8a3d))
- added nonce capabilities for Okta apps ([c89a488](https://github.com/okta/odyssey/commit/c89a48848d6daf8aed1c0f0f865130a8b3f3c96a))
- added optional nonce prop to OdysseyCacheProvider ([f264b50](https://github.com/okta/odyssey/commit/f264b50d5c737fcaa672eadb4d3302acfd136582))
- added styles for DatePicker theming ([db967ba](https://github.com/okta/odyssey/commit/db967bad7fe836d8f5877f6ffe5a601f78ff47ec))
- adds `onRender` callback for `renderUiShell` ([#2546](https://github.com/okta/odyssey/issues/2546)) ([380ef08](https://github.com/okta/odyssey/commit/380ef08a0579588a157fe04d075bdb9b53d9f729))
- adds a generic top nav component ([#2296](https://github.com/okta/odyssey/issues/2296)) ([6f3165f](https://github.com/okta/odyssey/commit/6f3165f9fd4a1d1743c975b72132d4ec186d09bb))
- adds ability to use Shadow DOM with Odyssey ([#1966](https://github.com/okta/odyssey/issues/1966)) ([6b52246](https://github.com/okta/odyssey/commit/6b5224662982d7e214457292d0ab168719dc8c29))
- adds Aeonik and Inter to Odyssey Storybook ([#2355](https://github.com/okta/odyssey/issues/2355)) ([e89997e](https://github.com/okta/odyssey/commit/e89997eeb83a461aa1a94c47ebea44b6a4a30990))
- adds app switcher lab component ([#2416](https://github.com/okta/odyssey/issues/2416)) ([1b48073](https://github.com/okta/odyssey/commit/1b480738d1c91823f496aa0ff41d678edb76f655))
- adds drag-n-drop feature to the sidenav ([#2405](https://github.com/okta/odyssey/issues/2405)) ([aca8dad](https://github.com/okta/odyssey/commit/aca8dadd7130847112483f49bdc52b065bde3c88))
- adds new Shadow DOM export with better naming ([#2338](https://github.com/okta/odyssey/issues/2338)) ([0997e36](https://github.com/okta/odyssey/commit/0997e36afd4d241f5b3960528aff2865fb6d6ac3))
- adds new side navigation component for unified nav design ([#2269](https://github.com/okta/odyssey/issues/2269)) ([e54a470](https://github.com/okta/odyssey/commit/e54a470aaa71eec4fd85f19ac8519425f1d64e8f))
- adds side-nav collapse handle ([#2385](https://github.com/okta/odyssey/issues/2385)) ([1582be5](https://github.com/okta/odyssey/commit/1582be5669000c6dcec5881ba8178406a457a3b0))
- adds the ability to render an encapsulated Unified UI Shell ([#2373](https://github.com/okta/odyssey/issues/2373)) ([f964a29](https://github.com/okta/odyssey/commit/f964a29c7eb956fc05cb16fd51963a03c6b08507))
- allow consumer to manage the scroll container for UIShell ([#2476](https://github.com/okta/odyssey/issues/2476)) ([2ac6b1c](https://github.com/okta/odyssey/commit/2ac6b1cae47c49eca8e73f0b4f86511fe9c0a01b))
- allow virtualization of autocomplete ([#2122](https://github.com/okta/odyssey/issues/2122)) ([a8d8c3c](https://github.com/okta/odyssey/commit/a8d8c3c895f539c61be15224e12d9fb0762fdf10))
- automatically scroll to the first isSelected SideNavItem ([#2325](https://github.com/okta/odyssey/issues/2325)) ([52ce441](https://github.com/okta/odyssey/commit/52ce44137ffe5601cfa6044782a21afb5449167e))
- better first-render options for UiShell ([#2422](https://github.com/okta/odyssey/issues/2422)) ([c49b233](https://github.com/okta/odyssey/commit/c49b23360dafa1fdcaab696f1c6bd8fdae63891e))
- **browserslist-config-odyssey:** add new package ([e324eae](https://github.com/okta/odyssey/commit/e324eaeac38337e6b0565af7feef267a8c92214b))
- **browserslist-config-odyssey:** expose development and test configs ([5deb33a](https://github.com/okta/odyssey/commit/5deb33aa0715b0cffad427ba364af350d675282e))
- **browserslist-config-odyssey:** make package public ([d0341bf](https://github.com/okta/odyssey/commit/d0341bfba4d9f1c55c80d663763abfef38e8c636))
- bumps lerna version ([#2238](https://github.com/okta/odyssey/issues/2238)) ([615f080](https://github.com/okta/odyssey/commit/615f080082ea42ded591a262fb2affe36d51cbf7))
- cache node_modules in CI ([2829c25](https://github.com/okta/odyssey/commit/2829c258203de1a15a16a6fb8f05e3e2892b35d3))
- cjs export ([#2480](https://github.com/okta/odyssey/issues/2480)) ([9482a70](https://github.com/okta/odyssey/commit/9482a7058750c9fa4448ade37e97b4d56c4f7e4a))
- commit template for new component contributions ([a43283a](https://github.com/okta/odyssey/commit/a43283aa7794ac8240d7cf48ed40ab00763ec0b7))
- **component:** adds status component ([6bdb0cd](https://github.com/okta/odyssey/commit/6bdb0cdaffc3fb66b6ff0acbf11c9f1a1e6f6431))
- compress and add fingerprint to deprecated css ([15a51a5](https://github.com/okta/odyssey/commit/15a51a5c8abe0925f1d5d13591eaef55cf923264))
- do not put ScopedCssBaseline around app content in UiShell ([#2486](https://github.com/okta/odyssey/issues/2486)) ([a8c5a5f](https://github.com/okta/odyssey/commit/a8c5a5fc5d2d2a61aaef11e0fc4953cf021c947e))
- EmptyState component ([#2175](https://github.com/okta/odyssey/issues/2175)) ([8c86845](https://github.com/okta/odyssey/commit/8c868450b6e1b8c63775afe1f38219507e9bacc7))
- enable name in all form fields ([#1969](https://github.com/okta/odyssey/issues/1969)) ([45ae220](https://github.com/okta/odyssey/commit/45ae220ca8a2bce0af484a52001e5477cf253147))
- exported useUniqueId and createUniqueId ([79448f4](https://github.com/okta/odyssey/commit/79448f4281cb0594c789ce9ab86c67704f82afe8))
- expose hidden choices reference ([a64597a](https://github.com/okta/odyssey/commit/a64597a57f41bbbb1053d9e1a7254148d9318875))
- external row selection control for DataTable ([#2559](https://github.com/okta/odyssey/issues/2559)) ([9661b63](https://github.com/okta/odyssey/commit/9661b639d7e15dcd91e0fe1005ea9819ee08744b))
- extract stories into odyssey-storybook ([57e0c95](https://github.com/okta/odyssey/commit/57e0c95dc96c53ff0daa00d85e242e64f1e84d8e))
- Fix name collision issues with renderReactInWebComponent ([#2531](https://github.com/okta/odyssey/issues/2531)) ([a662ee0](https://github.com/okta/odyssey/commit/a662ee08b041e6e96a83f3d1309882b563f75fd1))
- group picker ([71171e0](https://github.com/okta/odyssey/commit/71171e009460f6f6606cd4b87647d36c8d5b119a))
- hide selected Autocomplete items ([#1984](https://github.com/okta/odyssey/issues/1984)) ([11aa9ee](https://github.com/okta/odyssey/commit/11aa9ee0211e7f5b2c2512d77ee7efd8b4c7426e))
- improve css module safety with new lint config ([8f9215d](https://github.com/okta/odyssey/commit/8f9215d70c0ea68ec8463d9116802c08e0411179))
- lint to support ComponentPropsWithoutRef pattern ([5b28647](https://github.com/okta/odyssey/commit/5b28647d5828d71bc6906440c68837eaa2417cf3))
- make tranlationOverrides available via pass-through prop ([cb6fbe4](https://github.com/okta/odyssey/commit/cb6fbe45c14c05d639d147618f4279c538b034e2))
- Misc Odyssey updates ([#2326](https://github.com/okta/odyssey/issues/2326)) ([84fcef3](https://github.com/okta/odyssey/commit/84fcef346841f0a125995a61b80958499343e7e1))
- move Pagination to its own component ([#2166](https://github.com/okta/odyssey/issues/2166)) ([61eda40](https://github.com/okta/odyssey/commit/61eda40aaf1a5dc5477799694594ea5625715fe0))
- new popoverContent feature for MenuButton, plus UserProfileMenuButton ([#2414](https://github.com/okta/odyssey/issues/2414)) ([5647ec9](https://github.com/okta/odyssey/commit/5647ec91826662195ed09eb81e0d05d3ce6057a1))
- no invalid theme properties eslint rule ([847d506](https://github.com/okta/odyssey/commit/847d5061f18e1ad6372cb538b559e136535bca33))
- **odyssey-babel-plugin:** make package public ([072c628](https://github.com/okta/odyssey/commit/072c628bac9b88f3f5952914038302847c64a65a))
- **odyssey-babel-preset:** make package public ([082b214](https://github.com/okta/odyssey/commit/082b2147205718abd9d585bd4840af2ccd96c360))
- **odyssey-babel:** add empty package to monorepo ([2dfb901](https://github.com/okta/odyssey/commit/2dfb901dc66c43e4c2d56e739067b276ebb27489))
- **odyssey-babel:** transformScssModules plugin ([976a1da](https://github.com/okta/odyssey/commit/976a1da3309c3259de96e0b7dfaece8de0573154))
- **odyssey-babel:** use autoprefixer ([8b0fe93](https://github.com/okta/odyssey/commit/8b0fe93045fd9236870d772827293aaaed940dd4))
- **odyssey-babel:** use cssnano preset ([e30a3a6](https://github.com/okta/odyssey/commit/e30a3a6fbbc1b6f3af1c99db7e4aa18a898928f8))
- **odyssey-design-tokens:** add heading color token ([2e55f7b](https://github.com/okta/odyssey/commit/2e55f7bf3ba1e1512df2cbd0afd13f59bd61a6d2))
- **odyssey-design-tokens:** add new functional colors ([a7890f8](https://github.com/okta/odyssey/commit/a7890f8f69c5d3608254879bfb0c4853b1a0445e))
- **odyssey-design-tokens:** add new spacing scale ([faf6f19](https://github.com/okta/odyssey/commit/faf6f19ff1f6a46d925724507ae37c7960685bb3))
- **odyssey-design-tokens:** add space tokens ([e8ff2de](https://github.com/okta/odyssey/commit/e8ff2de7ed80e8ca6f51914e63873e006de721c3))
- **odyssey-design-tokens:** add token for Caution Dark ([217dc74](https://github.com/okta/odyssey/commit/217dc743bfd6f431d8965ee9c6ddf94877d7ca23))
- **odyssey-design-tokens:** add tokens for sizing, addl colors ([6b8d9a0](https://github.com/okta/odyssey/commit/6b8d9a0978f002e208dad9ee2c85b4309aeb0b30))
- **odyssey-design-tokens:** add transition and line height tokens ([b8a1d9f](https://github.com/okta/odyssey/commit/b8a1d9f5f2ade6ea8c9e8a90759f70827b680946))
- **odyssey-design-tokens:** make Neutral Dark color available ([a718368](https://github.com/okta/odyssey/commit/a7183684e885016c20ace0d8b3d23a5ad20b48d3))
- **odyssey-design-tokens:** standardize focus styles for outline ([c6556a0](https://github.com/okta/odyssey/commit/c6556a0bf37011da8ab30082e748c22edf022283))
- **odyssey-design-tokens:** updates type tokens to match new scale ([b763705](https://github.com/okta/odyssey/commit/b76370513ad7ea74c215de0f732698bc33b52436))
- **odyssey-eslint:** add eslint package ([5192fe0](https://github.com/okta/odyssey/commit/5192fe022b6e03cb9701a6cae123f9c79fbb2771))
- **odyssey-eslint:** add eslint-plugin-import config ([5147530](https://github.com/okta/odyssey/commit/5147530a64880209bb9e08d484a549a523832821))
- **odyssey-eslint:** add jsx-a11y recommended config ([2b6a7fc](https://github.com/okta/odyssey/commit/2b6a7fc8581157dd0a1923fd59ba7e8c922c1a35))
- **odyssey-eslint:** use react-hooks plugin ([17941b6](https://github.com/okta/odyssey/commit/17941b640c99189d53676e8901bb3120e32436b9))
- **odyssey-icons:** add arrow-up-down asset ([b6a3872](https://github.com/okta/odyssey/commit/b6a38729d03378596ed92b55727a834596c6360d))
- **odyssey-icons:** add eye and eye off icons ([d44a241](https://github.com/okta/odyssey/commit/d44a241537fa84fcf7679b7e96e52655d83d846f))
- **odyssey-icons:** add UserGroup assets ([b205264](https://github.com/okta/odyssey/commit/b205264b1bab5f7f9a2278024ef647436248e54d))
- **odyssey-icons:** update icons with new designs ([c46a433](https://github.com/okta/odyssey/commit/c46a4338e85ae5d48339fe7c1c0b5902adacb6f1))
- **odyssey-ie-11-sandbox:** set `font-size` to Odyssey baseline ([e25176e](https://github.com/okta/odyssey/commit/e25176e1ade645b5279a6ba76ee9b62e5948a99e))
- **odyssey-lifecycle:** add new package to reduce duplication for lifecycle scripts ([aff7760](https://github.com/okta/odyssey/commit/aff776066345b8942a7f94c2b1c47ccd8f6357b0))
- **odyssey-postcss-preset:** make package public ([e06adcc](https://github.com/okta/odyssey/commit/e06adcc0b8b93b4bfa7cd106a659901fc1f7c9a0))
- **odyssey-postcss-scss:** make package public ([a215fab](https://github.com/okta/odyssey/commit/a215fabb94439325c1bd073f127af50fb918bab7))
- **odyssey-postcss-theme:** make package public ([00a7555](https://github.com/okta/odyssey/commit/00a75557159d67639859e4d775c15bfe8d3e359d))
- **odyssey-react-mui:** add 'alert' to available Banner roles ([bf6f645](https://github.com/okta/odyssey/commit/bf6f6455e9271c070daa84d9668851906aa16ef4))
- **odyssey-react-mui:** add `size` prop to MenuButton ([288976d](https://github.com/okta/odyssey/commit/288976dc730fdd0c2d096c4345f9e483cd4685a2))
- **odyssey-react-mui:** add ability to have custom props on theme ([#1701](https://github.com/okta/odyssey/issues/1701)) ([52dd8f8](https://github.com/okta/odyssey/commit/52dd8f87411214ec5e3850a7372105460e2fd959))
- **odyssey-react-mui:** add ArrowUpDown icon ([a2f99b8](https://github.com/okta/odyssey/commit/a2f99b8eaa3172bab0f799796f08db539c0f49fa))
- **odyssey-react-mui:** add borderRadius and borderStyle variables ([b144cf6](https://github.com/okta/odyssey/commit/b144cf6ea2930d6a3ac5fbbe85610931f8debd1e))
- **odyssey-react-mui:** add borderWidth and maxWidth theme variables ([05a2fef](https://github.com/okta/odyssey/commit/05a2fef7eb676262e293c80c5de9d24c70c6892d))
- **odyssey-react-mui:** add check icon to selected list items ([dbe5777](https://github.com/okta/odyssey/commit/dbe577783a3506d6ebb46047437936c242b69303))
- **odyssey-react-mui:** add component themes, update palette + type ([c4fd294](https://github.com/okta/odyssey/commit/c4fd29488ba333236ce2ea478b2b407337ea08cc))
- **odyssey-react-mui:** add element styles to ScopedCssBaseline ([d2831b0](https://github.com/okta/odyssey/commit/d2831b0a8ad0a9063aea85ceaff69dcfea16314b))
- **odyssey-react-mui:** add Form and Fieldset components ([bc4cfe6](https://github.com/okta/odyssey/commit/bc4cfe690dd4d95cc60d6410b47800cfcc0f1bc2))
- **odyssey-react-mui:** Add haitian creole to suported languages ([#2382](https://github.com/okta/odyssey/issues/2382)) ([71c40b5](https://github.com/okta/odyssey/commit/71c40b5990c074bf409300b02177ba0ff163aaed))
- **odyssey-react-mui:** add Icon components ([9ba7b4b](https://github.com/okta/odyssey/commit/9ba7b4bdbc17fed37d54e68406dc3527bfc7d703))
- **odyssey-react-mui:** add Infobox theme for Alert ([d92c896](https://github.com/okta/odyssey/commit/d92c89623451fb947cb0786367aeec9c02966cbc))
- **odyssey-react-mui:** add MenuButton and MenuItem components ([f29c136](https://github.com/okta/odyssey/commit/f29c136b25d7df5899f55d3be6206004778fb284))
- **odyssey-react-mui:** add MUI themes ([63bd3a3](https://github.com/okta/odyssey/commit/63bd3a3ff1799858f69196abe5f860670e2ac624))
- **odyssey-react-mui:** add new storyObj with hasShowPassowrd=false ([1e55998](https://github.com/okta/odyssey/commit/1e559983fb6ef323535965569315e148d625452a))
- **odyssey-react-mui:** add overline typography variant ([#2349](https://github.com/okta/odyssey/issues/2349)) ([4530f69](https://github.com/okta/odyssey/commit/4530f699dffc11117f366ca26826e7ca51f4f296))
- **odyssey-react-mui:** add per-corner borderRadius support for Tooltip ([069fa02](https://github.com/okta/odyssey/commit/069fa02d06560656071306a18427400bb3b2a1e4))
- **odyssey-react-mui:** add ScreenReaderText component ([b0c98ad](https://github.com/okta/odyssey/commit/b0c98ad72924c5a510590f5e584dc99e1465ae1c))
- **odyssey-react-mui:** add status theme to Chip ([82c9c28](https://github.com/okta/odyssey/commit/82c9c284c016b63e96ddbe3b3c82822b9c7f5857))
- **odyssey-react-mui:** add styles and exports for Dialog ([f8b392b](https://github.com/okta/odyssey/commit/f8b392b66e95c905a72542fc128929f08ae4abf9))
- **odyssey-react-mui:** add styles for kbd to Typography ([69b3ecc](https://github.com/okta/odyssey/commit/69b3eccd8bf40dc634754c3fb19518574e88c9db))
- **odyssey-react-mui:** add styling for Autocomplete ([b03516b](https://github.com/okta/odyssey/commit/b03516ba469ef1045c17326590a97e39f0235aa8))
- **odyssey-react-mui:** add support for InputAdornments ([98f4e39](https://github.com/okta/odyssey/commit/98f4e3968b733bda09756047abc1d07beec8ad57))
- **odyssey-react-mui:** add theme for Checkbox, Radio, Labels, Hints ([a7ed02a](https://github.com/okta/odyssey/commit/a7ed02a79340c32920da92da4947a068ac44c2fd))
- **odyssey-react-mui:** add theme for IconButton ([1b121fa](https://github.com/okta/odyssey/commit/1b121fa791f4032773459519b730028edfef11d5))
- **odyssey-react-mui:** add theme for ListSubheader ([b27c79a](https://github.com/okta/odyssey/commit/b27c79a91eda15a802520bc07ba0a9025b30d63c))
- **odyssey-react-mui:** add theme for multiselect ([ce8fbdb](https://github.com/okta/odyssey/commit/ce8fbdb33218b6064556800ad0a9a60a06c617b1))
- **odyssey-react-mui:** add theme for Tabs, Tab ([b4c9fc6](https://github.com/okta/odyssey/commit/b4c9fc6d7f0395e900aa842f9dfeb2ea7366b11c))
- **odyssey-react-mui:** add theme for Tag/Chip ([8539c6d](https://github.com/okta/odyssey/commit/8539c6d3aa3a29fcef0984bc611ccab9a4b524af))
- **odyssey-react-mui:** add theme for Tooltip ([96092ec](https://github.com/okta/odyssey/commit/96092ecb46981ab750a87184c8aa0133151de7f3))
- **odyssey-react-mui:** add themes for Banner and Toast ([236c2bd](https://github.com/okta/odyssey/commit/236c2bdab1f7e03b0d431730d240de1f1c0ead2b))
- **odyssey-react-mui:** add themes for Table component API ([dcae5e8](https://github.com/okta/odyssey/commit/dcae5e81f0ed4364ae9ed62877c57c2a0c8cd165))
- **odyssey-react-mui:** add transitions to form controls, update state ui ([7388c00](https://github.com/okta/odyssey/commit/7388c00e5ca112ff12d429e45996ab5aa557a36a))
- **odyssey-react-mui:** add UserGroupIcon ([532a2d2](https://github.com/okta/odyssey/commit/532a2d2d6351d93c99c2af3b0e92d7041de331b8))
- **odyssey-react-mui:** adding new prop for PasswordField to control show password button ([58ad6c8](https://github.com/okta/odyssey/commit/58ad6c8027d963a557fc501acba7ebc5724e2410))
- **odyssey-react-mui:** apply ODS Icons to MuiAlert ([4260b7a](https://github.com/okta/odyssey/commit/4260b7aeccf0534707687dfc3c8c5f94dbb20901))
- **odyssey-react-mui:** enable palette theming for components ([f6d4979](https://github.com/okta/odyssey/commit/f6d4979b1b48b0903c677149185d233fb0a62e6b))
- **odyssey-react-mui:** enable spacing theming for components ([ee3aed5](https://github.com/okta/odyssey/commit/ee3aed58a3632a557109365a503512cb29b50746))
- **odyssey-react-mui:** export ScopedCssBaseline for use ([5a98aaa](https://github.com/okta/odyssey/commit/5a98aaacf4142f84b2e03dc13b03d4435790e014))
- **odyssey-react-mui:** implement translation system via OdysseyTranslationProvider ([3c3fe2d](https://github.com/okta/odyssey/commit/3c3fe2dba78b21a8bc859ba33b5cd15e03c0c590))
- **odyssey-react-mui:** import Labs types, add styling for TabPanel ([992bf14](https://github.com/okta/odyssey/commit/992bf1475fa34e5b93547738f76e7dda4d1a20bc))
- **odyssey-react-mui:** increase default icon size to 16px; add ui type variant ([6577c33](https://github.com/okta/odyssey/commit/6577c331c29a5bfc53b41ebd269cf69366e2825c))
- **odyssey-react-mui:** make rem-base themeable, add element styles to ScopedCssBaseline ([ebafd5c](https://github.com/okta/odyssey/commit/ebafd5cb13afae7c8bf365782264c248b8345960))
- **odyssey-react-mui:** renamed prop to hasShowPassword and changed default to true ([6c3b8d2](https://github.com/okta/odyssey/commit/6c3b8d2d8486afbee6869a12c5320f2ea152dc5a))
- **odyssey-react-mui:** set defaultProps for SvgIcon ([52b2e7d](https://github.com/okta/odyssey/commit/52b2e7d15f16f899523e396b53fcfcb7056a958b))
- **odyssey-react-mui:** set theme.palette.action.disabled ([b3ce58a](https://github.com/okta/odyssey/commit/b3ce58a60fb5df7be895d54bc45b81fb5da4f719))
- **odyssey-react-mui:** storybook updates with MUI theme changes in development ([2563a95](https://github.com/okta/odyssey/commit/2563a95a4b10e0c1ab80050aff3bbb018500cbc7))
- **odyssey-react-mui:** theme Select and refactor InputBase styles to support Select ([0538fb1](https://github.com/okta/odyssey/commit/0538fb1f77f79f2fca1635001163c11d6dfbd7f7))
- **odyssey-react-mui:** themes spacing for Form layout and Typography ([263d248](https://github.com/okta/odyssey/commit/263d2482643e600041edaa34073b164eb1cf8873))
- **odyssey-react-mui:** update palette.text.disabled ([c9cb834](https://github.com/okta/odyssey/commit/c9cb8344a707f788c47819a008c8dcb32937fbda))
- **odyssey-react-mui:** update to MUI 5.10.5 ([6908971](https://github.com/okta/odyssey/commit/69089713a795cef0aaa2b3eb2bfea61379e9edd0))
- **odyssey-react-mui:** utilize color tokens for Palette, add lighter ([639549c](https://github.com/okta/odyssey/commit/639549c92f0b2644d347004f4ec801684cba13bf))
- **odyssey-react-mui:** wrap and export Infobox ([4b0f283](https://github.com/okta/odyssey/commit/4b0f283e47fa553c2d72e3b85ee76102aa327709))
- **odyssey-react-mui:** wrap and export Status component ([55ac9c9](https://github.com/okta/odyssey/commit/55ac9c9e9b204e4262c8a7a39b60b48627baae30))
- **odyssey-react-mui:** wrapped typography component with context ([#2013](https://github.com/okta/odyssey/issues/2013)) ([4ae50de](https://github.com/okta/odyssey/commit/4ae50debc051299774847804509aa1dae0dad831))
- **odyssey-react-theme:** add new react-theme package ([d2197f2](https://github.com/okta/odyssey/commit/d2197f20b820d31613482653cb2f83821560fd96))
- **odyssey-react-theme:** useTheme hook ([fce5848](https://github.com/okta/odyssey/commit/fce584841b43c3c9dac796f64b240e9085cc7a42))
- **odyssey-react:** add :focus state to Link ([28cf97f](https://github.com/okta/odyssey/commit/28cf97f01cf9725b8279e82cff0e4df48781b6a2))
- **odyssey-react:** add :hover to Link, Monochrome ([48f8d3b](https://github.com/okta/odyssey/commit/48f8d3bfb8c9d3f4a81ac0e3ed57b9fc5f747a74))
- **odyssey-react:** add arrow and caret ui indicators ([bb64905](https://github.com/okta/odyssey/commit/bb64905f4c01f74580c9a0f5c9c526748ff74dd8))
- **odyssey-react:** add banner component ([#1002](https://github.com/okta/odyssey/issues/1002)) ([ea855b2](https://github.com/okta/odyssey/commit/ea855b2990937e9306b3b7f3f5c1c88a4684d332))
- **odyssey-react:** add base styles and theme variables to TextInput ([3216e72](https://github.com/okta/odyssey/commit/3216e7286dd3c42ebe693267669915158f2b120c))
- **odyssey-react:** add baseline text component, with complete styles and wip semantic elements ([31480d7](https://github.com/okta/odyssey/commit/31480d727451ca3ac140136356fb10ac3f511000))
- **odyssey-react:** add Box as Button root ([c0971de](https://github.com/okta/odyssey/commit/c0971de468c15605efb1dde68c79ccb73a558c91))
- **odyssey-react:** add Box as root of Banner ([3321802](https://github.com/okta/odyssey/commit/33218020597000e28580e82d02062c9978fec911))
- **odyssey-react:** add Box as root of Checkbox ([ce14011](https://github.com/okta/odyssey/commit/ce14011fc1f3cef7b878d95fe91c486e5ded83e5))
- **odyssey-react:** add Box as root of FieldGroup ([e325f50](https://github.com/okta/odyssey/commit/e325f505f434d31512425fc345656d985a054999))
- **odyssey-react:** add Box as root of Link ([35d74f9](https://github.com/okta/odyssey/commit/35d74f9428bb13822622caec4fbec110da2c3ed1))
- **odyssey-react:** add Box component with minimal api to support Sign-in Widget's action list ([a0bacca](https://github.com/okta/odyssey/commit/a0bacca5ee4ce2c0c857fb2af739e7d4fc6783e4))
- **odyssey-react:** add Box in Heading ([564d674](https://github.com/okta/odyssey/commit/564d674d5ab4c04340ee89c8c8f9d1e3684f6194))
- **odyssey-react:** add Box to Tag ([ab87e11](https://github.com/okta/odyssey/commit/ab87e11b294f76285a8975f9964fabcecbdebabf))
- **odyssey-react:** add Box to Modal and sub-components ([0b8f85a](https://github.com/okta/odyssey/commit/0b8f85a0d2eb653054b3646c98bd9ac352869b82))
- **odyssey-react:** add Box to Select option and optiongroup ([a48a5d4](https://github.com/okta/odyssey/commit/a48a5d4da32d1db539c3e0465c9df2c28acf6941))
- **odyssey-react:** add Box to Table ([f7aed53](https://github.com/okta/odyssey/commit/f7aed53048dc2964dfc99bc8319af04b690dd0d9))
- **odyssey-react:** add Box to Tabs components ([d4bfae9](https://github.com/okta/odyssey/commit/d4bfae9c94c4906d4b67f085cb808939f9014126))
- **odyssey-react:** add Box to Toast ([581a8eb](https://github.com/okta/odyssey/commit/581a8ebb29c62ddefaeb3767d7d7d77f7beedd92))
- **odyssey-react:** add Box to Tooltip ([f157469](https://github.com/okta/odyssey/commit/f157469f76c03f94bb28a84f5d8bd4be56aee196))
- **odyssey-react:** add Box wrapper to RadioButton ([31938c6](https://github.com/okta/odyssey/commit/31938c6379e47891be62363cd43a2d2d1dee383d))
- **odyssey-react:** add build script ([39d77ef](https://github.com/okta/odyssey/commit/39d77efa6605328a6312412b21100c3fd2371ed1))
- **odyssey-react:** add Checkbox component ([#988](https://github.com/okta/odyssey/issues/988)) ([b5cc123](https://github.com/okta/odyssey/commit/b5cc1236c291e83ffb316267effa6da5a2fca497))
- **odyssey-react:** add CircularLoadIndicator component ([f2a306a](https://github.com/okta/odyssey/commit/f2a306abf9250852e660fae17f95e0a7bb8e3e92))
- **odyssey-react:** add cx util ([a3a615d](https://github.com/okta/odyssey/commit/a3a615de3ca56de4a7e5d05032439b4f24ee2b45))
- **odyssey-react:** add documenting \_Icon class and update storybook ([6d7470b](https://github.com/okta/odyssey/commit/6d7470b7b6ce7a67ad467191759673b59e59a39d))
- **odyssey-react:** add FieldLabel component ([354e2d4](https://github.com/okta/odyssey/commit/354e2d4d51b97bf93557e6e2bddc02282c7e1a20))
- **odyssey-react:** add full Box component implementation ([35c47af](https://github.com/okta/odyssey/commit/35c47af5e7589a85e73399952856f64570ef3e11))
- **odyssey-react:** add Icon to external Link ([a6b068c](https://github.com/okta/odyssey/commit/a6b068c97b56ad9cae9f886d72b8d5dc95d5a403))
- **odyssey-react:** add Icon unit tests ([9b47442](https://github.com/okta/odyssey/commit/9b474427d0813771f05a794f7688ffc3b495d5e9))
- **odyssey-react:** add icons ([1fc0321](https://github.com/okta/odyssey/commit/1fc0321e757baa1b1405e99be56a8fe2366e3f54))
- **odyssey-react:** add infobox component ([#1000](https://github.com/okta/odyssey/issues/1000)) ([5e8cd59](https://github.com/okta/odyssey/commit/5e8cd59ac35a5e207afad46ab3415b82abd16e57))
- **odyssey-react:** add inherit to Box text prop values ([4ba9794](https://github.com/okta/odyssey/commit/4ba979443d387a68a27d98c4455d82c09afd41a3))
- **odyssey-react:** add List component ([077ca14](https://github.com/okta/odyssey/commit/077ca14ede0c2b1983ead0696dce77cda69bd03e))
- **odyssey-react:** add List component with styles and sub-components ([db681ec](https://github.com/okta/odyssey/commit/db681ecbc34d1e0fe875d59547ed9ee019a987a4))
- **odyssey-react:** add NativeSelect component ([c2f0cd2](https://github.com/okta/odyssey/commit/c2f0cd2854e5b6b3f7fde83e69fb9ae64041b797))
- **odyssey-react:** add omit and useOmit hook ([21f5841](https://github.com/okta/odyssey/commit/21f5841d9e2013c9fd5ba4b1387db0bc5c51f63d))
- **odyssey-react:** add optional label to TextArea ([ec3fc36](https://github.com/okta/odyssey/commit/ec3fc3616c54e0dd4a4e20eeb18cbd7c40f31cab))
- **odyssey-react:** add prefix and suffix text props to TextInput component ([da7b2d9](https://github.com/okta/odyssey/commit/da7b2d99e9a494600f4c1587f9763cb15cbc880b))
- **odyssey-react:** add Radio sass modules ([02a2768](https://github.com/okta/odyssey/commit/02a2768e749655ccaa1c641572089617e894fcd6))
- **odyssey-react:** add RadioButton component ([#986](https://github.com/okta/odyssey/issues/986)) ([ee2857a](https://github.com/okta/odyssey/commit/ee2857a6de0f8b6c1f7ffd1c8ae5eb7ec6b10406))
- **odyssey-react:** add reset styles to box, expose as prop ([ab539a8](https://github.com/okta/odyssey/commit/ab539a8f0bc1c9d82f60fbff32e8f9b7d794551f))
- **odyssey-react:** add resize prop to TextArea ([9e71ba0](https://github.com/okta/odyssey/commit/9e71ba0f42ad6bc43f886cccf4bead45e6ae1fd0))
- **odyssey-react:** add sass module for Title ([85e0f14](https://github.com/okta/odyssey/commit/85e0f14aeb269ee53a306630b30f33487a2866b0))
- **odyssey-react:** add Select component ([e109a4c](https://github.com/okta/odyssey/commit/e109a4c1515539c5856b21be794b52ec1c24b618))
- **odyssey-react:** add select scss module ([70b5d36](https://github.com/okta/odyssey/commit/70b5d36b49750405f48ff1051b0dd97adab3339f))
- **odyssey-react:** add status scss ([4917d7f](https://github.com/okta/odyssey/commit/4917d7f355176c129bef99a727fd7408045803c0))
- **odyssey-react:** add stories and additional style for Box to support Action List use case ([849f740](https://github.com/okta/odyssey/commit/849f7406b8c447008b4ae30e122b24c313b932d1))
- **odyssey-react:** add storybook a11y ([89123a8](https://github.com/okta/odyssey/commit/89123a837323442bbf1b81b10c72e7d2072e767c))
- **odyssey-react:** add support for className prop in Box ([117e0bb](https://github.com/okta/odyssey/commit/117e0bb32d9dde87fe22264006385c4c112f65b9))
- **odyssey-react:** add SvgIcon to exported components ([bbe1ff3](https://github.com/okta/odyssey/commit/bbe1ff36344bbc184838c3e7e9a57a8ed3a820e2))
- **odyssey-react:** add Table prototype component OKTA-399765 ([524e14c](https://github.com/okta/odyssey/commit/524e14c45d9871a759501813f231d2f5e154a436))
- **odyssey-react:** add Table sass module ([0832b7e](https://github.com/okta/odyssey/commit/0832b7ec7ce63fa2f0685a528a226aa0a425c2a9))
- **odyssey-react:** add Tag component ([71bbdc0](https://github.com/okta/odyssey/commit/71bbdc0a6fdfdd06ba7fa56576d3b729187c08df))
- **odyssey-react:** add text classes to Box withStyles ([264218f](https://github.com/okta/odyssey/commit/264218fe95fa2800147a17622934576850d208bb))
- **odyssey-react:** add Text component to Button to remove dependence on global styles ([16e7b3e](https://github.com/okta/odyssey/commit/16e7b3e5fd0008b3577ef9837b29b52131913b49))
- **odyssey-react:** add text styles to Box root ([a653b3d](https://github.com/okta/odyssey/commit/a653b3de2445c3a8ea5267d982558444e4179579))
- **odyssey-react:** add TextArea component ([9c5f467](https://github.com/okta/odyssey/commit/9c5f4672ffe506a8d755fef5bd182a71800bdff3))
- **odyssey-react:** add TextInput component ([439135f](https://github.com/okta/odyssey/commit/439135f272f9d25b169faf218c64e62b7d312e1f))
- **odyssey-react:** add theme variables to List ([2364006](https://github.com/okta/odyssey/commit/23640063aa9290d82234d7bf58fd9d4767259282))
- **odyssey-react:** add theme variables to RadioButton. Consistency pass for variable naming ([be14acc](https://github.com/okta/odyssey/commit/be14acc88bc4f794bedbc643d52844e5377386ee))
- **odyssey-react:** add themeing variables to Checkbox ([fbf79e5](https://github.com/okta/odyssey/commit/fbf79e5e158efb88b4c62b4776459caf147f8952))
- **odyssey-react:** add themeing variables to Toast ([752d1ea](https://github.com/okta/odyssey/commit/752d1ea25dc0d3c8fa4b1e13ab26736546268ea8))
- **odyssey-react:** add ThemeProvider ([41a5516](https://github.com/okta/odyssey/commit/41a5516e19dcd06cb004b3c0ba6a09845a717551))
- **odyssey-react:** add theming to CircularLoadIndicator ([d58604f](https://github.com/okta/odyssey/commit/d58604f81f3a5d4c571ed0c815120d6325e16306))
- **odyssey-react:** add theming to Table ([e059ac3](https://github.com/okta/odyssey/commit/e059ac30dc816dd808a4ea4fa7a3d2cd7a44a0b4))
- **odyssey-react:** add theming to Tooltip ([2ec9e86](https://github.com/okta/odyssey/commit/2ec9e8636c30218e8d0c6ce90a7ffe38dccb5c1d))
- **odyssey-react:** add Title component ([#991](https://github.com/okta/odyssey/issues/991)) ([74b89df](https://github.com/okta/odyssey/commit/74b89dfc6fe6807d208bf61c46c7e9a21c031cb1))
- **odyssey-react:** add toast ([#1040](https://github.com/okta/odyssey/issues/1040)) ([2594852](https://github.com/okta/odyssey/commit/259485231b7e0636ab082a6b4524548015117d02)), closes [#1051](https://github.com/okta/odyssey/issues/1051)
- **odyssey-react:** add Tooltip component ([6e8ec9c](https://github.com/okta/odyssey/commit/6e8ec9c4b61ce1dd59b342d6b2fee11a70101103))
- **odyssey-react:** add ui indicators to icons ([3584dcf](https://github.com/okta/odyssey/commit/3584dcf04b1f38909bc5cbcfc7c53560fd8cf00d))
- **odyssey-react:** add useOid hook ([84b983e](https://github.com/okta/odyssey/commit/84b983ea203eb3f62ca248ca79dc2b05afb127ef))
- **odyssey-react:** add utils dir and oid ([b4fd186](https://github.com/okta/odyssey/commit/b4fd18623f0d0d350891eecd1c7ab5e412673784))
- **odyssey-react:** add withStyles HOC util ([de1e78d](https://github.com/okta/odyssey/commit/de1e78d868c68144f25f9951048820ab049bc862))
- **odyssey-react:** add withStyles to Status ([6824f77](https://github.com/okta/odyssey/commit/6824f77c3600c4429da747cfaf4a6713e31c5a9a))
- **odyssey-react:** add withStyles to Tab, refactor implementaion to align with other components ([7998346](https://github.com/okta/odyssey/commit/79983461901c4c2677242e9285943cbf448ab38d))
- **odyssey-react:** add withStyles to Table and related components ([416e526](https://github.com/okta/odyssey/commit/416e5262e7c828d9844b99a669a0fcb96518c294))
- **odyssey-react:** add WithTheme HOC ([325155e](https://github.com/okta/odyssey/commit/325155ef9c1af0e2de1f809d88381a8c87b48f45))
- **odyssey-react:** add withTheme to Infobox ([015256d](https://github.com/okta/odyssey/commit/015256d218867ba8cff20b9f22ca6cad4c7bdc8e))
- **odyssey-react:** add witStyles to Icon ([8dbf34c](https://github.com/okta/odyssey/commit/8dbf34c44f6ac59b95a614af88220f3c7d5a9daa))
- **odyssey-react:** additional theme vars in Checkbox ([27cafca](https://github.com/okta/odyssey/commit/27cafcaf9bddd4d4af64cba7aca6db9715bcf86d))
- **odyssey-react:** additional theme vars in Checkbox ([54e3f38](https://github.com/okta/odyssey/commit/54e3f38faeda856278e37139632b398a98e06343))
- **odyssey-react:** adds em/strong as available tags ([#1064](https://github.com/okta/odyssey/issues/1064)) ([0f3dc2a](https://github.com/okta/odyssey/commit/0f3dc2a5c6fc9f53501f7ecdc596c7c36f0ed6cf))
- **odyssey-react:** adds link component ([#989](https://github.com/okta/odyssey/issues/989)) ([600e0c0](https://github.com/okta/odyssey/commit/600e0c050283df10ef0087e7a26e94b7d11c1694))
- **odyssey-react:** adds Modal component ([#998](https://github.com/okta/odyssey/issues/998)) ([fddd231](https://github.com/okta/odyssey/commit/fddd231e5124431fecf96bec0d985106a7a224b9))
- **odyssey-react:** Adds odyssey-react package with typescript, button component, storybook ([#942](https://github.com/okta/odyssey/issues/942)) ([3ad23cf](https://github.com/okta/odyssey/commit/3ad23cfa6dc953c5ef750e5782f8c29142ff6f66))
- **odyssey-react:** adds Status component ([f5a87f6](https://github.com/okta/odyssey/commit/f5a87f6f43e96b0fbf4f327971fe8f4bef4d1f75))
- **odyssey-react:** adds tab component ([#1006](https://github.com/okta/odyssey/issues/1006)) ([01c4288](https://github.com/okta/odyssey/commit/01c42888c8e84c2c306dd7ee5b520008398eaf42))
- **odyssey-react:** align theme variables between components ([97ee069](https://github.com/okta/odyssey/commit/97ee069cd6d0780ad01a1f75ce79aaaed1d50865))
- **odyssey-react:** align types related to Box ([0c4d4d9](https://github.com/okta/odyssey/commit/0c4d4d97617c9d8d0a5ac1a5a54d3518461f39e4))
- **odyssey-react:** allow Button to control font-family ([8eb6d05](https://github.com/okta/odyssey/commit/8eb6d057a55ae67d6cebc8ac7ab21539b8d52ad5))
- **odyssey-react:** allow default text properties to be overriden in Box ([da68956](https://github.com/okta/odyssey/commit/da68956c9613a5c4610d5b9082f54d7f300580c3))
- **odyssey-react:** allow font-style to be set by Link with Box ([0cfe6d0](https://github.com/okta/odyssey/commit/0cfe6d0068e17434b8b483a73d97253e8d95e9cb))
- **odyssey-react:** allow storybook to consume scss module ([170e721](https://github.com/okta/odyssey/commit/170e7218dd28c5b2dc3705cc318fe8970a0acee3))
- **odyssey-react:** build source watch mode ([857dd31](https://github.com/okta/odyssey/commit/857dd31e50ad9c4f48741c7c9e3313fe098c56e1))
- **odyssey-react:** build sourcemaps ([925a27e](https://github.com/okta/odyssey/commit/925a27e21bb10e6d5f1e8a4ee1a800d22636ee50))
- **odyssey-react:** clean up Table and sub component className generation ([2098c04](https://github.com/okta/odyssey/commit/2098c04797bb7df44a7cb360ae5947bbcf3774d3))
- **odyssey-react:** cleanup Box api docs and css rules ([014b867](https://github.com/okta/odyssey/commit/014b8672da898985f8f31bfc04fe2343c2ea8a15))
- **odyssey-react:** closeMessage API for Modal ([bfeb9c0](https://github.com/okta/odyssey/commit/bfeb9c03cbdc287e573faea2b635eb85d34dae26))
- **odyssey-react:** consistent margin and padding theme varible names in Checkbox ([899789f](https://github.com/okta/odyssey/commit/899789fbbeeabecdc129c8e4c353d6250eca4e02))
- **odyssey-react:** convert Status to tokens ([be5b1f2](https://github.com/okta/odyssey/commit/be5b1f20a95f96ae1b343c029146e4032ff0c4cf))
- **odyssey-react:** correct order of stylesheets withStyles in Box ([4a627e7](https://github.com/okta/odyssey/commit/4a627e71d07df9bd8b3aea56bcbece04d02ae249))
- **odyssey-react:** enable identityObjectProxy for test ([a907b00](https://github.com/okta/odyssey/commit/a907b0064ab2608c206558c03bcf935916c0f171))
- **odyssey-react:** enable theming for Link ([81a7b1b](https://github.com/okta/odyssey/commit/81a7b1b4271f151f2469f9eb7fae0e228c2edb70))
- **odyssey-react:** eternalize string case conversion utils, remove duplicate root Text styles ([75178c1](https://github.com/okta/odyssey/commit/75178c199bc42f2fb4c8ab00085c971dcdc0a35b))
- **odyssey-react:** exclude lineHeight from Table Box wrapper ([e2588a1](https://github.com/okta/odyssey/commit/e2588a1e2f85ec4c2a9612a707b3530ec64bfb9f))
- **odyssey-react:** export ScreenReaderText props type ([e30f8c1](https://github.com/okta/odyssey/commit/e30f8c187cd35b9140b6372d78cbef416410bff3))
- **odyssey-react:** fix Banner props TS docgen ([1a53251](https://github.com/okta/odyssey/commit/1a53251102003b98e1ed29fa692da06fea38d2ec))
- **odyssey-react:** fix Button props TS docgen ([ff9411e](https://github.com/okta/odyssey/commit/ff9411ecd8ed861337dc90e979c9b51581f06d9f))
- **odyssey-react:** fix TS error in Box story ([a86e98f](https://github.com/okta/odyssey/commit/a86e98fea656a6c7d0cdeeea45aee0e5b8c8c3d0))
- **odyssey-react:** heading withTheme ([d8cbae5](https://github.com/okta/odyssey/commit/d8cbae50a3d1f82ee998ab072a0916272b9fa4ad))
- **odyssey-react:** improve Icon types ([08c9e1b](https://github.com/okta/odyssey/commit/08c9e1b7b0bc1f38be93530198ea5626071cbebe))
- **odyssey-react:** improve Infobox types ([645114e](https://github.com/okta/odyssey/commit/645114e61b398f4130ba00d963024fa4dad59960))
- **odyssey-react:** improve Title type annotations ([58bf9c9](https://github.com/okta/odyssey/commit/58bf9c9994df0d8c1041c59dcbfb5faec3f5a4b2))
- **odyssey-react:** improve withStyles types ([f69a80d](https://github.com/okta/odyssey/commit/f69a80df607ab1c73c4ba457b8db95ad67ccdba2))
- **odyssey-react:** include deprecated global css as part of publish ([840df3e](https://github.com/okta/odyssey/commit/840df3ebe0125bfea847232ed4f0a2c92f9c2e3b))
- **odyssey-react:** initial theme setup for TextInput ([1e0ac34](https://github.com/okta/odyssey/commit/1e0ac3441f38f9eaf724ea7cdb3e8f6340ba7b3c))
- **odyssey-react:** keyframe pattern rule ([f4ea7f1](https://github.com/okta/odyssey/commit/f4ea7f134989b2ec8677289946e54d3c49fd2a2b))
- **odyssey-react:** list uses forward ref, added tests ([62a2091](https://github.com/okta/odyssey/commit/62a2091ede210d0c4821e8e72961e5ad5f3d67c1))
- **odyssey-react:** make Tabs keyboard navigatable ([#1059](https://github.com/okta/odyssey/issues/1059)) ([8cde2ab](https://github.com/okta/odyssey/commit/8cde2ab6807d4de80814062b1a38c74443603361))
- **odyssey-react:** make Toast IE11-friendly, update styles ([d4d98d6](https://github.com/okta/odyssey/commit/d4d98d6c2d214f67acd9276d8a893023ca855fdb))
- **odyssey-react:** omit fontSize from Heading's Box root ([916011f](https://github.com/okta/odyssey/commit/916011fd270319951c60efc04097fe4723bb2164))
- **odyssey-react:** omit lineHeight from Heading's Box root ([7f16d75](https://github.com/okta/odyssey/commit/7f16d7523354c78829da05d3244e9cbbea02b9a1))
- **odyssey-react:** only style unclassed HTML 5 elements under box ([759681a](https://github.com/okta/odyssey/commit/759681a1eba836a8de2160c07e6b9d2724408ecd))
- **odyssey-react:** refactor CircularLoadIndicator to use Box ([d0d4666](https://github.com/okta/odyssey/commit/d0d46666a3ed7ac02d2fcbad91ab1e358ace1f9d))
- **odyssey-react:** refactor Infobox to use Box ([1508d2e](https://github.com/okta/odyssey/commit/1508d2e17fca6fc684e5c5b7a5537e53bbc48988))
- **odyssey-react:** remove defaults for Box margin and padding ([df07d90](https://github.com/okta/odyssey/commit/df07d9025a28b8d770a5d615ace1ffe3662c8b02))
- **odyssey-react:** remove indicators from css and add in as jsx elements ([95651e2](https://github.com/okta/odyssey/commit/95651e24ba108211a56118354ebdfc343bba65df))
- **odyssey-react:** remove lineheight from TableSortButton Box wrapper ([8262093](https://github.com/okta/odyssey/commit/8262093e1307ef7772753d443e20ecbbb2d376a6))
- **odyssey-react:** remove Text styles form Box ([505c7a4](https://github.com/okta/odyssey/commit/505c7a44cc83763292258a9ad03cd89092b11885))
- **odyssey-react:** remove unused style declaration and add missing variables to TextInput ([2d72b10](https://github.com/okta/odyssey/commit/2d72b10839741514f2244747711882d3348bf067))
- **odyssey-react:** remove use of ReactDOMServer in Select ([6f484a4](https://github.com/okta/odyssey/commit/6f484a4bbcdbf658467cd38755711b6de7d973f6))
- **odyssey-react:** rename theme properties in List ([e9bb90c](https://github.com/okta/odyssey/commit/e9bb90c97ae77c76ba6cb90557392ce4b686097b))
- **odyssey-react:** replace icon placeholders with Icon components ([d612681](https://github.com/okta/odyssey/commit/d6126814623d972b343bc523c5e5a5f00c3dd848))
- **odyssey-react:** restore native ui functions for TextInput, Search ([fff58c1](https://github.com/okta/odyssey/commit/fff58c12cc171c4f05886179d603622224fe013d))
- **odyssey-react:** set overrides for Tooltip font styles ([575112c](https://github.com/okta/odyssey/commit/575112c5ba5f5737a9693ed344d1b03d1de5dcfe))
- **odyssey-react:** spread omitted rest props for TextInput ([e86aaaf](https://github.com/okta/odyssey/commit/e86aaaf46cbe3e97e7856aabc60fe4ae24a8c94b))
- **odyssey-react:** spread omitted rest props through for Modal ([aeed8f0](https://github.com/okta/odyssey/commit/aeed8f0d8c33f28cc652b023a8b8798df6678b9a))
- **odyssey-react:** ssr constructor withStyles ([2f8c7d2](https://github.com/okta/odyssey/commit/2f8c7d29b6a4465f31c0a0814235ce335a6654cf))
- **odyssey-react:** tests for icon prop in Button and Link ([df57ed3](https://github.com/okta/odyssey/commit/df57ed31be686bd8d1542b70b01d426e91d2b31a))
- **odyssey-react:** Text component refactor in Banner ([#1160](https://github.com/okta/odyssey/issues/1160)) ([8795f01](https://github.com/okta/odyssey/commit/8795f0172e34fd1ebdf86f3f854ef8539a7ada70))
- **odyssey-react:** trim Box css reset ([7daac55](https://github.com/okta/odyssey/commit/7daac55a1ada44c8897d510c073b2cd91cd53d6c))
- **odyssey-react:** unset default text properties in Box using false value for props ([d0ba167](https://github.com/okta/odyssey/commit/d0ba167b94f7b64468c617400f89bf6b98181c0f))
- **odyssey-react:** update Banner styles and make Banner IE11-friendly ([f470462](https://github.com/okta/odyssey/commit/f47046243a59bd9961de0c7df37345320f546c06))
- **odyssey-react:** update Banner to use scss module ([#1023](https://github.com/okta/odyssey/issues/1023)) ([62ac865](https://github.com/okta/odyssey/commit/62ac8653fa76cdcbccbfbcda0e607f607da7750d))
- **odyssey-react:** update Box docs to match implementation ([fd09115](https://github.com/okta/odyssey/commit/fd091150da7a687043f5bcfd3e436e48fa7e1f6e))
- **odyssey-react:** update Button size styles ([251fdab](https://github.com/okta/odyssey/commit/251fdab88e624ea5c7ed50e521ce9a13d417b783))
- **odyssey-react:** update Button with Text to overcome regressions ([235863b](https://github.com/okta/odyssey/commit/235863b3dcfc5111fdda147e5cb3070bad3f830e))
- **odyssey-react:** update Checkbox to use scss module ([d7ac8fd](https://github.com/okta/odyssey/commit/d7ac8fd42243fc626b45ad916b5a175c3dd3c3d6))
- **odyssey-react:** update focus styles to be a11y-friendly ([a9dc7c4](https://github.com/okta/odyssey/commit/a9dc7c41773fddb86ccb37f17f2e93bf6960cb0e))
- **odyssey-react:** update icons with new designs, update components with icons ([a5430b9](https://github.com/okta/odyssey/commit/a5430b9c9d6921f629884c1a99a081a37e161b7a))
- **odyssey-react:** update indicator size in TextInput ([254398d](https://github.com/okta/odyssey/commit/254398d53255a6db26ce985247ace77de494bcea))
- **odyssey-react:** update Infobox style+component to match new UI ([40b77d3](https://github.com/okta/odyssey/commit/40b77d3668c510c08570b5118dc9203c9a825ca8))
- **odyssey-react:** update Infobox to use scss module ([#1017](https://github.com/okta/odyssey/issues/1017)) ([85c9f44](https://github.com/okta/odyssey/commit/85c9f4415820b969a1a043e7b1a3f5ef9e2b7a23))
- **odyssey-react:** update Link to use scss module ([#1019](https://github.com/okta/odyssey/issues/1019)) ([7b3f089](https://github.com/okta/odyssey/commit/7b3f08936ab0a905c1df3bdcfa3a680179a8f116))
- **odyssey-react:** update max width variable ([f4d039b](https://github.com/okta/odyssey/commit/f4d039bc0c66ae69ef2ea7fda65061f6ad16162f))
- **odyssey-react:** update Modal display, add tokens for Padding ([670cb50](https://github.com/okta/odyssey/commit/670cb50ac458d054b636a133e9f69096c3d22d42))
- **odyssey-react:** update Modal to use scss module ([#1027](https://github.com/okta/odyssey/issues/1027)) ([6c30bc2](https://github.com/okta/odyssey/commit/6c30bc26e8027fb0c772442b9f5cc0e02777f0dc))
- **odyssey-react:** update overflow story for Box ([6fc2261](https://github.com/okta/odyssey/commit/6fc226183ccef7a2b3916c59ab092d5bdcddf9a9))
- **odyssey-react:** update prop types ([6a8fbd2](https://github.com/okta/odyssey/commit/6a8fbd2fb9cc24236f0f406daf94abe871732df7))
- **odyssey-react:** update Select/NativeSelect padding ([2a68c70](https://github.com/okta/odyssey/commit/2a68c70642d0a12d128d04b2049829e35fd0b25f))
- **odyssey-react:** update spacing css for RadioButton ([4b7834d](https://github.com/okta/odyssey/commit/4b7834d21c4bd6592e72fb9a86ac6d871d6353e4))
- **odyssey-react:** update Tabs to use scss module ([#1025](https://github.com/okta/odyssey/issues/1025)) ([50b6a7f](https://github.com/okta/odyssey/commit/50b6a7f0234ddc8b1185f853187115567ad19bb7))
- **odyssey-react:** update Tag to use scss module ([d2e8877](https://github.com/okta/odyssey/commit/d2e8877ec3ae0a7b6b6134197a1762686d8b8d6e))
- **odyssey-react:** update Text api to simplify and align with standard css ([54b2538](https://github.com/okta/odyssey/commit/54b2538d03befd775c363df994404a44773b0051))
- **odyssey-react:** update text import ([d48393a](https://github.com/okta/odyssey/commit/d48393a0d23f7b8b4f073be138f32a8bcbf3b160))
- **odyssey-react:** update TextArea padding ([8b5ce78](https://github.com/okta/odyssey/commit/8b5ce78f788609070f1461e8663cdd5a076e2acb))
- **odyssey-react:** update TextArea to use scss module ([8cb4d6c](https://github.com/okta/odyssey/commit/8cb4d6cc5c77d06a79d0d7e0a36de4e97a6ee955))
- **odyssey-react:** update TextInput padding, add AffixPaddingInline ([fb33562](https://github.com/okta/odyssey/commit/fb33562a50167470b983c67bcc0f6e21a72c10a1))
- **odyssey-react:** update TextInput to use scss module ([953d5df](https://github.com/okta/odyssey/commit/953d5df6e62d3bfa02b169abc32e0d5b9cb95303))
- **odyssey-react:** update to correct FontSize theme variable name in Checkbox ([a09cb4c](https://github.com/okta/odyssey/commit/a09cb4c0df4c31b2d4d3770de22ff1f093d0c012))
- **odyssey-react:** update variable naming ([bbea0f5](https://github.com/okta/odyssey/commit/bbea0f5776337944ae7a5abdedcc566ab72279f2))
- **odyssey-react:** update withStyles to support statics ([aa4b1a1](https://github.com/okta/odyssey/commit/aa4b1a1ac6a828952b3b50e609235de7f689b646))
- **odyssey-react:** updated Box to use polymorphic `as` prop ([32a3cf2](https://github.com/okta/odyssey/commit/32a3cf262f38ecc933828d7d4b7bc1899fd1a73e))
- **odyssey-react:** use ComponentProps type for Title ([9a35034](https://github.com/okta/odyssey/commit/9a35034280cb1be3b9feff2135bc67f84152cfc9))
- **odyssey-react:** use ComponentProps type Tooltip ([3abd06e](https://github.com/okta/odyssey/commit/3abd06e325d349a530fcf22b82113395c05d6df7))
- **odyssey-react:** use rest and omit props for Button ([5345e0f](https://github.com/okta/odyssey/commit/5345e0f903cf7f821e973f9830922fb7f3a1ead8))
- **odyssey-react:** use root class name from styles object in RadioButton ([de032a0](https://github.com/okta/odyssey/commit/de032a0d3ec30821b29c3d11957fa82cdd2b40d4))
- **odyssey-react:** use Text component in Field ([c0b5735](https://github.com/okta/odyssey/commit/c0b57353c8b8f1372ab1060e71cc15cb97fa516b))
- **odyssey-react:** utilize :focus-visible for less intrusive ux ([87cd7ca](https://github.com/okta/odyssey/commit/87cd7ca0982b2b34fb32273879e18254a66320f0))
- **odyssey-react:** utilize Space tokens in Status ([e8f052e](https://github.com/okta/odyssey/commit/e8f052e52e0afe85a92438082556af944e9074dc))
- **odyssey-react:** withStyles for Checkbox ([28da878](https://github.com/okta/odyssey/commit/28da8780723a47757242190ddac0cdc9ffb1b472))
- **odyssey-react:** withStyles Link ([2a3559d](https://github.com/okta/odyssey/commit/2a3559d445f6835959447c4aeb14c681bd31c9dc))
- **odyssey-react:** withStyles List ([a433440](https://github.com/okta/odyssey/commit/a433440ca1586eaf4d24526fb170c9924ce57356))
- **odyssey-react:** withStyles Modal ([f456c50](https://github.com/okta/odyssey/commit/f456c50d938dd5950e8520e44037976e417c8e4b))
- **odyssey-react:** withStyles ScreenReaderText ([70f45f7](https://github.com/okta/odyssey/commit/70f45f7075607e325f21f9025a1b7386337f2ffb))
- **odyssey-react:** withStyles Tag ([2b7ce09](https://github.com/okta/odyssey/commit/2b7ce097068fc297002fc6eeac258e886d9c3038))
- **odyssey-react:** withStyles Title ([82b660f](https://github.com/okta/odyssey/commit/82b660fd610415ffdf4b8cfd7afb5d5529dd2454))
- **odyssey-react:** withStyles Toast ([d008c08](https://github.com/okta/odyssey/commit/d008c08d53b035f45f0cd1357ee132edafa71a08))
- **odyssey-react:** withStyles Tooltip ([fddb2fa](https://github.com/okta/odyssey/commit/fddb2fa34a6c6d845be6b3a954b0635f1c4568be))
- **odyssey-react:** withTheme for Banner ([e56d09e](https://github.com/okta/odyssey/commit/e56d09ef3dd14e501e90df7e778819fb63b3430e))
- **odyssey-react:** withTheme for Box ([6916b7a](https://github.com/okta/odyssey/commit/6916b7abb73ef3e3501ba30e649168c2ac24eb35))
- **odyssey-react:** withTheme for Button ([fe466a7](https://github.com/okta/odyssey/commit/fe466a7099c201704de1452052e02e61f65dadf0))
- **odyssey-react:** withTheme for Field ([a6b9cfa](https://github.com/okta/odyssey/commit/a6b9cfa32bcc4ae6ea4925fc44d454a79b9de3a8))
- **odyssey-react:** withTheme for Form ([fa77ce3](https://github.com/okta/odyssey/commit/fa77ce3b74f01d690f67e47f11382a26cb014dbc))
- **odyssey-react:** withTheme for Modal ([75ad6f2](https://github.com/okta/odyssey/commit/75ad6f258c757ea6ea62a12c3ec658f04d68f505))
- **odyssey-react:** withTheme for ScreenReaderText ([b21e4f3](https://github.com/okta/odyssey/commit/b21e4f3cdbbd803dd919605eb196862c79ce321d))
- **odyssey-react:** withTheme for Select ([95008bf](https://github.com/okta/odyssey/commit/95008bf45569a1e515ab6dfc3f6c365e957ea332))
- **odyssey-react:** withTheme for SvgIcon ([a1d66d3](https://github.com/okta/odyssey/commit/a1d66d3231f6b9412d675cc28dd0b74cce69b790))
- **odyssey-react:** withTheme for Tabs ([b037e68](https://github.com/okta/odyssey/commit/b037e687b106c360e409fa2358b4b6d08ba6fc15))
- **odyssey-react:** withTheme for tag ([970ccdd](https://github.com/okta/odyssey/commit/970ccddcd83275c8aeef4dd501304fa7bb8ee66b))
- **odyssey-react:** withTheme for Text ([83ddd3f](https://github.com/okta/odyssey/commit/83ddd3f534156e545d8e37725d88c0e778361d2f))
- **odyssey-react:** withTheme for TextArea ([1a52082](https://github.com/okta/odyssey/commit/1a52082f5498b8a7de43b30207037956ed7d0a16))
- **odyssey-storybook:** add autogenerated theme tokens tables and component theme table ([705057b](https://github.com/okta/odyssey/commit/705057b340d12507658d3713163ec32d6580cc12))
- **odyssey-storybook:** add build to prepublishOnly ([0ebf5a6](https://github.com/okta/odyssey/commit/0ebf5a616105bed0869f0da07d4e3737eff72e2b))
- **odyssey-storybook:** add Icon to withStyles compilation ([0e92549](https://github.com/okta/odyssey/commit/0e92549a80e72164fa942496506955204255a64c))
- **odyssey-storybook:** add NativeSelect ([5ba420a](https://github.com/okta/odyssey/commit/5ba420abb9a9347408fccd1a7f42310014742c66))
- **odyssey-storybook:** add odyssey-storybook private package ([0b347ee](https://github.com/okta/odyssey/commit/0b347eeee32eac6b2a5daaa2ee87fff9ff2adda4))
- **odyssey-storybook:** add Page Background inverse color option to storybook ([#1162](https://github.com/okta/odyssey/issues/1162)) ([b5cd642](https://github.com/okta/odyssey/commit/b5cd642386004ba8e3f3b5c0ae1abb38a0f782e8))
- **odyssey-storybook:** add stories to document Box ([eb4bf3d](https://github.com/okta/odyssey/commit/eb4bf3d8ce57ff2755bcc0499ef2e115a6eb96fe))
- **odyssey-storybook:** add styles for Do and Don't examples ([e65463f](https://github.com/okta/odyssey/commit/e65463f4b3f96416abbd7f20a027d608f5da594c))
- **odyssey-storybook:** add theme variable tables to all component doc pages ([b6a8a1f](https://github.com/okta/odyssey/commit/b6a8a1f62b8b19fbab185141e94f2e1441c1ac79))
- **odyssey-storybook:** add user-group icon example ([3715357](https://github.com/okta/odyssey/commit/3715357edfba73ed92bff2525df007ad9f6ba93b))
- **odyssey-storybook:** enable hiding stories from sidebar ([1a1b5c5](https://github.com/okta/odyssey/commit/1a1b5c5e0f9b8a8057b68519e3aa25ea844b702a))
- **odyssey-storybook:** force 14px font-size on preview html ([9eb4fdc](https://github.com/okta/odyssey/commit/9eb4fdc2b1cf2fabe379ce7154303bfae33328de))
- **odyssey-storybook:** move component location and update props based on feedback ([3edfdbe](https://github.com/okta/odyssey/commit/3edfdbe8c0857172ef41e3dfabeb587beca940b2))
- **odyssey-storybook:** react docgen for Banner ([31b2318](https://github.com/okta/odyssey/commit/31b23181d2accd1d202df433305941ca15e90054))
- **odyssey-storybook:** react docgen for Button ([620f6ad](https://github.com/okta/odyssey/commit/620f6adab17e65e7c359497143e5d791bd293f6c))
- **odyssey-storybook:** react docgen for Checkbox ([7dc46f2](https://github.com/okta/odyssey/commit/7dc46f287fb78c4c81a0b4db536e0425089be54b))
- **odyssey-storybook:** react docgen for CircularLoadIndicator ([95c3c6f](https://github.com/okta/odyssey/commit/95c3c6fb3856a88f95551344850ba5c6a1632002))
- **odyssey-storybook:** react docgen for Field ([103cd66](https://github.com/okta/odyssey/commit/103cd66ec88d920c8a4baa4f6ed010cfa2840ba2))
- **odyssey-storybook:** react docgen for FieldGroup ([82602d6](https://github.com/okta/odyssey/commit/82602d69eb1d57dc36a931e20c28da7c7b62cbb6))
- **odyssey-storybook:** react docgen for Form ([07ffc41](https://github.com/okta/odyssey/commit/07ffc41f2d5dd35d1b1c3ae82a90c89f8a70f0bb))
- **odyssey-storybook:** react docgen for Heading ([93e2d6a](https://github.com/okta/odyssey/commit/93e2d6ab790c5558d4409ce161cd4d778ffe9d41))
- **odyssey-storybook:** react docgen for Icon ([0817bdf](https://github.com/okta/odyssey/commit/0817bdf392205765fe9e87e00f56132e69c4aae9))
- **odyssey-storybook:** react docgen for Infobox ([943c7a7](https://github.com/okta/odyssey/commit/943c7a7288eb6475afd7e9065cf3553cb3772ab8))
- **odyssey-storybook:** react docgen for Link ([ff3dfe3](https://github.com/okta/odyssey/commit/ff3dfe3519d9d9e623e49566cc8451a57b7e2e14))
- **odyssey-storybook:** react docgen for List ([0b51a5b](https://github.com/okta/odyssey/commit/0b51a5bcf240d76c8264cdf323ba58c8b1d2eadb))
- **odyssey-storybook:** react docgen for Modal ([a2fe97e](https://github.com/okta/odyssey/commit/a2fe97e8fa67d4cb3fd0583f076711d01dc54a4a))
- **odyssey-storybook:** react docgen for Radio ([cd152a6](https://github.com/okta/odyssey/commit/cd152a625ef3a18971a368ffade55645c8042353))
- **odyssey-storybook:** react docgen for ScreenReaderText ([ea0ec5b](https://github.com/okta/odyssey/commit/ea0ec5bb69f327f573b62c5a2524f94309cbef7a))
- **odyssey-storybook:** react docgen for Select ([568541a](https://github.com/okta/odyssey/commit/568541ac2a66ba03653f6b85ae50eb62237805ae))
- **odyssey-storybook:** react docgen for Status ([cfba4fc](https://github.com/okta/odyssey/commit/cfba4fcda014eb292540e4a3612c71839a8a4b5b))
- **odyssey-storybook:** react docgen for Table ([e39ee17](https://github.com/okta/odyssey/commit/e39ee1728ba5a355278318d99fe3dff02ba0ff9f))
- **odyssey-storybook:** react docgen for Tabs ([45bd1c8](https://github.com/okta/odyssey/commit/45bd1c82c7f48f5c1ff31c89ad23fac2b7ddb491))
- **odyssey-storybook:** react docgen for Tag ([9b53614](https://github.com/okta/odyssey/commit/9b53614d3d01e63c7d3252b201abfe467f62d5b8))
- **odyssey-storybook:** react docgen for TextArea ([53ffcd8](https://github.com/okta/odyssey/commit/53ffcd8aec43d49e8d50e746705bee0a9a13639f))
- **odyssey-storybook:** react docgen for TextInput ([8915fb2](https://github.com/okta/odyssey/commit/8915fb2d0337f359df781e62f55882b8d7978ba8))
- **odyssey-storybook:** react docgen for Toast ([1a50c5e](https://github.com/okta/odyssey/commit/1a50c5e13e4a451addefc20b771e7473280b96c1))
- **odyssey-storybook:** react docgen for Tooltip ([fe047aa](https://github.com/okta/odyssey/commit/fe047aa33d32ed557e3c09cea87e6c0a6503c991))
- **odyssey-storybook:** remove title prop, add isDismissible variant to Toast ([214d1ce](https://github.com/okta/odyssey/commit/214d1ce68f80daced611cc10e93a79caa9b0d8f8))
- **odyssey-storybook:** update Icon and Link stories with new icons ([67d9d3f](https://github.com/okta/odyssey/commit/67d9d3f482d600d321cc0475bce3615690bdf483))
- **odyssey-storybook:** update stories to use new Text api ([a269860](https://github.com/okta/odyssey/commit/a2698608b2857d402fbbea2194bc64e63ad87f80))
- **odyssey-storybook:** use withStyles in production storybook build ([6fe6619](https://github.com/okta/odyssey/commit/6fe6619c03e705da1b57594a8488a921a4a928fb))
- **odyssey-storybook:** withStyles for Checkbox ([d7670ea](https://github.com/okta/odyssey/commit/d7670ea48f8d654c6b3a2c7a66f5cb0ef5ea9b5a))
- **odyssey-storybook:** withStyles Infobox ([599bdb7](https://github.com/okta/odyssey/commit/599bdb756dd9b6855fb20525524ace8e220e356e))
- **odyssey-storybook:** withStyles Link ([2b5e735](https://github.com/okta/odyssey/commit/2b5e7354380386f66c022614d4053e583c6bb001))
- **odyssey-storybook:** withStyles List ([f88b6c8](https://github.com/okta/odyssey/commit/f88b6c80c0f7b1248c310e797240f6bdb09ea35d))
- **odyssey-storybook:** withStyles Modal ([4fa8a0b](https://github.com/okta/odyssey/commit/4fa8a0bb309d70ba9c844a65b419803f2f373021))
- **odyssey-storybook:** withStyles ScreenReaderText ([e3ca5ce](https://github.com/okta/odyssey/commit/e3ca5ce45528ba96ff9da45a8659979900f65b26))
- **odyssey-storybook:** withStyles Tag ([3d88cf7](https://github.com/okta/odyssey/commit/3d88cf770ccc497fdad422ce57201067932f7abe))
- **odyssey-storybook:** withStyles Title ([667df97](https://github.com/okta/odyssey/commit/667df97061446a56e8be34fa217bc9ab5d12547f))
- **odyssey-storybook:** withStyles Toast ([2cff414](https://github.com/okta/odyssey/commit/2cff414bbc5ad0f575daad0584da516837e6de10))
- **odyssey-storybook:** withStyles Tooltip ([0f358db](https://github.com/okta/odyssey/commit/0f358db45ca35552dc718c16e6516f7dfabff514))
- **odyssey-tokens:** adds odyssey-tokens package ([#1124](https://github.com/okta/odyssey/issues/1124)) ([a7ecd65](https://github.com/okta/odyssey/commit/a7ecd6519464ebbf9ccd84a15cdc21c138adc969))
- **odyssey-transform-styles-babel-plugin:** identityObjectProxy option ([dda225b](https://github.com/okta/odyssey/commit/dda225b7b3031d1075079d7690612487f1c42117))
- **odyssey-transform-styles-postcss-preset:** add postcss-logical ([67ef17c](https://github.com/okta/odyssey/commit/67ef17c5292e1784a7d93c2190f8774808334446))
- **odyssey-transform-styles-postcss-preset:** support false arg to disable plugins ([0bbde94](https://github.com/okta/odyssey/commit/0bbde94286113494a7fb81d0bc30a66781038fc3))
- **odyssey-typescript:** refactor tsconfig ([f0933f8](https://github.com/okta/odyssey/commit/f0933f8d1528e0217405b04b0ee854ea0298f5c0))
- **odyssey-typescript:** type declaration tsconfig ([9692749](https://github.com/okta/odyssey/commit/9692749505dc4cf8b9dc3cf2b7f5b6dd3c45f8a9))
- **odyssey-typescript:** upgrade to 4.4.2 ([6133699](https://github.com/okta/odyssey/commit/6133699295aee655178ac9564f98668c4db665bc))
- **odyssey:** add package for IE 11 testing sandbox ([e30b754](https://github.com/okta/odyssey/commit/e30b754d610addb7746145e973b24427a181e5db))
- re-exported MUI components as Odyssey MUI components ([3d97a5b](https://github.com/okta/odyssey/commit/3d97a5b72d3bff474a1e1a1e3f7545b53bd0c247))
- re-exported MUI List components as Odyssey MUI components ([9a78122](https://github.com/okta/odyssey/commit/9a781222830fb3003ce935cbacedf5a0b62a1cec))
- refactor babel packages ([0d04d5b](https://github.com/okta/odyssey/commit/0d04d5b1b46a01f1cf11a6e807069469c684ece2))
- remove custom theme for DatePicker ([f7dcd4c](https://github.com/okta/odyssey/commit/f7dcd4c0c70270542f181e18498b7af05de607b4))
- remove global accessibility and iconography styles ([#1079](https://github.com/okta/odyssey/issues/1079)) ([4950e1f](https://github.com/okta/odyssey/commit/4950e1f8b9bb8d8c59fa67ac8aac572508c4284f))
- replace the previous TextField ([e01ce2a](https://github.com/okta/odyssey/commit/e01ce2ae315bafce886179135e05c0cd11b52430))
- run types and source compile in parallel ([76b950b](https://github.com/okta/odyssey/commit/76b950bd93e5e6b1a2916676d6023fa976dae2a6))
- side nav collapse state saved in session storage ([#2530](https://github.com/okta/odyssey/issues/2530)) ([845509b](https://github.com/okta/odyssey/commit/845509b17dcd443c337a9c52adb7bcedb9ba4227))
- standardize DataTable story data ([#2053](https://github.com/okta/odyssey/issues/2053)) ([344abb3](https://github.com/okta/odyssey/commit/344abb31b01c0008f05bda32ded5fa17b0c657e4))
- support aria-controls and aria-pressed in PasswordField ([#2102](https://github.com/okta/odyssey/issues/2102)) ([196a68e](https://github.com/okta/odyssey/commit/196a68e22199d70cd02a2b8ad5e8b0b4c456cf19))
- support aria-describedby as prop for Field components ([#2103](https://github.com/okta/odyssey/issues/2103)) ([a6098d7](https://github.com/okta/odyssey/commit/a6098d7bc47261713890725ea09e8decf1e2d76d))
- support aria-label in Link ([#2119](https://github.com/okta/odyssey/issues/2119)) ([0e468bb](https://github.com/okta/odyssey/commit/0e468bb70824a3db7706b5805b33cf9ec6bf1cf8))
- support async select options ([0bc1986](https://github.com/okta/odyssey/commit/0bc1986e01d6f843cd589c56d4cdda27b629750f))
- Support id for Accordion ([#2101](https://github.com/okta/odyssey/issues/2101)) ([3ecb265](https://github.com/okta/odyssey/commit/3ecb265d758a7766a6670c0d1786c8053eefec16))
- support inputmode prop in TextField ([#2091](https://github.com/okta/odyssey/issues/2091)) ([ac9f17f](https://github.com/okta/odyssey/commit/ac9f17f87e324b9861e794409e72e77f20d267c8))
- support role in Typography and Dialog title ([#2510](https://github.com/okta/odyssey/issues/2510)) ([d29fc20](https://github.com/okta/odyssey/commit/d29fc2087fedb75a02c2591a422483a1d51a1177))
- Test Selectors ([#2209](https://github.com/okta/odyssey/issues/2209)) ([dfa8451](https://github.com/okta/odyssey/commit/dfa8451d0cb6ed63cbd3ac1ce740203b638348f7))
- transpile deprecated css ([158ae78](https://github.com/okta/odyssey/commit/158ae78695b99b05b82bf959fc33b544e02e474e))
- update secondary Button style ([#2011](https://github.com/okta/odyssey/issues/2011)) ([0d02217](https://github.com/okta/odyssey/commit/0d02217c3c4de1788a4e5a786b041ae749f96c2d))
- updated a bunch of packages to the latest version ([36ce1d0](https://github.com/okta/odyssey/commit/36ce1d09a621f273878345c20cfc782059c04cd2))
- updated exports and stories to use new Tabs API from @mui/lab ([18b9739](https://github.com/okta/odyssey/commit/18b9739fcd5691dbd89a9d17df19cb53cb083343))
- updated Radio and fixed types on TextField and Banner ([9cfa050](https://github.com/okta/odyssey/commit/9cfa05093fa59923085bcac18908065457a018f4))
- upgraded Node.js ([cdb0aad](https://github.com/okta/odyssey/commit/cdb0aad73fc76c6ce0e536951e049aaa1e92dab2))
- upgraded Storybook and Material-UI ([ab495f9](https://github.com/okta/odyssey/commit/ab495f9eef6769a2d2e46f488b1a98dc29bc772d))
- upgrades to Node v20 ([#1996](https://github.com/okta/odyssey/issues/1996)) ([110c0d4](https://github.com/okta/odyssey/commit/110c0d4e47563cb73087c49d52185c1e5c03ebd9))
- use \* for odyssey packages in labs ([1c00733](https://github.com/okta/odyssey/commit/1c007335df90bd5ea7d05333a7d8f503d66caf89))
- use \* for odyssey packages in storybook ([b7e5146](https://github.com/okta/odyssey/commit/b7e514621726c802fedfa4527b6b9dfcf036a143))
- warm cache on develop (default) branch ([9cf9f4f](https://github.com/okta/odyssey/commit/9cf9f4fe67a91c762a9df199e23681232ebcf0bb))
- wrap banner and add stories ([0ccfbd0](https://github.com/okta/odyssey/commit/0ccfbd0ef845c1f598c5409d37e5fb9a83d94f47))
- wrap the Button ([507cf60](https://github.com/okta/odyssey/commit/507cf60c045a445e09c039dc1f35574271114697))
- wrap the Dialog ([1f8b331](https://github.com/okta/odyssey/commit/1f8b3314a135333369f44efc21de097cd0d42712))
- wrap the Select ([26452d9](https://github.com/okta/odyssey/commit/26452d9712c69531d5e3637f84f6e4b8c187a526))
- wrapped CircularProgress ([fda8978](https://github.com/okta/odyssey/commit/fda89787c3bc13830d2d4e09290d261e490c0902))
- wrapped Tag and TagList ([43ab012](https://github.com/okta/odyssey/commit/43ab012d17934503bd827624ad17c6d00531a978))
- wrapped Toast ([bf6d5c7](https://github.com/okta/odyssey/commit/bf6d5c779d0b57a0bd74f537ada7be763df1080e))

### Bug Fixes

- (odyssey-react-mui): move variable declaration below import ([#2082](https://github.com/okta/odyssey/issues/2082)) ([910e4fc](https://github.com/okta/odyssey/commit/910e4fc120371df48cfc5908f06e175c61cbcaba))
- @babel/traverse vuln by allowing @storybook/csf-tools to update to latest ([f4e4199](https://github.com/okta/odyssey/commit/f4e419962be15cc7358f4e3ba6257cf100897dd4))
- add @mui/system as dependency ([8294649](https://github.com/okta/odyssey/commit/8294649debb136a2c92733b8427aedf838200a07))
- add Applitools Yarn dependencies to cache ([#2187](https://github.com/okta/odyssey/issues/2187)) ([3d3b1da](https://github.com/okta/odyssey/commit/3d3b1dae893cbabd91ba712e2080bf712b31e930))
- add async for tests ([30144dd](https://github.com/okta/odyssey/commit/30144dddd1ffd17cf2315dade6f5ba473fca4afb))
- add back props removed from odyssey cache provider ([#2066](https://github.com/okta/odyssey/issues/2066)) ([782475c](https://github.com/okta/odyssey/commit/782475cc222069f0417b08cb40ed57d298903b1d))
- add changes back, remove required label ([cccce45](https://github.com/okta/odyssey/commit/cccce454c33588369786b2dc8cc6e39bbace4678))
- add clarification in TextField label ([e6f7d80](https://github.com/okta/odyssey/commit/e6f7d8007dcdf0e0738c647342d901252061b705))
- add comment ([9af7d11](https://github.com/okta/odyssey/commit/9af7d11f2964fa1b17be673c4e84a0bbb1a47ab9))
- add data-se to narrow UI Shell ([#2512](https://github.com/okta/odyssey/issues/2512)) ([6570d57](https://github.com/okta/odyssey/commit/6570d578ed7eee22ddeaf2aebace1aba8a51dc49))
- add errorMessageList to form components ([ad6de75](https://github.com/okta/odyssey/commit/ad6de75175043491b10c966646f95858b3217bea))
- add Field wrapper to CheckboxGroup and RadioGroup ([#1762](https://github.com/okta/odyssey/issues/1762)) ([6f8c14d](https://github.com/okta/odyssey/commit/6f8c14d9d7ebcf0c5f9bbcb0e867820b5631b7a3))
- add fix for tests ([8ec6f1a](https://github.com/okta/odyssey/commit/8ec6f1a8172dd2b7b5f8b6ef53dcdcb7559e9644))
- add floating action button variant ([a32110d](https://github.com/okta/odyssey/commit/a32110d5aa71efd7fcbf3f1606eae613a639c721))
- add hint text to Radio and RadioGroup ([6518de5](https://github.com/okta/odyssey/commit/6518de5b38e54ec6aa3146a310c7c02a3b7d8a4e))
- add href to Link ([93009b7](https://github.com/okta/odyssey/commit/93009b78e849476f99a56381f82771e3768e2e80))
- add initator to the config ([032490d](https://github.com/okta/odyssey/commit/032490d91153384e7680a5ed351782896f806ac5))
- add initator to the config ([5da0247](https://github.com/okta/odyssey/commit/5da024770bae95796f1b43edd8d7e39f962df8e9))
- add initator to the config ([f5a2dd0](https://github.com/okta/odyssey/commit/f5a2dd055610ddd53220e7d8f5da97d3f98b2258))
- add memo to autocomplete options ([c6c0d5d](https://github.com/okta/odyssey/commit/c6c0d5db40f11eaf4648a3e4f7112b0f29bc1cbe))
- add missing onInput to Autocomplete ([#1757](https://github.com/okta/odyssey/issues/1757)) ([9d6c628](https://github.com/okta/odyssey/commit/9d6c628e3cc8675a6752f5a617d55f580d475c04))
- Add missing props to Storybook ([#2313](https://github.com/okta/odyssey/issues/2313)) ([bbf96a2](https://github.com/okta/odyssey/commit/bbf96a257160b922c0ebc31b1c5dec1fe31c35b4))
- add more tests ([0149621](https://github.com/okta/odyssey/commit/0149621f7f762f0106149d6d9533d8c8596c62e8))
- add name to fields ([a891438](https://github.com/okta/odyssey/commit/a89143845ddd72ecfa218233cdd3ab0c51e94aca))
- add official support for lists in Callout ([63d3175](https://github.com/okta/odyssey/commit/63d317580e2a118ea3b3d37d3991de95f0a65120))
- add optional href prop to button ([f46123b](https://github.com/okta/odyssey/commit/f46123b538947aa0040b29832dafaf6df9da332e))
- add same background color to logo container and date-se for sidenav ([#2501](https://github.com/okta/odyssey/issues/2501)) ([6bb5aa3](https://github.com/okta/odyssey/commit/6bb5aa3014eaffb827142eefc96dc2d3d29891c4))
- add same background color to logo container and date-se for sidenav ([#2501](https://github.com/okta/odyssey/issues/2501)) ([12d3c97](https://github.com/okta/odyssey/commit/12d3c9777b8b2b1c80614fa331ec0ac00b3fcda2))
- add secondary danger button variant ([170e6e0](https://github.com/okta/odyssey/commit/170e6e03476d3a7fdef9bdca9f94a8d7e0d6f00a))
- add secondary danger button variant ([d398e39](https://github.com/okta/odyssey/commit/d398e391e2d80d2f95f54182bf01adb8c78d3c63))
- add Status import to index ([d16b6df](https://github.com/okta/odyssey/commit/d16b6df831dd22accbc58450595a642b2330c42d))
- add test ([37755b4](https://github.com/okta/odyssey/commit/37755b48c1be6a7d82e9f0e6ac377049abcab8a8))
- add test for no options ([d997be1](https://github.com/okta/odyssey/commit/d997be145086c9f3142f8c24e733a7f7abdb9133))
- add tests ([0774e0a](https://github.com/okta/odyssey/commit/0774e0ae7dfc5f8ee2cd355e2186ad29827fa0b4))
- add value prop to tabs ([#1952](https://github.com/okta/odyssey/issues/1952)) ([e38e4d4](https://github.com/okta/odyssey/commit/e38e4d4b7814006a8f67d64710f4b6f633e9968d))
- added extra props to Autocomplete to fix MUI types ([d7aff4a](https://github.com/okta/odyssey/commit/d7aff4ab510cbb512bee043b4056e1085ce0d059))
- added margin to Tabs' story control button ([88bf574](https://github.com/okta/odyssey/commit/88bf5744e485722cc9f28c371a4c92894b075835))
- added missing `theme` export ([59ecdbf](https://github.com/okta/odyssey/commit/59ecdbf749057f33814c6742ebb9506a67dfa792))
- added missing component props from MUI, utils, and one icon ([e105118](https://github.com/okta/odyssey/commit/e1051181c4d737d4761a521452c9208db8246794))
- added missing export for OdysseyThemeProvider and OdysseyCacheProvider ([3273f35](https://github.com/okta/odyssey/commit/3273f3537856a2b71161888ab291c5663bc2dbcb))
- added missing exports from @mui/material ([31e7348](https://github.com/okta/odyssey/commit/31e7348de0f5f6e6dd40ff3951cf796ad7bb2e4d))
- added missing Tooltip import ([6229d7f](https://github.com/okta/odyssey/commit/6229d7f2a5bd750d05e969789eb4dc8006d8640f))
- added missing useTheme export ([ae28864](https://github.com/okta/odyssey/commit/ae288641e714063bfb11bd743a15bcf5b168007a))
- added MuiThemeProvider as an out from Odyssey ([bbcc4ae](https://github.com/okta/odyssey/commit/bbcc4aede21c59707e9ba07e2e2ddcac9c54eddd))
- added odyssey-react-labs ([aca12b2](https://github.com/okta/odyssey/commit/aca12b2dc421b411d5e87278dd37dd1cd6b39bc2))
- added the config ([5d114e0](https://github.com/okta/odyssey/commit/5d114e02af9b86a4f5da2763e0f22da1d9dafda1))
- added TypeScript project references for VSCode ([#1708](https://github.com/okta/odyssey/issues/1708)) ([44e2783](https://github.com/okta/odyssey/commit/44e2783b6a87bca49fb1d5bcffa45b22adc77bbc))
- added yarn cache as part of the repo to speed up CI dependency installs ([0ced2fe](https://github.com/okta/odyssey/commit/0ced2fe6abd548ebd422f82850945faa9dc9b2e9))
- address comments ([c335306](https://github.com/okta/odyssey/commit/c335306a727b7879348cdacfdafda57a878af631))
- addressed PR comments ([385cb52](https://github.com/okta/odyssey/commit/385cb52b1bc4b5985942fbc52328aca2be9de849))
- addressed vuln issue with express with version bump ([#2452](https://github.com/okta/odyssey/issues/2452)) ([c76b297](https://github.com/okta/odyssey/commit/c76b2973c045470d8b6d3c003625f46ffcdcdb3a))
- adds customizable UI Shell breakpoints for Admin ([#2519](https://github.com/okta/odyssey/issues/2519)) ([44920c3](https://github.com/okta/odyssey/commit/44920c3e52172b56c97c30f16a759713aa4c0236))
- adds inner shadow to app container and not top nav ([#2520](https://github.com/okta/odyssey/issues/2520)) ([d18b350](https://github.com/okta/odyssey/commit/d18b35078714ceb73195661ace04ea83fb6627b4))
- adds missing border-box box-sizing to CSSBaseline ([fa8e445](https://github.com/okta/odyssey/commit/fa8e445f43f2829d13ca3e249dcce009c5076aaa))
- adds missing TypeScript patch files from Yarn ([#1959](https://github.com/okta/odyssey/issues/1959)) ([1bd5a97](https://github.com/okta/odyssey/commit/1bd5a9711723ab77a4bb74d186d6d578d83b0281))
- adds other architectures to yarnrc ([#2191](https://github.com/okta/odyssey/issues/2191)) ([5605ec4](https://github.com/okta/odyssey/commit/5605ec432744110172393bd01809a0866e10e21b))
- adjusted boolean prop names in Radio ([25eb5d1](https://github.com/okta/odyssey/commit/25eb5d1686526355c2b1ae4b83f23c80c5c72951))
- adjusted boolean prop names in RadioGroup ([135a8ec](https://github.com/okta/odyssey/commit/135a8ec09a25b849eb413b93548dca1683480b1e))
- adjusted DatePicker story with correct theme ([ddfc00b](https://github.com/okta/odyssey/commit/ddfc00ba4621ddb56a599675dd31c64a88b7276c))
- align CircularProgress with Figma ([#2060](https://github.com/okta/odyssey/issues/2060)) ([a900bcf](https://github.com/okta/odyssey/commit/a900bcf83cd408871545e9d8e840f9756e71bd79))
- align radio and checkbox styles with Figma ([#2059](https://github.com/okta/odyssey/issues/2059)) ([99b7e7a](https://github.com/okta/odyssey/commit/99b7e7a193941fc8a79c7ecb16a8a7b82b086a39))
- allow empty string value for option value and value prop ([#2104](https://github.com/okta/odyssey/issues/2104)) ([c1d5f1b](https://github.com/okta/odyssey/commit/c1d5f1b052f8c8adc3eacd71071b1d6078491811))
- alphabetize props ([988bd74](https://github.com/okta/odyssey/commit/988bd74e98794f2f48589e6be3e37f608f87a07a))
- alphabetize props in imports ([ca56f0a](https://github.com/okta/odyssey/commit/ca56f0a3ad5b3a4902bf38111bc6c229ad1533f6))
- another potential Lerna build order fix ([b4eb393](https://github.com/okta/odyssey/commit/b4eb39322204682e0b33dd76a7901370de754020))
- another potential nx Lerna fix ([38f2dd6](https://github.com/okta/odyssey/commit/38f2dd6685d22b8caaa62819db348c7f09686d30))
- applitools config ([1f9a591](https://github.com/okta/odyssey/commit/1f9a591205c9d8fd1f605519728e1114ab7ff3b3))
- Applitools isn't consistently running VRTs ([#2314](https://github.com/okta/odyssey/issues/2314)) ([0c9a10c](https://github.com/okta/odyssey/commit/0c9a10ca9036e34f74dd383f26dda8dc77211c90))
- await on toBeVisible ([74038da](https://github.com/okta/odyssey/commit/74038daca8211c7ba74971610e49332a0ffee054))
- banner having string function defined ([a21fca9](https://github.com/okta/odyssey/commit/a21fca9f6aa15d68024fd06e70f625676674fb7b))
- broken imports in odyssey-react-mui after flattening ([1fbdfb9](https://github.com/okta/odyssey/commit/1fbdfb9aeeb33d7e45ec9b2e62d0d85d04d848fa))
- broken types in DatePicker story ([37f33c6](https://github.com/okta/odyssey/commit/37f33c606954e84e59a18055d59348546fe91370))
- bug in SideNav when sideNavItems comes delayed ([#2419](https://github.com/okta/odyssey/issues/2419)) ([bce2083](https://github.com/okta/odyssey/commit/bce20836db6763b013178a9c4d8784cec6eb5e93))
- build script not working properly ([#1691](https://github.com/okta/odyssey/issues/1691)) ([550e937](https://github.com/okta/odyssey/commit/550e93798127b91b008c362a4aee145854381bfd))
- bump cross-spawn version ([#2458](https://github.com/okta/odyssey/issues/2458)) ([a4d07f9](https://github.com/okta/odyssey/commit/a4d07f91c08f90ceec8df988dd1847083a785e4e))
- bump version of micromatch ([#2457](https://github.com/okta/odyssey/issues/2457)) ([f8a113c](https://github.com/okta/odyssey/commit/f8a113cc931221a25556a4a1d3d4ecfa9dcc2ea5))
- bump version to 1.17 ([0e32aba](https://github.com/okta/odyssey/commit/0e32aba973ef00d5a872dbd408a84fb54c8a7408))
- button tests ([b427ee5](https://github.com/okta/odyssey/commit/b427ee5cf2901d380112eaae10a813a4f1781f53))
- change spacing on checkbox label and hint ([08fb4f9](https://github.com/okta/odyssey/commit/08fb4f9b6e9579b110ef640035a2776687f6f3d1))
- changed to workspace:_ instead of _ imports ([407875b](https://github.com/okta/odyssey/commit/407875bea5f6e2265a7144d2443f69d2fd844c92))
- checkbox test ([69101bb](https://github.com/okta/odyssey/commit/69101bb4fc7f980116f1e1cef2ee736a7126d998))
- **checkbox:** ui invalid+disabled+unchecked state ([#943](https://github.com/okta/odyssey/issues/943)) ([e4201fd](https://github.com/okta/odyssey/commit/e4201fd2698350b41ecdf385259f464e8bab036e))
- closing right-side menu outside of UI Shell ([#2514](https://github.com/okta/odyssey/issues/2514)) ([815c6ae](https://github.com/okta/odyssey/commit/815c6ae4582e83bc0c2bb0fe6f7e6deb6ddf3e28))
- concurrency in Applitools being too high ([#1997](https://github.com/okta/odyssey/issues/1997)) ([34a3299](https://github.com/okta/odyssey/commit/34a3299b031dd93be1b13ba3c9b69fa929311d04))
- controlled select case by using to ref.current ([b61b2bd](https://github.com/okta/odyssey/commit/b61b2bd0c448a3b01fc85a7c6233a9b69a4409a4))
- converted types to new Storybook component versions ([a47bc16](https://github.com/okta/odyssey/commit/a47bc16f424fac29e1a69022c80c709ef2e0711a))
- correct type error ([0a2d09e](https://github.com/okta/odyssey/commit/0a2d09e676ee24c803516a953be6cd5033936480))
- corrected TypeScript issues with odyssey-babel-plugin ([96a51a5](https://github.com/okta/odyssey/commit/96a51a5b81e6996e9e5ee41e02e5db64a0a7bbe9))
- created Autocomplete wrapper component ([dbb1210](https://github.com/okta/odyssey/commit/dbb12100e656e9db3deb2a0d76bdcf5fb715e93d))
- DatePicker styles with updated spec ([#1697](https://github.com/okta/odyssey/issues/1697)) ([cba0894](https://github.com/okta/odyssey/commit/cba0894bc1def44ea48bf74ffd4dbf487fdd3a8c))
- decouple onChange logic ([d26bbc2](https://github.com/okta/odyssey/commit/d26bbc2306ed05425f72e046a4cd9dc1706e808e))
- decouple onChange logic ([75d553a](https://github.com/okta/odyssey/commit/75d553aadf408f102b13859e49a96555db57f792))
- do not use yarn prefix for okta registry ([d8a0de1](https://github.com/okta/odyssey/commit/d8a0de1dff9c2733584ef1ba43761917a3ad2782))
- empty tables creating scrollbar ([#2525](https://github.com/okta/odyssey/issues/2525)) ([d1f5825](https://github.com/okta/odyssey/commit/d1f58251989ee6946c9a0ef3441df52424dbaff9))
- enforce AppTile image heighgt ([#2400](https://github.com/okta/odyssey/issues/2400)) ([7e91875](https://github.com/okta/odyssey/commit/7e9187582cf1c33e6da8297c778549aebbe81d88))
- ensure aria-describedby only show when needed ([a75a290](https://github.com/okta/odyssey/commit/a75a29038164875c1a56329669ac95159ba689f2))
- explicit checkout for develop branch ([b40ba48](https://github.com/okta/odyssey/commit/b40ba480519511c1b36421d03a2020f761a9f944))
- explicitly call yarn in prepack lifecycle script for lerna ([613d00a](https://github.com/okta/odyssey/commit/613d00a5912d51221d92d977d423ce0aa22b5a06))
- export types for Autocomplete ([28be391](https://github.com/okta/odyssey/commit/28be391f49bbce4882b68334a1d5805e50d47a4e))
- exported DatePicker from Labs instead of MUI ([#1793](https://github.com/okta/odyssey/issues/1793)) ([c63244b](https://github.com/okta/odyssey/commit/c63244b75a708580ac71c9cb706bb0026290b18d))
- exported more MUI components ([8f09257](https://github.com/okta/odyssey/commit/8f092571c7654adad830fe974e283f02d12b8f71))
- expose "filled" variant of search ([af345d6](https://github.com/okta/odyssey/commit/af345d6e3265bd3addf0a3153695a0c03d30ba70))
- fix broken docs page ([6730a0e](https://github.com/okta/odyssey/commit/6730a0eee98806ccfb5be7c717353be0fe54bfff))
- Fix broken Toast stories ([b5651f6](https://github.com/okta/odyssey/commit/b5651f6eb8d6578305fecd3d92be7c9d18eea27d))
- fix browserslist vuln ([6942fef](https://github.com/okta/odyssey/commit/6942fef31a712bf637ae4c7566f33042d349b010))
- fix disabled selection radios ([50be355](https://github.com/okta/odyssey/commit/50be3557e46d23bc9e99bfdcbf668fe097b58fb4))
- fix props issue in storybook ([967fd49](https://github.com/okta/odyssey/commit/967fd494dcf7394b3c182f7d7bd6d95884e39a5c))
- fix story component ([73b83f2](https://github.com/okta/odyssey/commit/73b83f2b5af610928553eca5cd46062a66b6a257))
- fix storybook error ([a7f3179](https://github.com/okta/odyssey/commit/a7f3179dd78969341744d8d29d903ee706a3ad61))
- fix tests ([a730e69](https://github.com/okta/odyssey/commit/a730e69216735829d0e448dc4a8f39d41fe93a1e))
- fix type errors ([30275bc](https://github.com/okta/odyssey/commit/30275bc70653f1ab2e07ee0e3f07faad2d8d7216))
- fix warning in DataFilters file ([5fdecf1](https://github.com/okta/odyssey/commit/5fdecf1a72734b8bb28f190fd9238312af9b5fd6))
- fix warning in DataFilters file ([d82cdde](https://github.com/okta/odyssey/commit/d82cddeb05dc9ace9c904a867f32594fe63e3e26))
- fixed a number of logistical issues ([48a95e1](https://github.com/okta/odyssey/commit/48a95e1bf963632186b083eaa461a1ec3b2ac7c8))
- fixed broken yarn.lock ([5e9651e](https://github.com/okta/odyssey/commit/5e9651e74e0ccc9e7a7e1b6ea1696f51e2531312))
- fixed incorrect Nonce global on window ([5a21b7d](https://github.com/okta/odyssey/commit/5a21b7d3041161a6b14520ca540f78673a2521f8))
- fixed render function ([#2523](https://github.com/okta/odyssey/issues/2523)) ([0c09f26](https://github.com/okta/odyssey/commit/0c09f26d409c44632892e8e4c063ee2a2783db44))
- fixed the inputMode attr name and added comment to a prior change ([#2111](https://github.com/okta/odyssey/issues/2111)) ([2641612](https://github.com/okta/odyssey/commit/2641612e7cf8c0fca09b36df6af1fc173a6bb1e4))
- fixed typing for shadow root element. updated tests to reflect changes ([#2048](https://github.com/okta/odyssey/issues/2048)) ([3ae92a1](https://github.com/okta/odyssey/commit/3ae92a1b91451c6bb9bb2a512571fbbe4b833022))
- fixes building MUI styles in Storybook ([#2460](https://github.com/okta/odyssey/issues/2460)) ([e65f615](https://github.com/okta/odyssey/commit/e65f6154176f92bad6f171a245a7036046107d57))
- fixes DateTimePicker integration test ([3d9baac](https://github.com/okta/odyssey/commit/3d9baacd1a6ae8bd5854a7ff8741d844dbd42244))
- fixes DateTimePicker timing issue in Storybook integration test ([6d4e582](https://github.com/okta/odyssey/commit/6d4e5829cb460ed369d9009ec805a18014683a50))
- fixes MenuButton axe timing ([10fc426](https://github.com/okta/odyssey/commit/10fc426d992159aba669eacae190aa036ed635fc))
- fixes translations not working with TypeScript ([#2354](https://github.com/okta/odyssey/issues/2354)) ([37653ee](https://github.com/okta/odyssey/commit/37653ee47c2fab8b54dec26efd5115f6633c2977))
- flattened odyssey-react-mui for better DX ([305eeab](https://github.com/okta/odyssey/commit/305eeab37a7ba47fe1a9866ccab71e5e7a918a30))
- flip ordering of state to allow consumer to override ([4c48230](https://github.com/okta/odyssey/commit/4c482302d8ca74fa8566afcf66989064dd397d8a))
- font style of description in PageTemplate ([#2550](https://github.com/okta/odyssey/issues/2550)) ([dc08c31](https://github.com/okta/odyssey/commit/dc08c3142c5b8a2a3138fbdd2845453c34a77a92))
- force-updated qs as the vulnerability is in Applitools and Storybook ([b3f8536](https://github.com/okta/odyssey/commit/b3f8536daa1738f14dc3358397bb3a00251fea42))
- force-upgraded vulnerable ramda and qs ([bcd84aa](https://github.com/okta/odyssey/commit/bcd84aaffc970cd7fd0e168e9c884ecfdf4a0495))
- forwardRef in Link ([d1429af](https://github.com/okta/odyssey/commit/d1429afe1dde8608e2587abc2be99e7601650dc5))
- generate scss file to include in published package ([#2482](https://github.com/okta/odyssey/issues/2482)) ([e0352e5](https://github.com/okta/odyssey/commit/e0352e52be9c272c29e516ec85403e8726f6dee9))
- globalize autocomplete noOptionsText default value ([#2509](https://github.com/okta/odyssey/issues/2509)) ([55451fc](https://github.com/okta/odyssey/commit/55451fcdead20021c127136f265dca885d353e58))
- gray color in default Status lamp variant ([1dd74df](https://github.com/okta/odyssey/commit/1dd74df9cb86147ed4cb02e3deb04c0be7f6fe6c))
- hard-type onChange in Controlled Tabs story ([250cc44](https://github.com/okta/odyssey/commit/250cc44d1afbb48212c747391fcf5ac26fec00ef))
- hotfixed TypeScript compatibility issues with custom Babel plugins ([78d1a7b](https://github.com/okta/odyssey/commit/78d1a7b9390d67215e2a4042ecd364743f54d8c3))
- html `required` attribute removed when adding `isOptional` prop ([#1965](https://github.com/okta/odyssey/issues/1965)) ([793210d](https://github.com/okta/odyssey/commit/793210d8c3f3aa4aea3df815e30cb1029c71d511))
- husky install script ([9343e46](https://github.com/okta/odyssey/commit/9343e463da4447a3543d0a8d6a370830f447630f))
- Icon generation now using newest version of SVGR and SVGO ([#1755](https://github.com/okta/odyssey/issues/1755)) ([89a30a3](https://github.com/okta/odyssey/commit/89a30a3685d1bd1600abf3876d910a19ff236f9b))
- id and name not changing in Storybook ([#1987](https://github.com/okta/odyssey/issues/1987)) ([2f57e15](https://github.com/okta/odyssey/commit/2f57e156f27c64954e8aa39662198d9c04ff9518))
- implement requested PR changes ([6383c3b](https://github.com/okta/odyssey/commit/6383c3bca821488d233f0ebe15b835a2e4c5e832))
- improve class name hashing ([a22e295](https://github.com/okta/odyssey/commit/a22e295a254100c0fefdd48ac21d00caf2b36c2b))
- inability to click left- and right-side in Narrow UI Shell ([#2532](https://github.com/okta/odyssey/issues/2532)) ([93e1e44](https://github.com/okta/odyssey/commit/93e1e44bf6e7f3c6d091e9239d48b8d2e6578aa8))
- inclusive language adjustments ([#1995](https://github.com/okta/odyssey/issues/1995)) ([82f4cb5](https://github.com/okta/odyssey/commit/82f4cb5290d418623c35fdb2504da37ab05a2d89))
- invalid checkbox disabled state ([#933](https://github.com/okta/odyssey/issues/933)) ([1668db7](https://github.com/okta/odyssey/commit/1668db771eecb2f94efa67b2422bd8eb9f249caf))
- issue with Babel worker not completing ([cd900a9](https://github.com/okta/odyssey/commit/cd900a9b38f26b78870fd037f4a7e4a3de7fb842))
- issue with Odyssey rendering <style> tags in a <style> tag in Shadow DOM ([#2037](https://github.com/okta/odyssey/issues/2037)) ([9279c0b](https://github.com/okta/odyssey/commit/9279c0bf7a6139b1497e09a7ea58a08c3411727c))
- lerna not recognizing workspace:\* ([355bb1a](https://github.com/okta/odyssey/commit/355bb1aa75ed05df02c6bbd1fb134924ce1b0e84))
- link icon wasn't optional ([567da0c](https://github.com/okta/odyssey/commit/567da0c0bfffe45623e12d7ae37635bd04d86de0))
- lint ([f84d08a](https://github.com/okta/odyssey/commit/f84d08a6c703ebbeac16e56c9c90f489902863cc))
- lint ([617b736](https://github.com/okta/odyssey/commit/617b736038b508b8747c78099cca2b7202cc0846))
- loading in autocomplete ([f99e09e](https://github.com/okta/odyssey/commit/f99e09ed70ba941a22875dc41abef35282d9459b))
- make global + column filtering work ([5df3006](https://github.com/okta/odyssey/commit/5df30067887a456fc3ad373ef8e548e4386590b1))
- make return implicit in label ([e2a26df](https://github.com/okta/odyssey/commit/e2a26df5082bfb5e7573c83a9ab53b364941713b))
- make sidenav header optional, allow items to be not sortable ([#2442](https://github.com/okta/odyssey/issues/2442)) ([1b3e4e4](https://github.com/okta/odyssey/commit/1b3e4e401ded267dcb7c844f27d162938c9fb195))
- make sidenav nested items sortable by default ([#2466](https://github.com/okta/odyssey/issues/2466)) ([7576006](https://github.com/okta/odyssey/commit/757600622f5c3616ed2d5266764c7dd4a48ec726))
- make tabs controlled (OKTA-651827) ([de35276](https://github.com/okta/odyssey/commit/de352761a9533a1416bde1c0b208a6727436878d))
- menu button not allowing falsey children ([#1999](https://github.com/okta/odyssey/issues/1999)) ([b63b117](https://github.com/okta/odyssey/commit/b63b117beb7d86671a91d76256092400d0c7e204))
- minor type improvement in Autocomplete stories ([79d42e1](https://github.com/okta/odyssey/commit/79d42e16ac304a3856697b8711a1b38fe8cfe28f))
- minor type updates in unique ID hooks ([01df5b2](https://github.com/okta/odyssey/commit/01df5b2d7a19ed9862d27e1ca423d2ea29ad17c6))
- minor update to Radio template name ([132a588](https://github.com/okta/odyssey/commit/132a58829f21d12101a47cb0798b796b87a37371))
- missing unit test in odyssey-react-labs ([66233e3](https://github.com/okta/odyssey/commit/66233e30680b65cb7f5a514c285956c5dbf8d8c2))
- move Drawer from labs to Odyssey OKTA-700393 ([247b30a](https://github.com/okta/odyssey/commit/247b30af6e598119b78d97c971f490c48cd1dfca))
- move new PR template to sub-folder, add link ([1450481](https://github.com/okta/odyssey/commit/145048109f5a53456429e8eeafaf52c2ac635e55))
- move testId to inputProps for all input components ([#2096](https://github.com/okta/odyssey/issues/2096)) ([94ec2ea](https://github.com/okta/odyssey/commit/94ec2ea88f56beb3dd7ac143a6aaec5c173d6261))
- move translate attribute to paragraph element ([#2469](https://github.com/okta/odyssey/issues/2469)) ([5be74da](https://github.com/okta/odyssey/commit/5be74da334a663c66c6c2df7f51b4b906e069249))
- move vitest deps to devDeps ([#2481](https://github.com/okta/odyssey/issues/2481)) ([4a3cc37](https://github.com/okta/odyssey/commit/4a3cc37bd4947a360a609d695e5b36d76fa8c9e4))
- moved typecheck command back to Lerna ([eff20bb](https://github.com/okta/odyssey/commit/eff20bbf568bce5a6addbb2a3f61738345def2a3))
- moves Applitools server URL to in-repo config rather than GitHub Secrets ([#2086](https://github.com/okta/odyssey/issues/2086)) ([68e1027](https://github.com/okta/odyssey/commit/68e1027dea8dd30ce94c832db22c4a69d46de4c4))
- natural upgrade of vite (on main) ([#2540](https://github.com/okta/odyssey/issues/2540)) ([0652c2c](https://github.com/okta/odyssey/commit/0652c2c2356ffc841ff0500ff2ca65fb6eae8199))
- nested scroll containers dynamically handled by UI Shell ([#2529](https://github.com/okta/odyssey/issues/2529)) ([66460df](https://github.com/okta/odyssey/commit/66460df14e260f3bc9f522e61309219bae89eeef))
- nested scroll containers dynamically handled by UI Shell ([#2529](https://github.com/okta/odyssey/issues/2529)) ([94dd7ca](https://github.com/okta/odyssey/commit/94dd7ca53c578c02652d40985734613086842b73))
- new upgrade ([49ad2bb](https://github.com/okta/odyssey/commit/49ad2bb967d63b8c571031726b5d9127c76cd6c0))
- new upgrade ([27a84ea](https://github.com/okta/odyssey/commit/27a84eadae827c5ea29381a11f010aee197cd5fd))
- Next.js esm and cjs issues with SSR ([#2491](https://github.com/okta/odyssey/issues/2491)) ([8f0ac43](https://github.com/okta/odyssey/commit/8f0ac431cb398bf07e8946fc4eb915044916f239))
- **odyssey-babel-loader:** support loader options passthrough ([b8da108](https://github.com/okta/odyssey/commit/b8da108555e56d909fbb2dc0a175d77e49acb5a2))
- **odyssey-babel-loader:** support webpack 4 API ([5725162](https://github.com/okta/odyssey/commit/572516258a1439f06e9b9baf134bb186dbc15d01))
- **odyssey-babel:** use prepare script ([b52c0e7](https://github.com/okta/odyssey/commit/b52c0e73b0016142af8bf68323db4bd6901be996))
- **odyssey-babel:** use string literal as token node object property ([b900956](https://github.com/okta/odyssey/commit/b90095689e25d3096d7350121ecde715c15c6c42))
- **odyssey-commitlint:** use angular lint preset ([71ad365](https://github.com/okta/odyssey/commit/71ad3650df7ab6c0f6874ff91470dc36485b89cf))
- **odyssey-design-tokens:** fix em to rem ([4774ae5](https://github.com/okta/odyssey/commit/4774ae58616d90d6db3715aeb3c49eb351efe1cf))
- **odyssey-design-tokens:** using correct weights in SB ([#2363](https://github.com/okta/odyssey/issues/2363)) ([2dfa614](https://github.com/okta/odyssey/commit/2dfa614cd4c09d71d8624be690ae788e134a74ba))
- **odyssey-icons:** remove svgo yml ([35f26ed](https://github.com/okta/odyssey/commit/35f26eda4da9850834898a42c5e79ca479bffa2a))
- **odyssey-lint-staged:** amend commit with prettier changes ([3c245b8](https://github.com/okta/odyssey/commit/3c245b82151f18878f9c9dbfe50c606b3a52b3cf))
- **odyssey-react-mui:** add id and name tests ([027f8f8](https://github.com/okta/odyssey/commit/027f8f8588f7665c9e9b0cb3f08840625995d348))
- **odyssey-react-mui:** Add min-heights to keep correct heights ([#2324](https://github.com/okta/odyssey/issues/2324)) ([40d5a50](https://github.com/okta/odyssey/commit/40d5a5070ebfab1b650066e91b451c0ef4b3f2d8))
- **odyssey-react-mui:** add mising prop errorMessage to autocomplete ([1c1360c](https://github.com/okta/odyssey/commit/1c1360cd33f74b5d91f961ed859ab0972633995d))
- **odyssey-react-mui:** add padding to Tabs label ([78a5e80](https://github.com/okta/odyssey/commit/78a5e806bbfb97aac6babb61ecb2d94918c406e0))
- **odyssey-react-mui:** add proper displayName for TextField ([cd0eff0](https://github.com/okta/odyssey/commit/cd0eff05b0c35ea158cf19e6e2585eb9c83038fa))
- **odyssey-react-mui:** add props onBlur, onFocus, id, name ([66ad838](https://github.com/okta/odyssey/commit/66ad838821ba18c3ee4c24f729b89c76eb62df3e))
- **odyssey-react-mui:** added more stories ([29fa4fa](https://github.com/okta/odyssey/commit/29fa4fa258b05a40de5cee4a59d19ab6a64d01da))
- **odyssey-react-mui:** adding isOptional to stories ([6fd080c](https://github.com/okta/odyssey/commit/6fd080c993e66f4abd0fb20c32bd8a381d376937))
- **odyssey-react-mui:** address PR comments ([f10a903](https://github.com/okta/odyssey/commit/f10a903cece4f873f91a588b3b603d96b6055eb1))
- **odyssey-react-mui:** allow pointer-events on :disabled buttons but not :active:disabled ([30bb4bf](https://github.com/okta/odyssey/commit/30bb4bf93edeffe7558204c2cce46ffe7b2b85bf))
- **odyssey-react-mui:** apply appropriate styles to readonly and disabled text inputs ([ccea01b](https://github.com/okta/odyssey/commit/ccea01b18a6c4d20591c43ef199ed64e392e773a))
- **odyssey-react-mui:** button danger disabled style ([dd2d344](https://github.com/okta/odyssey/commit/dd2d344e724d79fbc9e915390c7406cafee7279a))
- **odyssey-react-mui:** button prop serialization ([8092a2c](https://github.com/okta/odyssey/commit/8092a2c5c044b98613555805dd9e89581f7174bd))
- **odyssey-react-mui:** don't require children prop for Icon buttons ([a333527](https://github.com/okta/odyssey/commit/a3335273c07cf479ff764d2c797fc1d10d66806b))
- **odyssey-react-mui:** ensure font weights are typed as numbers ([ee7c9a8](https://github.com/okta/odyssey/commit/ee7c9a88881f96c169f4f4ab203ab2148deead77))
- **odyssey-react-mui:** ensure pointer events are disabled when Button is ([bfd162f](https://github.com/okta/odyssey/commit/bfd162f2ec86d866f8e77b94d0f828440a4c78e2))
- **odyssey-react-mui:** ensure table is 100% width ([#2417](https://github.com/okta/odyssey/issues/2417)) ([2616640](https://github.com/okta/odyssey/commit/2616640b27c5670a69ea6fe47c8069034c9b3840))
- **odyssey-react-mui:** fix adjacent Button spacing ([44941d5](https://github.com/okta/odyssey/commit/44941d55d83249069cd6a545104a106b624e7387))
- **odyssey-react-mui:** fix bg color on table row hover ([b8371c2](https://github.com/okta/odyssey/commit/b8371c272ec013630a1cf8fbd96d9ff004cc51c2))
- **odyssey-react-mui:** fix Button :focus-visible styles ([91aaa06](https://github.com/okta/odyssey/commit/91aaa06290433126815c065d382b4261fb7b1c7d))
- **odyssey-react-mui:** fix Button, Floating, Disabled bg color ([a9c332a](https://github.com/okta/odyssey/commit/a9c332a85e3b4162bf68837978028081ef2133f7))
- **odyssey-react-mui:** fix floating and small Button properties, fix Toast layout ([e98d36b](https://github.com/okta/odyssey/commit/e98d36b57509a99ccd0f2290aee56322a0d155b8))
- **odyssey-react-mui:** fix Icon sizing for Checkbox ([96c5acd](https://github.com/okta/odyssey/commit/96c5acdf9916c8db9edbf744f774eb17695b25ef))
- **odyssey-react-mui:** fix RTL placement of Select chevron ([9d99d9d](https://github.com/okta/odyssey/commit/9d99d9dcf5d166c46f1ea72d2bce2affe7ee0b6c))
- **odyssey-react-mui:** fix test ([2be6755](https://github.com/okta/odyssey/commit/2be675516ba1e1218a4bce34ed61fa8a25048f45))
- **odyssey-react-mui:** fixed TextField always showing input adronment ([#1785](https://github.com/okta/odyssey/issues/1785)) ([9170df0](https://github.com/okta/odyssey/commit/9170df0f8c771fdad398e5460766da77f27c0b3e))
- **odyssey-react-mui:** fixes focus outline on Infobox links ([6536cba](https://github.com/okta/odyssey/commit/6536cba41cbccdc5389061fef42ca6d4fccb186e))
- **odyssey-react-mui:** fixes spacing for Hint/Error field helpers ([846134e](https://github.com/okta/odyssey/commit/846134efcdf9cd8c62932e5f849ee64b0b81e468))
- **odyssey-react-mui:** fixing issue with t function type by upgrading package ([c0b8343](https://github.com/okta/odyssey/commit/c0b834326afda7e42aacb64af174def159c31e90))
- **odyssey-react-mui:** fixing test to use queryByRole to expect null ([aa85df0](https://github.com/okta/odyssey/commit/aa85df050c0e7fd67d5e9b0332e37b812f508c80))
- **odyssey-react-mui:** fixing tests to use getByRole and canvas ([cd7feed](https://github.com/okta/odyssey/commit/cd7feed17147397e5f79eed31e31d59ee17f562d))
- **odyssey-react-mui:** improve PasswordField docs ([6c1cd05](https://github.com/okta/odyssey/commit/6c1cd052ae11d870d2ad7f1413d719ebfc9c1c60))
- **odyssey-react-mui:** localizing the aria-label for the PasswordField component ([e9d332a](https://github.com/okta/odyssey/commit/e9d332a5f691742609533e679bb58d7f910c9a1b))
- **odyssey-react-mui:** make figcaption styles a fallback ([a4a232a](https://github.com/okta/odyssey/commit/a4a232a99964f683df9a913ec003b8c81219eed3))
- **odyssey-react-mui:** make Link a11y-compliant in all cases ([baf01c0](https://github.com/okta/odyssey/commit/baf01c0d6650b83a4b5db3e5bf7fad863d4a25f6))
- **odyssey-react-mui:** make text disabled color more a11y-friendly ([372a010](https://github.com/okta/odyssey/commit/372a010b934efc8421c42c8fa7d3a9323af8182f))
- **odyssey-react-mui:** override MuiBackdrop colors correctly ([972a2c3](https://github.com/okta/odyssey/commit/972a2c3090fd6f4827adfc14390d5798dec2ab50))
- **odyssey-react-mui:** pass variant and target props to Link ([6594fcd](https://github.com/okta/odyssey/commit/6594fcd801689518da4ec7df13fd33c8726bd44b))
- **odyssey-react-mui:** provide safety dec for input box-shadow ([9562e74](https://github.com/okta/odyssey/commit/9562e7482b69b005b7d48f2694890a3b5277693c))
- **odyssey-react-mui:** remove `body` from Typography type mods ([bb83940](https://github.com/okta/odyssey/commit/bb83940d4e1ff8e99dc0524ae17d76d1c67d1dad))
- **odyssey-react-mui:** remove color logic from Tabs label ([b05c0cc](https://github.com/okta/odyssey/commit/b05c0ccaefc62bd0545d2ebaa676cb7df76b700f))
- **odyssey-react-mui:** size and align icons correctly within Button ([7787bf0](https://github.com/okta/odyssey/commit/7787bf0d03da093dc4a94955e57240c9b11e7762))
- **odyssey-react-mui:** strip units from borderRadiusBase ([267d82a](https://github.com/okta/odyssey/commit/267d82a3d183ddbfda11e3774fca687bfbf1adaa))
- **odyssey-react-mui:** the Tooltip not working on Button ([7935b94](https://github.com/okta/odyssey/commit/7935b940dda9969aedaf16b7d9ef776352f7ec28))
- **odyssey-react-mui:** toggle aria label based on password ([405fd71](https://github.com/okta/odyssey/commit/405fd7155d8ac9bb5b697bbb8b4dad3c021a0e63))
- **odyssey-react-mui:** update default Tabs label color ([f79272e](https://github.com/okta/odyssey/commit/f79272ea5e7abc8ec878a6b8d8a7789339a932ea))
- **odyssey-react-mui:** updating descriptions for props ([12b9587](https://github.com/okta/odyssey/commit/12b9587cda9058ff00180e0cc7b2bcb4debeb27f))
- **odyssey-react-mui:** wrap long menu items. Add sane max-height ([#2381](https://github.com/okta/odyssey/issues/2381)) ([d3045a1](https://github.com/okta/odyssey/commit/d3045a1eece9e2d1aabdd1f999557e9a54a6485b))
- **odyssey-react-theme:** build fully qualified module specifiers ([a6a0abf](https://github.com/okta/odyssey/commit/a6a0abf98834b2022b987392ec6f30ef1f89196e))
- **odyssey-react:** [a11y] Infobox is now a div rather than aside ([19acd20](https://github.com/okta/odyssey/commit/19acd20cf6a67dc3ad1d85c396f36f9f912cb24f))
- **odyssey-react:** accessible focus states for Dismiss Button ([fc7546d](https://github.com/okta/odyssey/commit/fc7546d54599631125e53ca936bad54b4c987108))
- **odyssey-react:** add missing comma ([177ad7a](https://github.com/okta/odyssey/commit/177ad7a74b9e4102a34dddbf678244612271946e))
- **odyssey-react:** add missing id ([e061262](https://github.com/okta/odyssey/commit/e061262f578f7f680e8ac7ce66b234707286084d))
- **odyssey-react:** add relatively positioned containers to Checkbox and Radio ([1e48b51](https://github.com/okta/odyssey/commit/1e48b5180ce1ebfaadf2e72af4066881adf0ce70))
- **odyssey-react:** allow cx to handle preceding falsy values ([9fbb664](https://github.com/okta/odyssey/commit/9fbb6646924792ff0cbea13858dc3b317d9b5035))
- **odyssey-react:** allow eyes-storybook to fail and exit non zero ([d59d390](https://github.com/okta/odyssey/commit/d59d390469b3741bf13fc5886a6550c33adc959f))
- **odyssey-react:** allow Infobox to have content without extra space for heading ([93a67dd](https://github.com/okta/odyssey/commit/93a67ddbcfe0fde395f137fa67d318dbda51ce92))
- **odyssey-react:** allow postcss config to be used outside transformStyles context ([451febd](https://github.com/okta/odyssey/commit/451febd2a0026eb8d549442ccd54d50b02ba91c6))
- **odyssey-react:** browser support for indeterminate checkbox state ([6d9a166](https://github.com/okta/odyssey/commit/6d9a166fb654007e18a56768ab201d5e5bc1a002))
- **odyssey-react:** build fully qualified module specifiers ([60db4c6](https://github.com/okta/odyssey/commit/60db4c697dcec4f9eccae6a272e8c0bc82e0da03))
- **odyssey-react:** conditionally display aria-describedby attribute in TextInput component ([54a3863](https://github.com/okta/odyssey/commit/54a38632d6e40a28a754272c8c0d411b68c334a3))
- **odyssey-react:** conditionally display aria-describedby attribute to avoid a11y warnings ([fa83fd7](https://github.com/okta/odyssey/commit/fa83fd797e2cd650df0b3ba89cd67c1b108f0c43))
- **odyssey-react:** consolidate common css ([d8b18b3](https://github.com/okta/odyssey/commit/d8b18b3ddf0cefb7d6c28a16fc03b0c942f56a17))
- **odyssey-react:** constrain FieldGroup width ([#1135](https://github.com/okta/odyssey/issues/1135)) ([d1334ca](https://github.com/okta/odyssey/commit/d1334ca8c998e15589e7e033c16a2f90bcb166e2))
- **odyssey-react:** disabled text color for Select ([38445f2](https://github.com/okta/odyssey/commit/38445f214c9218f88aa2d9c3315e9272b33b884a))
- **odyssey-react:** displayName for withStyles HOC ([cd14966](https://github.com/okta/odyssey/commit/cd14966a225e1d9b5b4af0978595c0dc8f9a7f7c))
- **odyssey-react:** english leak for Select ([c315342](https://github.com/okta/odyssey/commit/c315342e7d776775673a6b85afcf2865ca177a85))
- **odyssey-react:** english leak for Toast ([18fe14e](https://github.com/okta/odyssey/commit/18fe14eebdb2797fd2e86f71e9d1ab6e6de924c2))
- **odyssey-react:** fix failing Field related tests ([0fd1fe0](https://github.com/okta/odyssey/commit/0fd1fe0230bc48ab89f3955f865d988c52c3aabd))
- **odyssey-react:** fix failing test ([d6eb04c](https://github.com/okta/odyssey/commit/d6eb04cf55892257537f25433d2a14cf954b4c2c))
- **odyssey-react:** fix Infobox icon alignment ([9ed9e8e](https://github.com/okta/odyssey/commit/9ed9e8ecf19d2c420132863310fc48817aaf8314))
- **odyssey-react:** fix Link display issues ([#1045](https://github.com/okta/odyssey/issues/1045)) ([082d862](https://github.com/okta/odyssey/commit/082d862e35ca3ca41aa051b81348722312c54416))
- **odyssey-react:** fix mobile Banner margins ([36dcc91](https://github.com/okta/odyssey/commit/36dcc91059a83e951ea06692e704404c30fcd577))
- **odyssey-react:** fix Search Icon layer height ([b597d73](https://github.com/okta/odyssey/commit/b597d739cc95792476043eb2a96cefcb34de8537))
- **odyssey-react:** fix TextArea storybook side nav layout ([56a8451](https://github.com/okta/odyssey/commit/56a84515cff953b13698ffc8fa9c92597e7d5e24))
- **odyssey-react:** fix types path ([674ba20](https://github.com/okta/odyssey/commit/674ba2011ea81b7a8e15d1125b0a35fdca536c29))
- **odyssey-react:** fixes visual blemishes in Select styling ([d52d054](https://github.com/okta/odyssey/commit/d52d05479d1b592f372f233c9da50b0c9ae20527))
- **odyssey-react:** improve keyboard focus behavior for Modal component ([c5d8481](https://github.com/okta/odyssey/commit/c5d84816242122a05038289d4ce828aed650e222))
- **odyssey-react:** improve List children type annotation ([1676b58](https://github.com/okta/odyssey/commit/1676b58ca7f0f1f680eb78bf72f3acd612ff6c39))
- **odyssey-react:** input height for multiple Select ([5cf6a79](https://github.com/okta/odyssey/commit/5cf6a79d27324369fb6c87608eb6e7a617424681))
- **odyssey-react:** Link Icons now match text height ([6deee76](https://github.com/okta/odyssey/commit/6deee765b215893991c034beaac63dfe7159d7d1))
- **odyssey-react:** make Description List IE11-friendly ([0c1e040](https://github.com/okta/odyssey/commit/0c1e0406d429b008eb2c4265df9796bfc22c5f99))
- **odyssey-react:** make invalid border behavior consistent ([67398cf](https://github.com/okta/odyssey/commit/67398cf8d33cf52aaedd9d1a2aceacb24c54a8f6))
- **odyssey-react:** missing error border ([fbbfbc1](https://github.com/okta/odyssey/commit/fbbfbc146c00cc4bfe8d9cc6a945dd8ad49253da))
- **odyssey-react:** modal overflow is now visible (ex: dropdowns) ([f97d399](https://github.com/okta/odyssey/commit/f97d3997e44e53e5baf3f93e7d732fb8041f53bd))
- **odyssey-react:** move prepublish to prepack script ([eb79af7](https://github.com/okta/odyssey/commit/eb79af7fb70543134d452e132db411847d4f7ee8))
- **odyssey-react:** move react to peer dependencies ([a0f876b](https://github.com/okta/odyssey/commit/a0f876b8cc174fcc07a8995b15d00c0fd93a07a6))
- **odyssey-react:** MultiSelect dismissal is visible again ([c7a9573](https://github.com/okta/odyssey/commit/c7a9573beb0e9766fcd3b2961803ef926ab3821f))
- **odyssey-react:** multiselect height no longer changes on selection ([1a86b1c](https://github.com/okta/odyssey/commit/1a86b1c1557182c6fc5bd866d7088708cc429ad6))
- **odyssey-react:** post merge linting errors ([d0e3f0b](https://github.com/okta/odyssey/commit/d0e3f0b575d65ed10d180190fce084e8e476ae42))
- **odyssey-react:** production postcssrc config ([07bec04](https://github.com/okta/odyssey/commit/07bec0497cc095c3211af1709f38403fc76c2ef8))
- **odyssey-react:** prop types for Title ([c1c07df](https://github.com/okta/odyssey/commit/c1c07df7d7aed60ba96ed353b99f3bf1e5932213))
- **odyssey-react:** remove inherited color from props for StatusProps ([704b226](https://github.com/okta/odyssey/commit/704b22652d8cb3182677d8eacb554b1606d0f512))
- **odyssey-react:** remove stray console log ([48cde40](https://github.com/okta/odyssey/commit/48cde40b3e60ba76d65e0c80d88ec1e01b09a2ea))
- **odyssey-react:** remove unnecessary build storybook script ([3ce7bb9](https://github.com/okta/odyssey/commit/3ce7bb9dc03e12af688469f375bdd048768486af))
- **odyssey-react:** required prop default to true ([0ad6b7a](https://github.com/okta/odyssey/commit/0ad6b7aaa4c95b82b8108976394e77b830d52e69))
- **odyssey-react:** resolve react-hook violations ([0a0fa4f](https://github.com/okta/odyssey/commit/0a0fa4f81fa7dd8b24bb98e231eae4c20ff71d1f))
- **odyssey-react:** show invalid border ([fe3e025](https://github.com/okta/odyssey/commit/fe3e0251cf8b13d92d0a3a669f03098e542458ad))
- **odyssey-react:** static storybook build ([f07add5](https://github.com/okta/odyssey/commit/f07add5c66bc46679ce9b92bf94aba85d9885fc1))
- **odyssey-react:** swap children to ReactText type ([ef0a24c](https://github.com/okta/odyssey/commit/ef0a24cb7bb2147d2d3d36cbe2751039195df360))
- **odyssey-react:** switch ternary for status label ([0f0d7bb](https://github.com/okta/odyssey/commit/0f0d7bbb70fdfc66c2bc321e0c02daa983fe1c63))
- **odyssey-react:** TableSortButton padding now accounts for two Icons ([368d509](https://github.com/okta/odyssey/commit/368d50998c9afae168166f993be6c388348a4673))
- **odyssey-react:** ts docgen for Checkbox ([7fa03ff](https://github.com/okta/odyssey/commit/7fa03ff29c2f2a7f1846e94c7cb62c27b63cfdea))
- **odyssey-react:** ts docgen for Infobox ([11bde84](https://github.com/okta/odyssey/commit/11bde848ee00bec4486510fcb820f914c087ff50))
- **odyssey-react:** ts docgen for Link ([227bd10](https://github.com/okta/odyssey/commit/227bd1072633356d9bdd7c4bbe690b525317ec43))
- **odyssey-react:** ts docgen for List ([fb67c39](https://github.com/okta/odyssey/commit/fb67c39653aaa57c229aa3d0c50b547e61342e2c))
- **odyssey-react:** update css so that the icon is sized correctly ([f6987fa](https://github.com/okta/odyssey/commit/f6987fa786f9822765485619583e2caaca384d81))
- **odyssey-react:** update input borders when value is invalid ([635ca4c](https://github.com/okta/odyssey/commit/635ca4c2cba182abe574ff525432f781c6b82ab8))
- **odyssey-react:** update Tab states to be more accessible ([fd0508f](https://github.com/okta/odyssey/commit/fd0508f44096172da4ad46623150bc3e79e56d63))
- **odyssey-react:** update Tabe story with title prop and removal of Table.Container ([e29a466](https://github.com/okta/odyssey/commit/e29a466a0aa094224c892aa5daaa6274d3e9b53e))
- **odyssey-react:** updated broken test for table sort indicator ([#1066](https://github.com/okta/odyssey/issues/1066)) ([bf3fe59](https://github.com/okta/odyssey/commit/bf3fe596266e7572c1ab988b44a321f67e6bc978))
- **odyssey-react:** updated svgr script to take output from congif ([866db7c](https://github.com/okta/odyssey/commit/866db7cf79e9d64b0fd4aeb4cd5433970100cef6))
- **odyssey-react:** use closure for icon obj ([6bfc783](https://github.com/okta/odyssey/commit/6bfc7834dd3dd4ff9816321a00ef54be8c682c43))
- **odyssey-storybook:** add Field.docgen to fix props table ([f2672bc](https://github.com/okta/odyssey/commit/f2672bc85926a6cdf1ac01730cb7de4b94fd2f70))
- **odyssey-storybook:** add Infobox stories with only heading and content ([3e3e401](https://github.com/okta/odyssey/commit/3e3e4018fb7a5fba66b854d0fdeec0ac8d58f309))
- **odyssey-storybook:** controls for Button theme story ([7301868](https://github.com/okta/odyssey/commit/7301868c0d07990af37f74dd97b3bccdb48b7e6b))
- **odyssey-storybook:** correct spelling of 'dismissible' in props, styles, and docs ([55c8ecb](https://github.com/okta/odyssey/commit/55c8ecb3a8cfb1b02a2d4a3c148a778138736602))
- **odyssey-storybook:** fix eslint error, remove unnec IE11 compat ([443dbeb](https://github.com/okta/odyssey/commit/443dbebd502edf0242333452038e10d5e51e3a21))
- **odyssey-storybook:** fix font-family display in MUI components ([91a80c1](https://github.com/okta/odyssey/commit/91a80c1fbc1c94875bf83fde33296f22a81dedf1))
- **odyssey-storybook:** fix nested story references ([f0b26a1](https://github.com/okta/odyssey/commit/f0b26a1e9c97cd8db99eba577494ed84f9cc9cce))
- **odyssey-storybook:** improve Button doc stories ([2f7fdf0](https://github.com/okta/odyssey/commit/2f7fdf0dc3d7cd51a604d71d7920fc5155897ed4))
- **odyssey-storybook:** improve NativeSelect doc stories ([d2e4044](https://github.com/okta/odyssey/commit/d2e404412a90fe07ec78c947097643b408f0f5a1))
- **odyssey-storybook:** include static toast stories for docs ([6d8fa58](https://github.com/okta/odyssey/commit/6d8fa581e4aa96fd9316cf5641dd869ec449af15))
- **odyssey-storybook:** prevent main babel config load ([161785d](https://github.com/okta/odyssey/commit/161785d548e3362bf25f329d9a0ea352964935df))
- **odyssey-storybook:** restore defaultValues for RadioGroup ([4ba8ebd](https://github.com/okta/odyssey/commit/4ba8ebd6d633c3502284dab573414766bb3493d7))
- **odyssey-storybook:** stories were broken because templates don't have .args ([7f7343a](https://github.com/okta/odyssey/commit/7f7343ac8e03130f322b427d612937963d781f1e))
- **odyssey-storybook:** updated deprecated prop in box ([5658844](https://github.com/okta/odyssey/commit/5658844100d0f427ff4ff7685ccc63a2e4211a97))
- **odyssey:** numerical data should not flip in RTL ([#1003](https://github.com/okta/odyssey/issues/1003)) ([065119f](https://github.com/okta/odyssey/commit/065119ff8e389b41a4de6268f4036978a6239416))
- onchange for autocomplete in datafilters ([e82bbd5](https://github.com/okta/odyssey/commit/e82bbd5a5bee5e6cb5d3768af3aafd14496d76e2))
- onchange for autocomplete in datafilters ([5e831cd](https://github.com/okta/odyssey/commit/5e831cd977db27e088a41d8f07683a87be71caa1))
- onClose prop type ([4c2052f](https://github.com/okta/odyssey/commit/4c2052f7d3f449dafdac892b2e1bbeb8cb7ceacc))
- onGlobalFilterChange should fire when string removed ([#1970](https://github.com/okta/odyssey/issues/1970)) ([1c424b9](https://github.com/okta/odyssey/commit/1c424b9ac86547f4fb55b955f240f24fac83cb2b))
- optional side nav in Narrow UI Shell ([#2515](https://github.com/okta/odyssey/issues/2515)) ([7528894](https://github.com/okta/odyssey/commit/7528894c81abb02011c034fd8aadfb49a7018b7e))
- password input wasn't using useUniqueId ([cf9435c](https://github.com/okta/odyssey/commit/cf9435c7f1402595bd5bb53571726f210445c723))
- possible fix for deployment script ([#1679](https://github.com/okta/odyssey/issues/1679)) ([60b49fe](https://github.com/okta/odyssey/commit/60b49feb6c0d399c54a399e7fd7b22c56ea7cd1b))
- prettier adjustments ([cd7111c](https://github.com/okta/odyssey/commit/cd7111c9c510591db866831c58db3ed6f8e6466f))
- prevent mixing old and new button props ([7aed65b](https://github.com/okta/odyssey/commit/7aed65be175c12525c9aee5fca18af0251dd2fec))
- provide fallback for env variable ([b438a51](https://github.com/okta/odyssey/commit/b438a510b3495c0bc83b7de001d2d75d084de890))
- pulled out TextField into separate components ([#1744](https://github.com/okta/odyssey/issues/1744)) ([0b7a412](https://github.com/okta/odyssey/commit/0b7a41290eb1a60693ee827f45e240531e7fbbcb))
- radio button disabled no longer reacts to hover ([#948](https://github.com/okta/odyssey/issues/948)) ([47b3b5a](https://github.com/okta/odyssey/commit/47b3b5a790a29be64121929901282f256f11a66b))
- re-add support for "callToAction" button usage ([0eb6ec7](https://github.com/okta/odyssey/commit/0eb6ec704ba6a0a9da12dcd6d864a6d1d1421915))
- remove ":" from ScreenReaderText ([37393e5](https://github.com/okta/odyssey/commit/37393e5025a3b8694074554de8c74e33feebc5a7))
- remove added dep / prop ([a349727](https://github.com/okta/odyssey/commit/a3497270d0369fa3bd0b1d8571fef698d28c27c4))
- remove all unapproved code and documentation ([5c0d20a](https://github.com/okta/odyssey/commit/5c0d20a74f540d4588ff9a0e4f0ab05e3bebfc6e))
- remove border from default status lamp ([5bacb73](https://github.com/okta/odyssey/commit/5bacb73d76662e6d4c4a5423fdf6cb96ac677913))
- remove invalid pseudo element from theme overrides ([#2310](https://github.com/okta/odyssey/issues/2310)) ([fea0793](https://github.com/okta/odyssey/commit/fea0793acf0800494270a87e4e5d65129942b99e))
- remove irrelevant and confusing items ([06891c4](https://github.com/okta/odyssey/commit/06891c4ad2d88ead4ba46d0df90ab2e57b5a1063))
- remove references to babel-preset package ([#2477](https://github.com/okta/odyssey/issues/2477)) ([6c2564d](https://github.com/okta/odyssey/commit/6c2564dc4a08c79268d30da93bf94a82481c6c81))
- remove tertiary button from example ([2598aa7](https://github.com/okta/odyssey/commit/2598aa7a04e78e9d547b3e149efdd122028a4c09))
- remove underscore from used parameter name ([aff2083](https://github.com/okta/odyssey/commit/aff20830140508f878c24f3256d83d642f16eda9))
- remove unnecessary Lerna ignore for publishing ([#1694](https://github.com/okta/odyssey/issues/1694)) ([1660b82](https://github.com/okta/odyssey/commit/1660b826508ab60b993cae44508bed5be8e86598))
- remove unneeded import ([209574c](https://github.com/okta/odyssey/commit/209574cadba0139b08ccd37110647cb8c946dd8a))
- remove unused flags ([548432b](https://github.com/okta/odyssey/commit/548432beee6cd4f3b84debd9622bec68c61543f7))
- remove unused forwardRef from Icon and Toast ([bdfd1b1](https://github.com/okta/odyssey/commit/bdfd1b1a523579c3c6699915957197f5dc67776a))
- remove unused Storybook Coverage bacon script ([19168a4](https://github.com/okta/odyssey/commit/19168a4610030c55db45303eb0e41e3f143cd463))
- remove unused type ([#2112](https://github.com/okta/odyssey/issues/2112)) ([9083d7c](https://github.com/okta/odyssey/commit/9083d7c7a6a2088fb5b40290d1a2c2e047f3d354))
- remove vestigial AlertProps import ([af7883b](https://github.com/okta/odyssey/commit/af7883b3c54257e5deeeca6db6ff9e62580c9694))
- remove vestigial Box import ([b12a589](https://github.com/okta/odyssey/commit/b12a589e68682c620e47bffda7eac6b367ac7b4e))
- removed @react-aria/focus ([573a9af](https://github.com/okta/odyssey/commit/573a9afccb3cfb7102333070cb2a28e8c6eab2ed))
- removed classes prop from Typography components ([#1989](https://github.com/okta/odyssey/issues/1989)) ([889f369](https://github.com/okta/odyssey/commit/889f3697582da68f71f2db801c1e7702a29fd9f5))
- removed explicit displayName from MenuItem ([ab84734](https://github.com/okta/odyssey/commit/ab84734a4f8dc11aba42f56818bce59dbd469ddf))
- removed Nx caching from Lerna ([16ad137](https://github.com/okta/odyssey/commit/16ad1376f1bdc795a68ab0fa2774f58785822dee))
- removed nx.json ([82c2966](https://github.com/okta/odyssey/commit/82c29667dd9b8b7f8ee27cccafc93c010ac31a38))
- removed OdysseyCacheProvider from OdysseyThemeProvider ([#2110](https://github.com/okta/odyssey/issues/2110)) ([9106341](https://github.com/okta/odyssey/commit/9106341d37fc57d8c2edf57db9683acdb065c73e))
- removed potentially problematic nx.json ([d9f9b1d](https://github.com/okta/odyssey/commit/d9f9b1da6d4142363890ea5442e780d9fbb96006))
- removed text showing current tab from story ([e31ebed](https://github.com/okta/odyssey/commit/e31ebeda30b700bc8bb40caf5e7729feb8c212bc))
- removed unnecessary useNx in lerna.json ([b63d92e](https://github.com/okta/odyssey/commit/b63d92e1a16059552b5af4b79e986cef6770e440))
- removed unused Checkmark from docs ([d305bd1](https://github.com/okta/odyssey/commit/d305bd123159f248b2af67196e01d7f30eb5e84e))
- removed unused imports in Storybook main.js ([4bcac94](https://github.com/okta/odyssey/commit/4bcac94d2054b16aa3f95971da477c2bd6e6ecd6))
- rename new variant ([28466a4](https://github.com/okta/odyssey/commit/28466a46c8a254f543f595d2abf26115eff7b66b))
- rename tests ([85b59a0](https://github.com/okta/odyssey/commit/85b59a02d8999c1d4cd6d9fc7c86556266c63c63))
- renamed inType to inputType ([dd67213](https://github.com/okta/odyssey/commit/dd67213a3ed6ce81dc322402b14886ecf5e53f88))
- renderValue was missing a useCallback wrapper ([#1800](https://github.com/okta/odyssey/issues/1800)) ([40d9566](https://github.com/okta/odyssey/commit/40d95669bf9d1f394aeb163fc41d46823f312d7f))
- resolve eslint error ([6be8bd0](https://github.com/okta/odyssey/commit/6be8bd0ca6f333949d80cbe59e28fac48528388b))
- resolve missing peer dependencies ([36a85d6](https://github.com/okta/odyssey/commit/36a85d6543b53216edab1a61ffec2d883bdaed89))
- resolve missing types in package ([#2087](https://github.com/okta/odyssey/issues/2087)) ([5b122fd](https://github.com/okta/odyssey/commit/5b122fdc2a2829803d20ad8639b2df1bc2e696cc))
- resolve type issues in storybook ([1e11cbe](https://github.com/okta/odyssey/commit/1e11cbe40299c62c6a47a419ef0026d932765129))
- restyle side nav in UI Shell ([#2528](https://github.com/okta/odyssey/issues/2528)) ([4a93e9c](https://github.com/okta/odyssey/commit/4a93e9c20dc70a9b0f4b17cb74e7737118182358))
- restyle side nav in UI Shell ([#2528](https://github.com/okta/odyssey/issues/2528)) ([4e2c312](https://github.com/okta/odyssey/commit/4e2c3124ae058ae237d24c579f99345e701ce387))
- revert [#2013](https://github.com/okta/odyssey/issues/2013) ([#2029](https://github.com/okta/odyssey/issues/2029)) ([9f75603](https://github.com/okta/odyssey/commit/9f7560336221ea00014b21627488932ade2d6e16))
- revert changes for radio group stories ([b9e3007](https://github.com/okta/odyssey/commit/b9e30071649ff9a0a723b2aa4d546a16973bd43f))
- revert last commit ([beefba3](https://github.com/okta/odyssey/commit/beefba3fe35de567abed72c914048e2662f35b0f))
- revert stories update ([47d5dc4](https://github.com/okta/odyssey/commit/47d5dc4b7f8756648fe20adbb5e267c9352f694a))
- revert test updates ([a32e9d7](https://github.com/okta/odyssey/commit/a32e9d7e1aebf81f21769df61039978dbd613c58))
- revert type change ([9d9e16b](https://github.com/okta/odyssey/commit/9d9e16b83cc3047b7dd6c5eb7e8027b2dd0898cb))
- row indicator issue when no result in DataView ([#2536](https://github.com/okta/odyssey/issues/2536)) ([bb8fd41](https://github.com/okta/odyssey/commit/bb8fd41ef16b5f22ca0bffa0d6cb201115d2d57e))
- run build a second time before doing a typecheck ([56d85cd](https://github.com/okta/odyssey/commit/56d85cda5812b0e27bec630c7b160a3b71eaf212))
- select multioption not rendering text when you use an options object ([#2323](https://github.com/okta/odyssey/issues/2323)) ([4bafbb9](https://github.com/okta/odyssey/commit/4bafbb99e03e52ad572fba9049013c058c75da38))
- separated InputProps and params in Autocomplete ([a93542c](https://github.com/okta/odyssey/commit/a93542c6238ab56a0a06075aceb5cf0997ceb7f1))
- shadow DOM function using wrong return value ([#2043](https://github.com/okta/odyssey/issues/2043)) ([c701afb](https://github.com/okta/odyssey/commit/c701afb6b43fd52cbfd486cbaa41fdde65b6ba30))
- shell content area overlaps side nav in mobile view ([#2497](https://github.com/okta/odyssey/issues/2497)) ([e37b872](https://github.com/okta/odyssey/commit/e37b87285b011f111a5199d93c7d340e7423b64c))
- shell content area overlaps side nav in mobile view ([#2497](https://github.com/okta/odyssey/issues/2497)) ([63a09a1](https://github.com/okta/odyssey/commit/63a09a1fbc3a17947e34db407734d4c717f70f49))
- show code block in storybook ([b2bd444](https://github.com/okta/odyssey/commit/b2bd444d11af21ef3aa53fde651863c84f763f13))
- show form components with different attribute settings in storybook for visual testing ([f21a9eb](https://github.com/okta/odyssey/commit/f21a9eb028308b6c2c9d97e84d30392ad8ec8e1d))
- side nav collapsed with session state in medium view ([#2549](https://github.com/okta/odyssey/issues/2549)) ([dad8f8b](https://github.com/okta/odyssey/commit/dad8f8b036c03f9298f24f4c74d8d4e8553357f9))
- side nav collapsed with session state in medium view ([#2549](https://github.com/okta/odyssey/issues/2549)) ([56af886](https://github.com/okta/odyssey/commit/56af886702d48b3b43639bafe781d5800f695794))
- side nav stuck closed after clicking item in narrow view ([#2535](https://github.com/okta/odyssey/issues/2535)) ([c3b167d](https://github.com/okta/odyssey/commit/c3b167de0a543e44edf788fa20d2482ffe394752))
- sidenav expand element z-index should be higher than topnav ([#2503](https://github.com/okta/odyssey/issues/2503)) ([8fa4e58](https://github.com/okta/odyssey/commit/8fa4e58d759750853170fa9990e0193e7152a9c7))
- sidenav expand element z-index should be higher than topnav ([#2503](https://github.com/okta/odyssey/issues/2503)) ([1a8e36c](https://github.com/okta/odyssey/commit/1a8e36c2311a5eaa0231d645f4072b6d7b0e1607))
- sidenav footer component does not use the theme background color ([#2489](https://github.com/okta/odyssey/issues/2489)) ([bb4538d](https://github.com/okta/odyssey/commit/bb4538dcfb27c64575c27a426e7f4fe08850a251))
- SideNav link atop nested items for Enduser ([#2534](https://github.com/okta/odyssey/issues/2534)) ([30d6261](https://github.com/okta/odyssey/commit/30d6261679569994993b2e5d0ad8f8301e07aae3))
- skipped another snapshot test only failing in GitHub Actions ([c56de33](https://github.com/okta/odyssey/commit/c56de335cbc94fe62239519613b0b975440be534))
- skipped snapshot test that only breaks in GitHub Actions ([0c0c315](https://github.com/okta/odyssey/commit/0c0c315f8425034bd5fa3c7c008b86057cf5cb83))
- some adjustments ([01e244a](https://github.com/okta/odyssey/commit/01e244ab114776e5772d7c25a8cb204ca831cb00))
- some TS errors went through the cracks ([#1986](https://github.com/okta/odyssey/issues/1986)) ([49f891f](https://github.com/okta/odyssey/commit/49f891f80ed3419c04ef1eec5dfee8a860811e5e))
- split OdysseyThemeProvider and OdysseyCacheProvider ([16a6ce3](https://github.com/okta/odyssey/commit/16a6ce3672a634e3450545ffe8c41a70db1b7fb3))
- static tables to always have virtualization enabled ([#1967](https://github.com/okta/odyssey/issues/1967)) ([f4362ce](https://github.com/okta/odyssey/commit/f4362ce45e7f70aa3667b361f4696af063a78612))
- storybook not loading new themed versions ([2a321f6](https://github.com/okta/odyssey/commit/2a321f6673f9f40efb93cffb35ebbc04d4986429))
- storybook pages now show correct code examples ([d3f1100](https://github.com/okta/odyssey/commit/d3f110009b273183305650142b4a3ea5e653b9a4))
- storybook tests ([2b3f92d](https://github.com/okta/odyssey/commit/2b3f92dfdceecef3fd425d9040bbfaef2b22249c))
- style in breadcrumbs ([a01ab07](https://github.com/okta/odyssey/commit/a01ab079397ad8d570e44e5573e1e9dd2e41c0b8))
- support controlled and uncontrolled states in form components ([#2045](https://github.com/okta/odyssey/issues/2045)) ([eacf2b4](https://github.com/okta/odyssey/commit/eacf2b496e0650388c8f0bc6015c88a3fc1ef47d))
- tabs story using number, not string ([81dcd74](https://github.com/okta/odyssey/commit/81dcd7408df74aa8e2168962e85d421974571068))
- temporarily remove `type: "module"` from odyssey-react-mui ([5fde17a](https://github.com/okta/odyssey/commit/5fde17a72970174a69a27080763e66b91e9d1cfb))
- tests ([a2d7ec9](https://github.com/okta/odyssey/commit/a2d7ec9144456e0abe3d0bd8c249d38dedf82b2d))
- tests ([5a8dd46](https://github.com/okta/odyssey/commit/5a8dd4626ddb6e7bc8ea963b5bfb8c3d9fae2266))
- text update, follow HTML-style prop additions ([a8eb111](https://github.com/okta/odyssey/commit/a8eb1111fa5891901af769e1fdd9af13c7d0d909))
- textAlign logical value in FormHelperText for RTL support ([19208d5](https://github.com/okta/odyssey/commit/19208d5aed4677d9198f56cd2da0598913e4b5e1))
- the UiShell should not have gray background or padding in app area ([#2428](https://github.com/okta/odyssey/issues/2428)) ([973e0f5](https://github.com/okta/odyssey/commit/973e0f53c64fc7f21c03f2776871b26338a0676c))
- theme type issues ([16f2b4d](https://github.com/okta/odyssey/commit/16f2b4da129901f63bc21c8dec89385604128d98))
- tooltip ([395047a](https://github.com/okta/odyssey/commit/395047ac00c0ec3656e2e6aa3088cbb176c3e73d))
- tooltip test ([d413a9e](https://github.com/okta/odyssey/commit/d413a9edcce6316bc5bf76e62a0e34325d759fc7))
- top-nav overflow with scrollbar ([a970e7e](https://github.com/okta/odyssey/commit/a970e7ecd1835ee36f08fb51bbefb0986eda51e1))
- type issue need cast to force union start type when using callback ([2f8f482](https://github.com/okta/odyssey/commit/2f8f482bb42737dca5f32e97384fe2c83f6f7cbb))
- type update for sidenavitem to ignore isSortable prop ([#2485](https://github.com/okta/odyssey/issues/2485)) ([bfae7b2](https://github.com/okta/odyssey/commit/bfae7b269a3e6021de4d3bb543120e7a66ac4580))
- types for Autocomplete in stories ([8d28a8c](https://github.com/okta/odyssey/commit/8d28a8c640dfccac92fdcad5af9bdc33759c9de3))
- UI Shell App Container ([#2495](https://github.com/okta/odyssey/issues/2495)) ([e93061c](https://github.com/okta/odyssey/commit/e93061cd7a4ac04c9b3167e52474c2f9568e48cd))
- uishell should allow horizontal scrolling if necessary ([#2493](https://github.com/okta/odyssey/issues/2493)) ([b134f23](https://github.com/okta/odyssey/commit/b134f237af9d1b7bf5d4ff8a80ea00405fabfe6b))
- undo unrelated test-runner change ([250fcd6](https://github.com/okta/odyssey/commit/250fcd620d1dfb53cd95b639395c90dd8307a372))
- update bacon setup script ([35db26e](https://github.com/okta/odyssey/commit/35db26e86176006f2ab3bba2e2faaef09e5f149b))
- update callout storybook docs ([2ce411a](https://github.com/okta/odyssey/commit/2ce411ac3b07a98e2b9b052ea06170d936f832c3))
- update checklist ([bd9af91](https://github.com/okta/odyssey/commit/bd9af91d810dd55e7a55ce980e1bf979c59e0282))
- update displayName for Autocomplete ([#1983](https://github.com/okta/odyssey/issues/1983)) ([65abc8e](https://github.com/okta/odyssey/commit/65abc8e99949d9bafacace4a5591dec93ca3cc1f))
- update github workflows to point to `main` ([8e8abe5](https://github.com/okta/odyssey/commit/8e8abe5347fa4eb13f2a832466bf1516d9a3ab52))
- update glob to v9 ([#2275](https://github.com/okta/odyssey/issues/2275)) ([c4d73ea](https://github.com/okta/odyssey/commit/c4d73eaf2ae972ad4b9afda13428bd96f6b626e0))
- update language ([f998b6a](https://github.com/okta/odyssey/commit/f998b6a30fc843bb39b525d9bcc7675ca4d1506e))
- update physical CSS properties (_-left, _-right) to use logical CSS counterpart for RTL support ([08ac38c](https://github.com/okta/odyssey/commit/08ac38c303d01de7a8c5b9ea2600a0bfec3acb5e))
- update RadioGroup params in other stories ([378dbea](https://github.com/okta/odyssey/commit/378dbea71a959986dd20132a76a0018bc254d01e))
- update roadmap page ([bf2af54](https://github.com/okta/odyssey/commit/bf2af54bae0109ddca86006d5bc648104ccd1391))
- update story ([b453549](https://github.com/okta/odyssey/commit/b453549866aa997988bba568f479ce66084d377b))
- update story to fix a11y test ([63c0e62](https://github.com/okta/odyssey/commit/63c0e623cdcb4faad64af03c0ee80e9cf3952b08))
- update storybook build config ([a91ca17](https://github.com/okta/odyssey/commit/a91ca173307975a22c2d6976f04fc2281516bb16))
- update storybook to show Label not Title ([9378fae](https://github.com/okta/odyssey/commit/9378faeead9e226150d448c19acd99154cace297))
- update style of empty state in DataView ([#2552](https://github.com/okta/odyssey/issues/2552)) ([80627f5](https://github.com/okta/odyssey/commit/80627f5f7b07f96e50b09e462045e75879e4a170))
- update test runner to preVisit ([f948a1f](https://github.com/okta/odyssey/commit/f948a1f600486e14491b4b86df889282ac2fbad3))
- Update Test Selector types and improve functionality ([#2333](https://github.com/okta/odyssey/issues/2333)) ([7039009](https://github.com/okta/odyssey/commit/703900947861dfb36b8996414130a8db3414ccfa))
- update tests ([3aa9976](https://github.com/okta/odyssey/commit/3aa9976ac37de4bc5b82833b7d94c1e15604a0a4))
- update type of onClose for lintert ([6983d7d](https://github.com/okta/odyssey/commit/6983d7d5aad1864593579a3e9d9df6c2c5f1b137))
- updated @svgr/cli ([41dff60](https://github.com/okta/odyssey/commit/41dff6061b237a1937b02f0786e7daaf1e6465cb))
- updated Babel and Postcss dependencies ([fc5a214](https://github.com/okta/odyssey/commit/fc5a214171866fdc1c883e7f1e03c622aa580ef1))
- updated Babel to latest to fix yarn install issues ([5eccaf0](https://github.com/okta/odyssey/commit/5eccaf0470eb6b6d36c36ce11301dbd7f7748652))
- updated lerna not working with changed files Yarn rc ([#1682](https://github.com/okta/odyssey/issues/1682)) ([b24f346](https://github.com/okta/odyssey/commit/b24f346985da94f2a269e9c553bb55e7fb832047))
- updated Lerna to v5 ([eb314dc](https://github.com/okta/odyssey/commit/eb314dc26bf8386418496ae963186cabda0ac9e3))
- updated Migration doc ([87c37ca](https://github.com/okta/odyssey/commit/87c37caa7ae39733ddd378a45f8a275af3ac670d))
- updated Node.js versions in Bacon scripts ([7a7b133](https://github.com/okta/odyssey/commit/7a7b133bca924dbf0cbe5949c998bc5aaeb23e1b))
- updated Odyssey Labs exports and theme ([080ac14](https://github.com/okta/odyssey/commit/080ac1409c5e2eb8705dbc11bf499fd53eb6197b))
- updated peerDependencies for odyssey-react-mui to restrict the Material UI version ([d599952](https://github.com/okta/odyssey/commit/d599952cd923a46c78096333e47db801524a9922))
- updated per PR comments ([e436890](https://github.com/okta/odyssey/commit/e436890a1eaedffc5ba382b88f1e6271fad4861b))
- updated prop names ([1a73aa8](https://github.com/okta/odyssey/commit/1a73aa8aa1197e47795cda7b54382deb9ed56628))
- updated Stylelint rules and linting issues ([8fe0791](https://github.com/okta/odyssey/commit/8fe0791f303013484b17f99e8f60a789dbbbb3c0))
- updated Tabs stories to remove more unused boilerplate ([0a60f36](https://github.com/okta/odyssey/commit/0a60f36878a98413ce5695e1d1d9143ba5de5713))
- updated vulnerable packages per Snyk ([#2268](https://github.com/okta/odyssey/issues/2268)) ([1efe177](https://github.com/okta/odyssey/commit/1efe177f79c2a13a8d2c942c472120b30d42410f))
- updates axios, body-parser libraries ([#2357](https://github.com/okta/odyssey/issues/2357)) ([7bc1deb](https://github.com/okta/odyssey/commit/7bc1deb4dc89218882750330aa023626d73b9fa7))
- updates based on PR feedback ([9496a99](https://github.com/okta/odyssey/commit/9496a990797a61c023e9ef0420f71c977ccf696c))
- updates per review feedback ([10cf21e](https://github.com/okta/odyssey/commit/10cf21ef22c13e3affb1cec57ba3bb8e8b218256))
- upgrade caniuse-lite ([c6dd13e](https://github.com/okta/odyssey/commit/c6dd13e91abff7eb5dd914f681d29a5816b407d9))
- Upgrade every package ([#2136](https://github.com/okta/odyssey/issues/2136)) ([89b6534](https://github.com/okta/odyssey/commit/89b65342755a30d0e947f5ffb75e6bbe00268442))
- upgrade Lerna to 5.5.4 ([4d2607e](https://github.com/okta/odyssey/commit/4d2607e0467259cf95932eb993a5b36d7ffcc6e5))
- upgrade node-fetch version ([70fded7](https://github.com/okta/odyssey/commit/70fded79b43d15a950a2e5bfce8a453743a05ce2))
- upgrade react types to fix component type from memo wrapper ([#2144](https://github.com/okta/odyssey/issues/2144)) ([ead53ee](https://github.com/okta/odyssey/commit/ead53ee7b2485569b711474a936cf7204cef7ee8))
- upgrade tar version ([17b30cb](https://github.com/okta/odyssey/commit/17b30cb3c86840272ca6e99ae31f0fe1c7351655))
- upgrade vrt ([#2180](https://github.com/okta/odyssey/issues/2180)) ([e2199bb](https://github.com/okta/odyssey/commit/e2199bb0650ed7cabf5d460a5cc9b29d1a3faa6f))
- upgraded @typescript-eslint/\* packages to remove ESLint plugin warning about estree ([bd9a3af](https://github.com/okta/odyssey/commit/bd9a3af5f316c3b9b5f368a146c967c77bab7a2d))
- upgraded eslint-plugin-import ([c37a96e](https://github.com/okta/odyssey/commit/c37a96eade7804acb8424ad24da2be52228ca373))
- upgraded Jest to v29 ([3872c7e](https://github.com/okta/odyssey/commit/3872c7e75ea017781dc8e53526055f232efcbf0b))
- upgraded libraries depending on minimist ([29dfd9b](https://github.com/okta/odyssey/commit/29dfd9bd1503277bde0217beb33c15ef4f541736))
- upgraded loader-utils and fastify for security ([#1734](https://github.com/okta/odyssey/issues/1734)) ([d6f3d27](https://github.com/okta/odyssey/commit/d6f3d27daefd1994059463ad33f9adceb35e36a0))
- upgraded Material UI to fix custom theme values ([a39077a](https://github.com/okta/odyssey/commit/a39077aad95227d8af5285ff6fdee24462f49b20))
- upgraded Material UI version in odyssey-storybook ([7afc5cf](https://github.com/okta/odyssey/commit/7afc5cffec9eb4099e2caa1c589ae9d9193a7a54))
- upgraded MUI icons ([c978ab6](https://github.com/okta/odyssey/commit/c978ab66375f649a9b66544dbc490cc0442cff2c))
- upgraded node-sass ([4dae8c2](https://github.com/okta/odyssey/commit/4dae8c23018e30731e87045802da61e4d312237e))
- upgraded webpack-dev-server and Storybook ([de2e43e](https://github.com/okta/odyssey/commit/de2e43ed3c14d0b7f0e5a257796fdcedd27b8c76))
- upgraded Yarn version in script ([f7d4bcb](https://github.com/okta/odyssey/commit/f7d4bcb847005fa4641fff2ef3cffcf46b5e61a7))
- upgrades Lerna version ([#1951](https://github.com/okta/odyssey/issues/1951)) ([303cc31](https://github.com/okta/odyssey/commit/303cc317b36731ff17e2e95754ca74260a1d216b))
- upgrades MUI version ([80bf886](https://github.com/okta/odyssey/commit/80bf8862611385cbef725058fa65ba096dad2e6f))
- use frozen lockfile for yarn install in ci ([b87afbe](https://github.com/okta/odyssey/commit/b87afbe9adfc12905cdb9389c6c5b1ed88211a9b))
- use frozen lockfile install for publish setup ([6c9c986](https://github.com/okta/odyssey/commit/6c9c9869999f3029ba346a0b0a88027d0067e557))
- use strings deployment env var assignment ([07f6a89](https://github.com/okta/odyssey/commit/07f6a8973459a53d2161817ff346d42ec7662709))
- use the original cwd instead of assuming ([#1681](https://github.com/okta/odyssey/issues/1681)) ([2d6469c](https://github.com/okta/odyssey/commit/2d6469c5a3b787862bb29281481e195713a5587f))
- use yarn override env variable in ci setup script ([a7d4d08](https://github.com/okta/odyssey/commit/a7d4d083749b75f8ddf9d1845d11930b6acd60b1))
- **vuepress-theme-odyssey:** fix sass compile ([4394e94](https://github.com/okta/odyssey/commit/4394e9459de5300a5b94091dc79075bff443d023))
- **vuepress-theme-odyssey:** fix sass compile ([8008b63](https://github.com/okta/odyssey/commit/8008b6379facda94a29f7363b5399176c2469843))
- vuln upgrade rollup versions ([#2456](https://github.com/okta/odyssey/issues/2456)) ([e11822c](https://github.com/okta/odyssey/commit/e11822c13dc1a21d44950202d36d28103c7bdec2))
- workspace:\* versions ([4540e7a](https://github.com/okta/odyssey/commit/4540e7a5570c67a1478a6f8afbb8dea8f69aea13))
- yarn 3 husky local install ([7ad0f04](https://github.com/okta/odyssey/commit/7ad0f040870181123f80074f30e9700d8d87d11a))
- yarn.lock ([7b6254c](https://github.com/okta/odyssey/commit/7b6254c6f5aa159ae4a0d793670b434a37c4e494))
- yarn.lock ([4e2270a](https://github.com/okta/odyssey/commit/4e2270a259f81381354e62e1caf6ef707ae74831))

### Reverts

- Revert "chore(odyssey-react): remove global css reset styles in favor of story decorator (#1056)" (#1067) ([e908884](https://github.com/okta/odyssey/commit/e90888482da6a52af94e2a0d24bbb1a0d228b0d6)), closes [#1056](https://github.com/okta/odyssey/issues/1056) [#1067](https://github.com/okta/odyssey/issues/1067)
- Revert "pull data from figma and generate token files" ([8371804](https://github.com/okta/odyssey/commit/83718041ae5c2f25f095bfabd07b9f1d8bf35756))

### Code Refactoring

- **odyssey-design-tokens:** define explicit exports and module type ([fdb56c5](https://github.com/okta/odyssey/commit/fdb56c552b8f7e876969ccdcf583522a727c776b))
- **odyssey-design-tokens:** removes prior space tokens from dict ([f35b3f5](https://github.com/okta/odyssey/commit/f35b3f5878df7dd94864bfdb4f5143ae724cb244))
- **odyssey-design-tokens:** renames "title" tokens to "heading" ([fd650fd](https://github.com/okta/odyssey/commit/fd650fdd4c5d57ebdba83445877db833076c7098))
- **odyssey-design-tokens:** set space scale under "scale" ([5ddbe65](https://github.com/okta/odyssey/commit/5ddbe65ea5844365389aef98599444734c47bda3))
- **odyssey-design-tokens:** update Shadow names and styles ([78d0fc7](https://github.com/okta/odyssey/commit/78d0fc75a24cfda4239379bf27b39893b02cbe7d))
- **odyssey-react-theme:** define explicit exports and module type ([f71a20b](https://github.com/okta/odyssey/commit/f71a20b32182eb0befa58be2e5f996b41bb2e87f))
- **odyssey-react:** Button - "dismiss" variant renamed to "floating" ([a5306a0](https://github.com/okta/odyssey/commit/a5306a08576cd14a02a7662fd282b0f89fad210a))
- **odyssey-react:** define explicit exports and module type ([6a194a5](https://github.com/okta/odyssey/commit/6a194a5fa035b8526b163735626d28e09c5df4ae))
- **odyssey-react:** Floating Button height is now consistent ([8263e99](https://github.com/okta/odyssey/commit/8263e99b3eaaf636d8f5f07ec44ce58d0f91b5d0))
- **odyssey-react:** remove data-testid="ods-tabs" from Tabs ([641a332](https://github.com/okta/odyssey/commit/641a332580aa74d7e66c313094cdb677b1ab9550))
- **odyssey-react:** remove data-testid="ods-toast-pen" from Toast ([8689746](https://github.com/okta/odyssey/commit/868974665efaa0f0218ff96f70d800a2b5364854))
- **odyssey-react:** remove global typography styles ([01f0b0e](https://github.com/okta/odyssey/commit/01f0b0e31d704516b48b634c343b4cf132f9275a))
- **odyssey-react:** remove heading from Banner ([a9d3c56](https://github.com/okta/odyssey/commit/a9d3c56903d00d03d8486f018c5ce2719ce7aa2b))
- **odyssey-react:** remove lineheight props from Heading ([d0538d0](https://github.com/okta/odyssey/commit/d0538d0d8b8d21b16d4244241e64c0af5875f87d))
- **odyssey-react:** rename Table prop "title" to "heading" ([1aa9bd1](https://github.com/okta/odyssey/commit/1aa9bd19629aecd0a9c4a632b700a35da5935086))
- **odyssey-react:** rename Tag to TagList ([6bdbfa6](https://github.com/okta/odyssey/commit/6bdbfa66b93dc83d34913aea9e526446edb4938b))
- **odyssey-react:** rename TextArea textareaRef prop to ref, forward spread rest props ([354bd84](https://github.com/okta/odyssey/commit/354bd840005618856c2b1573031595539ad414e0))
- **odyssey-react:** rename TextInput inputRef prop to ref ([a795c66](https://github.com/okta/odyssey/commit/a795c66e9a52429e77a397fe2ff68c93b246e2d4))
- **odyssey-react:** renames "title" props to "heading" ([0be3fb7](https://github.com/okta/odyssey/commit/0be3fb7779e1e74c1c5015ca041d136d5d673d7e))
- **odyssey-react:** renames FieldGroup "title" prop to "legend" ([44dc958](https://github.com/okta/odyssey/commit/44dc958ba8c432aa5623e705736c9a6945faea8a))
- **odyssey-react:** renames Table "heading" and "caption" props ([a515cee](https://github.com/okta/odyssey/commit/a515cee7d8a0e8b7c4d7de6acd61263be697bd24))
- **odyssey-react:** set Infobox max-width to 100% ([2405dad](https://github.com/okta/odyssey/commit/2405dada0023adf8fe4d09204262ae601babbbc5))
- **odyssey-react:** update Link variant names ([f65d9f2](https://github.com/okta/odyssey/commit/f65d9f23170036cec6d70763aadf6d7c2d0638d2))
- **odyssey-react:** update Text props to reflect new line-heights ([f0ef803](https://github.com/okta/odyssey/commit/f0ef803f4e6415c1f23d9e3254e32f99fa482bf3))
- **odyssey-react:** utilizes new type tokens ([3650b7c](https://github.com/okta/odyssey/commit/3650b7c0df01dc0d66416193a31d9889888e0cd6))
- **odyssey:** prefer `:invalid` to data attr ([#957](https://github.com/okta/odyssey/issues/957)) ([d2ea74a](https://github.com/okta/odyssey/commit/d2ea74aa34c4b80edc5eaeea3c5d17fa453418aa))
- **odyssey:** renames "title" variables to "heading" ([622d4ec](https://github.com/okta/odyssey/commit/622d4ec8c3f17f524ae44635c141ead54093d4dc))

## [1.38.0](https://github.com/okta/odyssey/compare/v1.37.1...v1.38.0) (2025-06-09)

**Note:** Version bump only for package odyssey

## [1.37.1](https://github.com/okta/odyssey/compare/v1.37.0...v1.37.1) (2025-05-22)

### Bug Fixes

- side nav collapsed with session state in medium view ([#2549](https://github.com/okta/odyssey/issues/2549)) ([dad8f8b](https://github.com/okta/odyssey/commit/dad8f8b036c03f9298f24f4c74d8d4e8553357f9))

## [1.37.0](https://github.com/okta/odyssey/compare/v1.36.1...v1.37.0) (2025-05-15)

### Features

- adds `onRender` callback for `renderUiShell` ([#2546](https://github.com/okta/odyssey/issues/2546)) ([380ef08](https://github.com/okta/odyssey/commit/380ef08a0579588a157fe04d075bdb9b53d9f729))

### Bug Fixes

- natural upgrade of vite (on main) ([#2540](https://github.com/okta/odyssey/issues/2540)) ([0652c2c](https://github.com/okta/odyssey/commit/0652c2c2356ffc841ff0500ff2ca65fb6eae8199))
- row indicator issue when no result in DataView ([#2536](https://github.com/okta/odyssey/issues/2536)) ([bb8fd41](https://github.com/okta/odyssey/commit/bb8fd41ef16b5f22ca0bffa0d6cb201115d2d57e))
- side nav stuck closed after clicking item in narrow view ([#2535](https://github.com/okta/odyssey/issues/2535)) ([c3b167d](https://github.com/okta/odyssey/commit/c3b167de0a543e44edf788fa20d2482ffe394752))

## [1.36.2](https://github.com/okta/odyssey/compare/v1.36.1...v1.36.2) (2025-05-02)

### Bug Fixes

- side nav stuck closed after clicking item in narrow view ([#2535](https://github.com/okta/odyssey/issues/2535)) ([c3b167d](https://github.com/okta/odyssey/commit/c3b167de0a543e44edf788fa20d2482ffe394752))

## [1.36.1](https://github.com/okta/odyssey/compare/v1.36.0...v1.36.1) (2025-05-01)

**Note:** Version bump only for package odyssey

## [1.36.0](https://github.com/okta/odyssey/compare/v1.35.4...v1.36.0) (2025-04-24)

### Features

- side nav collapse state saved in session storage ([#2530](https://github.com/okta/odyssey/issues/2530)) ([845509b](https://github.com/okta/odyssey/commit/845509b17dcd443c337a9c52adb7bcedb9ba4227))

### Bug Fixes

- nested scroll containers dynamically handled by UI Shell ([#2529](https://github.com/okta/odyssey/issues/2529)) ([94dd7ca](https://github.com/okta/odyssey/commit/94dd7ca53c578c02652d40985734613086842b73))
- restyle side nav in UI Shell ([#2528](https://github.com/okta/odyssey/issues/2528)) ([4e2c312](https://github.com/okta/odyssey/commit/4e2c3124ae058ae237d24c579f99345e701ce387))

## [1.35.4](https://github.com/okta/odyssey/compare/v1.35.3...v1.35.4) (2025-04-21)

### Bug Fixes

- nested scroll containers dynamically handled by UI Shell ([#2529](https://github.com/okta/odyssey/issues/2529)) ([66460df](https://github.com/okta/odyssey/commit/66460df14e260f3bc9f522e61309219bae89eeef))

## [1.35.3](https://github.com/okta/odyssey/compare/v1.35.0...v1.35.3) (2025-04-17)

### Bug Fixes

- adds customizable UI Shell breakpoints for Admin ([#2519](https://github.com/okta/odyssey/issues/2519)) ([44920c3](https://github.com/okta/odyssey/commit/44920c3e52172b56c97c30f16a759713aa4c0236))
- adds inner shadow to app container and not top nav ([#2520](https://github.com/okta/odyssey/issues/2520)) ([d18b350](https://github.com/okta/odyssey/commit/d18b35078714ceb73195661ace04ea83fb6627b4))
- empty tables creating scrollbar ([#2525](https://github.com/okta/odyssey/issues/2525)) ([d1f5825](https://github.com/okta/odyssey/commit/d1f58251989ee6946c9a0ef3441df52424dbaff9))
- fixed render function ([#2523](https://github.com/okta/odyssey/issues/2523)) ([0c09f26](https://github.com/okta/odyssey/commit/0c09f26d409c44632892e8e4c063ee2a2783db44))
- restyle side nav in UI Shell ([#2528](https://github.com/okta/odyssey/issues/2528)) ([4a93e9c](https://github.com/okta/odyssey/commit/4a93e9c20dc70a9b0f4b17cb74e7737118182358))
- upgrades MUI version ([80bf886](https://github.com/okta/odyssey/commit/80bf8862611385cbef725058fa65ba096dad2e6f))

## [1.35.2](https://github.com/okta/odyssey/compare/v1.35.0...v1.35.2) (2025-04-03)

### Bug Fixes

- adds customizable UI Shell breakpoints for Admin ([#2519](https://github.com/okta/odyssey/issues/2519)) ([44920c3](https://github.com/okta/odyssey/commit/44920c3e52172b56c97c30f16a759713aa4c0236))
- adds inner shadow to app container and not top nav ([#2520](https://github.com/okta/odyssey/issues/2520)) ([d18b350](https://github.com/okta/odyssey/commit/d18b35078714ceb73195661ace04ea83fb6627b4))
- empty tables creating scrollbar ([#2525](https://github.com/okta/odyssey/issues/2525)) ([d1f5825](https://github.com/okta/odyssey/commit/d1f58251989ee6946c9a0ef3441df52424dbaff9))
- fixed render function ([#2523](https://github.com/okta/odyssey/issues/2523)) ([0c09f26](https://github.com/okta/odyssey/commit/0c09f26d409c44632892e8e4c063ee2a2783db44))
- upgrades MUI version ([80bf886](https://github.com/okta/odyssey/commit/80bf8862611385cbef725058fa65ba096dad2e6f))

## [1.35.1](https://github.com/okta/odyssey/compare/v1.35.0...v1.35.1) (2025-03-27)

### Bug Fixes

- adds customizable UI Shell breakpoints for Admin ([#2519](https://github.com/okta/odyssey/issues/2519)) ([44920c3](https://github.com/okta/odyssey/commit/44920c3e52172b56c97c30f16a759713aa4c0236))
- adds inner shadow to app container and not top nav ([#2520](https://github.com/okta/odyssey/issues/2520)) ([d18b350](https://github.com/okta/odyssey/commit/d18b35078714ceb73195661ace04ea83fb6627b4))

## [1.35.0](https://github.com/okta/odyssey/compare/v1.32.4...v1.35.0) (2025-03-27)

### Features

- add noninteractive mode to breadcrumb item (by making href optional) ([#2504](https://github.com/okta/odyssey/issues/2504)) ([fcc235c](https://github.com/okta/odyssey/commit/fcc235c19eaba1efde4eeff958e16645d28b6b8f))
- add SearchDropdown component ([#2517](https://github.com/okta/odyssey/issues/2517)) ([41eed3d](https://github.com/okta/odyssey/commit/41eed3d6a39c70083a03c9f59b6b7e5776107f04))
- support role in Typography and Dialog title ([#2510](https://github.com/okta/odyssey/issues/2510)) ([d29fc20](https://github.com/okta/odyssey/commit/d29fc2087fedb75a02c2591a422483a1d51a1177))

### Bug Fixes

- add data-se to narrow UI Shell ([#2512](https://github.com/okta/odyssey/issues/2512)) ([6570d57](https://github.com/okta/odyssey/commit/6570d578ed7eee22ddeaf2aebace1aba8a51dc49))
- add same background color to logo container and date-se for sidenav ([#2501](https://github.com/okta/odyssey/issues/2501)) ([6bb5aa3](https://github.com/okta/odyssey/commit/6bb5aa3014eaffb827142eefc96dc2d3d29891c4))
- add same background color to logo container and date-se for sidenav ([#2501](https://github.com/okta/odyssey/issues/2501)) ([12d3c97](https://github.com/okta/odyssey/commit/12d3c9777b8b2b1c80614fa331ec0ac00b3fcda2))
- closing right-side menu outside of UI Shell ([#2514](https://github.com/okta/odyssey/issues/2514)) ([815c6ae](https://github.com/okta/odyssey/commit/815c6ae4582e83bc0c2bb0fe6f7e6deb6ddf3e28))
- fixes DateTimePicker integration test ([3d9baac](https://github.com/okta/odyssey/commit/3d9baacd1a6ae8bd5854a7ff8741d844dbd42244))
- fixes DateTimePicker timing issue in Storybook integration test ([6d4e582](https://github.com/okta/odyssey/commit/6d4e5829cb460ed369d9009ec805a18014683a50))
- globalize autocomplete noOptionsText default value ([#2509](https://github.com/okta/odyssey/issues/2509)) ([55451fc](https://github.com/okta/odyssey/commit/55451fcdead20021c127136f265dca885d353e58))
- optional side nav in Narrow UI Shell ([#2515](https://github.com/okta/odyssey/issues/2515)) ([7528894](https://github.com/okta/odyssey/commit/7528894c81abb02011c034fd8aadfb49a7018b7e))
- remove unused Storybook Coverage bacon script ([19168a4](https://github.com/okta/odyssey/commit/19168a4610030c55db45303eb0e41e3f143cd463))
- sidenav expand element z-index should be higher than topnav ([#2503](https://github.com/okta/odyssey/issues/2503)) ([8fa4e58](https://github.com/okta/odyssey/commit/8fa4e58d759750853170fa9990e0193e7152a9c7))
- sidenav expand element z-index should be higher than topnav ([#2503](https://github.com/okta/odyssey/issues/2503)) ([1a8e36c](https://github.com/okta/odyssey/commit/1a8e36c2311a5eaa0231d645f4072b6d7b0e1607))

## [1.34.0](https://github.com/okta/odyssey/compare/v1.32.4...v1.34.0) (2025-03-17)

### Features

- add noninteractive mode to breadcrumb item (by making href optional) ([#2504](https://github.com/okta/odyssey/issues/2504)) ([fcc235c](https://github.com/okta/odyssey/commit/fcc235c19eaba1efde4eeff958e16645d28b6b8f))

### Bug Fixes

- add data-se to narrow UI Shell ([#2512](https://github.com/okta/odyssey/issues/2512)) ([6570d57](https://github.com/okta/odyssey/commit/6570d578ed7eee22ddeaf2aebace1aba8a51dc49))
- add same background color to logo container and date-se for sidenav ([#2501](https://github.com/okta/odyssey/issues/2501)) ([6bb5aa3](https://github.com/okta/odyssey/commit/6bb5aa3014eaffb827142eefc96dc2d3d29891c4))
- add same background color to logo container and date-se for sidenav ([#2501](https://github.com/okta/odyssey/issues/2501)) ([12d3c97](https://github.com/okta/odyssey/commit/12d3c9777b8b2b1c80614fa331ec0ac00b3fcda2))
- closing right-side menu outside of UI Shell ([#2514](https://github.com/okta/odyssey/issues/2514)) ([815c6ae](https://github.com/okta/odyssey/commit/815c6ae4582e83bc0c2bb0fe6f7e6deb6ddf3e28))
- globalize autocomplete noOptionsText default value ([#2509](https://github.com/okta/odyssey/issues/2509)) ([55451fc](https://github.com/okta/odyssey/commit/55451fcdead20021c127136f265dca885d353e58))
- optional side nav in Narrow UI Shell ([#2515](https://github.com/okta/odyssey/issues/2515)) ([7528894](https://github.com/okta/odyssey/commit/7528894c81abb02011c034fd8aadfb49a7018b7e))
- remove unused Storybook Coverage bacon script ([19168a4](https://github.com/okta/odyssey/commit/19168a4610030c55db45303eb0e41e3f143cd463))
- sidenav expand element z-index should be higher than topnav ([#2503](https://github.com/okta/odyssey/issues/2503)) ([8fa4e58](https://github.com/okta/odyssey/commit/8fa4e58d759750853170fa9990e0193e7152a9c7))
- sidenav expand element z-index should be higher than topnav ([#2503](https://github.com/okta/odyssey/issues/2503)) ([1a8e36c](https://github.com/okta/odyssey/commit/1a8e36c2311a5eaa0231d645f4072b6d7b0e1607))

## [1.33.0](https://github.com/okta/odyssey/compare/v1.32.4...v1.33.0) (2025-02-27)

### Features

- add noninteractive mode to breadcrumb item (by making href optional) ([#2504](https://github.com/okta/odyssey/issues/2504)) ([fcc235c](https://github.com/okta/odyssey/commit/fcc235c19eaba1efde4eeff958e16645d28b6b8f))

### Bug Fixes

- add same background color to logo container and date-se for sidenav ([#2501](https://github.com/okta/odyssey/issues/2501)) ([6bb5aa3](https://github.com/okta/odyssey/commit/6bb5aa3014eaffb827142eefc96dc2d3d29891c4))
- add same background color to logo container and date-se for sidenav ([#2501](https://github.com/okta/odyssey/issues/2501)) ([12d3c97](https://github.com/okta/odyssey/commit/12d3c9777b8b2b1c80614fa331ec0ac00b3fcda2))
- globalize autocomplete noOptionsText default value ([#2509](https://github.com/okta/odyssey/issues/2509)) ([55451fc](https://github.com/okta/odyssey/commit/55451fcdead20021c127136f265dca885d353e58))
- remove unused Storybook Coverage bacon script ([19168a4](https://github.com/okta/odyssey/commit/19168a4610030c55db45303eb0e41e3f143cd463))
- sidenav expand element z-index should be higher than topnav ([#2503](https://github.com/okta/odyssey/issues/2503)) ([8fa4e58](https://github.com/okta/odyssey/commit/8fa4e58d759750853170fa9990e0193e7152a9c7))
- sidenav expand element z-index should be higher than topnav ([#2503](https://github.com/okta/odyssey/issues/2503)) ([1a8e36c](https://github.com/okta/odyssey/commit/1a8e36c2311a5eaa0231d645f4072b6d7b0e1607))

## [1.32.5](https://github.com/okta/odyssey/compare/v1.32.0...v1.32.5) (2025-02-13)

### Bug Fixes

- add same background color to logo container and date-se for sidenav ([#2501](https://github.com/okta/odyssey/issues/2501)) ([6bb5aa3](https://github.com/okta/odyssey/commit/6bb5aa3014eaffb827142eefc96dc2d3d29891c4))
- adds missing border-box box-sizing to CSSBaseline ([fa8e445](https://github.com/okta/odyssey/commit/fa8e445f43f2829d13ca3e249dcce009c5076aaa))
- fixes MenuButton axe timing ([10fc426](https://github.com/okta/odyssey/commit/10fc426d992159aba669eacae190aa036ed635fc))
- shell content area overlaps side nav in mobile view ([#2497](https://github.com/okta/odyssey/issues/2497)) ([e37b872](https://github.com/okta/odyssey/commit/e37b87285b011f111a5199d93c7d340e7423b64c))
- sidenav expand element z-index should be higher than topnav ([#2503](https://github.com/okta/odyssey/issues/2503)) ([8fa4e58](https://github.com/okta/odyssey/commit/8fa4e58d759750853170fa9990e0193e7152a9c7))
- top-nav overflow with scrollbar ([a970e7e](https://github.com/okta/odyssey/commit/a970e7ecd1835ee36f08fb51bbefb0986eda51e1))

## [1.32.4](https://github.com/okta/odyssey/compare/v1.32.0...v1.32.4) (2025-02-10)

### Bug Fixes

- adds missing border-box box-sizing to CSSBaseline ([fa8e445](https://github.com/okta/odyssey/commit/fa8e445f43f2829d13ca3e249dcce009c5076aaa))
- fixes MenuButton axe timing ([10fc426](https://github.com/okta/odyssey/commit/10fc426d992159aba669eacae190aa036ed635fc))
- shell content area overlaps side nav in mobile view ([#2497](https://github.com/okta/odyssey/issues/2497)) ([e37b872](https://github.com/okta/odyssey/commit/e37b87285b011f111a5199d93c7d340e7423b64c))
- top-nav overflow with scrollbar ([a970e7e](https://github.com/okta/odyssey/commit/a970e7ecd1835ee36f08fb51bbefb0986eda51e1))

## [1.32.3](https://github.com/okta/odyssey/compare/v1.32.0...v1.32.3) (2025-02-10)

### Bug Fixes

- adds missing border-box box-sizing to CSSBaseline ([fa8e445](https://github.com/okta/odyssey/commit/fa8e445f43f2829d13ca3e249dcce009c5076aaa))
- fixes MenuButton axe timing ([10fc426](https://github.com/okta/odyssey/commit/10fc426d992159aba669eacae190aa036ed635fc))
- shell content area overlaps side nav in mobile view ([#2497](https://github.com/okta/odyssey/issues/2497)) ([e37b872](https://github.com/okta/odyssey/commit/e37b87285b011f111a5199d93c7d340e7423b64c))
- top-nav overflow with scrollbar ([a970e7e](https://github.com/okta/odyssey/commit/a970e7ecd1835ee36f08fb51bbefb0986eda51e1))

## [1.32.2](https://github.com/okta/odyssey/compare/v1.32.0...v1.32.2) (2025-02-07)

### Bug Fixes

- adds missing border-box box-sizing to CSSBaseline ([fa8e445](https://github.com/okta/odyssey/commit/fa8e445f43f2829d13ca3e249dcce009c5076aaa))
- fixes MenuButton axe timing ([10fc426](https://github.com/okta/odyssey/commit/10fc426d992159aba669eacae190aa036ed635fc))
- shell content area overlaps side nav in mobile view ([#2497](https://github.com/okta/odyssey/issues/2497)) ([e37b872](https://github.com/okta/odyssey/commit/e37b87285b011f111a5199d93c7d340e7423b64c))

## [1.32.1](https://github.com/okta/odyssey/compare/v1.32.0...v1.32.1) (2025-02-07)

### Bug Fixes

- shell content area overlaps side nav in mobile view ([#2497](https://github.com/okta/odyssey/issues/2497)) ([e37b872](https://github.com/okta/odyssey/commit/e37b87285b011f111a5199d93c7d340e7423b64c))

## [1.32.0](https://github.com/okta/odyssey/compare/v1.31.0...v1.32.0) (2025-02-05)

### Features

- cjs export ([#2480](https://github.com/okta/odyssey/issues/2480)) ([9482a70](https://github.com/okta/odyssey/commit/9482a7058750c9fa4448ade37e97b4d56c4f7e4a))
- do not put ScopedCssBaseline around app content in UiShell ([#2486](https://github.com/okta/odyssey/issues/2486)) ([a8c5a5f](https://github.com/okta/odyssey/commit/a8c5a5fc5d2d2a61aaef11e0fc4953cf021c947e))

### Bug Fixes

- generate scss file to include in published package ([#2482](https://github.com/okta/odyssey/issues/2482)) ([e0352e5](https://github.com/okta/odyssey/commit/e0352e52be9c272c29e516ec85403e8726f6dee9))
- move vitest deps to devDeps ([#2481](https://github.com/okta/odyssey/issues/2481)) ([4a3cc37](https://github.com/okta/odyssey/commit/4a3cc37bd4947a360a609d695e5b36d76fa8c9e4))
- Next.js esm and cjs issues with SSR ([#2491](https://github.com/okta/odyssey/issues/2491)) ([8f0ac43](https://github.com/okta/odyssey/commit/8f0ac431cb398bf07e8946fc4eb915044916f239))
- sidenav footer component does not use the theme background color ([#2489](https://github.com/okta/odyssey/issues/2489)) ([bb4538d](https://github.com/okta/odyssey/commit/bb4538dcfb27c64575c27a426e7f4fe08850a251))
- type update for sidenavitem to ignore isSortable prop ([#2485](https://github.com/okta/odyssey/issues/2485)) ([bfae7b2](https://github.com/okta/odyssey/commit/bfae7b269a3e6021de4d3bb543120e7a66ac4580))
- UI Shell App Container ([#2495](https://github.com/okta/odyssey/issues/2495)) ([e93061c](https://github.com/okta/odyssey/commit/e93061cd7a4ac04c9b3167e52474c2f9568e48cd))
- uishell should allow horizontal scrolling if necessary ([#2493](https://github.com/okta/odyssey/issues/2493)) ([b134f23](https://github.com/okta/odyssey/commit/b134f237af9d1b7bf5d4ff8a80ea00405fabfe6b))

## [1.31.4](https://github.com/okta/odyssey/compare/v1.31.3...v1.31.4) (2025-02-03)

### Bug Fixes

- get app content out of shadow DOM altogether ([bab1cb2](https://github.com/okta/odyssey/commit/bab1cb28f185f1676bf97e1239ef89d055a04820))
- sidenav footer component does not use the theme background color ([#2489](https://github.com/okta/odyssey/issues/2489)) ([e2e90ec](https://github.com/okta/odyssey/commit/e2e90ec90580fd5b9324a1f7142ad8444424dfec))

## [1.31.1](https://github.com/okta/odyssey/compare/v1.31.0...v1.31.1) (2025-01-23)

**Note:** Version bump only for package odyssey

## [1.29.0](https://github.com/okta/odyssey/compare/v1.28.0...v1.29.0) (2024-12-11)

**Note:** Version bump only for package odyssey

## [1.28.2](https://github.com/okta/odyssey/compare/v1.28.1...v1.28.2) (2024-12-03)

**Note:** Version bump only for package odyssey

## [1.28.1](https://github.com/okta/odyssey/compare/v1.28.0...v1.28.1) (2024-12-02)

**Note:** Version bump only for package odyssey

## [1.28.0](https://github.com/okta/odyssey/compare/v1.27.1...v1.28.0) (2024-11-25)

### Features

- adds app switcher lab component ([#2416](https://github.com/okta/odyssey/issues/2416)) ([1b48073](https://github.com/okta/odyssey/commit/1b480738d1c91823f496aa0ff41d678edb76f655))
- better first-render options for UiShell ([#2422](https://github.com/okta/odyssey/issues/2422)) ([c49b233](https://github.com/okta/odyssey/commit/c49b23360dafa1fdcaab696f1c6bd8fdae63891e))
- new popoverContent feature for MenuButton, plus UserProfileMenuButton ([#2414](https://github.com/okta/odyssey/issues/2414)) ([5647ec9](https://github.com/okta/odyssey/commit/5647ec91826662195ed09eb81e0d05d3ce6057a1))

### Bug Fixes

- bug in SideNav when sideNavItems comes delayed ([#2419](https://github.com/okta/odyssey/issues/2419)) ([bce2083](https://github.com/okta/odyssey/commit/bce20836db6763b013178a9c4d8784cec6eb5e93))
- the UiShell should not have gray background or padding in app area ([#2428](https://github.com/okta/odyssey/issues/2428)) ([973e0f5](https://github.com/okta/odyssey/commit/973e0f53c64fc7f21c03f2776871b26338a0676c))

## [1.27.1](https://github.com/okta/odyssey/compare/v1.27.0...v1.27.1) (2024-11-18)

### Bug Fixes

- **odyssey-react-mui:** ensure table is 100% width ([#2417](https://github.com/okta/odyssey/issues/2417)) ([2616640](https://github.com/okta/odyssey/commit/2616640b27c5670a69ea6fe47c8069034c9b3840))

## [1.27.0](https://github.com/okta/odyssey/compare/v1.26.0...v1.27.0) (2024-11-14)

### Features

- adds drag-n-drop feature to the sidenav ([#2405](https://github.com/okta/odyssey/issues/2405)) ([aca8dad](https://github.com/okta/odyssey/commit/aca8dadd7130847112483f49bdc52b065bde3c88))

## [1.26.0](https://github.com/okta/odyssey/compare/v1.25.0...v1.26.0) (2024-11-04)

### Features

- adds side-nav collapse handle ([#2385](https://github.com/okta/odyssey/issues/2385)) ([1582be5](https://github.com/okta/odyssey/commit/1582be5669000c6dcec5881ba8178406a457a3b0))
- adds the ability to render an encapsulated Unified UI Shell ([#2373](https://github.com/okta/odyssey/issues/2373)) ([f964a29](https://github.com/okta/odyssey/commit/f964a29c7eb956fc05cb16fd51963a03c6b08507))

### Bug Fixes

- enforce AppTile image heighgt ([#2400](https://github.com/okta/odyssey/issues/2400)) ([7e91875](https://github.com/okta/odyssey/commit/7e9187582cf1c33e6da8297c778549aebbe81d88))

## [1.25.0](https://github.com/okta/odyssey/compare/v1.24.1...v1.25.0) (2024-10-15)

### Features

- **odyssey-react-mui:** Add haitian creole to suported languages ([#2382](https://github.com/okta/odyssey/issues/2382)) ([71c40b5](https://github.com/okta/odyssey/commit/71c40b5990c074bf409300b02177ba0ff163aaed))

### Bug Fixes

- **odyssey-react-mui:** wrap long menu items. Add sane max-height ([#2381](https://github.com/okta/odyssey/issues/2381)) ([d3045a1](https://github.com/okta/odyssey/commit/d3045a1eece9e2d1aabdd1f999557e9a54a6485b))

## [1.24.1](https://github.com/okta/odyssey/compare/v1.24.0...v1.24.1) (2024-10-04)

### Bug Fixes

- **odyssey-react-mui:** add back margin removed in error ([e36cb89](https://github.com/okta/odyssey/commit/e36cb89d20daf7eb68cbc58d8391ea7cf512b281))
- **odyssey-react-mui:** add back no children styling ([2a07fa3](https://github.com/okta/odyssey/commit/2a07fa37130d48206939aa94c42add4a3f105157))
- **odyssey-react-mui:** add back size and full width styling ([11552fd](https://github.com/okta/odyssey/commit/11552fd7818d232535eb89c86d04c3ccc15896b3))
- **odyssey-react-mui:** fix margin start ([478e20e](https://github.com/okta/odyssey/commit/478e20ef320ee26c1fd96e93a1dabb7131808d6f))
- **odyssey-react-mui:** trigger test run ([4c4b3ac](https://github.com/okta/odyssey/commit/4c4b3acde21aab8ade82f8ac25f47d310016c0c0))
- **odyssey-storybook:** add back floatingAction styles ([0b84954](https://github.com/okta/odyssey/commit/0b8495484de11e35e2959c2e3b6dba80394b6a3e))

## [1.24.0](https://github.com/okta/odyssey/compare/v1.20.0...v1.24.0) (2024-10-01)

### Features

- add additional action button and menu slot to table ([#2334](https://github.com/okta/odyssey/issues/2334)) ([52b3f38](https://github.com/okta/odyssey/commit/52b3f3832adc442e0219be16fe8a4d96cf100a4e))
- adds a generic top nav component ([#2296](https://github.com/okta/odyssey/issues/2296)) ([6f3165f](https://github.com/okta/odyssey/commit/6f3165f9fd4a1d1743c975b72132d4ec186d09bb))
- adds Aeonik and Inter to Odyssey Storybook ([#2355](https://github.com/okta/odyssey/issues/2355)) ([e89997e](https://github.com/okta/odyssey/commit/e89997eeb83a461aa1a94c47ebea44b6a4a30990))
- adds new Shadow DOM export with better naming ([#2338](https://github.com/okta/odyssey/issues/2338)) ([0997e36](https://github.com/okta/odyssey/commit/0997e36afd4d241f5b3960528aff2865fb6d6ac3))
- automatically scroll to the first isSelected SideNavItem ([#2325](https://github.com/okta/odyssey/issues/2325)) ([52ce441](https://github.com/okta/odyssey/commit/52ce44137ffe5601cfa6044782a21afb5449167e))
- Misc Odyssey updates ([#2326](https://github.com/okta/odyssey/issues/2326)) ([84fcef3](https://github.com/okta/odyssey/commit/84fcef346841f0a125995a61b80958499343e7e1))
- **odyssey-react-mui:** add overline typography variant ([#2349](https://github.com/okta/odyssey/issues/2349)) ([4530f69](https://github.com/okta/odyssey/commit/4530f699dffc11117f366ca26826e7ca51f4f296))

### Bug Fixes

- Add missing props to Storybook ([#2313](https://github.com/okta/odyssey/issues/2313)) ([bbf96a2](https://github.com/okta/odyssey/commit/bbf96a257160b922c0ebc31b1c5dec1fe31c35b4))
- Applitools isn't consistently running VRTs ([#2314](https://github.com/okta/odyssey/issues/2314)) ([0c9a10c](https://github.com/okta/odyssey/commit/0c9a10ca9036e34f74dd383f26dda8dc77211c90))
- fixes translations not working with TypeScript ([#2354](https://github.com/okta/odyssey/issues/2354)) ([37653ee](https://github.com/okta/odyssey/commit/37653ee47c2fab8b54dec26efd5115f6633c2977))
- **odyssey-design-tokens:** using correct weights in SB ([#2363](https://github.com/okta/odyssey/issues/2363)) ([2dfa614](https://github.com/okta/odyssey/commit/2dfa614cd4c09d71d8624be690ae788e134a74ba))
- **odyssey-react-mui:** Add min-heights to keep correct heights ([#2324](https://github.com/okta/odyssey/issues/2324)) ([40d5a50](https://github.com/okta/odyssey/commit/40d5a5070ebfab1b650066e91b451c0ef4b3f2d8))
- remove invalid pseudo element from theme overrides ([#2310](https://github.com/okta/odyssey/issues/2310)) ([fea0793](https://github.com/okta/odyssey/commit/fea0793acf0800494270a87e4e5d65129942b99e))
- select multioption not rendering text when you use an options object ([#2323](https://github.com/okta/odyssey/issues/2323)) ([4bafbb9](https://github.com/okta/odyssey/commit/4bafbb99e03e52ad572fba9049013c058c75da38))
- Update Test Selector types and improve functionality ([#2333](https://github.com/okta/odyssey/issues/2333)) ([7039009](https://github.com/okta/odyssey/commit/703900947861dfb36b8996414130a8db3414ccfa))
- updates axios, body-parser libraries ([#2357](https://github.com/okta/odyssey/issues/2357)) ([7bc1deb](https://github.com/okta/odyssey/commit/7bc1deb4dc89218882750330aa023626d73b9fa7))

## [1.23.0](https://github.com/okta/odyssey/compare/v1.19.0...v1.23.0) (2024-09-19)

### Features

- add additional action button and menu slot to table ([#2334](https://github.com/okta/odyssey/issues/2334)) ([52b3f38](https://github.com/okta/odyssey/commit/52b3f3832adc442e0219be16fe8a4d96cf100a4e))
- adds a generic top nav component ([#2296](https://github.com/okta/odyssey/issues/2296)) ([6f3165f](https://github.com/okta/odyssey/commit/6f3165f9fd4a1d1743c975b72132d4ec186d09bb))
- adds Aeonik and Inter to Odyssey Storybook ([#2355](https://github.com/okta/odyssey/issues/2355)) ([e89997e](https://github.com/okta/odyssey/commit/e89997eeb83a461aa1a94c47ebea44b6a4a30990))
- adds new Shadow DOM export with better naming ([#2338](https://github.com/okta/odyssey/issues/2338)) ([0997e36](https://github.com/okta/odyssey/commit/0997e36afd4d241f5b3960528aff2865fb6d6ac3))
- automatically scroll to the first isSelected SideNavItem ([#2325](https://github.com/okta/odyssey/issues/2325)) ([52ce441](https://github.com/okta/odyssey/commit/52ce44137ffe5601cfa6044782a21afb5449167e))

### Bug Fixes

- Add missing props to Storybook ([#2313](https://github.com/okta/odyssey/issues/2313)) ([bbf96a2](https://github.com/okta/odyssey/commit/bbf96a257160b922c0ebc31b1c5dec1fe31c35b4))
- Applitools isn't consistently running VRTs ([#2314](https://github.com/okta/odyssey/issues/2314)) ([0c9a10c](https://github.com/okta/odyssey/commit/0c9a10ca9036e34f74dd383f26dda8dc77211c90))
- fixes translations not working with TypeScript ([#2354](https://github.com/okta/odyssey/issues/2354)) ([37653ee](https://github.com/okta/odyssey/commit/37653ee47c2fab8b54dec26efd5115f6633c2977))
- **odyssey-design-tokens:** using correct weights in SB ([#2363](https://github.com/okta/odyssey/issues/2363)) ([2dfa614](https://github.com/okta/odyssey/commit/2dfa614cd4c09d71d8624be690ae788e134a74ba))
- **odyssey-react-mui:** Add min-heights to keep correct heights ([#2324](https://github.com/okta/odyssey/issues/2324)) ([40d5a50](https://github.com/okta/odyssey/commit/40d5a5070ebfab1b650066e91b451c0ef4b3f2d8))
- remove invalid pseudo element from theme overrides ([#2310](https://github.com/okta/odyssey/issues/2310)) ([fea0793](https://github.com/okta/odyssey/commit/fea0793acf0800494270a87e4e5d65129942b99e))
- select multioption not rendering text when you use an options object ([#2323](https://github.com/okta/odyssey/issues/2323)) ([4bafbb9](https://github.com/okta/odyssey/commit/4bafbb99e03e52ad572fba9049013c058c75da38))
- Update Test Selector types and improve functionality ([#2333](https://github.com/okta/odyssey/issues/2333)) ([7039009](https://github.com/okta/odyssey/commit/703900947861dfb36b8996414130a8db3414ccfa))
- updates axios, body-parser libraries ([#2357](https://github.com/okta/odyssey/issues/2357)) ([7bc1deb](https://github.com/okta/odyssey/commit/7bc1deb4dc89218882750330aa023626d73b9fa7))

## [1.22.0](https://github.com/okta/odyssey/compare/v1.19.0...v1.22.0) (2024-09-05)

### Features

- add additional action button and menu slot to table ([#2334](https://github.com/okta/odyssey/issues/2334)) ([52b3f38](https://github.com/okta/odyssey/commit/52b3f3832adc442e0219be16fe8a4d96cf100a4e))
- adds a generic top nav component ([#2296](https://github.com/okta/odyssey/issues/2296)) ([6f3165f](https://github.com/okta/odyssey/commit/6f3165f9fd4a1d1743c975b72132d4ec186d09bb))
- adds new Shadow DOM export with better naming ([#2338](https://github.com/okta/odyssey/issues/2338)) ([0997e36](https://github.com/okta/odyssey/commit/0997e36afd4d241f5b3960528aff2865fb6d6ac3))
- automatically scroll to the first isSelected SideNavItem ([#2325](https://github.com/okta/odyssey/issues/2325)) ([52ce441](https://github.com/okta/odyssey/commit/52ce44137ffe5601cfa6044782a21afb5449167e))

### Bug Fixes

- Applitools isn't consistently running VRTs ([#2314](https://github.com/okta/odyssey/issues/2314)) ([0c9a10c](https://github.com/okta/odyssey/commit/0c9a10ca9036e34f74dd383f26dda8dc77211c90))
- **odyssey-react-mui:** Add min-heights to keep correct heights ([#2324](https://github.com/okta/odyssey/issues/2324)) ([40d5a50](https://github.com/okta/odyssey/commit/40d5a5070ebfab1b650066e91b451c0ef4b3f2d8))
- remove invalid pseudo element from theme overrides ([#2310](https://github.com/okta/odyssey/issues/2310)) ([fea0793](https://github.com/okta/odyssey/commit/fea0793acf0800494270a87e4e5d65129942b99e))
- select multioption not rendering text when you use an options object ([#2323](https://github.com/okta/odyssey/issues/2323)) ([4bafbb9](https://github.com/okta/odyssey/commit/4bafbb99e03e52ad572fba9049013c058c75da38))

## [1.21.2](https://github.com/okta/odyssey/compare/v1.21.1...v1.21.2) (2024-08-09)

**Note:** Version bump only for package odyssey

## [1.21.1](https://github.com/okta/odyssey/compare/v1.21.0...v1.21.1) (2024-08-07)

### Features

- add backwards compatible empty state export ([#2266](https://github.com/okta/odyssey/issues/2266)) ([0fe3203](https://github.com/okta/odyssey/commit/0fe3203629dc85f7c91c58e3ff078c9a89360407))
- add initial search prop to DataTable ([#2265](https://github.com/okta/odyssey/issues/2265)) ([5829534](https://github.com/okta/odyssey/commit/582953472b9a4e9946a57c852b78cd890a6ab674))
- adds a generic top nav component ([#2296](https://github.com/okta/odyssey/issues/2296)) ([6f3165f](https://github.com/okta/odyssey/commit/6f3165f9fd4a1d1743c975b72132d4ec186d09bb))
- adds new side navigation component for unified nav design ([#2269](https://github.com/okta/odyssey/issues/2269)) ([e54a470](https://github.com/okta/odyssey/commit/e54a470aaa71eec4fd85f19ac8519425f1d64e8f))
- bumps lerna version ([#2238](https://github.com/okta/odyssey/issues/2238)) ([615f080](https://github.com/okta/odyssey/commit/615f080082ea42ded591a262fb2affe36d51cbf7))
- EmptyState component ([#2175](https://github.com/okta/odyssey/issues/2175)) ([8c86845](https://github.com/okta/odyssey/commit/8c868450b6e1b8c63775afe1f38219507e9bacc7))
- move Pagination to its own component ([#2166](https://github.com/okta/odyssey/issues/2166)) ([61eda40](https://github.com/okta/odyssey/commit/61eda40aaf1a5dc5477799694594ea5625715fe0))
- Test Selectors ([#2209](https://github.com/okta/odyssey/issues/2209)) ([dfa8451](https://github.com/okta/odyssey/commit/dfa8451d0cb6ed63cbd3ac1ce740203b638348f7))

### Bug Fixes

- add changes back, remove required label ([cccce45](https://github.com/okta/odyssey/commit/cccce454c33588369786b2dc8cc6e39bbace4678))
- add clarification in TextField label ([e6f7d80](https://github.com/okta/odyssey/commit/e6f7d8007dcdf0e0738c647342d901252061b705))
- add comment ([9af7d11](https://github.com/okta/odyssey/commit/9af7d11f2964fa1b17be673c4e84a0bbb1a47ab9))
- add errorMessageList to form components ([ad6de75](https://github.com/okta/odyssey/commit/ad6de75175043491b10c966646f95858b3217bea))
- add floating action button variant ([a32110d](https://github.com/okta/odyssey/commit/a32110d5aa71efd7fcbf3f1606eae613a639c721))
- add hint text to Radio and RadioGroup ([6518de5](https://github.com/okta/odyssey/commit/6518de5b38e54ec6aa3146a310c7c02a3b7d8a4e))
- add more tests ([0149621](https://github.com/okta/odyssey/commit/0149621f7f762f0106149d6d9533d8c8596c62e8))
- add optional href prop to button ([f46123b](https://github.com/okta/odyssey/commit/f46123b538947aa0040b29832dafaf6df9da332e))
- add secondary danger button variant ([170e6e0](https://github.com/okta/odyssey/commit/170e6e03476d3a7fdef9bdca9f94a8d7e0d6f00a))
- add secondary danger button variant ([d398e39](https://github.com/okta/odyssey/commit/d398e391e2d80d2f95f54182bf01adb8c78d3c63))
- add test ([37755b4](https://github.com/okta/odyssey/commit/37755b48c1be6a7d82e9f0e6ac377049abcab8a8))
- add test for no options ([d997be1](https://github.com/okta/odyssey/commit/d997be145086c9f3142f8c24e733a7f7abdb9133))
- add tests ([0774e0a](https://github.com/okta/odyssey/commit/0774e0ae7dfc5f8ee2cd355e2186ad29827fa0b4))
- add translation keys for Autocomplete ([#2308](https://github.com/okta/odyssey/issues/2308)) ([9617768](https://github.com/okta/odyssey/commit/961776881b3e07667cb09c6ffb51c57ffa0c1ca7))
- address comments ([c335306](https://github.com/okta/odyssey/commit/c335306a727b7879348cdacfdafda57a878af631))
- alphabetize props ([988bd74](https://github.com/okta/odyssey/commit/988bd74e98794f2f48589e6be3e37f608f87a07a))
- alphabetize props in imports ([ca56f0a](https://github.com/okta/odyssey/commit/ca56f0a3ad5b3a4902bf38111bc6c229ad1533f6))
- Applitools isn't consistently running VRTs ([#2314](https://github.com/okta/odyssey/issues/2314)) ([0c9a10c](https://github.com/okta/odyssey/commit/0c9a10ca9036e34f74dd383f26dda8dc77211c90))
- await on toBeVisible ([74038da](https://github.com/okta/odyssey/commit/74038daca8211c7ba74971610e49332a0ffee054))
- bump version to 1.17 ([0e32aba](https://github.com/okta/odyssey/commit/0e32aba973ef00d5a872dbd408a84fb54c8a7408))
- button tests ([b427ee5](https://github.com/okta/odyssey/commit/b427ee5cf2901d380112eaae10a813a4f1781f53))
- checkbox test ([69101bb](https://github.com/okta/odyssey/commit/69101bb4fc7f980116f1e1cef2ee736a7126d998))
- expose "filled" variant of search ([af345d6](https://github.com/okta/odyssey/commit/af345d6e3265bd3addf0a3153695a0c03d30ba70))
- fix props issue in storybook ([967fd49](https://github.com/okta/odyssey/commit/967fd494dcf7394b3c182f7d7bd6d95884e39a5c))
- fix storybook error ([a7f3179](https://github.com/okta/odyssey/commit/a7f3179dd78969341744d8d29d903ee706a3ad61))
- fix tests ([a730e69](https://github.com/okta/odyssey/commit/a730e69216735829d0e448dc4a8f39d41fe93a1e))
- loading in autocomplete ([f99e09e](https://github.com/okta/odyssey/commit/f99e09ed70ba941a22875dc41abef35282d9459b))
- make return implicit in label ([e2a26df](https://github.com/okta/odyssey/commit/e2a26df5082bfb5e7573c83a9ab53b364941713b))
- move Drawer from labs to Odyssey OKTA-700393 ([247b30a](https://github.com/okta/odyssey/commit/247b30af6e598119b78d97c971f490c48cd1dfca))
- prevent mixing old and new button props ([7aed65b](https://github.com/okta/odyssey/commit/7aed65be175c12525c9aee5fca18af0251dd2fec))
- re-add support for "callToAction" button usage ([0eb6ec7](https://github.com/okta/odyssey/commit/0eb6ec704ba6a0a9da12dcd6d864a6d1d1421915))
- remove invalid pseudo element from theme overrides ([#2310](https://github.com/okta/odyssey/issues/2310)) ([fea0793](https://github.com/okta/odyssey/commit/fea0793acf0800494270a87e4e5d65129942b99e))
- rename new variant ([28466a4](https://github.com/okta/odyssey/commit/28466a46c8a254f543f595d2abf26115eff7b66b))
- rename tests ([85b59a0](https://github.com/okta/odyssey/commit/85b59a02d8999c1d4cd6d9fc7c86556266c63c63))
- resolve eslint error ([6be8bd0](https://github.com/okta/odyssey/commit/6be8bd0ca6f333949d80cbe59e28fac48528388b))
- resolve type issues in storybook ([1e11cbe](https://github.com/okta/odyssey/commit/1e11cbe40299c62c6a47a419ef0026d932765129))
- revert changes for radio group stories ([b9e3007](https://github.com/okta/odyssey/commit/b9e30071649ff9a0a723b2aa4d546a16973bd43f))
- revert last commit ([beefba3](https://github.com/okta/odyssey/commit/beefba3fe35de567abed72c914048e2662f35b0f))
- revert stories update ([47d5dc4](https://github.com/okta/odyssey/commit/47d5dc4b7f8756648fe20adbb5e267c9352f694a))
- revert type change ([9d9e16b](https://github.com/okta/odyssey/commit/9d9e16b83cc3047b7dd6c5eb7e8027b2dd0898cb))
- show code block in storybook ([b2bd444](https://github.com/okta/odyssey/commit/b2bd444d11af21ef3aa53fde651863c84f763f13))
- show form components with different attribute settings in storybook for visual testing ([f21a9eb](https://github.com/okta/odyssey/commit/f21a9eb028308b6c2c9d97e84d30392ad8ec8e1d))
- storybook tests ([2b3f92d](https://github.com/okta/odyssey/commit/2b3f92dfdceecef3fd425d9040bbfaef2b22249c))
- style in breadcrumbs ([a01ab07](https://github.com/okta/odyssey/commit/a01ab079397ad8d570e44e5573e1e9dd2e41c0b8))
- tests ([a2d7ec9](https://github.com/okta/odyssey/commit/a2d7ec9144456e0abe3d0bd8c249d38dedf82b2d))
- tests ([5a8dd46](https://github.com/okta/odyssey/commit/5a8dd4626ddb6e7bc8ea963b5bfb8c3d9fae2266))
- text update, follow HTML-style prop additions ([a8eb111](https://github.com/okta/odyssey/commit/a8eb1111fa5891901af769e1fdd9af13c7d0d909))
- tooltip ([395047a](https://github.com/okta/odyssey/commit/395047ac00c0ec3656e2e6aa3088cbb176c3e73d))
- tooltip test ([d413a9e](https://github.com/okta/odyssey/commit/d413a9edcce6316bc5bf76e62a0e34325d759fc7))
- update callout storybook docs ([2ce411a](https://github.com/okta/odyssey/commit/2ce411ac3b07a98e2b9b052ea06170d936f832c3))
- update glob to v9 ([#2275](https://github.com/okta/odyssey/issues/2275)) ([c4d73ea](https://github.com/okta/odyssey/commit/c4d73eaf2ae972ad4b9afda13428bd96f6b626e0))
- update roadmap page ([bf2af54](https://github.com/okta/odyssey/commit/bf2af54bae0109ddca86006d5bc648104ccd1391))
- update story ([b453549](https://github.com/okta/odyssey/commit/b453549866aa997988bba568f479ce66084d377b))
- update story to fix a11y test ([63c0e62](https://github.com/okta/odyssey/commit/63c0e623cdcb4faad64af03c0ee80e9cf3952b08))
- update storybook to show Label not Title ([9378fae](https://github.com/okta/odyssey/commit/9378faeead9e226150d448c19acd99154cace297))
- update tests ([3aa9976](https://github.com/okta/odyssey/commit/3aa9976ac37de4bc5b82833b7d94c1e15604a0a4))
- updated vulnerable packages per Snyk ([#2268](https://github.com/okta/odyssey/issues/2268)) ([1efe177](https://github.com/okta/odyssey/commit/1efe177f79c2a13a8d2c942c472120b30d42410f))

## [1.21.0](https://github.com/okta/odyssey/compare/v1.15.9...v1.21.0) (2024-08-07)

### Features

- add backwards compatible empty state export ([#2266](https://github.com/okta/odyssey/issues/2266)) ([0fe3203](https://github.com/okta/odyssey/commit/0fe3203629dc85f7c91c58e3ff078c9a89360407))
- add initial search prop to DataTable ([#2265](https://github.com/okta/odyssey/issues/2265)) ([5829534](https://github.com/okta/odyssey/commit/582953472b9a4e9946a57c852b78cd890a6ab674))
- adds a generic top nav component ([#2296](https://github.com/okta/odyssey/issues/2296)) ([6f3165f](https://github.com/okta/odyssey/commit/6f3165f9fd4a1d1743c975b72132d4ec186d09bb))
- adds new side navigation component for unified nav design ([#2269](https://github.com/okta/odyssey/issues/2269)) ([e54a470](https://github.com/okta/odyssey/commit/e54a470aaa71eec4fd85f19ac8519425f1d64e8f))
- bumps lerna version ([#2238](https://github.com/okta/odyssey/issues/2238)) ([615f080](https://github.com/okta/odyssey/commit/615f080082ea42ded591a262fb2affe36d51cbf7))
- EmptyState component ([#2175](https://github.com/okta/odyssey/issues/2175)) ([8c86845](https://github.com/okta/odyssey/commit/8c868450b6e1b8c63775afe1f38219507e9bacc7))
- move Pagination to its own component ([#2166](https://github.com/okta/odyssey/issues/2166)) ([61eda40](https://github.com/okta/odyssey/commit/61eda40aaf1a5dc5477799694594ea5625715fe0))
- Test Selectors ([#2209](https://github.com/okta/odyssey/issues/2209)) ([dfa8451](https://github.com/okta/odyssey/commit/dfa8451d0cb6ed63cbd3ac1ce740203b638348f7))

### Bug Fixes

- add changes back, remove required label ([cccce45](https://github.com/okta/odyssey/commit/cccce454c33588369786b2dc8cc6e39bbace4678))
- add clarification in TextField label ([e6f7d80](https://github.com/okta/odyssey/commit/e6f7d8007dcdf0e0738c647342d901252061b705))
- add comment ([9af7d11](https://github.com/okta/odyssey/commit/9af7d11f2964fa1b17be673c4e84a0bbb1a47ab9))
- add errorMessageList to form components ([ad6de75](https://github.com/okta/odyssey/commit/ad6de75175043491b10c966646f95858b3217bea))
- add floating action button variant ([a32110d](https://github.com/okta/odyssey/commit/a32110d5aa71efd7fcbf3f1606eae613a639c721))
- add hint text to Radio and RadioGroup ([6518de5](https://github.com/okta/odyssey/commit/6518de5b38e54ec6aa3146a310c7c02a3b7d8a4e))
- add more tests ([0149621](https://github.com/okta/odyssey/commit/0149621f7f762f0106149d6d9533d8c8596c62e8))
- add optional href prop to button ([f46123b](https://github.com/okta/odyssey/commit/f46123b538947aa0040b29832dafaf6df9da332e))
- add secondary danger button variant ([170e6e0](https://github.com/okta/odyssey/commit/170e6e03476d3a7fdef9bdca9f94a8d7e0d6f00a))
- add secondary danger button variant ([d398e39](https://github.com/okta/odyssey/commit/d398e391e2d80d2f95f54182bf01adb8c78d3c63))
- add test ([37755b4](https://github.com/okta/odyssey/commit/37755b48c1be6a7d82e9f0e6ac377049abcab8a8))
- add test for no options ([d997be1](https://github.com/okta/odyssey/commit/d997be145086c9f3142f8c24e733a7f7abdb9133))
- add tests ([0774e0a](https://github.com/okta/odyssey/commit/0774e0ae7dfc5f8ee2cd355e2186ad29827fa0b4))
- address comments ([c335306](https://github.com/okta/odyssey/commit/c335306a727b7879348cdacfdafda57a878af631))
- alphabetize props ([988bd74](https://github.com/okta/odyssey/commit/988bd74e98794f2f48589e6be3e37f608f87a07a))
- alphabetize props in imports ([ca56f0a](https://github.com/okta/odyssey/commit/ca56f0a3ad5b3a4902bf38111bc6c229ad1533f6))
- Applitools isn't consistently running VRTs ([#2314](https://github.com/okta/odyssey/issues/2314)) ([0c9a10c](https://github.com/okta/odyssey/commit/0c9a10ca9036e34f74dd383f26dda8dc77211c90))
- await on toBeVisible ([74038da](https://github.com/okta/odyssey/commit/74038daca8211c7ba74971610e49332a0ffee054))
- bump version to 1.17 ([0e32aba](https://github.com/okta/odyssey/commit/0e32aba973ef00d5a872dbd408a84fb54c8a7408))
- button tests ([b427ee5](https://github.com/okta/odyssey/commit/b427ee5cf2901d380112eaae10a813a4f1781f53))
- checkbox test ([69101bb](https://github.com/okta/odyssey/commit/69101bb4fc7f980116f1e1cef2ee736a7126d998))
- expose "filled" variant of search ([af345d6](https://github.com/okta/odyssey/commit/af345d6e3265bd3addf0a3153695a0c03d30ba70))
- fix props issue in storybook ([967fd49](https://github.com/okta/odyssey/commit/967fd494dcf7394b3c182f7d7bd6d95884e39a5c))
- fix storybook error ([a7f3179](https://github.com/okta/odyssey/commit/a7f3179dd78969341744d8d29d903ee706a3ad61))
- fix tests ([a730e69](https://github.com/okta/odyssey/commit/a730e69216735829d0e448dc4a8f39d41fe93a1e))
- loading in autocomplete ([f99e09e](https://github.com/okta/odyssey/commit/f99e09ed70ba941a22875dc41abef35282d9459b))
- make return implicit in label ([e2a26df](https://github.com/okta/odyssey/commit/e2a26df5082bfb5e7573c83a9ab53b364941713b))
- move Drawer from labs to Odyssey OKTA-700393 ([247b30a](https://github.com/okta/odyssey/commit/247b30af6e598119b78d97c971f490c48cd1dfca))
- prevent mixing old and new button props ([7aed65b](https://github.com/okta/odyssey/commit/7aed65be175c12525c9aee5fca18af0251dd2fec))
- re-add support for "callToAction" button usage ([0eb6ec7](https://github.com/okta/odyssey/commit/0eb6ec704ba6a0a9da12dcd6d864a6d1d1421915))
- remove invalid pseudo element from theme overrides ([#2310](https://github.com/okta/odyssey/issues/2310)) ([fea0793](https://github.com/okta/odyssey/commit/fea0793acf0800494270a87e4e5d65129942b99e))
- rename new variant ([28466a4](https://github.com/okta/odyssey/commit/28466a46c8a254f543f595d2abf26115eff7b66b))
- rename tests ([85b59a0](https://github.com/okta/odyssey/commit/85b59a02d8999c1d4cd6d9fc7c86556266c63c63))
- resolve eslint error ([6be8bd0](https://github.com/okta/odyssey/commit/6be8bd0ca6f333949d80cbe59e28fac48528388b))
- resolve type issues in storybook ([1e11cbe](https://github.com/okta/odyssey/commit/1e11cbe40299c62c6a47a419ef0026d932765129))
- revert changes for radio group stories ([b9e3007](https://github.com/okta/odyssey/commit/b9e30071649ff9a0a723b2aa4d546a16973bd43f))
- revert last commit ([beefba3](https://github.com/okta/odyssey/commit/beefba3fe35de567abed72c914048e2662f35b0f))
- revert stories update ([47d5dc4](https://github.com/okta/odyssey/commit/47d5dc4b7f8756648fe20adbb5e267c9352f694a))
- revert type change ([9d9e16b](https://github.com/okta/odyssey/commit/9d9e16b83cc3047b7dd6c5eb7e8027b2dd0898cb))
- show code block in storybook ([b2bd444](https://github.com/okta/odyssey/commit/b2bd444d11af21ef3aa53fde651863c84f763f13))
- show form components with different attribute settings in storybook for visual testing ([f21a9eb](https://github.com/okta/odyssey/commit/f21a9eb028308b6c2c9d97e84d30392ad8ec8e1d))
- storybook tests ([2b3f92d](https://github.com/okta/odyssey/commit/2b3f92dfdceecef3fd425d9040bbfaef2b22249c))
- style in breadcrumbs ([a01ab07](https://github.com/okta/odyssey/commit/a01ab079397ad8d570e44e5573e1e9dd2e41c0b8))
- tests ([a2d7ec9](https://github.com/okta/odyssey/commit/a2d7ec9144456e0abe3d0bd8c249d38dedf82b2d))
- tests ([5a8dd46](https://github.com/okta/odyssey/commit/5a8dd4626ddb6e7bc8ea963b5bfb8c3d9fae2266))
- text update, follow HTML-style prop additions ([a8eb111](https://github.com/okta/odyssey/commit/a8eb1111fa5891901af769e1fdd9af13c7d0d909))
- tooltip ([395047a](https://github.com/okta/odyssey/commit/395047ac00c0ec3656e2e6aa3088cbb176c3e73d))
- tooltip test ([d413a9e](https://github.com/okta/odyssey/commit/d413a9edcce6316bc5bf76e62a0e34325d759fc7))
- update callout storybook docs ([2ce411a](https://github.com/okta/odyssey/commit/2ce411ac3b07a98e2b9b052ea06170d936f832c3))
- update glob to v9 ([#2275](https://github.com/okta/odyssey/issues/2275)) ([c4d73ea](https://github.com/okta/odyssey/commit/c4d73eaf2ae972ad4b9afda13428bd96f6b626e0))
- update roadmap page ([bf2af54](https://github.com/okta/odyssey/commit/bf2af54bae0109ddca86006d5bc648104ccd1391))
- update story ([b453549](https://github.com/okta/odyssey/commit/b453549866aa997988bba568f479ce66084d377b))
- update story to fix a11y test ([63c0e62](https://github.com/okta/odyssey/commit/63c0e623cdcb4faad64af03c0ee80e9cf3952b08))
- update storybook to show Label not Title ([9378fae](https://github.com/okta/odyssey/commit/9378faeead9e226150d448c19acd99154cace297))
- update tests ([3aa9976](https://github.com/okta/odyssey/commit/3aa9976ac37de4bc5b82833b7d94c1e15604a0a4))
- updated vulnerable packages per Snyk ([#2268](https://github.com/okta/odyssey/issues/2268)) ([1efe177](https://github.com/okta/odyssey/commit/1efe177f79c2a13a8d2c942c472120b30d42410f))

## [1.20.0](https://github.com/okta/odyssey/compare/v1.19.0...v1.20.0) (2024-07-25)

### Features

- pageTemplate and Layout component ([#2219](https://github.com/okta/odyssey/issues/2219)) ([a04eb1d](https://github.com/okta/odyssey/commit/a04eb1df24702ef23b436d0df58e0571974b0454))

### Bug Fixes

- data Table legacy improvements ([#2294](https://github.com/okta/odyssey/issues/2294)) ([3146cd1](https://github.com/okta/odyssey/commit/3146cd1edeb145aa727682659eaba422533ba0f1))
- english leak for "Close" in Autocomplete ([#2291](https://github.com/okta/odyssey/issues/2291)) ([0959c71](https://github.com/okta/odyssey/commit/0959c71f7c2dc6ddc1cde3281534f19222f4df6d))

## [1.19.0](https://github.com/okta/odyssey/compare/v1.18.0...v1.19.0) (2024-07-15)

### Features

- adds new side navigation component for unified nav design ([#2269](https://github.com/okta/odyssey/issues/2269)) ([e54a470](https://github.com/okta/odyssey/commit/e54a470aaa71eec4fd85f19ac8519425f1d64e8f))

### Bug Fixes

- update glob to v9 ([#2275](https://github.com/okta/odyssey/issues/2275)) ([c4d73ea](https://github.com/okta/odyssey/commit/c4d73eaf2ae972ad4b9afda13428bd96f6b626e0))

## [1.18.0](https://github.com/okta/odyssey/compare/v1.15.9...v1.18.0) (2024-06-26)

### Features

- add backwards compatible empty state export ([#2266](https://github.com/okta/odyssey/issues/2266)) ([0fe3203](https://github.com/okta/odyssey/commit/0fe3203629dc85f7c91c58e3ff078c9a89360407))
- add initial search prop to DataTable ([#2265](https://github.com/okta/odyssey/issues/2265)) ([5829534](https://github.com/okta/odyssey/commit/582953472b9a4e9946a57c852b78cd890a6ab674))
- bumps lerna version ([#2238](https://github.com/okta/odyssey/issues/2238)) ([615f080](https://github.com/okta/odyssey/commit/615f080082ea42ded591a262fb2affe36d51cbf7))
- EmptyState component ([#2175](https://github.com/okta/odyssey/issues/2175)) ([8c86845](https://github.com/okta/odyssey/commit/8c868450b6e1b8c63775afe1f38219507e9bacc7))
- move Pagination to its own component ([#2166](https://github.com/okta/odyssey/issues/2166)) ([61eda40](https://github.com/okta/odyssey/commit/61eda40aaf1a5dc5477799694594ea5625715fe0))
- Test Selectors ([#2209](https://github.com/okta/odyssey/issues/2209)) ([dfa8451](https://github.com/okta/odyssey/commit/dfa8451d0cb6ed63cbd3ac1ce740203b638348f7))

### Bug Fixes

- add changes back, remove required label ([cccce45](https://github.com/okta/odyssey/commit/cccce454c33588369786b2dc8cc6e39bbace4678))
- add clarification in TextField label ([e6f7d80](https://github.com/okta/odyssey/commit/e6f7d8007dcdf0e0738c647342d901252061b705))
- add comment ([9af7d11](https://github.com/okta/odyssey/commit/9af7d11f2964fa1b17be673c4e84a0bbb1a47ab9))
- add errorMessageList to form components ([ad6de75](https://github.com/okta/odyssey/commit/ad6de75175043491b10c966646f95858b3217bea))
- add floating action button variant ([a32110d](https://github.com/okta/odyssey/commit/a32110d5aa71efd7fcbf3f1606eae613a639c721))
- add hint text to Radio and RadioGroup ([6518de5](https://github.com/okta/odyssey/commit/6518de5b38e54ec6aa3146a310c7c02a3b7d8a4e))
- add more tests ([0149621](https://github.com/okta/odyssey/commit/0149621f7f762f0106149d6d9533d8c8596c62e8))
- add optional href prop to button ([f46123b](https://github.com/okta/odyssey/commit/f46123b538947aa0040b29832dafaf6df9da332e))
- add secondary danger button variant ([170e6e0](https://github.com/okta/odyssey/commit/170e6e03476d3a7fdef9bdca9f94a8d7e0d6f00a))
- add secondary danger button variant ([d398e39](https://github.com/okta/odyssey/commit/d398e391e2d80d2f95f54182bf01adb8c78d3c63))
- add test ([37755b4](https://github.com/okta/odyssey/commit/37755b48c1be6a7d82e9f0e6ac377049abcab8a8))
- add test for no options ([d997be1](https://github.com/okta/odyssey/commit/d997be145086c9f3142f8c24e733a7f7abdb9133))
- add tests ([0774e0a](https://github.com/okta/odyssey/commit/0774e0ae7dfc5f8ee2cd355e2186ad29827fa0b4))
- address comments ([c335306](https://github.com/okta/odyssey/commit/c335306a727b7879348cdacfdafda57a878af631))
- alphabetize props ([988bd74](https://github.com/okta/odyssey/commit/988bd74e98794f2f48589e6be3e37f608f87a07a))
- alphabetize props in imports ([ca56f0a](https://github.com/okta/odyssey/commit/ca56f0a3ad5b3a4902bf38111bc6c229ad1533f6))
- await on toBeVisible ([74038da](https://github.com/okta/odyssey/commit/74038daca8211c7ba74971610e49332a0ffee054))
- bump version to 1.17 ([0e32aba](https://github.com/okta/odyssey/commit/0e32aba973ef00d5a872dbd408a84fb54c8a7408))
- button tests ([b427ee5](https://github.com/okta/odyssey/commit/b427ee5cf2901d380112eaae10a813a4f1781f53))
- checkbox test ([69101bb](https://github.com/okta/odyssey/commit/69101bb4fc7f980116f1e1cef2ee736a7126d998))
- expose "filled" variant of search ([af345d6](https://github.com/okta/odyssey/commit/af345d6e3265bd3addf0a3153695a0c03d30ba70))
- fix props issue in storybook ([967fd49](https://github.com/okta/odyssey/commit/967fd494dcf7394b3c182f7d7bd6d95884e39a5c))
- fix storybook error ([a7f3179](https://github.com/okta/odyssey/commit/a7f3179dd78969341744d8d29d903ee706a3ad61))
- fix tests ([a730e69](https://github.com/okta/odyssey/commit/a730e69216735829d0e448dc4a8f39d41fe93a1e))
- loading in autocomplete ([f99e09e](https://github.com/okta/odyssey/commit/f99e09ed70ba941a22875dc41abef35282d9459b))
- make return implicit in label ([e2a26df](https://github.com/okta/odyssey/commit/e2a26df5082bfb5e7573c83a9ab53b364941713b))
- move Drawer from labs to Odyssey OKTA-700393 ([247b30a](https://github.com/okta/odyssey/commit/247b30af6e598119b78d97c971f490c48cd1dfca))
- prevent mixing old and new button props ([7aed65b](https://github.com/okta/odyssey/commit/7aed65be175c12525c9aee5fca18af0251dd2fec))
- re-add support for "callToAction" button usage ([0eb6ec7](https://github.com/okta/odyssey/commit/0eb6ec704ba6a0a9da12dcd6d864a6d1d1421915))
- rename new variant ([28466a4](https://github.com/okta/odyssey/commit/28466a46c8a254f543f595d2abf26115eff7b66b))
- rename tests ([85b59a0](https://github.com/okta/odyssey/commit/85b59a02d8999c1d4cd6d9fc7c86556266c63c63))
- resolve eslint error ([6be8bd0](https://github.com/okta/odyssey/commit/6be8bd0ca6f333949d80cbe59e28fac48528388b))
- resolve type issues in storybook ([1e11cbe](https://github.com/okta/odyssey/commit/1e11cbe40299c62c6a47a419ef0026d932765129))
- revert changes for radio group stories ([b9e3007](https://github.com/okta/odyssey/commit/b9e30071649ff9a0a723b2aa4d546a16973bd43f))
- revert last commit ([beefba3](https://github.com/okta/odyssey/commit/beefba3fe35de567abed72c914048e2662f35b0f))
- revert stories update ([47d5dc4](https://github.com/okta/odyssey/commit/47d5dc4b7f8756648fe20adbb5e267c9352f694a))
- revert type change ([9d9e16b](https://github.com/okta/odyssey/commit/9d9e16b83cc3047b7dd6c5eb7e8027b2dd0898cb))
- show code block in storybook ([b2bd444](https://github.com/okta/odyssey/commit/b2bd444d11af21ef3aa53fde651863c84f763f13))
- show form components with different attribute settings in storybook for visual testing ([f21a9eb](https://github.com/okta/odyssey/commit/f21a9eb028308b6c2c9d97e84d30392ad8ec8e1d))
- storybook tests ([2b3f92d](https://github.com/okta/odyssey/commit/2b3f92dfdceecef3fd425d9040bbfaef2b22249c))
- style in breadcrumbs ([a01ab07](https://github.com/okta/odyssey/commit/a01ab079397ad8d570e44e5573e1e9dd2e41c0b8))
- tests ([a2d7ec9](https://github.com/okta/odyssey/commit/a2d7ec9144456e0abe3d0bd8c249d38dedf82b2d))
- tests ([5a8dd46](https://github.com/okta/odyssey/commit/5a8dd4626ddb6e7bc8ea963b5bfb8c3d9fae2266))
- text update, follow HTML-style prop additions ([a8eb111](https://github.com/okta/odyssey/commit/a8eb1111fa5891901af769e1fdd9af13c7d0d909))
- tooltip ([395047a](https://github.com/okta/odyssey/commit/395047ac00c0ec3656e2e6aa3088cbb176c3e73d))
- tooltip test ([d413a9e](https://github.com/okta/odyssey/commit/d413a9edcce6316bc5bf76e62a0e34325d759fc7))
- update callout storybook docs ([2ce411a](https://github.com/okta/odyssey/commit/2ce411ac3b07a98e2b9b052ea06170d936f832c3))
- update roadmap page ([bf2af54](https://github.com/okta/odyssey/commit/bf2af54bae0109ddca86006d5bc648104ccd1391))
- update story ([b453549](https://github.com/okta/odyssey/commit/b453549866aa997988bba568f479ce66084d377b))
- update story to fix a11y test ([63c0e62](https://github.com/okta/odyssey/commit/63c0e623cdcb4faad64af03c0ee80e9cf3952b08))
- update storybook to show Label not Title ([9378fae](https://github.com/okta/odyssey/commit/9378faeead9e226150d448c19acd99154cace297))
- update tests ([3aa9976](https://github.com/okta/odyssey/commit/3aa9976ac37de4bc5b82833b7d94c1e15604a0a4))
- updated vulnerable packages per Snyk ([#2268](https://github.com/okta/odyssey/issues/2268)) ([1efe177](https://github.com/okta/odyssey/commit/1efe177f79c2a13a8d2c942c472120b30d42410f))

## [1.16.0](https://github.com/okta/odyssey/compare/v1.15.8...odyssey-1.16.0) (2024-06-07)

### Features

- [Admin page template](https://www.figma.com/file/VCboDINbWviK0pOvWlFbbo/Blank-admin-template?type=design&t=hPcrk4QupmBQS9dW-6) - [Figma] A blank canvas for designers containing the basic framework with which to create any type of UI.
- [Data Table](https://odyssey.okta.design/latest/components/data-table/design-j0LLQfAR) [[2042]](https://github.com/okta/odyssey/pull/2042) - Data table organizes and displays information so it’s easy for users to scan, sort, analyze, compare, and take action.
- [Date Picker (Labs)](https://odyssey.okta.design/latest/components/date-picker/design-I91EF1Cm) [[2200]](https://github.com/okta/odyssey/pull/2200) - A date picker allows people to select a single date or time.
- [Drawer](https://odyssey.okta.design/latest/components/drawer/design-wu4zfglp) [2198](https://github.com/okta/odyssey/pull/2198) - A new modal content container that’s perfect for supplemental filtering workflows and editing short lists of item.
- EmptyState component [[2175]](https://github.com/okta/odyssey/pull/2175)
- [File uploader (Labs)](https://odyssey.okta.design/latest/components/file-uploader/design-7RVlRb8E) [2088](https://github.com/okta/odyssey/pull/2088) - File uploader lets users upload files from a computer or device to a specific location.
- Odyssey's [Roadmap page](https://odyssey.okta.design/latest/about-odyssey/roadmap-tEKvs7fF) now includes a customizable table view of FY2025 timing estimates and current phases for each planned component and pattern.
- Pagination component [[2166]](https://github.com/okta/odyssey/pull/2166)

### Enhancements

- Add clarification for textarea usage in `TextField` [[2227]](https://github.com/okta/odyssey/pull/2227)
- Add href prop and "Floating Action" variant to `Button` [[2232]](https://github.com/okta/odyssey/pull/2232)
- Add option to truncate or wrap `DataTable` cells [[2178]](https://github.com/okta/odyssey/pull/2178)
- Add row expansion to `DataTable` [[2162]](https://github.com/okta/odyssey/pull/2162)
- Add `info` variant to `Status` [[2235]](https://github.com/okta/odyssey/pull/2235)
- Add Secondary Danger `Button` variant [[2228]](https://github.com/okta/odyssey/pull/2228)
- Add stories for min/max date prop in `DatePicker` [[2213]](https://github.com/okta/odyssey/pull/2213)
- Display empty values in `Select` [[2205]](https://github.com/okta/odyssey/pull/2205)
- Generate new odyssey icons [[2233]](https://github.com/okta/odyssey/pull/2233)
- Improve `DataTable` density handling [[2177]](https://github.com/okta/odyssey/pull/2177)
- Navigation icons in Figma. We’ve also updated the glyph grid, and made file organization updates, and visual optimizations.
- Move `tsx` dependency to `dev` and upgrade [[2212]](https://github.com/okta/odyssey/pull/2212)
- Test selector library for Odyssey components [2209](https://github.com/okta/odyssey/pull/2209)
- [Universal Okta icons](https://okta.slack.com/archives/C7T2H3KNJ/p1709857064692349) in Figma
- Updated disabled `Button` guidance [[2214]](https://github.com/okta/odyssey/pull/2214)

### Fixes

- Add Applitools Yarn dependencies to cache [[2187]](https://github.com/okta/odyssey/pull/2187)
- Add support for lists in `Callout` [[2189]](https://github.com/okta/odyssey/pull/2189)
- Add `tabindex` to enable `Menu` KB navigation [[2225]](https://github.com/okta/odyssey/pull/2225)
- Allow multi `Select` to pass value to filter [[2231]](https://github.com/okta/odyssey/pull/2231)
- Change how mui tooltip ref is assigned in `Button` [[2206]](https://github.com/okta/odyssey/pull/2206)
- Checkbox item size issue in hidden instances [Figma] [[DES-5855]](https://oktainc.atlassian.net/browse/DES-5855)
- Expose "filled" variant of `SearchField` [[2226]](https://github.com/okta/odyssey/pull/2226)
- Fix `Autocomplete` style issues [[2192]](https://github.com/okta/odyssey/pull/2192)
- Fix `Autocomplete` dropdown height [[2234]](https://github.com/okta/odyssey/pull/2234)
- Fix broken height on multi `Select` [[2183]](https://github.com/okta/odyssey/pull/2183)
- Fix missing callback dependencies in `DataTable` [[2188]](https://github.com/okta/odyssey/pull/2188)
- Remove HTML lang attr [[2197]](https://github.com/okta/odyssey/pull/2197)
- Re-add support for "callToAction" `Button` usage [[2229]](https://github.com/okta/odyssey/pull/2229)
- Rename text wrapping prop in `DataTable` [[2195]](https://github.com/okta/odyssey/pull/2195)
- Truncate long `Breadcrumbs` [[2182]](https://github.com/okta/odyssey/pull/2182)
- Update `Callout` storybook docs [[2204]](https://github.com/okta/odyssey/pull/2204)

## [1.15.9](https://github.com/okta/odyssey/compare/v1.15.8...v1.15.9) (2024-03-26)

### Bug Fixes

- upgrade vrt ([#2180](https://github.com/okta/odyssey/issues/2180)) ([e2199bb](https://github.com/okta/odyssey/commit/e2199bb0650ed7cabf5d460a5cc9b29d1a3faa6f))

## [1.15.8](https://github.com/okta/odyssey/compare/v1.15.7...v1.15.8) (2024-03-22)

### Bug Fixes

- adds other architectures to yarnrc ([#2191](https://github.com/okta/odyssey/issues/2191)) ([5605ec4](https://github.com/okta/odyssey/commit/5605ec432744110172393bd01809a0866e10e21b))

## [1.15.7](https://github.com/okta/odyssey/compare/v1.15.6...v1.15.7) (2024-03-20)

### Bug Fixes

- add Applitools Yarn dependencies to cache ([#2187](https://github.com/okta/odyssey/issues/2187)) ([3d3b1da](https://github.com/okta/odyssey/commit/3d3b1dae893cbabd91ba712e2080bf712b31e930))
- add official support for lists in Callout ([63d3175](https://github.com/okta/odyssey/commit/63d317580e2a118ea3b3d37d3991de95f0a65120))

## [1.15.6](https://github.com/okta/odyssey/compare/v1.15.5...v1.15.6) (2024-03-19)

### Bug Fixes

- add initator to the config ([032490d](https://github.com/okta/odyssey/commit/032490d91153384e7680a5ed351782896f806ac5))
- add initator to the config ([5da0247](https://github.com/okta/odyssey/commit/5da024770bae95796f1b43edd8d7e39f962df8e9))
- add initator to the config ([f5a2dd0](https://github.com/okta/odyssey/commit/f5a2dd055610ddd53220e7d8f5da97d3f98b2258))
- applitools config ([1f9a591](https://github.com/okta/odyssey/commit/1f9a591205c9d8fd1f605519728e1114ab7ff3b3))

## [1.15.5](https://github.com/okta/odyssey/compare/v1.15.4...v1.15.5) (2024-03-19)

### Bug Fixes

- added the config ([5d114e0](https://github.com/okta/odyssey/commit/5d114e02af9b86a4f5da2763e0f22da1d9dafda1))
- new upgrade ([49ad2bb](https://github.com/okta/odyssey/commit/49ad2bb967d63b8c571031726b5d9127c76cd6c0))
- new upgrade ([27a84ea](https://github.com/okta/odyssey/commit/27a84eadae827c5ea29381a11f010aee197cd5fd))
- some adjustments ([01e244a](https://github.com/okta/odyssey/commit/01e244ab114776e5772d7c25a8cb204ca831cb00))

## [1.15.4](https://github.com/okta/odyssey/compare/v1.15.3...v1.15.4) (2024-03-18)

**Note:** Version bump only for package odyssey

## [1.15.3](https://github.com/okta/odyssey/compare/v1.15.2...v1.15.3) (2024-03-18)

**Note:** Version bump only for package odyssey

## [1.15.2](https://github.com/okta/odyssey/compare/v1.15.1...v1.15.2) (2024-03-13)

**Note:** Version bump only for package odyssey

## [1.15.1](https://github.com/okta/odyssey/compare/v1.15.0...v1.15.1) (2024-03-12)

### Bug Fixes

- upgrade react types to fix component type from memo wrapper ([#2144](https://github.com/okta/odyssey/issues/2144)) ([ead53ee](https://github.com/okta/odyssey/commit/ead53ee7b2485569b711474a936cf7204cef7ee8))

## [1.15.0](https://github.com/okta/odyssey/compare/v1.14.10...v1.15.0) (2024-03-12)

### Features

- allow virtualization of autocomplete ([#2122](https://github.com/okta/odyssey/issues/2122)) ([a8d8c3c](https://github.com/okta/odyssey/commit/a8d8c3c895f539c61be15224e12d9fb0762fdf10))

## [1.14.10](https://github.com/okta/odyssey/compare/v1.14.9...v1.14.10) (2024-03-11)

**Note:** Version bump only for package odyssey

## [1.14.9](https://github.com/okta/odyssey/compare/v1.14.8...v1.14.9) (2024-03-08)

### Bug Fixes

- move new PR template to sub-folder, add link ([1450481](https://github.com/okta/odyssey/commit/145048109f5a53456429e8eeafaf52c2ac635e55))
- update checklist ([bd9af91](https://github.com/okta/odyssey/commit/bd9af91d810dd55e7a55ce980e1bf979c59e0282))

## [1.14.8](https://github.com/okta/odyssey/compare/v1.14.7...v1.14.8) (2024-03-08)

**Note:** Version bump only for package odyssey

## [1.14.7](https://github.com/okta/odyssey/compare/v1.14.6...v1.14.7) (2024-03-08)

**Note:** Version bump only for package odyssey

## [1.14.6](https://github.com/okta/odyssey/compare/v1.14.5...v1.14.6) (2024-03-07)

**Note:** Version bump only for package odyssey

## [1.14.5](https://github.com/okta/odyssey/compare/v1.14.4...v1.14.5) (2024-03-01)

**Note:** Version bump only for package odyssey

## [1.14.4](https://github.com/okta/odyssey/compare/v1.14.3...v1.14.4) (2024-03-01)

**Note:** Version bump only for package odyssey

## [1.14.3](https://github.com/okta/odyssey/compare/v1.14.2...v1.14.3) (2024-02-29)

**Note:** Version bump only for package odyssey

## [1.14.2](https://github.com/okta/odyssey/compare/v1.14.1...v1.14.2) (2024-02-27)

### Bug Fixes

- removed OdysseyCacheProvider from OdysseyThemeProvider ([#2110](https://github.com/okta/odyssey/issues/2110)) ([9106341](https://github.com/okta/odyssey/commit/9106341d37fc57d8c2edf57db9683acdb065c73e))

## [1.14.1](https://github.com/okta/odyssey/compare/v1.14.0...v1.14.1) (2024-02-26)

**Note:** Version bump only for package odyssey

## [1.14.0](https://github.com/okta/odyssey/compare/v1.13.12...v1.14.0) (2024-02-26)

### Features

- add drawer component ([563655c](https://github.com/okta/odyssey/commit/563655c793968734aa2bbde1f5bf359267526404))

### Bug Fixes

- add async for tests ([30144dd](https://github.com/okta/odyssey/commit/30144dddd1ffd17cf2315dade6f5ba473fca4afb))
- add fix for tests ([8ec6f1a](https://github.com/okta/odyssey/commit/8ec6f1a8172dd2b7b5f8b6ef53dcdcb7559e9644))
- remove tertiary button from example ([2598aa7](https://github.com/okta/odyssey/commit/2598aa7a04e78e9d547b3e149efdd122028a4c09))
- revert test updates ([a32e9d7](https://github.com/okta/odyssey/commit/a32e9d7e1aebf81f21769df61039978dbd613c58))
- undo unrelated test-runner change ([250fcd6](https://github.com/okta/odyssey/commit/250fcd620d1dfb53cd95b639395c90dd8307a372))
- update test runner to preVisit ([f948a1f](https://github.com/okta/odyssey/commit/f948a1f600486e14491b4b86df889282ac2fbad3))
- updates based on PR feedback ([9496a99](https://github.com/okta/odyssey/commit/9496a990797a61c023e9ef0420f71c977ccf696c))
- Upgrade every package ([#2136](https://github.com/okta/odyssey/issues/2136)) ([89b6534](https://github.com/okta/odyssey/commit/89b65342755a30d0e947f5ffb75e6bbe00268442))

## [1.13.12](https://github.com/okta/odyssey/compare/v1.13.11...v1.13.12) (2024-02-16)

**Note:** Version bump only for package odyssey

## [1.13.11](https://github.com/okta/odyssey/compare/v1.13.10...v1.13.11) (2024-02-15)

**Note:** Version bump only for package odyssey

## [1.13.10](https://github.com/okta/odyssey/compare/v1.13.9...v1.13.10) (2024-02-14)

**Note:** Version bump only for package odyssey

## [1.13.9](https://github.com/okta/odyssey/compare/v1.13.8...v1.13.9) (2024-02-14)

**Note:** Version bump only for package odyssey

## [1.13.8](https://github.com/okta/odyssey/compare/v1.13.7...v1.13.8) (2024-02-14)

**Note:** Version bump only for package odyssey

## [1.13.7](https://github.com/okta/odyssey/compare/v1.13.6...v1.13.7) (2024-02-13)

**Note:** Version bump only for package odyssey

## [1.13.6](https://github.com/okta/odyssey/compare/v1.13.5...v1.13.6) (2024-02-13)

**Note:** Version bump only for package odyssey

## [1.13.5](https://github.com/okta/odyssey/compare/v1.13.4...v1.13.5) (2024-02-13)

**Note:** Version bump only for package odyssey

## [1.13.4](https://github.com/okta/odyssey/compare/v1.13.3...v1.13.4) (2024-02-12)

**Note:** Version bump only for package odyssey

## [1.13.3](https://github.com/okta/odyssey/compare/v1.13.2...v1.13.3) (2024-02-09)

**Note:** Version bump only for package odyssey

## [1.13.2](https://github.com/okta/odyssey/compare/v1.13.1...v1.13.2) (2024-02-08)

### Bug Fixes

- remove unused type ([#2112](https://github.com/okta/odyssey/issues/2112)) ([9083d7c](https://github.com/okta/odyssey/commit/9083d7c7a6a2088fb5b40290d1a2c2e047f3d354))

## [1.13.1](https://github.com/okta/odyssey/compare/v1.13.0...v1.13.1) (2024-02-08)

**Note:** Version bump only for package odyssey

## [1.13.0](https://github.com/okta/odyssey/compare/v1.12.11...v1.13.0) (2024-02-08)

### Features

- support aria-label in Link ([#2119](https://github.com/okta/odyssey/issues/2119)) ([0e468bb](https://github.com/okta/odyssey/commit/0e468bb70824a3db7706b5805b33cf9ec6bf1cf8))

## [1.12.11](https://github.com/okta/odyssey/compare/v1.12.10...v1.12.11) (2024-02-06)

**Note:** Version bump only for package odyssey

## [1.12.10](https://github.com/okta/odyssey/compare/v1.12.9...v1.12.10) (2024-02-05)

**Note:** Version bump only for package odyssey

## [1.12.9](https://github.com/okta/odyssey/compare/v1.12.8...v1.12.9) (2024-02-02)

### Bug Fixes

- change spacing on checkbox label and hint ([08fb4f9](https://github.com/okta/odyssey/commit/08fb4f9b6e9579b110ef640035a2776687f6f3d1))

## [1.12.8](https://github.com/okta/odyssey/compare/v1.12.7...v1.12.8) (2024-02-02)

**Note:** Version bump only for package odyssey

## [1.12.7](https://github.com/okta/odyssey/compare/v1.12.6...v1.12.7) (2024-02-02)

**Note:** Version bump only for package odyssey

## [1.12.6](https://github.com/okta/odyssey/compare/v1.12.5...v1.12.6) (2024-02-01)

### Bug Fixes

- add memo to autocomplete options ([c6c0d5d](https://github.com/okta/odyssey/commit/c6c0d5db40f11eaf4648a3e4f7112b0f29bc1cbe))
- decouple onChange logic ([d26bbc2](https://github.com/okta/odyssey/commit/d26bbc2306ed05425f72e046a4cd9dc1706e808e))
- decouple onChange logic ([75d553a](https://github.com/okta/odyssey/commit/75d553aadf408f102b13859e49a96555db57f792))
- fix warning in DataFilters file ([5fdecf1](https://github.com/okta/odyssey/commit/5fdecf1a72734b8bb28f190fd9238312af9b5fd6))
- fix warning in DataFilters file ([d82cdde](https://github.com/okta/odyssey/commit/d82cddeb05dc9ace9c904a867f32594fe63e3e26))
- implement requested PR changes ([6383c3b](https://github.com/okta/odyssey/commit/6383c3bca821488d233f0ebe15b835a2e4c5e832))
- onchange for autocomplete in datafilters ([e82bbd5](https://github.com/okta/odyssey/commit/e82bbd5a5bee5e6cb5d3768af3aafd14496d76e2))
- onchange for autocomplete in datafilters ([5e831cd](https://github.com/okta/odyssey/commit/5e831cd977db27e088a41d8f07683a87be71caa1))

## [1.12.5](https://github.com/okta/odyssey/compare/v1.12.4...v1.12.5) (2024-02-01)

### Bug Fixes

- fixed the inputMode attr name and added comment to a prior change ([#2111](https://github.com/okta/odyssey/issues/2111)) ([2641612](https://github.com/okta/odyssey/commit/2641612e7cf8c0fca09b36df6af1fc173a6bb1e4))

## [1.12.4](https://github.com/okta/odyssey/compare/v1.12.3...v1.12.4) (2024-02-01)

**Note:** Version bump only for package odyssey

## [1.12.3](https://github.com/okta/odyssey/compare/v1.12.2...v1.12.3) (2024-02-01)

### Bug Fixes

- allow empty string value for option value and value prop ([#2104](https://github.com/okta/odyssey/issues/2104)) ([c1d5f1b](https://github.com/okta/odyssey/commit/c1d5f1b052f8c8adc3eacd71071b1d6078491811))

## [1.12.2](https://github.com/okta/odyssey/compare/v1.12.1...v1.12.2) (2024-01-31)

### Bug Fixes

- resolve missing types in package ([#2087](https://github.com/okta/odyssey/issues/2087)) ([5b122fd](https://github.com/okta/odyssey/commit/5b122fdc2a2829803d20ad8639b2df1bc2e696cc))

## [1.12.1](https://github.com/okta/odyssey/compare/v1.12.0...v1.12.1) (2024-01-30)

**Note:** Version bump only for package odyssey

## [1.12.0](https://github.com/okta/odyssey/compare/v1.11.1...v1.12.0) (2024-01-30)

### Features

- support aria-describedby as prop for Field components ([#2103](https://github.com/okta/odyssey/issues/2103)) ([a6098d7](https://github.com/okta/odyssey/commit/a6098d7bc47261713890725ea09e8decf1e2d76d))

## [1.11.1](https://github.com/okta/odyssey/compare/v1.11.0...v1.11.1) (2024-01-29)

### Bug Fixes

- move testId to inputProps for all input components ([#2096](https://github.com/okta/odyssey/issues/2096)) ([94ec2ea](https://github.com/okta/odyssey/commit/94ec2ea88f56beb3dd7ac143a6aaec5c173d6261))

## [1.11.0](https://github.com/okta/odyssey/compare/v1.10.3...v1.11.0) (2024-01-29)

### Features

- support aria-controls and aria-pressed in PasswordField ([#2102](https://github.com/okta/odyssey/issues/2102)) ([196a68e](https://github.com/okta/odyssey/commit/196a68e22199d70cd02a2b8ad5e8b0b4c456cf19))
- Support id for Accordion ([#2101](https://github.com/okta/odyssey/issues/2101)) ([3ecb265](https://github.com/okta/odyssey/commit/3ecb265d758a7766a6670c0d1786c8053eefec16))

## [1.10.3](https://github.com/okta/odyssey/compare/v1.10.2...v1.10.3) (2024-01-29)

**Note:** Version bump only for package odyssey

## [1.10.2](https://github.com/okta/odyssey/compare/v1.10.1...v1.10.2) (2024-01-24)

**Note:** Version bump only for package odyssey

## [1.10.1](https://github.com/okta/odyssey/compare/v1.10.0...v1.10.1) (2024-01-22)

**Note:** Version bump only for package odyssey

## [1.10.0](https://github.com/okta/odyssey/compare/v1.9.23...v1.10.0) (2024-01-19)

### Features

- support inputmode prop in TextField ([#2091](https://github.com/okta/odyssey/issues/2091)) ([ac9f17f](https://github.com/okta/odyssey/commit/ac9f17f87e324b9861e794409e72e77f20d267c8))

## [1.9.23](https://github.com/okta/odyssey/compare/v1.9.22...v1.9.23) (2024-01-17)

**Note:** Version bump only for package odyssey

## [1.9.22](https://github.com/okta/odyssey/compare/v1.9.21...v1.9.22) (2024-01-17)

**Note:** Version bump only for package odyssey

## [1.9.21](https://github.com/okta/odyssey/compare/v1.9.20...v1.9.21) (2024-01-12)

### Bug Fixes

- moves Applitools server URL to in-repo config rather than GitHub Secrets ([#2086](https://github.com/okta/odyssey/issues/2086)) ([68e1027](https://github.com/okta/odyssey/commit/68e1027dea8dd30ce94c832db22c4a69d46de4c4))

## [1.9.20](https://github.com/okta/odyssey/compare/v1.9.19...v1.9.20) (2024-01-11)

**Note:** Version bump only for package odyssey

## [1.9.19](https://github.com/okta/odyssey/compare/v1.9.18...v1.9.19) (2024-01-11)

**Note:** Version bump only for package odyssey

## [1.9.18](https://github.com/okta/odyssey/compare/v1.9.17...v1.9.18) (2024-01-11)

**Note:** Version bump only for package odyssey

## [1.9.17](https://github.com/okta/odyssey/compare/v1.9.16...v1.9.17) (2024-01-11)

**Note:** Version bump only for package odyssey

## [1.9.16](https://github.com/okta/odyssey/compare/v1.9.15...v1.9.16) (2024-01-08)

### Bug Fixes

- (odyssey-react-mui): move variable declaration below import ([#2082](https://github.com/okta/odyssey/issues/2082)) ([910e4fc](https://github.com/okta/odyssey/commit/910e4fc120371df48cfc5908f06e175c61cbcaba))

## [1.9.15](https://github.com/okta/odyssey/compare/v1.9.14...v1.9.15) (2024-01-08)

**Note:** Version bump only for package odyssey

## [1.9.14](https://github.com/okta/odyssey/compare/v1.9.13...v1.9.14) (2024-01-05)

**Note:** Version bump only for package odyssey

## [1.9.13](https://github.com/okta/odyssey/compare/v1.9.12...v1.9.13) (2024-01-04)

**Note:** Version bump only for package odyssey

## [1.9.12](https://github.com/okta/odyssey/compare/v1.9.11...v1.9.12) (2023-12-22)

**Note:** Version bump only for package odyssey

## [1.9.11](https://github.com/okta/odyssey/compare/v1.9.10...v1.9.11) (2023-12-22)

**Note:** Version bump only for package odyssey

## [1.9.10](https://github.com/okta/odyssey/compare/v1.9.9...v1.9.10) (2023-12-21)

**Note:** Version bump only for package odyssey

## [1.9.9](https://github.com/okta/odyssey/compare/v1.9.8...v1.9.9) (2023-12-20)

**Note:** Version bump only for package odyssey

## [1.9.8](https://github.com/okta/odyssey/compare/v1.9.7...v1.9.8) (2023-12-19)

**Note:** Version bump only for package odyssey

## [1.9.7](https://github.com/okta/odyssey/compare/v1.9.6...v1.9.7) (2023-12-19)

### Bug Fixes

- align CircularProgress with Figma ([#2060](https://github.com/okta/odyssey/issues/2060)) ([a900bcf](https://github.com/okta/odyssey/commit/a900bcf83cd408871545e9d8e840f9756e71bd79))
- align radio and checkbox styles with Figma ([#2059](https://github.com/okta/odyssey/issues/2059)) ([99b7e7a](https://github.com/okta/odyssey/commit/99b7e7a193941fc8a79c7ecb16a8a7b82b086a39))

## [1.9.6](https://github.com/okta/odyssey/compare/v1.9.5...v1.9.6) (2023-12-18)

**Note:** Version bump only for package odyssey

## [1.9.5](https://github.com/okta/odyssey/compare/v1.9.4...v1.9.5) (2023-12-18)

**Note:** Version bump only for package odyssey

## [1.9.4](https://github.com/okta/odyssey/compare/v1.9.3...v1.9.4) (2023-12-15)

### Features

- commit template for new component contributions ([a43283a](https://github.com/okta/odyssey/commit/a43283aa7794ac8240d7cf48ed40ab00763ec0b7))

### Bug Fixes

- remove irrelevant and confusing items ([06891c4](https://github.com/okta/odyssey/commit/06891c4ad2d88ead4ba46d0df90ab2e57b5a1063))
- update language ([f998b6a](https://github.com/okta/odyssey/commit/f998b6a30fc843bb39b525d9bcc7675ca4d1506e))

## [1.9.3](https://github.com/okta/odyssey/compare/v1.9.2...v1.9.3) (2023-12-12)

**Note:** Version bump only for package odyssey

## [1.9.2](https://github.com/okta/odyssey/compare/v1.9.1...v1.9.2) (2023-12-08)

### Bug Fixes

- add back props removed from odyssey cache provider ([#2066](https://github.com/okta/odyssey/issues/2066)) ([782475c](https://github.com/okta/odyssey/commit/782475cc222069f0417b08cb40ed57d298903b1d))

## [1.9.1](https://github.com/okta/odyssey/compare/v1.9.0...v1.9.1) (2023-12-05)

### Bug Fixes

- fixed typing for shadow root element. updated tests to reflect changes ([#2048](https://github.com/okta/odyssey/issues/2048)) ([3ae92a1](https://github.com/okta/odyssey/commit/3ae92a1b91451c6bb9bb2a512571fbbe4b833022))

## [1.9.0](https://github.com/okta/odyssey/compare/v1.8.2...v1.9.0) (2023-12-04)

### Features

- add on blur for radio and checkbox OKTA-670768 ([#2049](https://github.com/okta/odyssey/issues/2049)) ([a08fe5d](https://github.com/okta/odyssey/commit/a08fe5dcbb9805e6466f00d709ddb0e32607d0d2))

## [1.8.2](https://github.com/okta/odyssey/compare/v1.8.1...v1.8.2) (2023-12-01)

**Note:** Version bump only for package odyssey

## [1.8.1](https://github.com/okta/odyssey/compare/v1.8.0...v1.8.1) (2023-12-01)

### Bug Fixes

- support controlled and uncontrolled states in form components ([#2045](https://github.com/okta/odyssey/issues/2045)) ([eacf2b4](https://github.com/okta/odyssey/commit/eacf2b496e0650388c8f0bc6015c88a3fc1ef47d))

## [1.8.0](https://github.com/okta/odyssey/compare/v1.7.1...v1.8.0) (2023-12-01)

### Features

- add hint prop to Checkbox ([#2050](https://github.com/okta/odyssey/issues/2050)) ([1fdc55e](https://github.com/okta/odyssey/commit/1fdc55e667c89b7768f300a160d550a62e6e8eb0))

## [1.7.1](https://github.com/okta/odyssey/compare/v1.7.0...v1.7.1) (2023-12-01)

**Note:** Version bump only for package odyssey

## [1.7.0](https://github.com/okta/odyssey/compare/v1.6.21...v1.7.0) (2023-12-01)

### Features

- standardize DataTable story data ([#2053](https://github.com/okta/odyssey/issues/2053)) ([344abb3](https://github.com/okta/odyssey/commit/344abb31b01c0008f05bda32ded5fa17b0c657e4))

## [1.6.21](https://github.com/okta/odyssey/compare/v1.6.20...v1.6.21) (2023-11-28)

**Note:** Version bump only for package odyssey

## [1.6.20](https://github.com/okta/odyssey/compare/v1.6.19...v1.6.20) (2023-11-28)

**Note:** Version bump only for package odyssey

## [1.6.19](https://github.com/okta/odyssey/compare/v1.6.18...v1.6.19) (2023-11-20)

**Note:** Version bump only for package odyssey

## [1.6.18](https://github.com/okta/odyssey/compare/v1.6.17...v1.6.18) (2023-11-15)

### Bug Fixes

- shadow DOM function using wrong return value ([#2043](https://github.com/okta/odyssey/issues/2043)) ([c701afb](https://github.com/okta/odyssey/commit/c701afb6b43fd52cbfd486cbaa41fdde65b6ba30))

## [1.6.17](https://github.com/okta/odyssey/compare/v1.6.16...v1.6.17) (2023-11-14)

**Note:** Version bump only for package odyssey

## [1.6.16](https://github.com/okta/odyssey/compare/v1.6.15...v1.6.16) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.15](https://github.com/okta/odyssey/compare/v1.6.14...v1.6.15) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.14](https://github.com/okta/odyssey/compare/v1.6.13...v1.6.14) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.13](https://github.com/okta/odyssey/compare/v1.6.12...v1.6.13) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.12](https://github.com/okta/odyssey/compare/v1.6.11...v1.6.12) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.11](https://github.com/okta/odyssey/compare/v1.6.10...v1.6.11) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.10](https://github.com/okta/odyssey/compare/v1.6.9...v1.6.10) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.9](https://github.com/okta/odyssey/compare/v1.6.8...v1.6.9) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.8](https://github.com/okta/odyssey/compare/v1.6.7...v1.6.8) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.7](https://github.com/okta/odyssey/compare/v1.6.6...v1.6.7) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.6](https://github.com/okta/odyssey/compare/v1.6.5...v1.6.6) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.5](https://github.com/okta/odyssey/compare/v1.6.4...v1.6.5) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.4](https://github.com/okta/odyssey/compare/v1.6.3...v1.6.4) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.3](https://github.com/okta/odyssey/compare/v1.6.2...v1.6.3) (2023-11-13)

**Note:** Version bump only for package odyssey

## [1.6.2](https://github.com/okta/odyssey/compare/v1.6.1...v1.6.2) (2023-11-09)

**Note:** Version bump only for package odyssey

## [1.6.1](https://github.com/okta/odyssey/compare/v1.6.0...v1.6.1) (2023-11-08)

### Bug Fixes

- @babel/traverse vuln by allowing @storybook/csf-tools to update to latest ([f4e4199](https://github.com/okta/odyssey/commit/f4e419962be15cc7358f4e3ba6257cf100897dd4))
- issue with Odyssey rendering <style> tags in a <style> tag in Shadow DOM ([#2037](https://github.com/okta/odyssey/issues/2037)) ([9279c0b](https://github.com/okta/odyssey/commit/9279c0bf7a6139b1497e09a7ea58a08c3411727c))
- **odyssey-react-mui:** add padding to Tabs label ([78a5e80](https://github.com/okta/odyssey/commit/78a5e806bbfb97aac6babb61ecb2d94918c406e0))
- **odyssey-react-mui:** remove color logic from Tabs label ([b05c0cc](https://github.com/okta/odyssey/commit/b05c0ccaefc62bd0545d2ebaa676cb7df76b700f))
- **odyssey-react-mui:** update default Tabs label color ([f79272e](https://github.com/okta/odyssey/commit/f79272ea5e7abc8ec878a6b8d8a7789339a932ea))

## [1.6.0](https://github.com/okta/odyssey/compare/v1.5.0...v1.6.0) (2023-11-02)

### Features

- **odyssey-react-mui:** wrapped typography component with context ([#2013](https://github.com/okta/odyssey/issues/2013)) ([4ae50de](https://github.com/okta/odyssey/commit/4ae50debc051299774847804509aa1dae0dad831))

### Bug Fixes

- revert [#2013](https://github.com/okta/odyssey/issues/2013) ([#2029](https://github.com/okta/odyssey/issues/2029)) ([9f75603](https://github.com/okta/odyssey/commit/9f7560336221ea00014b21627488932ade2d6e16))

## [1.5.0](https://github.com/okta/odyssey/compare/v1.4.0...v1.5.0) (2023-10-27)

### Features

- update secondary Button style ([#2011](https://github.com/okta/odyssey/issues/2011)) ([0d02217](https://github.com/okta/odyssey/commit/0d02217c3c4de1788a4e5a786b041ae749f96c2d))

### Bug Fixes

- remove ":" from ScreenReaderText ([37393e5](https://github.com/okta/odyssey/commit/37393e5025a3b8694074554de8c74e33feebc5a7))

## [1.4.0](https://github.com/okta/odyssey/compare/v1.3.0...v1.4.0) (2023-10-23)

### Features

- add onclick prop to link component ([#2003](https://github.com/okta/odyssey/issues/2003)) ([7ae351e](https://github.com/okta/odyssey/commit/7ae351edb3001de752ffc292133a05a9b64c57be))

## [1.3.0](https://github.com/okta/odyssey/compare/v1.2.0...v1.3.0) (2023-10-18)

### Features

- group picker ([71171e0](https://github.com/okta/odyssey/commit/71171e009460f6f6606cd4b87647d36c8d5b119a))
- upgrades to Node v20 ([#1996](https://github.com/okta/odyssey/issues/1996)) ([110c0d4](https://github.com/okta/odyssey/commit/110c0d4e47563cb73087c49d52185c1e5c03ebd9))

### Bug Fixes

- concurrency in Applitools being too high ([#1997](https://github.com/okta/odyssey/issues/1997)) ([34a3299](https://github.com/okta/odyssey/commit/34a3299b031dd93be1b13ba3c9b69fa929311d04))
- gray color in default Status lamp variant ([1dd74df](https://github.com/okta/odyssey/commit/1dd74df9cb86147ed4cb02e3deb04c0be7f6fe6c))
- inclusive language adjustments ([#1995](https://github.com/okta/odyssey/issues/1995)) ([82f4cb5](https://github.com/okta/odyssey/commit/82f4cb5290d418623c35fdb2504da37ab05a2d89))
- menu button not allowing falsey children ([#1999](https://github.com/okta/odyssey/issues/1999)) ([b63b117](https://github.com/okta/odyssey/commit/b63b117beb7d86671a91d76256092400d0c7e204))
- **odyssey-react-mui:** added more stories ([29fa4fa](https://github.com/okta/odyssey/commit/29fa4fa258b05a40de5cee4a59d19ab6a64d01da))
- **odyssey-react-mui:** improve PasswordField docs ([6c1cd05](https://github.com/okta/odyssey/commit/6c1cd052ae11d870d2ad7f1413d719ebfc9c1c60))
- remove border from default status lamp ([5bacb73](https://github.com/okta/odyssey/commit/5bacb73d76662e6d4c4a5423fdf6cb96ac677913))
- update displayName for Autocomplete ([#1983](https://github.com/okta/odyssey/issues/1983)) ([65abc8e](https://github.com/okta/odyssey/commit/65abc8e99949d9bafacace4a5591dec93ca3cc1f))

## [1.2.0](https://github.com/okta/odyssey/compare/v1.1.1...v1.2.0) (2023-09-29)

### Features

- adds ability to use Shadow DOM with Odyssey ([#1966](https://github.com/okta/odyssey/issues/1966)) ([6b52246](https://github.com/okta/odyssey/commit/6b5224662982d7e214457292d0ab168719dc8c29))
- hide selected Autocomplete items ([#1984](https://github.com/okta/odyssey/issues/1984)) ([11aa9ee](https://github.com/okta/odyssey/commit/11aa9ee0211e7f5b2c2512d77ee7efd8b4c7426e))
- **odyssey-react-mui:** add new storyObj with hasShowPassowrd=false ([1e55998](https://github.com/okta/odyssey/commit/1e559983fb6ef323535965569315e148d625452a))
- **odyssey-react-mui:** adding new prop for PasswordField to control show password button ([58ad6c8](https://github.com/okta/odyssey/commit/58ad6c8027d963a557fc501acba7ebc5724e2410))
- **odyssey-react-mui:** renamed prop to hasShowPassword and changed default to true ([6c3b8d2](https://github.com/okta/odyssey/commit/6c3b8d2d8486afbee6869a12c5320f2ea152dc5a))

### Bug Fixes

- id and name not changing in Storybook ([#1987](https://github.com/okta/odyssey/issues/1987)) ([2f57e15](https://github.com/okta/odyssey/commit/2f57e156f27c64954e8aa39662198d9c04ff9518))
- **odyssey-react-mui:** add id and name tests ([027f8f8](https://github.com/okta/odyssey/commit/027f8f8588f7665c9e9b0cb3f08840625995d348))
- **odyssey-react-mui:** add mising prop errorMessage to autocomplete ([1c1360c](https://github.com/okta/odyssey/commit/1c1360cd33f74b5d91f961ed859ab0972633995d))
- **odyssey-react-mui:** add props onBlur, onFocus, id, name ([66ad838](https://github.com/okta/odyssey/commit/66ad838821ba18c3ee4c24f729b89c76eb62df3e))
- **odyssey-react-mui:** adding isOptional to stories ([6fd080c](https://github.com/okta/odyssey/commit/6fd080c993e66f4abd0fb20c32bd8a381d376937))
- **odyssey-react-mui:** address PR comments ([f10a903](https://github.com/okta/odyssey/commit/f10a903cece4f873f91a588b3b603d96b6055eb1))
- **odyssey-react-mui:** fix test ([2be6755](https://github.com/okta/odyssey/commit/2be675516ba1e1218a4bce34ed61fa8a25048f45))
- **odyssey-react-mui:** fixing issue with t function type by upgrading package ([c0b8343](https://github.com/okta/odyssey/commit/c0b834326afda7e42aacb64af174def159c31e90))
- **odyssey-react-mui:** fixing test to use queryByRole to expect null ([aa85df0](https://github.com/okta/odyssey/commit/aa85df050c0e7fd67d5e9b0332e37b812f508c80))
- **odyssey-react-mui:** fixing tests to use getByRole and canvas ([cd7feed](https://github.com/okta/odyssey/commit/cd7feed17147397e5f79eed31e31d59ee17f562d))
- **odyssey-react-mui:** localizing the aria-label for the PasswordField component ([e9d332a](https://github.com/okta/odyssey/commit/e9d332a5f691742609533e679bb58d7f910c9a1b))
- **odyssey-react-mui:** toggle aria label based on password ([405fd71](https://github.com/okta/odyssey/commit/405fd7155d8ac9bb5b697bbb8b4dad3c021a0e63))
- **odyssey-react-mui:** updating descriptions for props ([12b9587](https://github.com/okta/odyssey/commit/12b9587cda9058ff00180e0cc7b2bcb4debeb27f))
- removed classes prop from Typography components ([#1989](https://github.com/okta/odyssey/issues/1989)) ([889f369](https://github.com/okta/odyssey/commit/889f3697582da68f71f2db801c1e7702a29fd9f5))
- some TS errors went through the cracks ([#1986](https://github.com/okta/odyssey/issues/1986)) ([49f891f](https://github.com/okta/odyssey/commit/49f891f80ed3419c04ef1eec5dfee8a860811e5e))

## [1.1.1](https://github.com/okta/odyssey/compare/v1.1.0...v1.1.1) (2023-09-15)

**Note:** Version bump only for package odyssey

## [1.1.0](https://github.com/okta/odyssey/compare/v1.0.5...v1.1.0) (2023-09-14)

### Features

- enable name in all form fields ([#1969](https://github.com/okta/odyssey/issues/1969)) ([45ae220](https://github.com/okta/odyssey/commit/45ae220ca8a2bce0af484a52001e5477cf253147))

### Bug Fixes

- add @mui/system as dependency ([8294649](https://github.com/okta/odyssey/commit/8294649debb136a2c92733b8427aedf838200a07))
- flip ordering of state to allow consumer to override ([4c48230](https://github.com/okta/odyssey/commit/4c482302d8ca74fa8566afcf66989064dd397d8a))
- html `required` attribute removed when adding `isOptional` prop ([#1965](https://github.com/okta/odyssey/issues/1965)) ([793210d](https://github.com/okta/odyssey/commit/793210d8c3f3aa4aea3df815e30cb1029c71d511))
- make global + column filtering work ([5df3006](https://github.com/okta/odyssey/commit/5df30067887a456fc3ad373ef8e548e4386590b1))
- onGlobalFilterChange should fire when string removed ([#1970](https://github.com/okta/odyssey/issues/1970)) ([1c424b9](https://github.com/okta/odyssey/commit/1c424b9ac86547f4fb55b955f240f24fac83cb2b))
- prettier adjustments ([cd7111c](https://github.com/okta/odyssey/commit/cd7111c9c510591db866831c58db3ed6f8e6466f))
- static tables to always have virtualization enabled ([#1967](https://github.com/okta/odyssey/issues/1967)) ([f4362ce](https://github.com/okta/odyssey/commit/f4362ce45e7f70aa3667b361f4696af063a78612))

## [1.0.5](https://github.com/okta/odyssey/compare/v1.0.4...v1.0.5) (2023-09-11)

### Bug Fixes

- adds missing TypeScript patch files from Yarn ([#1959](https://github.com/okta/odyssey/issues/1959)) ([1bd5a97](https://github.com/okta/odyssey/commit/1bd5a9711723ab77a4bb74d186d6d578d83b0281))

## [1.0.4](https://github.com/okta/odyssey/compare/v1.0.3...v1.0.4) (2023-08-29)

### Bug Fixes

- update github workflows to point to `main` ([8e8abe5](https://github.com/okta/odyssey/commit/8e8abe5347fa4eb13f2a832466bf1516d9a3ab52))
- upgrades Lerna version ([#1951](https://github.com/okta/odyssey/issues/1951)) ([303cc31](https://github.com/okta/odyssey/commit/303cc317b36731ff17e2e95754ca74260a1d216b))
- upgrades Yarn version ([3da71f5](https://github.com/okta/odyssey/commit/3da71f501b6bab322122fdd35b12374243af383a))

## [1.0.3](https://github.com/okta/odyssey/compare/v1.0.2...v1.0.3) (2023-08-28)

**Note:** Version bump only for package odyssey

## [1.0.2](https://github.com/okta/odyssey/compare/v1.0.1...v1.0.2) (2023-08-04)

### Features

- add `isDisabled` in context from Fieldset to Field ([#1911](https://github.com/okta/odyssey/issues/1911)) ([135dbbb](https://github.com/okta/odyssey/commit/135dbbb6bf98514deb164713b84ea23b5a4296d1))
- add Button types ([#1903](https://github.com/okta/odyssey/issues/1903)) ([5b78259](https://github.com/okta/odyssey/commit/5b78259045eb36e50a2a24f387c6b213471bbcac))
- adds ScopedCssBaseline to OdysseyThemeProvider ([#1904](https://github.com/okta/odyssey/issues/1904)) ([bbb734d](https://github.com/okta/odyssey/commit/bbb734d6c17a9831502cd6d4fd620d5cf1066a34))
- **odyssey-design-tokens:** add 'disabled' type color ([6810a9c](https://github.com/okta/odyssey/commit/6810a9ca0c5ea945aebe7f457e22a5c2599cf150))
- **odyssey-design-tokens:** add "darker" to primary palette ([775ffcb](https://github.com/okta/odyssey/commit/775ffcb925e0bf9b0c829daecd57a8ea1fe7d18f))
- **odyssey-design-tokens:** add alpha tokens ([a861769](https://github.com/okta/odyssey/commit/a861769bba77c5a6b12681c801bd6bb5807a102e))
- **odyssey-design-tokens:** add border.outer and palette.x.heading ([553d3bc](https://github.com/okta/odyssey/commit/553d3bca6232a363205a35d56e63d643d47101fa))
- **odyssey-design-tokens:** add border.radius.round ([be1a4f2](https://github.com/okta/odyssey/commit/be1a4f25f42de89e50744af05f46cee8ac9bb74a))
- **odyssey-design-tokens:** add border.width.heavy ([b825c03](https://github.com/okta/odyssey/commit/b825c03555044eedacb240fb0d8322f873bdaf98))
- **odyssey-design-tokens:** add token for border.radius.tight ([a3978ae](https://github.com/okta/odyssey/commit/a3978ae662769b5603aee9bcf0cd75d96436a0b4))
- **odyssey-design-tokens:** add tokens for colorized text ([6f89fc8](https://github.com/okta/odyssey/commit/6f89fc8cf20313f99915797c9b764990be020ef2))
- **odyssey-icons:** update all icon source SVGs ([06cf17a](https://github.com/okta/odyssey/commit/06cf17aaeb0255e6d8c3eb5d20650af30ae0fe95))
- **odyssey-react-mui:** add icon support to Tag ([6d1adc4](https://github.com/okta/odyssey/commit/6d1adc4422609b9623a320fa6bb4dcafa088f13d))
- **odyssey-react-mui:** add sub2 type style ([0d7b2a0](https://github.com/okta/odyssey/commit/0d7b2a082c6a89c3395c84708b2e9de2796817f5))
- **odyssey-react-mui:** add transparency and blur to Toast ([497ed8c](https://github.com/okta/odyssey/commit/497ed8c00dc45214a0455623aed89610b40562d2))
- **odyssey-react-mui:** generate new and updated icon components ([a5aa7ab](https://github.com/okta/odyssey/commit/a5aa7ab62b0ac3b50163b98730b5eb9fe23ac791))
- **odyssey-react-mui:** include color properties in type styles ([a817ffb](https://github.com/okta/odyssey/commit/a817ffb56f8c960840b342cde701247a1f2fcbc4))
- **odyssey-react-mui:** manually update icon index, update references in styling ([6ed2aab](https://github.com/okta/odyssey/commit/6ed2aabf9635f0c5dd31b626bdf55bf6e6c46fd9))
- **odyssey-react-mui:** update Button to match Rebrand ([d017b46](https://github.com/okta/odyssey/commit/d017b467b56999d62c35c9681c6829faa96eb487))
- **odyssey-react-mui:** update Dialog to match Rebrand ([2894c1d](https://github.com/okta/odyssey/commit/2894c1d6854be19721a9830062f27c73e93242b2))
- **odyssey-react-mui:** update Link to match new brand standards ([5afc6ed](https://github.com/okta/odyssey/commit/5afc6ed73e81c13d1feeede8e686eee42dee37c8))
- **odyssey-react-mui:** update Status styles and variants to match brand ([2da6aa6](https://github.com/okta/odyssey/commit/2da6aa69c65f79f84c19a6a360a31ad17666749d))
- **odyssey-react-mui:** updated ScopedCSSBaseline for rebrand ([e9e2514](https://github.com/okta/odyssey/commit/e9e2514cf8cefeaefe0afe9cbfc0d65f8f09e947))
- **odyssey-svgr:** update template to support 24x24 sources ([104a998](https://github.com/okta/odyssey/commit/104a9986685437947f570ce20a588c34156a40af))
- remove Icon component ([#1864](https://github.com/okta/odyssey/issues/1864)) ([b897485](https://github.com/okta/odyssey/commit/b897485c5e7bfedae2770b0329b9ce6d7c974e69))

### Bug Fixes

- add incremental to root tsconfig ([#1810](https://github.com/okta/odyssey/issues/1810)) ([9632839](https://github.com/okta/odyssey/commit/96328391b717ef60deeaf3c6a22250ae6c71b5a4))
- add play test for dialog, menubutton, select, tag, passwordfield ([#1861](https://github.com/okta/odyssey/issues/1861)) ([2957e6a](https://github.com/okta/odyssey/commit/2957e6ab7685301dd0713556129c3fd7a44451ae))
- add tooltip play test ([#1854](https://github.com/okta/odyssey/issues/1854)) ([1306cbd](https://github.com/okta/odyssey/commit/1306cbd7ae27fde29a8f5ce9ae4cd7a33f6f9dbd))
- allow major version bumps ([#1913](https://github.com/okta/odyssey/issues/1913)) ([ad4205a](https://github.com/okta/odyssey/commit/ad4205ae21c904c043b2593ff34829089961ee27))
- Applitools VRT ([#1827](https://github.com/okta/odyssey/issues/1827)) ([ab9a391](https://github.com/okta/odyssey/commit/ab9a39105f217592cda5ae55480239988e041a8e))
- broken styles in MuiInputBase ([#1921](https://github.com/okta/odyssey/issues/1921)) ([42fc2c4](https://github.com/okta/odyssey/commit/42fc2c4d0503f8e1bfbb8ae83c4da6f35760d720))
- Button's `tooltipText` needs to show on hover ([#1817](https://github.com/okta/odyssey/issues/1817)) ([0ca21ff](https://github.com/okta/odyssey/commit/0ca21ff190a35ecaf05e1f1c9e71bd0757edee4d))
- change to DesignTokens type rather than the overrides in theme ([#1816](https://github.com/okta/odyssey/issues/1816)) ([47c106b](https://github.com/okta/odyssey/commit/47c106bdeb2cdec597c58ba3b7ca9040091a10e4))
- clicking MenuItem closes MenuButton ([#1820](https://github.com/okta/odyssey/issues/1820)) ([bde9d88](https://github.com/okta/odyssey/commit/bde9d880a87038949e2df22cf02e6380168bd3eb))
- enable a11y tests in CI ([#1826](https://github.com/okta/odyssey/issues/1826)) ([cd98022](https://github.com/okta/odyssey/commit/cd9802265de5fc10a96a8ed28ce3f2e762c530cc))
- memoize the Link component ([#1813](https://github.com/okta/odyssey/issues/1813)) ([a98dd87](https://github.com/okta/odyssey/commit/a98dd873a2a92a558202901e4aa456f9be4d0cae))
- **odyssey-react-mui:** add aria-disabled to Tag ([f798e48](https://github.com/okta/odyssey/commit/f798e481b4f03eeb8834bb8e413b85f3aef18f03))
- **odyssey-react-mui:** autocomplete is now RTL friendly ([e14265e](https://github.com/okta/odyssey/commit/e14265ea4eeee6cd4f108f032a8158272402f3b2))
- **odyssey-react-mui:** lengthy field labels are no longer cut off ([6231951](https://github.com/okta/odyssey/commit/6231951d9d98a5815c48820b73505beeb6319659))
- **odyssey-react-mui:** make Form, Infobox spacing constent across uses ([752461c](https://github.com/okta/odyssey/commit/752461c711235310e63cb96ff18c09ff3a1f7640))
- **odyssey-storybook:** match storybook ui to new tokens ([46d5e7d](https://github.com/okta/odyssey/commit/46d5e7d7d40377589e53653df2c6b2374262b7d3))
- orrectly import zh-CN and zh-TW files ([659d140](https://github.com/okta/odyssey/commit/659d14091476e3b4b3785f39254e80f4842453d7))
- revert Odyssey bundle exports ([#1920](https://github.com/okta/odyssey/issues/1920)) ([dfc32ab](https://github.com/okta/odyssey/commit/dfc32ab8034658e0a1925beafab94feaf37118c0))
- specfy accessibility tags section508, wcag21aa ([#1839](https://github.com/okta/odyssey/issues/1839)) ([0da693e](https://github.com/okta/odyssey/commit/0da693ef8c917775035191e0dc319201be98fccd))
- Upgrade many packages to fix vulns ([#1880](https://github.com/okta/odyssey/issues/1880)) ([6f617e2](https://github.com/okta/odyssey/commit/6f617e2efb5fc23be5ec47af7b88f3519ac59261))
- use odyssey tokens inside mui components style override ([6863535](https://github.com/okta/odyssey/commit/68635351df8f17eb6401b94f43b9b7672eb9684e))

## [1.0.1](https://github.com/okta/odyssey/compare/v1.0.0...v1.0.1) (2023-08-02)

### ⚠ BREAKING CHANGES

- allow major version bumps (#1913)

### Features

- add `isDisabled` in context from Fieldset to Field ([#1911](https://github.com/okta/odyssey/issues/1911)) ([135dbbb](https://github.com/okta/odyssey/commit/135dbbb6bf98514deb164713b84ea23b5a4296d1))
- add Button types ([#1903](https://github.com/okta/odyssey/issues/1903)) ([5b78259](https://github.com/okta/odyssey/commit/5b78259045eb36e50a2a24f387c6b213471bbcac))
- adds ScopedCssBaseline to OdysseyThemeProvider ([#1904](https://github.com/okta/odyssey/issues/1904)) ([bbb734d](https://github.com/okta/odyssey/commit/bbb734d6c17a9831502cd6d4fd620d5cf1066a34))
- **odyssey-design-tokens:** add 'disabled' type color ([6810a9c](https://github.com/okta/odyssey/commit/6810a9ca0c5ea945aebe7f457e22a5c2599cf150))
- **odyssey-design-tokens:** add "darker" to primary palette ([775ffcb](https://github.com/okta/odyssey/commit/775ffcb925e0bf9b0c829daecd57a8ea1fe7d18f))
- **odyssey-design-tokens:** add alpha tokens ([a861769](https://github.com/okta/odyssey/commit/a861769bba77c5a6b12681c801bd6bb5807a102e))
- **odyssey-design-tokens:** add border.outer and palette.x.heading ([553d3bc](https://github.com/okta/odyssey/commit/553d3bca6232a363205a35d56e63d643d47101fa))
- **odyssey-design-tokens:** add border.radius.round ([be1a4f2](https://github.com/okta/odyssey/commit/be1a4f25f42de89e50744af05f46cee8ac9bb74a))
- **odyssey-design-tokens:** add border.width.heavy ([b825c03](https://github.com/okta/odyssey/commit/b825c03555044eedacb240fb0d8322f873bdaf98))
- **odyssey-design-tokens:** add token for border.radius.tight ([a3978ae](https://github.com/okta/odyssey/commit/a3978ae662769b5603aee9bcf0cd75d96436a0b4))
- **odyssey-design-tokens:** add tokens for colorized text ([6f89fc8](https://github.com/okta/odyssey/commit/6f89fc8cf20313f99915797c9b764990be020ef2))
- **odyssey-icons:** update all icon source SVGs ([06cf17a](https://github.com/okta/odyssey/commit/06cf17aaeb0255e6d8c3eb5d20650af30ae0fe95))
- **odyssey-react-mui:** add icon support to Tag ([6d1adc4](https://github.com/okta/odyssey/commit/6d1adc4422609b9623a320fa6bb4dcafa088f13d))
- **odyssey-react-mui:** add sub2 type style ([0d7b2a0](https://github.com/okta/odyssey/commit/0d7b2a082c6a89c3395c84708b2e9de2796817f5))
- **odyssey-react-mui:** add transparency and blur to Toast ([497ed8c](https://github.com/okta/odyssey/commit/497ed8c00dc45214a0455623aed89610b40562d2))
- **odyssey-react-mui:** generate new and updated icon components ([a5aa7ab](https://github.com/okta/odyssey/commit/a5aa7ab62b0ac3b50163b98730b5eb9fe23ac791))
- **odyssey-react-mui:** include color properties in type styles ([a817ffb](https://github.com/okta/odyssey/commit/a817ffb56f8c960840b342cde701247a1f2fcbc4))
- **odyssey-react-mui:** manually update icon index, update references in styling ([6ed2aab](https://github.com/okta/odyssey/commit/6ed2aabf9635f0c5dd31b626bdf55bf6e6c46fd9))
- **odyssey-react-mui:** update Button to match Rebrand ([d017b46](https://github.com/okta/odyssey/commit/d017b467b56999d62c35c9681c6829faa96eb487))
- **odyssey-react-mui:** update Dialog to match Rebrand ([2894c1d](https://github.com/okta/odyssey/commit/2894c1d6854be19721a9830062f27c73e93242b2))
- **odyssey-react-mui:** update Link to match new brand standards ([5afc6ed](https://github.com/okta/odyssey/commit/5afc6ed73e81c13d1feeede8e686eee42dee37c8))
- **odyssey-react-mui:** update Status styles and variants to match brand ([2da6aa6](https://github.com/okta/odyssey/commit/2da6aa69c65f79f84c19a6a360a31ad17666749d))
- **odyssey-react-mui:** updated ScopedCSSBaseline for rebrand ([e9e2514](https://github.com/okta/odyssey/commit/e9e2514cf8cefeaefe0afe9cbfc0d65f8f09e947))
- **odyssey-svgr:** update template to support 24x24 sources ([104a998](https://github.com/okta/odyssey/commit/104a9986685437947f570ce20a588c34156a40af))
- remove Icon component ([#1864](https://github.com/okta/odyssey/issues/1864)) ([b897485](https://github.com/okta/odyssey/commit/b897485c5e7bfedae2770b0329b9ce6d7c974e69))

### Bug Fixes

- add incremental to root tsconfig ([#1810](https://github.com/okta/odyssey/issues/1810)) ([9632839](https://github.com/okta/odyssey/commit/96328391b717ef60deeaf3c6a22250ae6c71b5a4))
- add play test for dialog, menubutton, select, tag, passwordfield ([#1861](https://github.com/okta/odyssey/issues/1861)) ([2957e6a](https://github.com/okta/odyssey/commit/2957e6ab7685301dd0713556129c3fd7a44451ae))
- add tooltip play test ([#1854](https://github.com/okta/odyssey/issues/1854)) ([1306cbd](https://github.com/okta/odyssey/commit/1306cbd7ae27fde29a8f5ce9ae4cd7a33f6f9dbd))
- allow major version bumps ([#1913](https://github.com/okta/odyssey/issues/1913)) ([ad4205a](https://github.com/okta/odyssey/commit/ad4205ae21c904c043b2593ff34829089961ee27))
- Applitools VRT ([#1827](https://github.com/okta/odyssey/issues/1827)) ([ab9a391](https://github.com/okta/odyssey/commit/ab9a39105f217592cda5ae55480239988e041a8e))
- Button's `tooltipText` needs to show on hover ([#1817](https://github.com/okta/odyssey/issues/1817)) ([0ca21ff](https://github.com/okta/odyssey/commit/0ca21ff190a35ecaf05e1f1c9e71bd0757edee4d))
- change to DesignTokens type rather than the overrides in theme ([#1816](https://github.com/okta/odyssey/issues/1816)) ([47c106b](https://github.com/okta/odyssey/commit/47c106bdeb2cdec597c58ba3b7ca9040091a10e4))
- clicking MenuItem closes MenuButton ([#1820](https://github.com/okta/odyssey/issues/1820)) ([bde9d88](https://github.com/okta/odyssey/commit/bde9d880a87038949e2df22cf02e6380168bd3eb))
- enable a11y tests in CI ([#1826](https://github.com/okta/odyssey/issues/1826)) ([cd98022](https://github.com/okta/odyssey/commit/cd9802265de5fc10a96a8ed28ce3f2e762c530cc))
- memoize the Link component ([#1813](https://github.com/okta/odyssey/issues/1813)) ([a98dd87](https://github.com/okta/odyssey/commit/a98dd873a2a92a558202901e4aa456f9be4d0cae))
- **odyssey-react-mui:** add aria-disabled to Tag ([f798e48](https://github.com/okta/odyssey/commit/f798e481b4f03eeb8834bb8e413b85f3aef18f03))
- **odyssey-react-mui:** autocomplete is now RTL friendly ([e14265e](https://github.com/okta/odyssey/commit/e14265ea4eeee6cd4f108f032a8158272402f3b2))
- **odyssey-react-mui:** lengthy field labels are no longer cut off ([6231951](https://github.com/okta/odyssey/commit/6231951d9d98a5815c48820b73505beeb6319659))
- **odyssey-react-mui:** make Form, Infobox spacing constent across uses ([752461c](https://github.com/okta/odyssey/commit/752461c711235310e63cb96ff18c09ff3a1f7640))
- **odyssey-storybook:** match storybook ui to new tokens ([46d5e7d](https://github.com/okta/odyssey/commit/46d5e7d7d40377589e53653df2c6b2374262b7d3))
- orrectly import zh-CN and zh-TW files ([659d140](https://github.com/okta/odyssey/commit/659d14091476e3b4b3785f39254e80f4842453d7))
- specfy accessibility tags section508, wcag21aa ([#1839](https://github.com/okta/odyssey/issues/1839)) ([0da693e](https://github.com/okta/odyssey/commit/0da693ef8c917775035191e0dc319201be98fccd))
- Upgrade many packages to fix vulns ([#1880](https://github.com/okta/odyssey/issues/1880)) ([6f617e2](https://github.com/okta/odyssey/commit/6f617e2efb5fc23be5ec47af7b88f3519ac59261))
- use odyssey tokens inside mui components style override ([6863535](https://github.com/okta/odyssey/commit/68635351df8f17eb6401b94f43b9b7672eb9684e))

## [1.0.0](https://github.com/okta/odyssey/compare/v0.24.0...v1.0.0) (2023-07-31)

### ⚠ BREAKING CHANGES

- allow major version bumps (#1913)

### Features

- add `isDisabled` in context from Fieldset to Field ([#1911](https://github.com/okta/odyssey/issues/1911)) ([135dbbb](https://github.com/okta/odyssey/commit/135dbbb6bf98514deb164713b84ea23b5a4296d1))
- add Button types ([#1903](https://github.com/okta/odyssey/issues/1903)) ([5b78259](https://github.com/okta/odyssey/commit/5b78259045eb36e50a2a24f387c6b213471bbcac))
- adds ScopedCssBaseline to OdysseyThemeProvider ([#1904](https://github.com/okta/odyssey/issues/1904)) ([bbb734d](https://github.com/okta/odyssey/commit/bbb734d6c17a9831502cd6d4fd620d5cf1066a34))
- **odyssey-design-tokens:** add 'disabled' type color ([6810a9c](https://github.com/okta/odyssey/commit/6810a9ca0c5ea945aebe7f457e22a5c2599cf150))
- **odyssey-design-tokens:** add "darker" to primary palette ([775ffcb](https://github.com/okta/odyssey/commit/775ffcb925e0bf9b0c829daecd57a8ea1fe7d18f))
- **odyssey-design-tokens:** add alpha tokens ([a861769](https://github.com/okta/odyssey/commit/a861769bba77c5a6b12681c801bd6bb5807a102e))
- **odyssey-design-tokens:** add border.outer and palette.x.heading ([553d3bc](https://github.com/okta/odyssey/commit/553d3bca6232a363205a35d56e63d643d47101fa))
- **odyssey-design-tokens:** add border.radius.round ([be1a4f2](https://github.com/okta/odyssey/commit/be1a4f25f42de89e50744af05f46cee8ac9bb74a))
- **odyssey-design-tokens:** add border.width.heavy ([b825c03](https://github.com/okta/odyssey/commit/b825c03555044eedacb240fb0d8322f873bdaf98))
- **odyssey-design-tokens:** add token for border.radius.tight ([a3978ae](https://github.com/okta/odyssey/commit/a3978ae662769b5603aee9bcf0cd75d96436a0b4))
- **odyssey-design-tokens:** add tokens for colorized text ([6f89fc8](https://github.com/okta/odyssey/commit/6f89fc8cf20313f99915797c9b764990be020ef2))
- **odyssey-icons:** update all icon source SVGs ([06cf17a](https://github.com/okta/odyssey/commit/06cf17aaeb0255e6d8c3eb5d20650af30ae0fe95))
- **odyssey-react-mui:** add icon support to Tag ([6d1adc4](https://github.com/okta/odyssey/commit/6d1adc4422609b9623a320fa6bb4dcafa088f13d))
- **odyssey-react-mui:** add sub2 type style ([0d7b2a0](https://github.com/okta/odyssey/commit/0d7b2a082c6a89c3395c84708b2e9de2796817f5))
- **odyssey-react-mui:** add transparency and blur to Toast ([497ed8c](https://github.com/okta/odyssey/commit/497ed8c00dc45214a0455623aed89610b40562d2))
- **odyssey-react-mui:** generate new and updated icon components ([a5aa7ab](https://github.com/okta/odyssey/commit/a5aa7ab62b0ac3b50163b98730b5eb9fe23ac791))
- **odyssey-react-mui:** include color properties in type styles ([a817ffb](https://github.com/okta/odyssey/commit/a817ffb56f8c960840b342cde701247a1f2fcbc4))
- **odyssey-react-mui:** manually update icon index, update references in styling ([6ed2aab](https://github.com/okta/odyssey/commit/6ed2aabf9635f0c5dd31b626bdf55bf6e6c46fd9))
- **odyssey-react-mui:** update Button to match Rebrand ([d017b46](https://github.com/okta/odyssey/commit/d017b467b56999d62c35c9681c6829faa96eb487))
- **odyssey-react-mui:** update Dialog to match Rebrand ([2894c1d](https://github.com/okta/odyssey/commit/2894c1d6854be19721a9830062f27c73e93242b2))
- **odyssey-react-mui:** update Link to match new brand standards ([5afc6ed](https://github.com/okta/odyssey/commit/5afc6ed73e81c13d1feeede8e686eee42dee37c8))
- **odyssey-react-mui:** update Status styles and variants to match brand ([2da6aa6](https://github.com/okta/odyssey/commit/2da6aa69c65f79f84c19a6a360a31ad17666749d))
- **odyssey-react-mui:** updated ScopedCSSBaseline for rebrand ([e9e2514](https://github.com/okta/odyssey/commit/e9e2514cf8cefeaefe0afe9cbfc0d65f8f09e947))
- **odyssey-svgr:** update template to support 24x24 sources ([104a998](https://github.com/okta/odyssey/commit/104a9986685437947f570ce20a588c34156a40af))
- remove Icon component ([#1864](https://github.com/okta/odyssey/issues/1864)) ([b897485](https://github.com/okta/odyssey/commit/b897485c5e7bfedae2770b0329b9ce6d7c974e69))

### Bug Fixes

- add incremental to root tsconfig ([#1810](https://github.com/okta/odyssey/issues/1810)) ([9632839](https://github.com/okta/odyssey/commit/96328391b717ef60deeaf3c6a22250ae6c71b5a4))
- add play test for dialog, menubutton, select, tag, passwordfield ([#1861](https://github.com/okta/odyssey/issues/1861)) ([2957e6a](https://github.com/okta/odyssey/commit/2957e6ab7685301dd0713556129c3fd7a44451ae))
- add tooltip play test ([#1854](https://github.com/okta/odyssey/issues/1854)) ([1306cbd](https://github.com/okta/odyssey/commit/1306cbd7ae27fde29a8f5ce9ae4cd7a33f6f9dbd))
- allow major version bumps ([#1913](https://github.com/okta/odyssey/issues/1913)) ([ad4205a](https://github.com/okta/odyssey/commit/ad4205ae21c904c043b2593ff34829089961ee27))
- Applitools VRT ([#1827](https://github.com/okta/odyssey/issues/1827)) ([ab9a391](https://github.com/okta/odyssey/commit/ab9a39105f217592cda5ae55480239988e041a8e))
- Button's `tooltipText` needs to show on hover ([#1817](https://github.com/okta/odyssey/issues/1817)) ([0ca21ff](https://github.com/okta/odyssey/commit/0ca21ff190a35ecaf05e1f1c9e71bd0757edee4d))
- change to DesignTokens type rather than the overrides in theme ([#1816](https://github.com/okta/odyssey/issues/1816)) ([47c106b](https://github.com/okta/odyssey/commit/47c106bdeb2cdec597c58ba3b7ca9040091a10e4))
- clicking MenuItem closes MenuButton ([#1820](https://github.com/okta/odyssey/issues/1820)) ([bde9d88](https://github.com/okta/odyssey/commit/bde9d880a87038949e2df22cf02e6380168bd3eb))
- enable a11y tests in CI ([#1826](https://github.com/okta/odyssey/issues/1826)) ([cd98022](https://github.com/okta/odyssey/commit/cd9802265de5fc10a96a8ed28ce3f2e762c530cc))
- memoize the Link component ([#1813](https://github.com/okta/odyssey/issues/1813)) ([a98dd87](https://github.com/okta/odyssey/commit/a98dd873a2a92a558202901e4aa456f9be4d0cae))
- **odyssey-react-mui:** add aria-disabled to Tag ([f798e48](https://github.com/okta/odyssey/commit/f798e481b4f03eeb8834bb8e413b85f3aef18f03))
- **odyssey-react-mui:** autocomplete is now RTL friendly ([e14265e](https://github.com/okta/odyssey/commit/e14265ea4eeee6cd4f108f032a8158272402f3b2))
- **odyssey-react-mui:** lengthy field labels are no longer cut off ([6231951](https://github.com/okta/odyssey/commit/6231951d9d98a5815c48820b73505beeb6319659))
- **odyssey-react-mui:** make Form, Infobox spacing constent across uses ([752461c](https://github.com/okta/odyssey/commit/752461c711235310e63cb96ff18c09ff3a1f7640))
- **odyssey-storybook:** match storybook ui to new tokens ([46d5e7d](https://github.com/okta/odyssey/commit/46d5e7d7d40377589e53653df2c6b2374262b7d3))
- orrectly import zh-CN and zh-TW files ([659d140](https://github.com/okta/odyssey/commit/659d14091476e3b4b3785f39254e80f4842453d7))
- specfy accessibility tags section508, wcag21aa ([#1839](https://github.com/okta/odyssey/issues/1839)) ([0da693e](https://github.com/okta/odyssey/commit/0da693ef8c917775035191e0dc319201be98fccd))
- Upgrade many packages to fix vulns ([#1880](https://github.com/okta/odyssey/issues/1880)) ([6f617e2](https://github.com/okta/odyssey/commit/6f617e2efb5fc23be5ec47af7b88f3519ac59261))
- use odyssey tokens inside mui components style override ([6863535](https://github.com/okta/odyssey/commit/68635351df8f17eb6401b94f43b9b7672eb9684e))

## [0.24.0](https://github.com/okta/odyssey/compare/v0.23.0...v0.24.0) (2023-05-25)

### Features

- add odyssey token override support ([#1797](https://github.com/okta/odyssey/issues/1797)) ([52543cc](https://github.com/okta/odyssey/commit/52543cc5bc37ab5ad639434d80faa4683a1e8061))
- make tranlationOverrides available via pass-through prop ([cb6fbe4](https://github.com/okta/odyssey/commit/cb6fbe45c14c05d639d147618f4279c538b034e2))
- **odyssey-react-mui:** add Form and Fieldset components ([bc4cfe6](https://github.com/okta/odyssey/commit/bc4cfe690dd4d95cc60d6410b47800cfcc0f1bc2))
- **odyssey-react-mui:** implement translation system via OdysseyTranslationProvider ([3c3fe2d](https://github.com/okta/odyssey/commit/3c3fe2dba78b21a8bc859ba33b5cd15e03c0c590))
- wrap the Select ([26452d9](https://github.com/okta/odyssey/commit/26452d9712c69531d5e3637f84f6e4b8c187a526))

### Bug Fixes

- add href to Link ([93009b7](https://github.com/okta/odyssey/commit/93009b78e849476f99a56381f82771e3768e2e80))
- correct type error ([0a2d09e](https://github.com/okta/odyssey/commit/0a2d09e676ee24c803516a953be6cd5033936480))
- exported DatePicker from Labs instead of MUI ([#1793](https://github.com/okta/odyssey/issues/1793)) ([c63244b](https://github.com/okta/odyssey/commit/c63244b75a708580ac71c9cb706bb0026290b18d))
- fix broken docs page ([6730a0e](https://github.com/okta/odyssey/commit/6730a0eee98806ccfb5be7c717353be0fe54bfff))
- fix type errors ([30275bc](https://github.com/okta/odyssey/commit/30275bc70653f1ab2e07ee0e3f07faad2d8d7216))
- **odyssey-react-mui:** add proper displayName for TextField ([cd0eff0](https://github.com/okta/odyssey/commit/cd0eff05b0c35ea158cf19e6e2585eb9c83038fa))
- **odyssey-react-mui:** fix RTL placement of Select chevron ([9d99d9d](https://github.com/okta/odyssey/commit/9d99d9dcf5d166c46f1ea72d2bce2affe7ee0b6c))
- remove unused forwardRef from Icon and Toast ([bdfd1b1](https://github.com/okta/odyssey/commit/bdfd1b1a523579c3c6699915957197f5dc67776a))
- remove vestigial Box import ([b12a589](https://github.com/okta/odyssey/commit/b12a589e68682c620e47bffda7eac6b367ac7b4e))
- renderValue was missing a useCallback wrapper ([#1800](https://github.com/okta/odyssey/issues/1800)) ([40d9566](https://github.com/okta/odyssey/commit/40d95669bf9d1f394aeb163fc41d46823f312d7f))

## [0.23.0](https://github.com/okta/odyssey/compare/v0.22.0...v0.23.0) (2023-05-08)

### Features

- add Migrations and Code Styling docs to Storybook ([#1750](https://github.com/okta/odyssey/issues/1750)) ([09412ae](https://github.com/okta/odyssey/commit/09412aed12b0eb25202f34bfbb384062eec36300))
- add uniqueId to MenuButton button ([a06377b](https://github.com/okta/odyssey/commit/a06377b1c10c49b5e68722b0bb775b8277cac781))
- wrap the Dialog ([1f8b331](https://github.com/okta/odyssey/commit/1f8b3314a135333369f44efc21de097cd0d42712))
- wrapped Toast ([bf6d5c7](https://github.com/okta/odyssey/commit/bf6d5c779d0b57a0bd74f537ada7be763df1080e))

### Bug Fixes

- add Field wrapper to CheckboxGroup and RadioGroup ([#1762](https://github.com/okta/odyssey/issues/1762)) ([6f8c14d](https://github.com/okta/odyssey/commit/6f8c14d9d7ebcf0c5f9bbcb0e867820b5631b7a3))
- add missing onInput to Autocomplete ([#1757](https://github.com/okta/odyssey/issues/1757)) ([9d6c628](https://github.com/okta/odyssey/commit/9d6c628e3cc8675a6752f5a617d55f580d475c04))
- add name to fields ([a891438](https://github.com/okta/odyssey/commit/a89143845ddd72ecfa218233cdd3ab0c51e94aca))
- Fix broken Toast stories ([b5651f6](https://github.com/okta/odyssey/commit/b5651f6eb8d6578305fecd3d92be7c9d18eea27d))
- fix disabled selection radios ([50be355](https://github.com/okta/odyssey/commit/50be3557e46d23bc9e99bfdcbf668fe097b58fb4))
- Icon generation now using newest version of SVGR and SVGO ([#1755](https://github.com/okta/odyssey/issues/1755)) ([89a30a3](https://github.com/okta/odyssey/commit/89a30a3685d1bd1600abf3876d910a19ff236f9b))
- **odyssey-react-mui:** allow pointer-events on :disabled buttons but not :active:disabled ([30bb4bf](https://github.com/okta/odyssey/commit/30bb4bf93edeffe7558204c2cce46ffe7b2b85bf))
- **odyssey-react-mui:** ensure pointer events are disabled when Button is ([bfd162f](https://github.com/okta/odyssey/commit/bfd162f2ec86d866f8e77b94d0f828440a4c78e2))
- **odyssey-react-mui:** fix Icon sizing for Checkbox ([96c5acd](https://github.com/okta/odyssey/commit/96c5acdf9916c8db9edbf744f774eb17695b25ef))
- **odyssey-react-mui:** fixed TextField always showing input adronment ([#1785](https://github.com/okta/odyssey/issues/1785)) ([9170df0](https://github.com/okta/odyssey/commit/9170df0f8c771fdad398e5460766da77f27c0b3e))
- **odyssey-react-mui:** pass variant and target props to Link ([6594fcd](https://github.com/okta/odyssey/commit/6594fcd801689518da4ec7df13fd33c8726bd44b))
- **odyssey-react-mui:** the Tooltip not working on Button ([7935b94](https://github.com/okta/odyssey/commit/7935b940dda9969aedaf16b7d9ef776352f7ec28))
- **odyssey-storybook:** include static toast stories for docs ([6d8fa58](https://github.com/okta/odyssey/commit/6d8fa581e4aa96fd9316cf5641dd869ec449af15))
- **odyssey-storybook:** restore defaultValues for RadioGroup ([4ba8ebd](https://github.com/okta/odyssey/commit/4ba8ebd6d633c3502284dab573414766bb3493d7))
- **odyssey-storybook:** stories were broken because templates don't have .args ([7f7343a](https://github.com/okta/odyssey/commit/7f7343ac8e03130f322b427d612937963d781f1e))
- updated Migration doc ([87c37ca](https://github.com/okta/odyssey/commit/87c37caa7ae39733ddd378a45f8a275af3ac670d))

## [0.22.0](https://github.com/okta/odyssey/compare/v0.21.4...v0.22.0) (2023-04-21)

### Features

- **odyssey-react-mui:** add styling for Autocomplete ([b03516b](https://github.com/okta/odyssey/commit/b03516ba469ef1045c17326590a97e39f0235aa8))
- wrap the Button ([507cf60](https://github.com/okta/odyssey/commit/507cf60c045a445e09c039dc1f35574271114697))
- wrapped Tag and TagList ([43ab012](https://github.com/okta/odyssey/commit/43ab012d17934503bd827624ad17c6d00531a978))

### Bug Fixes

- added extra props to Autocomplete to fix MUI types ([d7aff4a](https://github.com/okta/odyssey/commit/d7aff4ab510cbb512bee043b4056e1085ce0d059))
- created Autocomplete wrapper component ([dbb1210](https://github.com/okta/odyssey/commit/dbb12100e656e9db3deb2a0d76bdcf5fb715e93d))
- export types for Autocomplete ([28be391](https://github.com/okta/odyssey/commit/28be391f49bbce4882b68334a1d5805e50d47a4e))
- minor type improvement in Autocomplete stories ([79d42e1](https://github.com/okta/odyssey/commit/79d42e16ac304a3856697b8711a1b38fe8cfe28f))
- pulled out TextField into separate components ([#1744](https://github.com/okta/odyssey/issues/1744)) ([0b7a412](https://github.com/okta/odyssey/commit/0b7a41290eb1a60693ee827f45e240531e7fbbcb))
- removed explicit displayName from MenuItem ([ab84734](https://github.com/okta/odyssey/commit/ab84734a4f8dc11aba42f56818bce59dbd469ddf))
- separated InputProps and params in Autocomplete ([a93542c](https://github.com/okta/odyssey/commit/a93542c6238ab56a0a06075aceb5cf0997ceb7f1))
- types for Autocomplete in stories ([8d28a8c](https://github.com/okta/odyssey/commit/8d28a8c640dfccac92fdcad5af9bdc33759c9de3))

## [0.21.4](https://github.com/okta/odyssey/compare/v0.21.3...v0.21.4) (2023-04-13)

### Features

- **odyssey-react-mui:** add ScreenReaderText component ([b0c98ad](https://github.com/okta/odyssey/commit/b0c98ad72924c5a510590f5e584dc99e1465ae1c))
- wrapped CircularProgress ([fda8978](https://github.com/okta/odyssey/commit/fda89787c3bc13830d2d4e09290d261e490c0902))

## [0.21.3](https://github.com/okta/odyssey/compare/v0.21.2...v0.21.3) (2023-04-06)

### Features

- add Odyssey styles to Radio and Checkbox ([39ebde0](https://github.com/okta/odyssey/commit/39ebde08d4cb83f933a98d79000ac23ad15c12c9))
- **odyssey-react-mui:** add transitions to form controls, update state ui ([7388c00](https://github.com/okta/odyssey/commit/7388c00e5ca112ff12d429e45996ab5aa557a36a))

### Bug Fixes

- **odyssey-react-mui:** make text disabled color more a11y-friendly ([372a010](https://github.com/okta/odyssey/commit/372a010b934efc8421c42c8fa7d3a9323af8182f))
- upgraded loader-utils and fastify for security ([#1734](https://github.com/okta/odyssey/issues/1734)) ([d6f3d27](https://github.com/okta/odyssey/commit/d6f3d27daefd1994059463ad33f9adceb35e36a0))

## [0.21.2](https://github.com/okta/odyssey/compare/v0.21.1...v0.21.2) (2023-03-30)

### Features

- add context to Banner and Infobox ([18b277c](https://github.com/okta/odyssey/commit/18b277c949065ad659508a75e04125637bc5308c))
- add missing autoFocus from TextField ([d01dcd4](https://github.com/okta/odyssey/commit/d01dcd4120017d16677ae870c3d1e0f7d1b13b47))

### Bug Fixes

- **odyssey-react-mui:** fix Button, Floating, Disabled bg color ([a9c332a](https://github.com/okta/odyssey/commit/a9c332a85e3b4162bf68837978028081ef2133f7))
- **odyssey-react-mui:** fixes spacing for Hint/Error field helpers ([846134e](https://github.com/okta/odyssey/commit/846134efcdf9cd8c62932e5f849ee64b0b81e468))

## [0.21.1](https://github.com/okta/odyssey/compare/v0.21.0...v0.21.1) (2023-03-16)

### Features

- **odyssey-react-mui:** add ability to have custom props on theme ([#1701](https://github.com/okta/odyssey/issues/1701)) ([52dd8f8](https://github.com/okta/odyssey/commit/52dd8f87411214ec5e3850a7372105460e2fd959))

### Bug Fixes

- added TypeScript project references for VSCode ([#1708](https://github.com/okta/odyssey/issues/1708)) ([44e2783](https://github.com/okta/odyssey/commit/44e2783b6a87bca49fb1d5bcffa45b22adc77bbc))

## [0.21.0](https://github.com/okta/odyssey/compare/v0.20.0...v0.21.0) (2023-03-09)

### Bug Fixes

- **odyssey-react-labs:** DatePicker styles with updated spec ([#1697](https://github.com/okta/odyssey/issues/1697)) ([cba0894](https://github.com/okta/odyssey/commit/cba0894bc1def44ea48bf74ffd4dbf487fdd3a8c))
- **odyssey-react-mui:** don't require children prop for Icon buttons ([a333527](https://github.com/okta/odyssey/commit/a3335273c07cf479ff764d2c797fc1d10d66806b))

## [0.20.0](https://github.com/okta/odyssey/compare/v0.19.0...v0.20.0) (2023-02-23)

### Features

- **odyssey-react-mui:** add MenuButton and MenuItem components ([f29c136](https://github.com/okta/odyssey/commit/f29c136b25d7df5899f55d3be6206004778fb284))

### Bug Fixes

- remove unnecessary Lerna ignore for publishing ([#1694](https://github.com/okta/odyssey/issues/1694)) ([1660b82](https://github.com/okta/odyssey/commit/1660b826508ab60b993cae44508bed5be8e86598))

## [0.19.0](https://github.com/okta/odyssey/compare/v0.18.0...v0.19.0) (2023-02-09)

### Features

- **odyssey-react-mui:** add 'alert' to available Banner roles ([bf6f645](https://github.com/okta/odyssey/commit/bf6f6455e9271c070daa84d9668851906aa16ef4))
- **odyssey-react-mui:** wrap and export Infobox ([4b0f283](https://github.com/okta/odyssey/commit/4b0f283e47fa553c2d72e3b85ee76102aa327709))

## [0.18.0](https://github.com/okta/odyssey/compare/v0.17.2...v0.18.0) (2023-02-02)

### ⚠ BREAKING CHANGES

- **odyssey-react-mui:** remove `kbd` variant from Typography component

### Features

- abstract Radio and RadioGroup ([6b34afa](https://github.com/okta/odyssey/commit/6b34afaa83ce0043731ff8d111d3114fabd9ecf7))
- add DatePicker styles to Labs ([#1672](https://github.com/okta/odyssey/issues/1672)) ([f8d8b5e](https://github.com/okta/odyssey/commit/f8d8b5e4f8d30f8bce346e4dca47f88c8350a26b))
- add name and defaultValue attributes ([1eb7608](https://github.com/okta/odyssey/commit/1eb76081f528ebf3d529d667593d105f2c4d266d))
- **odyssey-react-mui:** add element styles to ScopedCssBaseline ([d2831b0](https://github.com/okta/odyssey/commit/d2831b0a8ad0a9063aea85ceaff69dcfea16314b))
- **odyssey-react-mui:** export ScopedCssBaseline for use ([5a98aaa](https://github.com/okta/odyssey/commit/5a98aaacf4142f84b2e03dc13b03d4435790e014))
- **odyssey-react-mui:** make rem-base themeable, add element styles to ScopedCssBaseline ([ebafd5c](https://github.com/okta/odyssey/commit/ebafd5cb13afae7c8bf365782264c248b8345960))
- **odyssey-react-mui:** wrap and export Status component ([55ac9c9](https://github.com/okta/odyssey/commit/55ac9c9e9b204e4262c8a7a39b60b48627baae30))
- re-exported MUI List components as Odyssey MUI components ([9a78122](https://github.com/okta/odyssey/commit/9a781222830fb3003ce935cbacedf5a0b62a1cec))
- updated a bunch of packages to the latest version ([36ce1d0](https://github.com/okta/odyssey/commit/36ce1d09a621f273878345c20cfc782059c04cd2))
- updated Radio and fixed types on TextField and Banner ([9cfa050](https://github.com/okta/odyssey/commit/9cfa05093fa59923085bcac18908065457a018f4))
- wrap banner and add stories ([0ccfbd0](https://github.com/okta/odyssey/commit/0ccfbd0ef845c1f598c5409d37e5fb9a83d94f47))

### Bug Fixes

- add Status import to index ([d16b6df](https://github.com/okta/odyssey/commit/d16b6df831dd22accbc58450595a642b2330c42d))
- adjusted boolean prop names in Radio ([25eb5d1](https://github.com/okta/odyssey/commit/25eb5d1686526355c2b1ae4b83f23c80c5c72951))
- adjusted boolean prop names in RadioGroup ([135a8ec](https://github.com/okta/odyssey/commit/135a8ec09a25b849eb413b93548dca1683480b1e))
- another potential Lerna build order fix ([b4eb393](https://github.com/okta/odyssey/commit/b4eb39322204682e0b33dd76a7901370de754020))
- another potential nx Lerna fix ([38f2dd6](https://github.com/okta/odyssey/commit/38f2dd6685d22b8caaa62819db348c7f09686d30))
- banner having string function defined ([a21fca9](https://github.com/okta/odyssey/commit/a21fca9f6aa15d68024fd06e70f625676674fb7b))
- converted types to new Storybook component versions ([a47bc16](https://github.com/okta/odyssey/commit/a47bc16f424fac29e1a69022c80c709ef2e0711a))
- ensure aria-describedby only show when needed ([a75a290](https://github.com/okta/odyssey/commit/a75a29038164875c1a56329669ac95159ba689f2))
- fix story component ([73b83f2](https://github.com/okta/odyssey/commit/73b83f2b5af610928553eca5cd46062a66b6a257))
- minor update to Radio template name ([132a588](https://github.com/okta/odyssey/commit/132a58829f21d12101a47cb0798b796b87a37371))
- moved typecheck command back to Lerna ([eff20bb](https://github.com/okta/odyssey/commit/eff20bbf568bce5a6addbb2a3f61738345def2a3))
- **odyssey-react-mui:** make figcaption styles a fallback ([a4a232a](https://github.com/okta/odyssey/commit/a4a232a99964f683df9a913ec003b8c81219eed3))
- **odyssey-react-mui:** make Link a11y-compliant in all cases ([baf01c0](https://github.com/okta/odyssey/commit/baf01c0d6650b83a4b5db3e5bf7fad863d4a25f6))
- **odyssey-react-mui:** provide safety dec for input box-shadow ([9562e74](https://github.com/okta/odyssey/commit/9562e7482b69b005b7d48f2694890a3b5277693c))
- onClose prop type ([4c2052f](https://github.com/okta/odyssey/commit/4c2052f7d3f449dafdac892b2e1bbeb8cb7ceacc))
- remove unneeded import ([209574c](https://github.com/okta/odyssey/commit/209574cadba0139b08ccd37110647cb8c946dd8a))
- remove unused flags ([548432b](https://github.com/okta/odyssey/commit/548432beee6cd4f3b84debd9622bec68c61543f7))
- remove vestigial AlertProps import ([af7883b](https://github.com/okta/odyssey/commit/af7883b3c54257e5deeeca6db6ff9e62580c9694))
- removed Nx caching from Lerna ([16ad137](https://github.com/okta/odyssey/commit/16ad1376f1bdc795a68ab0fa2774f58785822dee))
- removed nx.json ([82c2966](https://github.com/okta/odyssey/commit/82c29667dd9b8b7f8ee27cccafc93c010ac31a38))
- removed potentially problematic nx.json ([d9f9b1d](https://github.com/okta/odyssey/commit/d9f9b1da6d4142363890ea5442e780d9fbb96006))
- removed unnecessary useNx in lerna.json ([b63d92e](https://github.com/okta/odyssey/commit/b63d92e1a16059552b5af4b79e986cef6770e440))
- run build a second time before doing a typecheck ([56d85cd](https://github.com/okta/odyssey/commit/56d85cda5812b0e27bec630c7b160a3b71eaf212))
- textAlign logical value in FormHelperText for RTL support ([19208d5](https://github.com/okta/odyssey/commit/19208d5aed4677d9198f56cd2da0598913e4b5e1))
- update physical CSS properties (_-left, _-right) to use logical CSS counterpart for RTL support ([08ac38c](https://github.com/okta/odyssey/commit/08ac38c303d01de7a8c5b9ea2600a0bfec3acb5e))
- update RadioGroup params in other stories ([378dbea](https://github.com/okta/odyssey/commit/378dbea71a959986dd20132a76a0018bc254d01e))
- update type of onClose for lintert ([6983d7d](https://github.com/okta/odyssey/commit/6983d7d5aad1864593579a3e9d9df6c2c5f1b137))
- upgraded Yarn version in script ([f7d4bcb](https://github.com/okta/odyssey/commit/f7d4bcb847005fa4641fff2ef3cffcf46b5e61a7))

### [0.17.2](https://github.com/okta/odyssey/compare/v0.17.1...v0.17.2) (2023-01-12)

### Features

- add custom theming to Odyssey labs ([8c954cc](https://github.com/okta/odyssey/commit/8c954cc3e232d21cbf9f72c61c548766bb75614a))
- add labs theme ([8f45e5d](https://github.com/okta/odyssey/commit/8f45e5d4d74eb664b4f7ce73e08fdafd1e8da2cb))
- add TextInput ([fa5a033](https://github.com/okta/odyssey/commit/fa5a03309263a1239c1902c86eef04d5ba4c4774))
- added customTheme property to OdysseyThemeProvider ([4207c4b](https://github.com/okta/odyssey/commit/4207c4b0079bd19f637d5ad83c8c8d188598cdf1))
- added forwardRef to Link ([5598ff8](https://github.com/okta/odyssey/commit/5598ff872a2bd9cf2e3e3a9898ddbbbe9c05ce38))
- added styles for DatePicker theming ([db967ba](https://github.com/okta/odyssey/commit/db967bad7fe836d8f5877f6ffe5a601f78ff47ec))
- **odyssey-react-mui:** add check icon to selected list items ([dbe5777](https://github.com/okta/odyssey/commit/dbe577783a3506d6ebb46047437936c242b69303))
- **odyssey-react-mui:** add status theme to Chip ([82c9c28](https://github.com/okta/odyssey/commit/82c9c284c016b63e96ddbe3b3c82822b9c7f5857))
- **odyssey-react-mui:** add theme for ListSubheader ([b27c79a](https://github.com/okta/odyssey/commit/b27c79a91eda15a802520bc07ba0a9025b30d63c))
- **odyssey-storybook:** remove title prop, add isDismissible variant to Toast ([214d1ce](https://github.com/okta/odyssey/commit/214d1ce68f80daced611cc10e93a79caa9b0d8f8))
- remove custom theme for DatePicker ([f7dcd4c](https://github.com/okta/odyssey/commit/f7dcd4c0c70270542f181e18498b7af05de607b4))
- replace the previous TextField ([e01ce2a](https://github.com/okta/odyssey/commit/e01ce2ae315bafce886179135e05c0cd11b52430))
- use \* for odyssey packages in labs ([1c00733](https://github.com/okta/odyssey/commit/1c007335df90bd5ea7d05333a7d8f503d66caf89))
- use \* for odyssey packages in storybook ([b7e5146](https://github.com/okta/odyssey/commit/b7e514621726c802fedfa4527b6b9dfcf036a143))

### Bug Fixes

- adjusted DatePicker story with correct theme ([ddfc00b](https://github.com/okta/odyssey/commit/ddfc00ba4621ddb56a599675dd31c64a88b7276c))
- changed to workspace:_ instead of _ imports ([407875b](https://github.com/okta/odyssey/commit/407875bea5f6e2265a7144d2443f69d2fd844c92))
- fixed a number of logistical issues ([48a95e1](https://github.com/okta/odyssey/commit/48a95e1bf963632186b083eaa461a1ec3b2ac7c8))
- lerna not recognizing workspace:\* ([355bb1a](https://github.com/okta/odyssey/commit/355bb1aa75ed05df02c6bbd1fb134924ce1b0e84))
- **odyssey-react-mui:** fix floating and small Button properties, fix Toast layout ([e98d36b](https://github.com/okta/odyssey/commit/e98d36b57509a99ccd0f2290aee56322a0d155b8))
- **odyssey-react-mui:** override MuiBackdrop colors correctly ([972a2c3](https://github.com/okta/odyssey/commit/972a2c3090fd6f4827adfc14390d5798dec2ab50))
- renamed inType to inputType ([dd67213](https://github.com/okta/odyssey/commit/dd67213a3ed6ce81dc322402b14886ecf5e53f88))
- storybook not loading new themed versions ([2a321f6](https://github.com/okta/odyssey/commit/2a321f6673f9f40efb93cffb35ebbc04d4986429))
- theme type issues ([16f2b4d](https://github.com/okta/odyssey/commit/16f2b4da129901f63bc21c8dec89385604128d98))
- updated Odyssey Labs exports and theme ([080ac14](https://github.com/okta/odyssey/commit/080ac1409c5e2eb8705dbc11bf499fd53eb6197b))
- workspace:\* versions ([4540e7a](https://github.com/okta/odyssey/commit/4540e7a5570c67a1478a6f8afbb8dea8f69aea13))
- yarn.lock ([7b6254c](https://github.com/okta/odyssey/commit/7b6254c6f5aa159ae4a0d793670b434a37c4e494))
- yarn.lock ([4e2270a](https://github.com/okta/odyssey/commit/4e2270a259f81381354e62e1caf6ef707ae74831))

### [0.17.1](https://github.com/okta/odyssey/compare/v0.17.0...v0.17.1) (2022-12-09)

### Features

- **odyssey-react-mui:** add theme for multiselect ([ce8fbdb](https://github.com/okta/odyssey/commit/ce8fbdb33218b6064556800ad0a9a60a06c617b1))
- **odyssey-react-mui:** increase default icon size to 16px; add ui type variant ([6577c33](https://github.com/okta/odyssey/commit/6577c331c29a5bfc53b41ebd269cf69366e2825c))
- **odyssey-react-mui:** theme Select and refactor InputBase styles to support Select ([0538fb1](https://github.com/okta/odyssey/commit/0538fb1f77f79f2fca1635001163c11d6dfbd7f7))

### [0.17.0](https://github.com/okta/odyssey/compare/v0.16.1...v0.17.0) (2022-11-10)

### Features

- added Emotion CacheProvider as part of ThemeProvider ([4c00a59](https://github.com/okta/odyssey/commit/4c00a591f8e1c237eec74758d4d8a13fd7a5499a))
- added optional nonce prop to OdysseyCacheProvider ([f264b50](https://github.com/okta/odyssey/commit/f264b50d5c737fcaa672eadb4d3302acfd136582))
- **odyssey-react-mui:** add theme for Tag/Chip ([8539c6d](https://github.com/okta/odyssey/commit/8539c6d3aa3a29fcef0984bc611ccab9a4b524af))

### Bug Fixes

- added missing export for OdysseyThemeProvider and OdysseyCacheProvider ([3273f35](https://github.com/okta/odyssey/commit/3273f3537856a2b71161888ab291c5663bc2dbcb))
- forwardRef in Link ([d1429af](https://github.com/okta/odyssey/commit/d1429afe1dde8608e2587abc2be99e7601650dc5))
- minor type updates in unique ID hooks ([01df5b2](https://github.com/okta/odyssey/commit/01df5b2d7a19ed9862d27e1ca423d2ea29ad17c6))
- **odyssey-react-mui:** size and align icons correctly within Button ([7787bf0](https://github.com/okta/odyssey/commit/7787bf0d03da093dc4a94955e57240c9b11e7762))
- split OdysseyThemeProvider and OdysseyCacheProvider ([16a6ce3](https://github.com/okta/odyssey/commit/16a6ce3672a634e3450545ffe8c41a70db1b7fb3))
- upgraded MUI icons ([c978ab6](https://github.com/okta/odyssey/commit/c978ab66375f649a9b66544dbc490cc0442cff2c))

### [0.16.1](https://github.com/okta/odyssey/compare/v0.16.0...v0.16.1) (2022-10-31)

### Bug Fixes

- fix browserslist vuln ([6942fef](https://github.com/okta/odyssey/commit/6942fef31a712bf637ae4c7566f33042d349b010))
- **odyssey-icons:** remove svgo yml ([35f26ed](https://github.com/okta/odyssey/commit/35f26eda4da9850834898a42c5e79ca479bffa2a))
- upgrade node-fetch version ([70fded7](https://github.com/okta/odyssey/commit/70fded79b43d15a950a2e5bfce8a453743a05ce2))
- upgrade tar version ([17b30cb](https://github.com/okta/odyssey/commit/17b30cb3c86840272ca6e99ae31f0fe1c7351655))

## [0.16.0](https://github.com/okta/odyssey/compare/v0.15.3...v0.16.0) (2022-10-27)

### Bug Fixes

- added odyssey-react-labs ([aca12b2](https://github.com/okta/odyssey/commit/aca12b2dc421b411d5e87278dd37dd1cd6b39bc2))
- broken types in DatePicker story ([37f33c6](https://github.com/okta/odyssey/commit/37f33c606954e84e59a18055d59348546fe91370))
- missing unit test in odyssey-react-labs ([66233e3](https://github.com/okta/odyssey/commit/66233e30680b65cb7f5a514c285956c5dbf8d8c2))

### [0.15.3](https://github.com/okta/odyssey/compare/v0.15.2...v0.15.3) (2022-10-20)

### Features

- **odyssey-react-mui:** add styles and exports for Dialog ([f8b392b](https://github.com/okta/odyssey/commit/f8b392b66e95c905a72542fc128929f08ae4abf9))

### Bug Fixes

- added missing `theme` export ([59ecdbf](https://github.com/okta/odyssey/commit/59ecdbf749057f33814c6742ebb9506a67dfa792))
- broken imports in odyssey-react-mui after flattening ([1fbdfb9](https://github.com/okta/odyssey/commit/1fbdfb9aeeb33d7e45ec9b2e62d0d85d04d848fa))
- flattened odyssey-react-mui for better DX ([305eeab](https://github.com/okta/odyssey/commit/305eeab37a7ba47fe1a9866ccab71e5e7a918a30))

### [0.15.2](https://github.com/okta/odyssey/compare/v0.15.1...v0.15.2) (2022-10-13)

### Features

- added @mui/lab ([379a077](https://github.com/okta/odyssey/commit/379a077c82ed4c020d75b07a5d0d66b60b7c319e))
- exported useUniqueId and createUniqueId ([79448f4](https://github.com/okta/odyssey/commit/79448f4281cb0594c789ce9ab86c67704f82afe8))
- **odyssey-react-mui:** add per-corner borderRadius support for Tooltip ([069fa02](https://github.com/okta/odyssey/commit/069fa02d06560656071306a18427400bb3b2a1e4))
- **odyssey-react-mui:** add theme for Tooltip ([96092ec](https://github.com/okta/odyssey/commit/96092ecb46981ab750a87184c8aa0133151de7f3))
- **odyssey-react-mui:** import Labs types, add styling for TabPanel ([992bf14](https://github.com/okta/odyssey/commit/992bf1475fa34e5b93547738f76e7dda4d1a20bc))
- re-exported MUI components as Odyssey MUI components ([3d97a5b](https://github.com/okta/odyssey/commit/3d97a5b72d3bff474a1e1a1e3f7545b53bd0c247))
- updated exports and stories to use new Tabs API from @mui/lab ([18b9739](https://github.com/okta/odyssey/commit/18b9739fcd5691dbd89a9d17df19cb53cb083343))

### Bug Fixes

- added missing component props from MUI, utils, and one icon ([e105118](https://github.com/okta/odyssey/commit/e1051181c4d737d4761a521452c9208db8246794))
- added missing exports from @mui/material ([31e7348](https://github.com/okta/odyssey/commit/31e7348de0f5f6e6dd40ff3951cf796ad7bb2e4d))
- added missing Tooltip import ([6229d7f](https://github.com/okta/odyssey/commit/6229d7f2a5bd750d05e969789eb4dc8006d8640f))
- added missing useTheme export ([ae28864](https://github.com/okta/odyssey/commit/ae288641e714063bfb11bd743a15bcf5b168007a))
- added MuiThemeProvider as an out from Odyssey ([bbcc4ae](https://github.com/okta/odyssey/commit/bbcc4aede21c59707e9ba07e2e2ddcac9c54eddd))
- exported more MUI components ([8f09257](https://github.com/okta/odyssey/commit/8f092571c7654adad830fe974e283f02d12b8f71))
- link icon wasn't optional ([567da0c](https://github.com/okta/odyssey/commit/567da0c0bfffe45623e12d7ae37635bd04d86de0))
- **odyssey-react-mui:** ensure font weights are typed as numbers ([ee7c9a8](https://github.com/okta/odyssey/commit/ee7c9a88881f96c169f4f4ab203ab2148deead77))
- **odyssey-react-mui:** fix bg color on table row hover ([b8371c2](https://github.com/okta/odyssey/commit/b8371c272ec013630a1cf8fbd96d9ff004cc51c2))
- **odyssey-react-mui:** strip units from borderRadiusBase ([267d82a](https://github.com/okta/odyssey/commit/267d82a3d183ddbfda11e3774fca687bfbf1adaa))
- password input wasn't using useUniqueId ([cf9435c](https://github.com/okta/odyssey/commit/cf9435c7f1402595bd5bb53571726f210445c723))
- removed unused Checkmark from docs ([d305bd1](https://github.com/okta/odyssey/commit/d305bd123159f248b2af67196e01d7f30eb5e84e))
- tabs story using number, not string ([81dcd74](https://github.com/okta/odyssey/commit/81dcd7408df74aa8e2168962e85d421974571068))
- updated Tabs stories to remove more unused boilerplate ([0a60f36](https://github.com/okta/odyssey/commit/0a60f36878a98413ce5695e1d1d9143ba5de5713))

### [0.15.1](https://github.com/okta/odyssey/compare/v0.15.0...v0.15.1) (2022-10-06)

### Features

- added direnv compatibility ([04d0a45](https://github.com/okta/odyssey/commit/04d0a459779882a7c5c4ae6130d17fe2516bc0b6))
- added Husky compatibility with nvm ([9d5be9f](https://github.com/okta/odyssey/commit/9d5be9f3de925ce7256642faa5021206de13f211))
- added missing `"sideEffects": false` to all packages ([61ee25b](https://github.com/okta/odyssey/commit/61ee25b461f27a473f1a82dcc1647e044fed8a3d))
- **odyssey-icons:** add arrow-up-down asset ([b6a3872](https://github.com/okta/odyssey/commit/b6a38729d03378596ed92b55727a834596c6360d))
- **odyssey-react-mui:** add ArrowUpDown icon ([a2f99b8](https://github.com/okta/odyssey/commit/a2f99b8eaa3172bab0f799796f08db539c0f49fa))
- **odyssey-react-mui:** add theme for IconButton ([1b121fa](https://github.com/okta/odyssey/commit/1b121fa791f4032773459519b730028edfef11d5))
- **odyssey-react-mui:** add themes for Table component API ([dcae5e8](https://github.com/okta/odyssey/commit/dcae5e81f0ed4364ae9ed62877c57c2a0c8cd165))
- **odyssey-react-mui:** update to MUI 5.10.5 ([6908971](https://github.com/okta/odyssey/commit/69089713a795cef0aaa2b3eb2bfea61379e9edd0))
- upgraded Node.js ([cdb0aad](https://github.com/okta/odyssey/commit/cdb0aad73fc76c6ce0e536951e049aaa1e92dab2))

### Bug Fixes

- added yarn cache as part of the repo to speed up CI dependency installs ([0ced2fe](https://github.com/okta/odyssey/commit/0ced2fe6abd548ebd422f82850945faa9dc9b2e9))
- corrected TypeScript issues with odyssey-babel-plugin ([96a51a5](https://github.com/okta/odyssey/commit/96a51a5b81e6996e9e5ee41e02e5db64a0a7bbe9))
- fixed broken yarn.lock ([5e9651e](https://github.com/okta/odyssey/commit/5e9651e74e0ccc9e7a7e1b6ea1696f51e2531312))
- force-updated qs as the vulnerability is in Applitools and Storybook ([b3f8536](https://github.com/okta/odyssey/commit/b3f8536daa1738f14dc3358397bb3a00251fea42))
- force-upgraded vulnerable ramda and qs ([bcd84aa](https://github.com/okta/odyssey/commit/bcd84aaffc970cd7fd0e168e9c884ecfdf4a0495))
- hotfixed TypeScript compatibility issues with custom Babel plugins ([78d1a7b](https://github.com/okta/odyssey/commit/78d1a7b9390d67215e2a4042ecd364743f54d8c3))
- issue with Babel worker not completing ([cd900a9](https://github.com/okta/odyssey/commit/cd900a9b38f26b78870fd037f4a7e4a3de7fb842))
- **odyssey-react-mui:** apply appropriate styles to readonly and disabled text inputs ([ccea01b](https://github.com/okta/odyssey/commit/ccea01b18a6c4d20591c43ef199ed64e392e773a))
- **odyssey-react-mui:** fixes focus outline on Infobox links ([6536cba](https://github.com/okta/odyssey/commit/6536cba41cbccdc5389061fef42ca6d4fccb186e))
- **odyssey-react-mui:** remove `body` from Typography type mods ([bb83940](https://github.com/okta/odyssey/commit/bb83940d4e1ff8e99dc0524ae17d76d1c67d1dad))
- **odyssey-storybook:** fix eslint error, remove unnec IE11 compat ([443dbeb](https://github.com/okta/odyssey/commit/443dbebd502edf0242333452038e10d5e51e3a21))
- removed @react-aria/focus ([573a9af](https://github.com/okta/odyssey/commit/573a9afccb3cfb7102333070cb2a28e8c6eab2ed))
- skipped another snapshot test only failing in GitHub Actions ([c56de33](https://github.com/okta/odyssey/commit/c56de335cbc94fe62239519613b0b975440be534))
- skipped snapshot test that only breaks in GitHub Actions ([0c0c315](https://github.com/okta/odyssey/commit/0c0c315f8425034bd5fa3c7c008b86057cf5cb83))
- updated @svgr/cli ([41dff60](https://github.com/okta/odyssey/commit/41dff6061b237a1937b02f0786e7daaf1e6465cb))
- updated Babel and Postcss dependencies ([fc5a214](https://github.com/okta/odyssey/commit/fc5a214171866fdc1c883e7f1e03c622aa580ef1))
- updated Babel to latest to fix yarn install issues ([5eccaf0](https://github.com/okta/odyssey/commit/5eccaf0470eb6b6d36c36ce11301dbd7f7748652))
- updated Node.js versions in Bacon scripts ([7a7b133](https://github.com/okta/odyssey/commit/7a7b133bca924dbf0cbe5949c998bc5aaeb23e1b))
- updated Stylelint rules and linting issues ([8fe0791](https://github.com/okta/odyssey/commit/8fe0791f303013484b17f99e8f60a789dbbbb3c0))
- upgrade caniuse-lite ([c6dd13e](https://github.com/okta/odyssey/commit/c6dd13e91abff7eb5dd914f681d29a5816b407d9))
- upgrade Lerna to 5.5.4 ([4d2607e](https://github.com/okta/odyssey/commit/4d2607e0467259cf95932eb993a5b36d7ffcc6e5))
- upgraded @typescript-eslint/\* packages to remove ESLint plugin warning about estree ([bd9a3af](https://github.com/okta/odyssey/commit/bd9a3af5f316c3b9b5f368a146c967c77bab7a2d))
- upgraded eslint-plugin-import ([c37a96e](https://github.com/okta/odyssey/commit/c37a96eade7804acb8424ad24da2be52228ca373))
- upgraded Jest to v29 ([3872c7e](https://github.com/okta/odyssey/commit/3872c7e75ea017781dc8e53526055f232efcbf0b))
- upgraded libraries depending on minimist ([29dfd9b](https://github.com/okta/odyssey/commit/29dfd9bd1503277bde0217beb33c15ef4f541736))
- upgraded node-sass ([4dae8c2](https://github.com/okta/odyssey/commit/4dae8c23018e30731e87045802da61e4d312237e))
- upgraded webpack-dev-server and Storybook ([de2e43e](https://github.com/okta/odyssey/commit/de2e43ed3c14d0b7f0e5a257796fdcedd27b8c76))

## [0.15.0](https://github.com/okta/odyssey/compare/v0.14.6...v0.15.0) (2022-09-01)

### ⚠ BREAKING CHANGES

- **odyssey-react-mui:** removes `body` and `caption` variants in favor of MUI's `body1` and `subtitle`

### Features

- added nonce capabilities for Okta apps ([c89a488](https://github.com/okta/odyssey/commit/c89a48848d6daf8aed1c0f0f865130a8b3f3c96a))
- **odyssey-icons:** add UserGroup assets ([b205264](https://github.com/okta/odyssey/commit/b205264b1bab5f7f9a2278024ef647436248e54d))
- **odyssey-react-mui:** add styles for kbd to Typography ([69b3ecc](https://github.com/okta/odyssey/commit/69b3eccd8bf40dc634754c3fb19518574e88c9db))
- **odyssey-react-mui:** add UserGroupIcon ([532a2d2](https://github.com/okta/odyssey/commit/532a2d2d6351d93c99c2af3b0e92d7041de331b8))
- **odyssey-react-mui:** apply ODS Icons to MuiAlert ([4260b7a](https://github.com/okta/odyssey/commit/4260b7aeccf0534707687dfc3c8c5f94dbb20901))
- **odyssey-react-mui:** set defaultProps for SvgIcon ([52b2e7d](https://github.com/okta/odyssey/commit/52b2e7d15f16f899523e396b53fcfcb7056a958b))
- **odyssey-react-mui:** themes spacing for Form layout and Typography ([263d248](https://github.com/okta/odyssey/commit/263d2482643e600041edaa34073b164eb1cf8873))
- **odyssey-storybook:** add user-group icon example ([3715357](https://github.com/okta/odyssey/commit/3715357edfba73ed92bff2525df007ad9f6ba93b))

### Bug Fixes

- fixed incorrect Nonce global on window ([5a21b7d](https://github.com/okta/odyssey/commit/5a21b7d3041161a6b14520ca540f78673a2521f8))
- **odyssey-react-mui:** fix adjacent Button spacing ([44941d5](https://github.com/okta/odyssey/commit/44941d55d83249069cd6a545104a106b624e7387))
- temporarily remove `type: "module"` from odyssey-react-mui ([5fde17a](https://github.com/okta/odyssey/commit/5fde17a72970174a69a27080763e66b91e9d1cfb))

### [0.14.6](https://github.com/okta/odyssey/compare/v0.14.5...v0.14.6) (2022-08-18)

### Features

- **odyssey-react-mui:** add borderRadius and borderStyle variables ([b144cf6](https://github.com/okta/odyssey/commit/b144cf6ea2930d6a3ac5fbbe85610931f8debd1e))
- **odyssey-react-mui:** add theme for Tabs, Tab ([b4c9fc6](https://github.com/okta/odyssey/commit/b4c9fc6d7f0395e900aa842f9dfeb2ea7366b11c))
- **odyssey-react-mui:** set theme.palette.action.disabled ([b3ce58a](https://github.com/okta/odyssey/commit/b3ce58a60fb5df7be895d54bc45b81fb5da4f719))
- **odyssey-react-mui:** update palette.text.disabled ([c9cb834](https://github.com/okta/odyssey/commit/c9cb8344a707f788c47819a008c8dcb32937fbda))

### [0.14.5](https://github.com/okta/odyssey/compare/v0.14.4...v0.14.5) (2022-08-11)

### Features

- added information about ThemeProvider and useTheme to README ([2b2490e](https://github.com/okta/odyssey/commit/2b2490e402bbfb492752a030333871f9a5f8b561))
- **odyssey-react-mui:** add borderWidth and maxWidth theme variables ([05a2fef](https://github.com/okta/odyssey/commit/05a2fef7eb676262e293c80c5de9d24c70c6892d))
- **odyssey-react-mui:** add themes for Banner and Toast ([236c2bd](https://github.com/okta/odyssey/commit/236c2bdab1f7e03b0d431730d240de1f1c0ead2b))
- upgraded Storybook and Material-UI ([ab495f9](https://github.com/okta/odyssey/commit/ab495f9eef6769a2d2e46f488b1a98dc29bc772d))

### Bug Fixes

- **odyssey-react-mui:** fix Button :focus-visible styles ([91aaa06](https://github.com/okta/odyssey/commit/91aaa06290433126815c065d382b4261fb7b1c7d))
- removed unused imports in Storybook main.js ([4bcac94](https://github.com/okta/odyssey/commit/4bcac94d2054b16aa3f95971da477c2bd6e6ecd6))
- storybook pages now show correct code examples ([d3f1100](https://github.com/okta/odyssey/commit/d3f110009b273183305650142b4a3ea5e653b9a4))

### [0.14.4](https://github.com/okta/odyssey/compare/v0.14.3...v0.14.4) (2022-08-04)

### Features

- **odyssey-react-mui:** add Icon components ([9ba7b4b](https://github.com/okta/odyssey/commit/9ba7b4bdbc17fed37d54e68406dc3527bfc7d703))
- **odyssey-react-mui:** add MUI themes ([63bd3a3](https://github.com/okta/odyssey/commit/63bd3a3ff1799858f69196abe5f860670e2ac624))
- **odyssey-react-mui:** add support for InputAdornments ([98f4e39](https://github.com/okta/odyssey/commit/98f4e3968b733bda09756047abc1d07beec8ad57))
- **odyssey-react-mui:** enable palette theming for components ([f6d4979](https://github.com/okta/odyssey/commit/f6d4979b1b48b0903c677149185d233fb0a62e6b))
- **odyssey-react-mui:** enable spacing theming for components ([ee3aed5](https://github.com/okta/odyssey/commit/ee3aed58a3632a557109365a503512cb29b50746))
- **odyssey-react-mui:** storybook updates with MUI theme changes in development ([2563a95](https://github.com/okta/odyssey/commit/2563a95a4b10e0c1ab80050aff3bbb018500cbc7))

### Bug Fixes

- updated Lerna to v5 ([eb314dc](https://github.com/okta/odyssey/commit/eb314dc26bf8386418496ae963186cabda0ac9e3))
- updated peerDependencies for odyssey-react-mui to restrict the Material UI version ([d599952](https://github.com/okta/odyssey/commit/d599952cd923a46c78096333e47db801524a9922))
- upgraded Material UI to fix custom theme values ([a39077a](https://github.com/okta/odyssey/commit/a39077aad95227d8af5285ff6fdee24462f49b20))
- upgraded Material UI version in odyssey-storybook ([7afc5cf](https://github.com/okta/odyssey/commit/7afc5cffec9eb4099e2caa1c589ae9d9193a7a54))

### [0.14.3](https://github.com/okta/odyssey/compare/v0.14.2...v0.14.3) (2022-07-14)

### Features

- **odyssey-react-mui:** add Icon components ([9ba7b4b](https://github.com/okta/odyssey/commit/9ba7b4bdbc17fed37d54e68406dc3527bfc7d703))
- **odyssey-react-mui:** add MUI themes ([63bd3a3](https://github.com/okta/odyssey/commit/63bd3a3ff1799858f69196abe5f860670e2ac624))
- **odyssey-react-mui:** storybook updates with MUI theme changes in development ([2563a95](https://github.com/okta/odyssey/commit/2563a95a4b10e0c1ab80050aff3bbb018500cbc7))

### Bug Fixes

- updated Lerna to v5 ([eb314dc](https://github.com/okta/odyssey/commit/eb314dc26bf8386418496ae963186cabda0ac9e3))

### [0.14.2](https://github.com/okta/odyssey/compare/v0.14.1...v0.14.2) (2022-06-30)

### Features

- **odyssey-icons:** add eye and eye off icons ([d44a241](https://github.com/okta/odyssey/commit/d44a241537fa84fcf7679b7e96e52655d83d846f))
- **odyssey-react-mui:** add Infobox theme for Alert ([d92c896](https://github.com/okta/odyssey/commit/d92c89623451fb947cb0786367aeec9c02966cbc))
- **odyssey-react-mui:** add theme for Checkbox, Radio, Labels, Hints ([a7ed02a](https://github.com/okta/odyssey/commit/a7ed02a79340c32920da92da4947a068ac44c2fd))
- **odyssey-react-mui:** utilize color tokens for Palette, add lighter ([639549c](https://github.com/okta/odyssey/commit/639549c92f0b2644d347004f4ec801684cba13bf))

### Bug Fixes

- **odyssey-react-mui:** button danger disabled style ([dd2d344](https://github.com/okta/odyssey/commit/dd2d344e724d79fbc9e915390c7406cafee7279a))
- **odyssey-react-mui:** button prop serialization ([8092a2c](https://github.com/okta/odyssey/commit/8092a2c5c044b98613555805dd9e89581f7174bd))
- **odyssey-storybook:** fix font-family display in MUI components ([91a80c1](https://github.com/okta/odyssey/commit/91a80c1fbc1c94875bf83fde33296f22a81dedf1))

### [0.14.1](https://github.com/okta/odyssey/compare/v0.14.0...v0.14.1) (2022-06-21)

### Features

- **odyssey-react-mui:** add component themes, update palette + type ([c4fd294](https://github.com/okta/odyssey/commit/c4fd29488ba333236ce2ea478b2b407337ea08cc))

## [0.14.0](https://github.com/okta/odyssey/compare/v0.13.0...v0.14.0) (2022-05-26)

### ⚠ BREAKING CHANGES

- **odyssey-react:** removes heading prop, ability to add headings to banner
- **odyssey-react:** removes ability to theme Infobox width

### Features

- **odyssey-react:** add :hover to Link, Monochrome ([48f8d3b](https://github.com/okta/odyssey/commit/48f8d3bfb8c9d3f4a81ac0e3ed57b9fc5f747a74))
- **odyssey-react:** utilize :focus-visible for less intrusive ux ([87cd7ca](https://github.com/okta/odyssey/commit/87cd7ca0982b2b34fb32273879e18254a66320f0))

### Bug Fixes

- **odyssey-react:** fix Infobox icon alignment ([9ed9e8e](https://github.com/okta/odyssey/commit/9ed9e8ecf19d2c420132863310fc48817aaf8314))
- **odyssey-react:** modal overflow is now visible (ex: dropdowns) ([f97d399](https://github.com/okta/odyssey/commit/f97d3997e44e53e5baf3f93e7d732fb8041f53bd))
- **odyssey-react:** multiselect height no longer changes on selection ([1a86b1c](https://github.com/okta/odyssey/commit/1a86b1c1557182c6fc5bd866d7088708cc429ad6))
- **odyssey-storybook:** fix nested story references ([f0b26a1](https://github.com/okta/odyssey/commit/f0b26a1e9c97cd8db99eba577494ed84f9cc9cce))
- yarn 3 husky local install ([7ad0f04](https://github.com/okta/odyssey/commit/7ad0f040870181123f80074f30e9700d8d87d11a))

### Code Refactoring

- **odyssey-react:** remove heading from Banner ([a9d3c56](https://github.com/okta/odyssey/commit/a9d3c56903d00d03d8486f018c5ce2719ce7aa2b))
- **odyssey-react:** set Infobox max-width to 100% ([2405dad](https://github.com/okta/odyssey/commit/2405dada0023adf8fe4d09204262ae601babbbc5))

## [0.13.0](https://github.com/okta/odyssey/compare/v0.12.3...v0.13.0) (2022-05-05)

### ⚠ BREAKING CHANGES

- **odyssey-react:** Deprecates "Clear" Button style in favor of "Floating"
- **odyssey-react:** removes `FloatingLineHeight` and `FloatingPadding`
  tokens

### Features

- **odyssey-react:** Update Button variant styling ([7f3ef6c](https://github.com/okta/odyssey/commit/7f3ef6c48c0d16c9d49a1f8bc70f8a405ba99dd9))
- **odyssey-react:** update Button size styles ([251fdab](https://github.com/okta/odyssey/commit/251fdab88e624ea5c7ed50e521ce9a13d417b783))
- **odyssey-react:** update Modal display, add tokens for Padding ([670cb50](https://github.com/okta/odyssey/commit/670cb50ac458d054b636a133e9f69096c3d22d42))
- **odyssey-react:** update Select/NativeSelect padding ([2a68c70](https://github.com/okta/odyssey/commit/2a68c70642d0a12d128d04b2049829e35fd0b25f))
- **odyssey-react:** update TextArea padding ([8b5ce78](https://github.com/okta/odyssey/commit/8b5ce78f788609070f1461e8663cdd5a076e2acb))
- **odyssey-react:** update TextInput padding, add AffixPaddingInline ([fb33562](https://github.com/okta/odyssey/commit/fb33562a50167470b983c67bcc0f6e21a72c10a1))

### Bug Fixes

- explicitly call yarn in prepack lifecycle script for lerna ([613d00a](https://github.com/okta/odyssey/commit/613d00a5912d51221d92d977d423ce0aa22b5a06))
- **odyssey-storybook:** correct spelling of 'dismissible' in props, styles, and docs ([55c8ecb](https://github.com/okta/odyssey/commit/55c8ecb3a8cfb1b02a2d4a3c148a778138736602))

### Code Refactoring

- **odyssey-react:** Floating Button height is now consistent ([8263e99](https://github.com/okta/odyssey/commit/8263e99b3eaaf636d8f5f07ec44ce58d0f91b5d0))

## [0.12.3](https://github.com/okta/odyssey/compare/v0.12.2...v0.12.3) (2022-05-04)

### Bug Fixes

- use yarn override env variable in ci setup script ([a7d4d08](https://github.com/okta/odyssey/commit/a7d4d083749b75f8ddf9d1845d11930b6acd60b1))

## [0.12.2](https://github.com/okta/odyssey/compare/v0.12.1...v0.12.2) (2022-05-03)

### Bug Fixes

- do not use yarn prefix for okta registry ([d8a0de1](https://github.com/okta/odyssey/commit/d8a0de1dff9c2733584ef1ba43761917a3ad2782))
- provide fallback for env variable ([b438a51](https://github.com/okta/odyssey/commit/b438a510b3495c0bc83b7de001d2d75d084de890))

## [0.12.1](https://github.com/okta/odyssey/compare/v0.12.0...v0.12.1) (2022-05-02)

### Bug Fixes

- build: use fixed node version instead of alias

## [0.12.0](https://github.com/okta/odyssey/compare/v0.11.3...v0.12.0) (2022-04-29)

### ⚠ BREAKING CHANGES

- **odyssey-react:** Button - "dismiss" variant renamed to "floating"

### Features

- **odyssey-storybook:** add styles for Do and Don't examples ([e65463f](https://github.com/okta/odyssey/commit/e65463f4b3f96416abbd7f20a027d608f5da594c))

### Bug Fixes

- **odyssey-babel-loader:** support loader options passthrough ([b8da108](https://github.com/okta/odyssey/commit/b8da108555e56d909fbb2dc0a175d77e49acb5a2))
- **odyssey-babel-loader:** support webpack 4 API ([5725162](https://github.com/okta/odyssey/commit/572516258a1439f06e9b9baf134bb186dbc15d01))
- **odyssey-react:** [a11y] Infobox is now a div rather than aside ([19acd20](https://github.com/okta/odyssey/commit/19acd20cf6a67dc3ad1d85c396f36f9f912cb24f))
- **odyssey-react:** make invalid border behavior consistent ([67398cf](https://github.com/okta/odyssey/commit/67398cf8d33cf52aaedd9d1a2aceacb24c54a8f6))
- **odyssey-react:** MultiSelect dismissal is visible again ([c7a9573](https://github.com/okta/odyssey/commit/c7a9573beb0e9766fcd3b2961803ef926ab3821f))
- resolve missing peer dependencies ([36a85d6](https://github.com/okta/odyssey/commit/36a85d6543b53216edab1a61ffec2d883bdaed89))
- update bacon setup script ([35db26e](https://github.com/okta/odyssey/commit/35db26e86176006f2ab3bba2e2faaef09e5f149b))

### Code Refactoring

- **odyssey-react:** Button - "dismiss" variant renamed to "floating" ([a5306a0](https://github.com/okta/odyssey/commit/a5306a08576cd14a02a7662fd282b0f89fad210a))

### [0.11.3](https://github.com/okta/odyssey/compare/v0.11.2...v0.11.3) (2022-04-14)

### Features

- **odyssey-storybook:** enable hiding stories from sidebar ([1a1b5c5](https://github.com/okta/odyssey/commit/1a1b5c5e0f9b8a8057b68519e3aa25ea844b702a))

### Bug Fixes

- **odyssey-react:** accessible focus states for Dismiss Button ([fc7546d](https://github.com/okta/odyssey/commit/fc7546d54599631125e53ca936bad54b4c987108))
- **odyssey-react:** fix mobile Banner margins ([36dcc91](https://github.com/okta/odyssey/commit/36dcc91059a83e951ea06692e704404c30fcd577))

### [0.11.2](https://github.com/okta/odyssey/compare/v0.11.1...v0.11.2) (2022-04-07)

### Features

- add odyssey-babel-loader package ([baa6128](https://github.com/okta/odyssey/commit/baa6128d82c33e6eca5c12b02d23eb4ffcccc785))
- **odyssey-react:** add prefix and suffix text props to TextInput component ([da7b2d9](https://github.com/okta/odyssey/commit/da7b2d99e9a494600f4c1587f9763cb15cbc880b))

### Bug Fixes

- **odyssey-react:** consolidate common css ([d8b18b3](https://github.com/okta/odyssey/commit/d8b18b3ddf0cefb7d6c28a16fc03b0c942f56a17))
- **odyssey-react:** Link Icons now match text height ([6deee76](https://github.com/okta/odyssey/commit/6deee765b215893991c034beaac63dfe7159d7d1))
- **odyssey-react:** missing error border ([fbbfbc1](https://github.com/okta/odyssey/commit/fbbfbc146c00cc4bfe8d9cc6a945dd8ad49253da))
- **odyssey-react:** show invalid border ([fe3e025](https://github.com/okta/odyssey/commit/fe3e0251cf8b13d92d0a3a669f03098e542458ad))
- **odyssey-react:** TableSortButton padding now accounts for two Icons ([368d509](https://github.com/okta/odyssey/commit/368d50998c9afae168166f993be6c388348a4673))
- **odyssey-react:** update css so that the icon is sized correctly ([f6987fa](https://github.com/okta/odyssey/commit/f6987fa786f9822765485619583e2caaca384d81))
- **odyssey-react:** update input borders when value is invalid ([635ca4c](https://github.com/okta/odyssey/commit/635ca4c2cba182abe574ff525432f781c6b82ab8))
- **odyssey-react:** update Tab states to be more accessible ([fd0508f](https://github.com/okta/odyssey/commit/fd0508f44096172da4ad46623150bc3e79e56d63))

### [0.11.1](https://github.com/okta/odyssey/compare/v0.11.0...v0.11.1) (2022-03-24)

### Features

- **browserslist-config-odyssey:** expose development and test configs ([5deb33a](https://github.com/okta/odyssey/commit/5deb33aa0715b0cffad427ba364af350d675282e))

### Bug Fixes

- **odyssey-react:** improve keyboard focus behavior for Modal component ([c5d8481](https://github.com/okta/odyssey/commit/c5d84816242122a05038289d4ce828aed650e222))
- **odyssey-storybook:** controls for Button theme story ([7301868](https://github.com/okta/odyssey/commit/7301868c0d07990af37f74dd97b3bccdb48b7e6b))
- **odyssey-storybook:** improve Button doc stories ([2f7fdf0](https://github.com/okta/odyssey/commit/2f7fdf0dc3d7cd51a604d71d7920fc5155897ed4))
- **odyssey-storybook:** improve NativeSelect doc stories ([d2e4044](https://github.com/okta/odyssey/commit/d2e404412a90fe07ec78c947097643b408f0f5a1))

## [0.11.0](https://github.com/okta/odyssey/compare/v0.10.0...v0.11.0) (2022-03-17)

### ⚠ BREAKING CHANGES

- **odyssey-design-tokens:** Shadow tokens now utilize a scale palette, matching
  color, spacing, and type.
- **odyssey-react:** Link variant "primary" renamed "default"; "secondary"
  renamed "monochrome"
- **odyssey-react:** Toast "Caution" variant now utilizes the same style
  API; theme tokens unique to Caution have been removed. HeadingPadding is
  no longer themeable.
- **odyssey-react** Infobox theme variable IconLineHeight removed

### Features

- **odyssey-design-tokens:** add token for Caution Dark ([217dc74](https://github.com/okta/odyssey/commit/217dc743bfd6f431d8965ee9c6ddf94877d7ca23))
- **odyssey-ie-11-sandbox:** set `font-size` to Odyssey baseline ([e25176e](https://github.com/okta/odyssey/commit/e25176e1ade645b5279a6ba76ee9b62e5948a99e))
- **odyssey-react:** add :focus state to Link ([28cf97f](https://github.com/okta/odyssey/commit/28cf97f01cf9725b8279e82cff0e4df48781b6a2))
- **odyssey-react:** add NativeSelect component ([c2f0cd2](https://github.com/okta/odyssey/commit/c2f0cd2854e5b6b3f7fde83e69fb9ae64041b797))
- **odyssey-react:** make Toast IE11-friendly, update styles ([d4d98d6](https://github.com/okta/odyssey/commit/d4d98d6c2d214f67acd9276d8a893023ca855fdb))
- **odyssey-react:** restore native ui functions for TextInput, Search ([fff58c1](https://github.com/okta/odyssey/commit/fff58c12cc171c4f05886179d603622224fe013d))
- **odyssey-react:** update Banner styles and make Banner IE11-friendly ([f470462](https://github.com/okta/odyssey/commit/f47046243a59bd9961de0c7df37345320f546c06))
- **odyssey-react:** update Infobox style+component to match new UI ([40b77d3](https://github.com/okta/odyssey/commit/40b77d3668c510c08570b5118dc9203c9a825ca8))
- **odyssey-storybook:** add NativeSelect ([5ba420a](https://github.com/okta/odyssey/commit/5ba420abb9a9347408fccd1a7f42310014742c66))

### Bug Fixes

- **odyssey-react-theme:** build fully qualified module specifiers ([a6a0abf](https://github.com/okta/odyssey/commit/a6a0abf98834b2022b987392ec6f30ef1f89196e))
- **odyssey-react:** build fully qualified module specifiers ([60db4c6](https://github.com/okta/odyssey/commit/60db4c697dcec4f9eccae6a272e8c0bc82e0da03))
- **odyssey-react:** conditionally display aria-describedby attribute in TextInput component ([54a3863](https://github.com/okta/odyssey/commit/54a38632d6e40a28a754272c8c0d411b68c334a3))
- **odyssey-react:** conditionally display aria-describedby attribute to avoid a11y warnings ([fa83fd7](https://github.com/okta/odyssey/commit/fa83fd797e2cd650df0b3ba89cd67c1b108f0c43))
- **odyssey-react:** make Description List IE11-friendly ([0c1e040](https://github.com/okta/odyssey/commit/0c1e0406d429b008eb2c4265df9796bfc22c5f99))

### Code Refactoring

- **odyssey-design-tokens:** update Shadow names and styles ([78d0fc7](https://github.com/okta/odyssey/commit/78d0fc75a24cfda4239379bf27b39893b02cbe7d))
- **odyssey-react:** update Link variant names ([f65d9f2](https://github.com/okta/odyssey/commit/f65d9f23170036cec6d70763aadf6d7c2d0638d2))

## [0.10.0](https://github.com/okta/odyssey/compare/v0.9.3...v0.10.0) (2022-03-03)

### ⚠ BREAKING CHANGES

- **odyssey-react:** Heading now applies standard line-heights for each
  semantic and visual heading level. If custom line-heights are desired
  for these headings, they can now be themed. Alternately, Text may be
  used to generate custom font-size/line-height combinations.
- **odyssey-react:** removes "normal" and "heading" line height props in
  favor of "body" and "heading"s 1-6; (e.g. "heading3")
- **odyssey-design-tokens:** set space scale under "scale"
- **odyssey-design-tokens:** removes prior space tokens from dict
- **odyssey-react:** utilizes new type tokens
- **odyssey-design-tokens:** updates type tokens to match new scale
- **odyssey-react:** icons deleted and renamed
- **odyssey-icons:** icons deleted and renamed
- **odyssey-design-tokens:** migrates all focus tokens under Focus; renames outlines
  tokens
- **odyssey-design-tokens:** define explicit exports and module type
- **odyssey-react:** define explicit exports and module type
- **odyssey-react-theme:** define explicit exports and module type

### Features

- **browserslist-config-odyssey:** make package public ([d0341bf](https://github.com/okta/odyssey/commit/d0341bfba4d9f1c55c80d663763abfef38e8c636))
- **odyssey-design-tokens:** add new spacing scale ([faf6f19](https://github.com/okta/odyssey/commit/faf6f19ff1f6a46d925724507ae37c7960685bb3))
- **odyssey-design-tokens:** make Neutral Dark color available ([a718368](https://github.com/okta/odyssey/commit/a7183684e885016c20ace0d8b3d23a5ad20b48d3))
- **odyssey-design-tokens:** standardize focus styles for outline ([c6556a0](https://github.com/okta/odyssey/commit/c6556a0bf37011da8ab30082e748c22edf022283))
- **odyssey-design-tokens:** updates type tokens to match new scale ([b763705](https://github.com/okta/odyssey/commit/b76370513ad7ea74c215de0f732698bc33b52436))
- **odyssey-icons:** update icons with new designs ([c46a433](https://github.com/okta/odyssey/commit/c46a4338e85ae5d48339fe7c1c0b5902adacb6f1))
- **odyssey-react-theme:** useTheme hook ([fce5848](https://github.com/okta/odyssey/commit/fce584841b43c3c9dac796f64b240e9085cc7a42))
- **odyssey-react:** add SvgIcon to exported components ([bbe1ff3](https://github.com/okta/odyssey/commit/bbe1ff36344bbc184838c3e7e9a57a8ed3a820e2))
- **odyssey-react:** update focus styles to be a11y-friendly ([a9dc7c4](https://github.com/okta/odyssey/commit/a9dc7c41773fddb86ccb37f17f2e93bf6960cb0e))
- **odyssey-react:** update icons with new designs, update components with icons ([a5430b9](https://github.com/okta/odyssey/commit/a5430b9c9d6921f629884c1a99a081a37e161b7a))
- **odyssey-storybook:** force 14px font-size on preview html ([9eb4fdc](https://github.com/okta/odyssey/commit/9eb4fdc2b1cf2fabe379ce7154303bfae33328de))
- **odyssey-storybook:** update Icon and Link stories with new icons ([67d9d3f](https://github.com/okta/odyssey/commit/67d9d3f482d600d321cc0475bce3615690bdf483))
- **odyssey:** add package for IE 11 testing sandbox ([e30b754](https://github.com/okta/odyssey/commit/e30b754d610addb7746145e973b24427a181e5db))

### Code Refactoring

- **odyssey-design-tokens:** define explicit exports and module type ([fdb56c5](https://github.com/okta/odyssey/commit/fdb56c552b8f7e876969ccdcf583522a727c776b))
- **odyssey-design-tokens:** removes prior space tokens from dict ([f35b3f5](https://github.com/okta/odyssey/commit/f35b3f5878df7dd94864bfdb4f5143ae724cb244))
- **odyssey-design-tokens:** set space scale under "scale" ([5ddbe65](https://github.com/okta/odyssey/commit/5ddbe65ea5844365389aef98599444734c47bda3))
- **odyssey-react-theme:** define explicit exports and module type ([f71a20b](https://github.com/okta/odyssey/commit/f71a20b32182eb0befa58be2e5f996b41bb2e87f))
- **odyssey-react:** define explicit exports and module type ([6a194a5](https://github.com/okta/odyssey/commit/6a194a5fa035b8526b163735626d28e09c5df4ae))
- **odyssey-react:** remove lineheight props from Heading ([d0538d0](https://github.com/okta/odyssey/commit/d0538d0d8b8d21b16d4244241e64c0af5875f87d))
- **odyssey-react:** update Text props to reflect new line-heights ([f0ef803](https://github.com/okta/odyssey/commit/f0ef803f4e6415c1f23d9e3254e32f99fa482bf3))
- **odyssey-react:** utilizes new type tokens ([3650b7c](https://github.com/okta/odyssey/commit/3650b7c0df01dc0d66416193a31d9889888e0cd6))

### [0.9.3](https://github.com/okta/odyssey/compare/v0.9.2...v0.9.3) (2022-02-24)

### Features

- **odyssey-babel-plugin:** make package public ([072c628](https://github.com/okta/odyssey/commit/072c628bac9b88f3f5952914038302847c64a65a))
- **odyssey-babel-preset:** make package public ([082b214](https://github.com/okta/odyssey/commit/082b2147205718abd9d585bd4840af2ccd96c360))
- **odyssey-lifecycle:** add new package to reduce duplication for lifecycle scripts ([aff7760](https://github.com/okta/odyssey/commit/aff776066345b8942a7f94c2b1c47ccd8f6357b0))
- **odyssey-postcss-preset:** make package public ([e06adcc](https://github.com/okta/odyssey/commit/e06adcc0b8b93b4bfa7cd106a659901fc1f7c9a0))
- **odyssey-postcss-scss:** make package public ([a215fab](https://github.com/okta/odyssey/commit/a215fabb94439325c1bd073f127af50fb918bab7))
- **odyssey-postcss-theme:** make package public ([00a7555](https://github.com/okta/odyssey/commit/00a75557159d67639859e4d775c15bfe8d3e359d))

### [0.9.2](https://github.com/okta/odyssey/compare/v0.9.1...v0.9.2) (2022-02-17)

### Features

- **odyssey-react:** add resize prop to TextArea ([9e71ba0](https://github.com/okta/odyssey/commit/9e71ba0f42ad6bc43f886cccf4bead45e6ae1fd0))

### Bug Fixes

- improve class name hashing ([a22e295](https://github.com/okta/odyssey/commit/a22e295a254100c0fefdd48ac21d00caf2b36c2b))

### [0.9.1](https://github.com/okta/odyssey/compare/v0.9.0...v0.9.1) (2022-02-10)

### Features

- **odyssey-storybook:** add autogenerated theme tokens tables and component theme table ([705057b](https://github.com/okta/odyssey/commit/705057b340d12507658d3713163ec32d6580cc12))
- **odyssey-storybook:** add build to prepublishOnly ([0ebf5a6](https://github.com/okta/odyssey/commit/0ebf5a616105bed0869f0da07d4e3737eff72e2b))
- **odyssey-storybook:** add theme variable tables to all component doc pages ([b6a8a1f](https://github.com/okta/odyssey/commit/b6a8a1f62b8b19fbab185141e94f2e1441c1ac79))
- **odyssey-storybook:** move component location and update props based on feedback ([3edfdbe](https://github.com/okta/odyssey/commit/3edfdbe8c0857172ef41e3dfabeb587beca940b2))

### Bug Fixes

- **odyssey-react:** add relatively positioned containers to Checkbox and Radio ([1e48b51](https://github.com/okta/odyssey/commit/1e48b5180ce1ebfaadf2e72af4066881adf0ce70))
- **odyssey-react:** allow Infobox to have content without extra space for heading ([93a67dd](https://github.com/okta/odyssey/commit/93a67ddbcfe0fde395f137fa67d318dbda51ce92))
- **odyssey-storybook:** add Infobox stories with only heading and content ([3e3e401](https://github.com/okta/odyssey/commit/3e3e4018fb7a5fba66b854d0fdeec0ac8d58f309))

## [0.9.0](https://github.com/okta/odyssey/compare/v0.8.4...v0.9.0) (2022-02-02)

### ⚠ BREAKING CHANGES

- **odyssey-react:** rename TextInput "inputRef" prop to "ref"
- **odyssey-react:** rename TextArea "textareaRef" prop to "ref"
- **odyssey-react:** renames "title" props to "heading"
- **odyssey-react:** renames FieldGroup "title" prop to "legend"
- **odyssey-react:** renames Table "title" prop to "caption"
- **odyssey-react:** rename Tag component to TagList
- **odyssey-react:** rename Table prop "title" to "heading"
- **odyssey-react:** remove odyssey-deprecated-global.css stylesheet. Odyssey consumers should now use component composition.
- **odyssey-react:** remove data-testid="ods-toast-pen" from Toast
- **odyssey-react:** remove data-testid="ods-tabs" from Tabs
- **odyssey-react:** Text prop fontWeight "regular" renamed to "normal"
- **odyssey-react:** Text props color "heading" "danger-disabled" and "code" removed
- **odyssey-react:** Text prop fontSize "lede" removed
- **odyssey-react:** Text props textTransform "full-width" and "full-size-kana" removed
- **odyssey-react:** Text prop lineHeight "font" removed
- **odyssey-react:** Text prop overflowWrap "anywhere" removed
- **odyssey-react:** required form input components must now declare true prop for `required`
- **odyssey-react:** non-required form input components must now declare translated string prop for `optionalLabel`
- **odyssey-react:** rename Text props and values to match standard css, remove text interaction props
- **odyssey-react:** Text prop hoverBorderColor prop "interactive" renamed to "ui"

### Features

- expose hidden choices reference ([a64597a](https://github.com/okta/odyssey/commit/a64597a57f41bbbb1053d9e1a7254148d9318875))
- no invalid theme properties eslint rule ([847d506](https://github.com/okta/odyssey/commit/847d5061f18e1ad6372cb538b559e136535bca33))
- **odyssey-design-tokens:** add heading color token ([2e55f7b](https://github.com/okta/odyssey/commit/2e55f7bf3ba1e1512df2cbd0afd13f59bd61a6d2))
- **odyssey-design-tokens:** add new functional colors ([a7890f8](https://github.com/okta/odyssey/commit/a7890f8f69c5d3608254879bfb0c4853b1a0445e))
- **odyssey-design-tokens:** add space tokens ([e8ff2de](https://github.com/okta/odyssey/commit/e8ff2de7ed80e8ca6f51914e63873e006de721c3))
- **odyssey-design-tokens:** add tokens for sizing, addl colors ([6b8d9a0](https://github.com/okta/odyssey/commit/6b8d9a0978f002e208dad9ee2c85b4309aeb0b30))
- **odyssey-design-tokens:** add transition and line height tokens ([b8a1d9f](https://github.com/okta/odyssey/commit/b8a1d9f5f2ade6ea8c9e8a90759f70827b680946))
- **odyssey-react-theme:** add new react-theme package ([d2197f2](https://github.com/okta/odyssey/commit/d2197f20b820d31613482653cb2f83821560fd96))
- **odyssey-react:** add base styles and theme variables to TextInput ([3216e72](https://github.com/okta/odyssey/commit/3216e7286dd3c42ebe693267669915158f2b120c))
- **odyssey-react:** add Box as Button root ([c0971de](https://github.com/okta/odyssey/commit/c0971de468c15605efb1dde68c79ccb73a558c91))
- **odyssey-react:** add Box as root of Banner ([3321802](https://github.com/okta/odyssey/commit/33218020597000e28580e82d02062c9978fec911))
- **odyssey-react:** add Box as root of Checkbox ([ce14011](https://github.com/okta/odyssey/commit/ce14011fc1f3cef7b878d95fe91c486e5ded83e5))
- **odyssey-react:** add Box as root of FieldGroup ([e325f50](https://github.com/okta/odyssey/commit/e325f505f434d31512425fc345656d985a054999))
- **odyssey-react:** add Box as root of Link ([35d74f9](https://github.com/okta/odyssey/commit/35d74f9428bb13822622caec4fbec110da2c3ed1))
- **odyssey-react:** add Box in Heading ([564d674](https://github.com/okta/odyssey/commit/564d674d5ab4c04340ee89c8c8f9d1e3684f6194))
- **odyssey-react:** add Box to Tag ([ab87e11](https://github.com/okta/odyssey/commit/ab87e11b294f76285a8975f9964fabcecbdebabf))
- **odyssey-react:** add Box to Modal and sub-components ([0b8f85a](https://github.com/okta/odyssey/commit/0b8f85a0d2eb653054b3646c98bd9ac352869b82))
- **odyssey-react:** add Box to Select option and optiongroup ([a48a5d4](https://github.com/okta/odyssey/commit/a48a5d4da32d1db539c3e0465c9df2c28acf6941))
- **odyssey-react:** add Box to Table ([f7aed53](https://github.com/okta/odyssey/commit/f7aed53048dc2964dfc99bc8319af04b690dd0d9))
- **odyssey-react:** add Box to Tabs components ([d4bfae9](https://github.com/okta/odyssey/commit/d4bfae9c94c4906d4b67f085cb808939f9014126))
- **odyssey-react:** add Box to Toast ([581a8eb](https://github.com/okta/odyssey/commit/581a8ebb29c62ddefaeb3767d7d7d77f7beedd92))
- **odyssey-react:** add Box to Tooltip ([f157469](https://github.com/okta/odyssey/commit/f157469f76c03f94bb28a84f5d8bd4be56aee196))
- **odyssey-react:** add Box wrapper to RadioButton ([31938c6](https://github.com/okta/odyssey/commit/31938c6379e47891be62363cd43a2d2d1dee383d))
- **odyssey-react:** add full Box component implementation ([35c47af](https://github.com/okta/odyssey/commit/35c47af5e7589a85e73399952856f64570ef3e11))
- **odyssey-react:** add inherit to Box text prop values ([4ba9794](https://github.com/okta/odyssey/commit/4ba979443d387a68a27d98c4455d82c09afd41a3))
- **odyssey-react:** add reset styles to box, expose as prop ([ab539a8](https://github.com/okta/odyssey/commit/ab539a8f0bc1c9d82f60fbff32e8f9b7d794551f))
- **odyssey-react:** add support for className prop in Box ([117e0bb](https://github.com/okta/odyssey/commit/117e0bb32d9dde87fe22264006385c4c112f65b9))
- **odyssey-react:** add text classes to Box withStyles ([264218f](https://github.com/okta/odyssey/commit/264218fe95fa2800147a17622934576850d208bb))
- **odyssey-react:** add Text component to Button to remove dependence on global styles ([16e7b3e](https://github.com/okta/odyssey/commit/16e7b3e5fd0008b3577ef9837b29b52131913b49))
- **odyssey-react:** add text styles to Box root ([a653b3d](https://github.com/okta/odyssey/commit/a653b3de2445c3a8ea5267d982558444e4179579))
- **odyssey-react:** add theme variables to List ([2364006](https://github.com/okta/odyssey/commit/23640063aa9290d82234d7bf58fd9d4767259282))
- **odyssey-react:** add theme variables to RadioButton. Consistency pass for variable naming ([be14acc](https://github.com/okta/odyssey/commit/be14acc88bc4f794bedbc643d52844e5377386ee))
- **odyssey-react:** add themeing variables to Checkbox ([fbf79e5](https://github.com/okta/odyssey/commit/fbf79e5e158efb88b4c62b4776459caf147f8952))
- **odyssey-react:** add themeing variables to Toast ([752d1ea](https://github.com/okta/odyssey/commit/752d1ea25dc0d3c8fa4b1e13ab26736546268ea8))
- **odyssey-react:** add ThemeProvider ([41a5516](https://github.com/okta/odyssey/commit/41a5516e19dcd06cb004b3c0ba6a09845a717551))
- **odyssey-react:** add theming to CircularLoadIndicator ([d58604f](https://github.com/okta/odyssey/commit/d58604f81f3a5d4c571ed0c815120d6325e16306))
- **odyssey-react:** add theming to Table ([e059ac3](https://github.com/okta/odyssey/commit/e059ac30dc816dd808a4ea4fa7a3d2cd7a44a0b4))
- **odyssey-react:** add theming to Tooltip ([2ec9e86](https://github.com/okta/odyssey/commit/2ec9e8636c30218e8d0c6ce90a7ffe38dccb5c1d))
- **odyssey-react:** add WithTheme HOC ([325155e](https://github.com/okta/odyssey/commit/325155ef9c1af0e2de1f809d88381a8c87b48f45))
- **odyssey-react:** add withTheme to Infobox ([015256d](https://github.com/okta/odyssey/commit/015256d218867ba8cff20b9f22ca6cad4c7bdc8e))
- **odyssey-react:** additional theme vars in Checkbox ([27cafca](https://github.com/okta/odyssey/commit/27cafcaf9bddd4d4af64cba7aca6db9715bcf86d))
- **odyssey-react:** additional theme vars in Checkbox ([54e3f38](https://github.com/okta/odyssey/commit/54e3f38faeda856278e37139632b398a98e06343))
- **odyssey-react:** align theme variables between components ([97ee069](https://github.com/okta/odyssey/commit/97ee069cd6d0780ad01a1f75ce79aaaed1d50865))
- **odyssey-react:** align types related to Box ([0c4d4d9](https://github.com/okta/odyssey/commit/0c4d4d97617c9d8d0a5ac1a5a54d3518461f39e4))
- **odyssey-react:** allow Button to control font-family ([8eb6d05](https://github.com/okta/odyssey/commit/8eb6d057a55ae67d6cebc8ac7ab21539b8d52ad5))
- **odyssey-react:** allow default text properties to be overriden in Box ([da68956](https://github.com/okta/odyssey/commit/da68956c9613a5c4610d5b9082f54d7f300580c3))
- **odyssey-react:** allow font-style to be set by Link with Box ([0cfe6d0](https://github.com/okta/odyssey/commit/0cfe6d0068e17434b8b483a73d97253e8d95e9cb))
- **odyssey-react:** cleanup Box api docs and css rules ([014b867](https://github.com/okta/odyssey/commit/014b8672da898985f8f31bfc04fe2343c2ea8a15))
- **odyssey-react:** consistent margin and padding theme varible names in Checkbox ([899789f](https://github.com/okta/odyssey/commit/899789fbbeeabecdc129c8e4c353d6250eca4e02))
- **odyssey-react:** convert Status to tokens ([be5b1f2](https://github.com/okta/odyssey/commit/be5b1f20a95f96ae1b343c029146e4032ff0c4cf))
- **odyssey-react:** correct order of stylesheets withStyles in Box ([4a627e7](https://github.com/okta/odyssey/commit/4a627e71d07df9bd8b3aea56bcbece04d02ae249))
- **odyssey-react:** enable theming for Link ([81a7b1b](https://github.com/okta/odyssey/commit/81a7b1b4271f151f2469f9eb7fae0e228c2edb70))
- **odyssey-react:** eternalize string case conversion utils, remove duplicate root Text styles ([75178c1](https://github.com/okta/odyssey/commit/75178c199bc42f2fb4c8ab00085c971dcdc0a35b))
- **odyssey-react:** exclude lineHeight from Table Box wrapper ([e2588a1](https://github.com/okta/odyssey/commit/e2588a1e2f85ec4c2a9612a707b3530ec64bfb9f))
- **odyssey-react:** fix TS error in Box story ([a86e98f](https://github.com/okta/odyssey/commit/a86e98fea656a6c7d0cdeeea45aee0e5b8c8c3d0))
- **odyssey-react:** heading withTheme ([d8cbae5](https://github.com/okta/odyssey/commit/d8cbae50a3d1f82ee998ab072a0916272b9fa4ad))
- **odyssey-react:** initial theme setup for TextInput ([1e0ac34](https://github.com/okta/odyssey/commit/1e0ac3441f38f9eaf724ea7cdb3e8f6340ba7b3c))
- **odyssey-react:** omit fontSize from Heading's Box root ([916011f](https://github.com/okta/odyssey/commit/916011fd270319951c60efc04097fe4723bb2164))
- **odyssey-react:** omit lineHeight from Heading's Box root ([7f16d75](https://github.com/okta/odyssey/commit/7f16d7523354c78829da05d3244e9cbbea02b9a1))
- **odyssey-react:** only style unclassed HTML 5 elements under box ([759681a](https://github.com/okta/odyssey/commit/759681a1eba836a8de2160c07e6b9d2724408ecd))
- **odyssey-react:** refactor CircularLoadIndicator to use Box ([d0d4666](https://github.com/okta/odyssey/commit/d0d46666a3ed7ac02d2fcbad91ab1e358ace1f9d))
- **odyssey-react:** refactor Infobox to use Box ([1508d2e](https://github.com/okta/odyssey/commit/1508d2e17fca6fc684e5c5b7a5537e53bbc48988))
- **odyssey-react:** remove defaults for Box margin and padding ([df07d90](https://github.com/okta/odyssey/commit/df07d9025a28b8d770a5d615ace1ffe3662c8b02))
- **odyssey-react:** remove lineheight from TableSortButton Box wrapper ([8262093](https://github.com/okta/odyssey/commit/8262093e1307ef7772753d443e20ecbbb2d376a6))
- **odyssey-react:** remove Text styles form Box ([505c7a4](https://github.com/okta/odyssey/commit/505c7a44cc83763292258a9ad03cd89092b11885))
- **odyssey-react:** remove unused style declaration and add missing variables to TextInput ([2d72b10](https://github.com/okta/odyssey/commit/2d72b10839741514f2244747711882d3348bf067))
- **odyssey-react:** remove use of ReactDOMServer in Select ([6f484a4](https://github.com/okta/odyssey/commit/6f484a4bbcdbf658467cd38755711b6de7d973f6))
- **odyssey-react:** rename theme properties in List ([e9bb90c](https://github.com/okta/odyssey/commit/e9bb90c97ae77c76ba6cb90557392ce4b686097b))
- **odyssey-react:** set overrides for Tooltip font styles ([575112c](https://github.com/okta/odyssey/commit/575112c5ba5f5737a9693ed344d1b03d1de5dcfe))
- **odyssey-react:** spread omitted rest props for TextInput ([e86aaaf](https://github.com/okta/odyssey/commit/e86aaaf46cbe3e97e7856aabc60fe4ae24a8c94b))
- **odyssey-react:** spread omitted rest props through for Modal ([aeed8f0](https://github.com/okta/odyssey/commit/aeed8f0d8c33f28cc652b023a8b8798df6678b9a))
- **odyssey-react:** Text component refactor in Banner ([#1160](https://github.com/okta/odyssey/issues/1160)) ([8795f01](https://github.com/okta/odyssey/commit/8795f0172e34fd1ebdf86f3f854ef8539a7ada70))
- **odyssey-react:** trim Box css reset ([7daac55](https://github.com/okta/odyssey/commit/7daac55a1ada44c8897d510c073b2cd91cd53d6c))
- **odyssey-react:** unset default text properties in Box using false value for props ([d0ba167](https://github.com/okta/odyssey/commit/d0ba167b94f7b64468c617400f89bf6b98181c0f))
- **odyssey-react:** update Box docs to match implementation ([fd09115](https://github.com/okta/odyssey/commit/fd091150da7a687043f5bcfd3e436e48fa7e1f6e))
- **odyssey-react:** update Button with Text to overcome regressions ([235863b](https://github.com/okta/odyssey/commit/235863b3dcfc5111fdda147e5cb3070bad3f830e))
- **odyssey-react:** update indicator size in TextInput ([254398d](https://github.com/okta/odyssey/commit/254398d53255a6db26ce985247ace77de494bcea))
- **odyssey-react:** update max width variable ([f4d039b](https://github.com/okta/odyssey/commit/f4d039bc0c66ae69ef2ea7fda65061f6ad16162f))
- **odyssey-react:** update overflow story for Box ([6fc2261](https://github.com/okta/odyssey/commit/6fc226183ccef7a2b3916c59ab092d5bdcddf9a9))
- **odyssey-react:** update spacing css for RadioButton ([4b7834d](https://github.com/okta/odyssey/commit/4b7834d21c4bd6592e72fb9a86ac6d871d6353e4))
- **odyssey-react:** update Text api to simplify and align with standard css ([54b2538](https://github.com/okta/odyssey/commit/54b2538d03befd775c363df994404a44773b0051))
- **odyssey-react:** update text import ([d48393a](https://github.com/okta/odyssey/commit/d48393a0d23f7b8b4f073be138f32a8bcbf3b160))
- **odyssey-react:** update to correct FontSize theme variable name in Checkbox ([a09cb4c](https://github.com/okta/odyssey/commit/a09cb4c0df4c31b2d4d3770de22ff1f093d0c012))
- **odyssey-react:** update variable naming ([bbea0f5](https://github.com/okta/odyssey/commit/bbea0f5776337944ae7a5abdedcc566ab72279f2))
- **odyssey-react:** updated Box to use polymorphic `as` prop ([32a3cf2](https://github.com/okta/odyssey/commit/32a3cf262f38ecc933828d7d4b7bc1899fd1a73e))
- **odyssey-react:** use root class name from styles object in RadioButton ([de032a0](https://github.com/okta/odyssey/commit/de032a0d3ec30821b29c3d11957fa82cdd2b40d4))
- **odyssey-react:** use Text component in Field ([c0b5735](https://github.com/okta/odyssey/commit/c0b57353c8b8f1372ab1060e71cc15cb97fa516b))
- **odyssey-react:** utilize Space tokens in Status ([e8f052e](https://github.com/okta/odyssey/commit/e8f052e52e0afe85a92438082556af944e9074dc))
- **odyssey-react:** withTheme for Banner ([e56d09e](https://github.com/okta/odyssey/commit/e56d09ef3dd14e501e90df7e778819fb63b3430e))
- **odyssey-react:** withTheme for Box ([6916b7a](https://github.com/okta/odyssey/commit/6916b7abb73ef3e3501ba30e649168c2ac24eb35))
- **odyssey-react:** withTheme for Button ([fe466a7](https://github.com/okta/odyssey/commit/fe466a7099c201704de1452052e02e61f65dadf0))
- **odyssey-react:** withTheme for Field ([a6b9cfa](https://github.com/okta/odyssey/commit/a6b9cfa32bcc4ae6ea4925fc44d454a79b9de3a8))
- **odyssey-react:** withTheme for Form ([fa77ce3](https://github.com/okta/odyssey/commit/fa77ce3b74f01d690f67e47f11382a26cb014dbc))
- **odyssey-react:** withTheme for Modal ([75ad6f2](https://github.com/okta/odyssey/commit/75ad6f258c757ea6ea62a12c3ec658f04d68f505))
- **odyssey-react:** withTheme for ScreenReaderText ([b21e4f3](https://github.com/okta/odyssey/commit/b21e4f3cdbbd803dd919605eb196862c79ce321d))
- **odyssey-react:** withTheme for Select ([95008bf](https://github.com/okta/odyssey/commit/95008bf45569a1e515ab6dfc3f6c365e957ea332))
- **odyssey-react:** withTheme for SvgIcon ([a1d66d3](https://github.com/okta/odyssey/commit/a1d66d3231f6b9412d675cc28dd0b74cce69b790))
- **odyssey-react:** withTheme for Tabs ([b037e68](https://github.com/okta/odyssey/commit/b037e687b106c360e409fa2358b4b6d08ba6fc15))
- **odyssey-react:** withTheme for tag ([970ccdd](https://github.com/okta/odyssey/commit/970ccddcd83275c8aeef4dd501304fa7bb8ee66b))
- **odyssey-react:** withTheme for Text ([83ddd3f](https://github.com/okta/odyssey/commit/83ddd3f534156e545d8e37725d88c0e778361d2f))
- **odyssey-react:** withTheme for TextArea ([1a52082](https://github.com/okta/odyssey/commit/1a52082f5498b8a7de43b30207037956ed7d0a16))
- **odyssey-storybook:** add stories to document Box ([eb4bf3d](https://github.com/okta/odyssey/commit/eb4bf3d8ce57ff2755bcc0499ef2e115a6eb96fe))
- **odyssey-storybook:** update stories to use new Text api ([a269860](https://github.com/okta/odyssey/commit/a2698608b2857d402fbbea2194bc64e63ad87f80))
- support async select options ([0bc1986](https://github.com/okta/odyssey/commit/0bc1986e01d6f843cd589c56d4cdda27b629750f))

### Bug Fixes

- controlled select case by using to ref.current ([b61b2bd](https://github.com/okta/odyssey/commit/b61b2bd0c448a3b01fc85a7c6233a9b69a4409a4))
- lint ([617b736](https://github.com/okta/odyssey/commit/617b736038b508b8747c78099cca2b7202cc0846))
- **odyssey-design-tokens:** fix em to rem ([4774ae5](https://github.com/okta/odyssey/commit/4774ae58616d90d6db3715aeb3c49eb351efe1cf))
- **odyssey-react:** disabled text color for Select ([38445f2](https://github.com/okta/odyssey/commit/38445f214c9218f88aa2d9c3315e9272b33b884a))
- **odyssey-react:** fix failing Field related tests ([0fd1fe0](https://github.com/okta/odyssey/commit/0fd1fe0230bc48ab89f3955f865d988c52c3aabd))
- **odyssey-react:** fix Search Icon layer height ([b597d73](https://github.com/okta/odyssey/commit/b597d739cc95792476043eb2a96cefcb34de8537))
- **odyssey-react:** fix types path ([674ba20](https://github.com/okta/odyssey/commit/674ba2011ea81b7a8e15d1125b0a35fdca536c29))
- **odyssey-react:** fixes visual blemishes in Select styling ([d52d054](https://github.com/okta/odyssey/commit/d52d05479d1b592f372f233c9da50b0c9ae20527))
- **odyssey-react:** improve List children type annotation ([1676b58](https://github.com/okta/odyssey/commit/1676b58ca7f0f1f680eb78bf72f3acd612ff6c39))
- **odyssey-react:** input height for multiple Select ([5cf6a79](https://github.com/okta/odyssey/commit/5cf6a79d27324369fb6c87608eb6e7a617424681))
- **odyssey-react:** remove inherited color from props for StatusProps ([704b226](https://github.com/okta/odyssey/commit/704b22652d8cb3182677d8eacb554b1606d0f512))
- **odyssey-react:** remove stray console log ([48cde40](https://github.com/okta/odyssey/commit/48cde40b3e60ba76d65e0c80d88ec1e01b09a2ea))
- **odyssey-react:** required prop default to true ([0ad6b7a](https://github.com/okta/odyssey/commit/0ad6b7aaa4c95b82b8108976394e77b830d52e69))
- **odyssey-storybook:** add Field.docgen to fix props table ([f2672bc](https://github.com/okta/odyssey/commit/f2672bc85926a6cdf1ac01730cb7de4b94fd2f70))
- **odyssey-storybook:** updated deprecated prop in box ([5658844](https://github.com/okta/odyssey/commit/5658844100d0f427ff4ff7685ccc63a2e4211a97))
- remove added dep / prop ([a349727](https://github.com/okta/odyssey/commit/a3497270d0369fa3bd0b1d8571fef698d28c27c4))
- type issue need cast to force union start type when using callback ([2f8f482](https://github.com/okta/odyssey/commit/2f8f482bb42737dca5f32e97384fe2c83f6f7cbb))
- updates per review feedback ([10cf21e](https://github.com/okta/odyssey/commit/10cf21ef22c13e3affb1cec57ba3bb8e8b218256))

### Code Refactoring

- **odyssey-design-tokens:** renames "title" tokens to "heading" ([fd650fd](https://github.com/okta/odyssey/commit/fd650fdd4c5d57ebdba83445877db833076c7098))
- **odyssey-react:** remove data-testid="ods-tabs" from Tabs ([641a332](https://github.com/okta/odyssey/commit/641a332580aa74d7e66c313094cdb677b1ab9550))
- **odyssey-react:** remove data-testid="ods-toast-pen" from Toast ([8689746](https://github.com/okta/odyssey/commit/868974665efaa0f0218ff96f70d800a2b5364854))
- **odyssey-react:** remove global typography styles ([01f0b0e](https://github.com/okta/odyssey/commit/01f0b0e31d704516b48b634c343b4cf132f9275a))
- **odyssey-react:** rename Table prop "title" to "heading" ([1aa9bd1](https://github.com/okta/odyssey/commit/1aa9bd19629aecd0a9c4a632b700a35da5935086))
- **odyssey-react:** rename Tag to TagList ([6bdbfa6](https://github.com/okta/odyssey/commit/6bdbfa66b93dc83d34913aea9e526446edb4938b))
- **odyssey-react:** rename TextArea textareaRef prop to ref, forward spread rest props ([354bd84](https://github.com/okta/odyssey/commit/354bd840005618856c2b1573031595539ad414e0))
- **odyssey-react:** rename TextInput inputRef prop to ref ([a795c66](https://github.com/okta/odyssey/commit/a795c66e9a52429e77a397fe2ff68c93b246e2d4))
- **odyssey-react:** renames "title" props to "heading" ([0be3fb7](https://github.com/okta/odyssey/commit/0be3fb7779e1e74c1c5015ca041d136d5d673d7e))
- **odyssey-react:** renames FieldGroup "title" prop to "legend" ([44dc958](https://github.com/okta/odyssey/commit/44dc958ba8c432aa5623e705736c9a6945faea8a))
- **odyssey-react:** renames Table "heading" and "caption" props ([a515cee](https://github.com/okta/odyssey/commit/a515cee7d8a0e8b7c4d7de6acd61263be697bd24))
- **odyssey:** renames "title" variables to "heading" ([622d4ec](https://github.com/okta/odyssey/commit/622d4ec8c3f17f524ae44635c141ead54093d4dc))

### [0.8.4](https://github.com/okta/odyssey/compare/v0.8.3...v0.8.4) (2021-11-18)

### Features

- **odyssey-react:** expose hidden choices reference ([a64597a](https://github.com/okta/odyssey/commit/a64597a57f41bbbb1053d9e1a7254148d9318875))

## [0.8.3](https://github.com/okta/odyssey/compare/v0.8.2...v0.8.3) (2021-11-10)

### Bug Fixes

- **odyssey-commitlint:** use angular lint preset ([71ad365](https://github.com/okta/odyssey/commit/71ad3650df7ab6c0f6874ff91470dc36485b89cf))

### Features

- **odyssey-storybook:** add Page Background inverse color option to storybook ([#1162](https://github.com/okta/odyssey/issues/1162)) ([b5cd642](https://github.com/okta/odyssey/commit/b5cd642386004ba8e3f3b5c0ae1abb38a0f782e8))
- **odyssey-tokens:** adds odyssey-tokens package ([#1124](https://github.com/okta/odyssey/issues/1124)) ([a7ecd65](https://github.com/okta/odyssey/commit/a7ecd6519464ebbf9ccd84a15cdc21c138adc969))
