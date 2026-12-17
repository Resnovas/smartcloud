## 2.2.0 (2026-12-17)

### Features

- **disclosure:** accept any person as accountable human and add requireReview ([#786](https://github.com/Resnovas/smartcloud/pull/786))

### Thank you

- Developers @ResnovasLtd

## 2.1.2 (2026-12-15)

### Performance

- **check:** share reads and preserve aggregate coverage ([#764](https://github.com/Resnovas/smartcloud/pull/764))

### Documentation

- **conventions:** document the house closing-reference rule ([#763](https://github.com/Resnovas/smartcloud/pull/763))

### Thank you

- Codex GPT-6.2 Sol
- Jonathan S @TGTGamer

## 2.0.2 (2026-11-19)

This was a version bump only, there were no code changes.

## 2.0.1 (2026-11-18)

### Bug fixes

- **integrations.github:** send the auto-merge method as mergeMethod ([#739](https://github.com/Resnovas/smartcloud/pull/739))

### Documentation

- **ai-docs:** regenerate LLMS.md after the house sync ([#738](https://github.com/Resnovas/smartcloud/pull/738))

### Thank you

- Jonathan S @TGTGamer

# 2.0.0 (2026-10-11)

### Features

- token split, auto-merge, release preview, setup guides and pattern safety ([#714](https://github.com/Resnovas/smartcloud/pull/714))
- **action:** run every feature as the v2 GitHub Action ([#607](https://github.com/Resnovas/smartcloud/pull/607))
- **backport:** open cherry-pick pull requests to release branches by label ([#693](https://github.com/Resnovas/smartcloud/pull/693))
- **branches:** a branch naming policy for pull requests ([#689](https://github.com/Resnovas/smartcloud/pull/689))
- **cli:** add the smartcloud command with validate and migrate ([#598](https://github.com/Resnovas/smartcloud/pull/598))
- **cli:** dry-run, plan settings and sync on a shared runtime ([#612](https://github.com/Resnovas/smartcloud/pull/612))
- **cli:** smartcloud doctor ([14c7e3ee](https://github.com/Resnovas/smartcloud/commit/14c7e3ee))
- **codeowners:** validate CODEOWNERS and generate it from config ([#690](https://github.com/Resnovas/smartcloud/pull/690))
- **commands:** answer slash commands in comments ([999141fd](https://github.com/Resnovas/smartcloud/commit/999141fd))
- **commits:** check sign-off and AI attribution on every commit ([#600](https://github.com/Resnovas/smartcloud/pull/600))
- **commits:** assistedBy toggle, unassisted AI level and the synced house tools ([#719](https://github.com/Resnovas/smartcloud/pull/719))
- **conditions:** add the condition language and a pure evaluator ([#592](https://github.com/Resnovas/smartcloud/pull/592))
- **conditions:** hasConflict for pull requests with merge conflicts ([#637](https://github.com/Resnovas/smartcloud/pull/637))
- **conditions:** isApproved can count approvals while reviews are pending ([#642](https://github.com/Resnovas/smartcloud/pull/642))
- **conditions:** checksPass and checkStatus for named CI checks ([#646](https://github.com/Resnovas/smartcloud/pull/646))
- **conditions:** baseBranchMatches for the pull request's target branch ([#658](https://github.com/Resnovas/smartcloud/pull/658))
- **conditions:** authorAssociation for newcomers, collaborators and bots ([#677](https://github.com/Resnovas/smartcloud/pull/677))
- **conditions:** hasAssignee, assigneeMatches and reviewerMatches ([#678](https://github.com/Resnovas/smartcloud/pull/678))
- **conditions:** hasMilestone and milestoneMatches ([#680](https://github.com/Resnovas/smartcloud/pull/680))
- **conditions:** linksIssue for pull requests tied to an issue ([#681](https://github.com/Resnovas/smartcloud/pull/681))
- **conditions:** codeownersTouched for changes to a team's files ([#682](https://github.com/Resnovas/smartcloud/pull/682))
- **conditions:** commitsVerified for signed commits ([#683](https://github.com/Resnovas/smartcloud/pull/683))
- **conditions:** lockfileChanged, fileCount and binaryFilesAdded ([#684](https://github.com/Resnovas/smartcloud/pull/684))
- **conditions:** commentMatches and reactionCount ([#685](https://github.com/Resnovas/smartcloud/pull/685))
- **conditions:** createdBefore and timeWindow for dates and times ([#686](https://github.com/Resnovas/smartcloud/pull/686))
- **conditions:** dependencyUpdateType for Dependabot and Renovate updates ([#687](https://github.com/Resnovas/smartcloud/pull/687))
- **config:** add the v2 config schema, extends with locked presets and v1 migration ([#594](https://github.com/Resnovas/smartcloud/pull/594))
- **conventions:** enforce title conventions on pull requests and issues ([#599](https://github.com/Resnovas/smartcloud/pull/599))
- **disclosure:** require the AI disclosure in pull request descriptions ([#601](https://github.com/Resnovas/smartcloud/pull/601))
- **engine:** normalise GitHub events and run features in isolation ([#596](https://github.com/Resnovas/smartcloud/pull/596))
- **freeze:** merge freeze windows ([#688](https://github.com/Resnovas/smartcloud/pull/688))
- **integrations.github:** add the GitHub service with live, dry-run and in-memory layers ([#595](https://github.com/Resnovas/smartcloud/pull/595))
- **labels:** sync repository labels and apply labelling rules ([#603](https://github.com/Resnovas/smartcloud/pull/603))
- **labels:** built-in XS to XL size labels ([#638](https://github.com/Resnovas/smartcloud/pull/638))
- **lock:** lock threads once they have been closed for N days ([#692](https://github.com/Resnovas/smartcloud/pull/692))
- **mcp:** add the smartcloud MCP server ([#613](https://github.com/Resnovas/smartcloud/pull/613))
- **notifications:** send policy failures and stale items to Slack, Discord and Linear ([26232a70](https://github.com/Resnovas/smartcloud/commit/26232a70))
- **release:** write workspace and app changelogs, and bring them to main ([#659](https://github.com/Resnovas/smartcloud/pull/659))
- **reporting:** publish runs as check runs, a summary, annotations and one comment ([#597](https://github.com/Resnovas/smartcloud/pull/597))
- **reporting:** show config left out of a restricted run in the check runs ([#660](https://github.com/Resnovas/smartcloud/pull/660))
- **required:** one aggregate "all required" check ([#645](https://github.com/Resnovas/smartcloud/pull/645))
- **required:** fail closed on missing expected checks and a missing check run ([#668](https://github.com/Resnovas/smartcloud/pull/668))
- **reviews:** add the review gate, approval requests and automatic approve ([#602](https://github.com/Resnovas/smartcloud/pull/602))
- **reviews:** add reviewer assignment strategies ([#691](https://github.com/Resnovas/smartcloud/pull/691))
- **settings:** apply repository settings, security and the branch ruleset ([#605](https://github.com/Resnovas/smartcloud/pull/605))
- **settings:** Actions, access, webhooks, Pages and variables as code ([#644](https://github.com/Resnovas/smartcloud/pull/644))
- **settings:** stronger default-branch ruleset ([#635](https://github.com/Resnovas/smartcloud/pull/635))
- **stale:** mark stale and abandoned issues and pull requests on schedule ([#604](https://github.com/Resnovas/smartcloud/pull/604))
- **sync:** keep synced files in step with their templates ([#606](https://github.com/Resnovas/smartcloud/pull/606))
- **sync:** managed blocks in JSON config files ([#628](https://github.com/Resnovas/smartcloud/pull/628))
- **sync:** a placeholder may carry a default, written {{KEY:-default}} ([eb11eee9](https://github.com/Resnovas/smartcloud/commit/eb11eee9))
- **sync:** read the template source from one archive per run ([#718](https://github.com/Resnovas/smartcloud/pull/718))
- **telemetry:** report runs to PostHog and put every feature behind a flag ([#621](https://github.com/Resnovas/smartcloud/pull/621))
- **telemetry:** trace, log and measure every feature and GitHub call ([#622](https://github.com/Resnovas/smartcloud/pull/622))
- **telemetry:** track every failure with source maps, and add product analytics ([#626](https://github.com/Resnovas/smartcloud/pull/626))

### Bug fixes

- **access:** least-privilege fallback on fork, Dependabot and external runs ([#639](https://github.com/Resnovas/smartcloud/pull/639))
- **config:** only drop sections a skipped preset could have completed ([#651](https://github.com/Resnovas/smartcloud/pull/651))
- **config:** drop unknown keys and invalid values with a warning instead of failing the run ([#664](https://github.com/Resnovas/smartcloud/pull/664))
- **release:** read the POSTHOG_CLI_API_KEY organization secret ([#636](https://github.com/Resnovas/smartcloud/pull/636))
- **required:** stale and overlapping runs, checks token and check ownership ([#653](https://github.com/Resnovas/smartcloud/pull/653))
- **security:** trust marker comments only from bots and trusted accounts ([#615](https://github.com/Resnovas/smartcloud/pull/615))
- **security:** let only the default branch and release tags deploy to protected environments ([#616](https://github.com/Resnovas/smartcloud/pull/616))
- **settings:** never write a setting the repository already has ([#666](https://github.com/Resnovas/smartcloud/pull/666))

### Performance

- **github:** reuse unchanged responses and report the API calls a run makes ([23e027c9](https://github.com/Resnovas/smartcloud/commit/23e027c9))
- **integrations.github:** batch and cache GitHub reads with Effect requests ([#618](https://github.com/Resnovas/smartcloud/pull/618))
- **sync:** check only the synced files a pull request changes ([#699](https://github.com/Resnovas/smartcloud/pull/699))

### Documentation

- Mintlify docs, a generated configuration reference, and the Docusaurus site retired ([#610](https://github.com/Resnovas/smartcloud/pull/610))
- exhaustive ELI5 guides for every feature, option, preset and workflow ([09e4322a](https://github.com/Resnovas/smartcloud/commit/09e4322a))
- **ai-docs:** generate LLMS.md for agents from ai-docs, and check it in CI ([f496870e](https://github.com/Resnovas/smartcloud/commit/f496870e))
- **governance:** approval policy for approval agents ([e7b203b1](https://github.com/Resnovas/smartcloud/commit/e7b203b1))

### Thank you

- Jonathan S @TGTGamer
- Jonathan Stevens @TGTGamer

# v1 history

The entries below are smartcloud's v1 history, kept as they were. Nx release adds each v2 release above this heading,
with the same notes as its GitHub release; see docs/releasing.mdx.

# 0.0.0-alpha.10 (2021-08-06)

### Bug Fixes

- **@videndum/label-mastermind,@videndum/release-mastermind:** fixes an issue with the label names updating ([#196](https://github.com/videndum/release-mastermind/issues/196)) ([62bd810](https://github.com/videndum/release-mastermind/commit/62bd810bb591d423b8688fa23124b9c7966e8605))
- **label-mastermind,@videndum/release-mastermind:** label capitalisation adjustments ([ab59810](https://github.com/videndum/release-mastermind/commit/ab59810df38ec80f6989ebaab5a5d64c442b0af1))
- **label:** attempt to fix labeler issues ([cdf67ac](https://github.com/videndum/release-mastermind/commit/cdf67acd9d2c431560bb285f619e026fa5a4e034)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix label-mastermind bug ([#188](https://github.com/videndum/release-mastermind/issues/188)) ([83e25c7](https://github.com/videndum/release-mastermind/commit/83e25c7d706941eb2cce656af148da12e59293da)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix project labelling ([#56](https://github.com/videndum/release-mastermind/issues/56)) ([0815bb4](https://github.com/videndum/release-mastermind/commit/0815bb49352e88c7cda2731e3db7798e808ae102))
- **label:** onColumn ([f3e3fed](https://github.com/videndum/release-mastermind/commit/f3e3fed9b960c2f978189344bdaf7710b65eb956))
- **label:** onColumn ([#55](https://github.com/videndum/release-mastermind/issues/55)) ([767702d](https://github.com/videndum/release-mastermind/commit/767702d6aba1fabf86240970f6ffef33ca1eedb1))
- **release:** config errors causing failure ([#12](https://github.com/videndum/release-mastermind/issues/12)) ([7a7ad52](https://github.com/videndum/release-mastermind/commit/7a7ad5255dfd2ac0345f50e13393a9407f1fdbb6))
- **release:** external project ([#60](https://github.com/videndum/release-mastermind/issues/60)) ([63c1d7e](https://github.com/videndum/release-mastermind/commit/63c1d7ea27ec7be49ff2f8aaebc6737f6c2f7966)), closes [#59](https://github.com/videndum/release-mastermind/issues/59)
- **release:** issues not found ([#36](https://github.com/videndum/release-mastermind/issues/36)) ([1b3fd6b](https://github.com/videndum/release-mastermind/commit/1b3fd6bb8e8e0ef3f22da1ca917c46ab36576a48))
- **release:** issues not found ([#38](https://github.com/videndum/release-mastermind/issues/38)) ([16b26d7](https://github.com/videndum/release-mastermind/commit/16b26d7b5b28437ab03aaee5a4d3445a4069674e))
- **release:** label management not running ([d78ef0a](https://github.com/videndum/release-mastermind/commit/d78ef0a3075ea3b074808b2b13307a1be4ebc4d9))
- **release:** project not found ([9d8dea7](https://github.com/videndum/release-mastermind/commit/9d8dea7ab822b20b8a4a57a22a9f6edf9b0f81de))
- **release:** project_card ID ([#35](https://github.com/videndum/release-mastermind/issues/35)) ([50048c0](https://github.com/videndum/release-mastermind/commit/50048c036bbbbac6c9062ce569a2c03c8ce1716e))
- **release:** return if !labelName ([8971b6a](https://github.com/videndum/release-mastermind/commit/8971b6a870b809adbb70e28b09357e658498d838))
- **release:** toLowerCase required to check label existance ([f813156](https://github.com/videndum/release-mastermind/commit/f813156ca889f60f22ed4cc27da7a83a525bf8d5))
- **release:** undefined errors ([#73](https://github.com/videndum/release-mastermind/issues/73)) ([11c2e32](https://github.com/videndum/release-mastermind/commit/11c2e3256bbd0579b071c342ed42b2985c494ac6))
- **util:** versioning error [#84](https://github.com/videndum/release-mastermind/issues/84) ([#85](https://github.com/videndum/release-mastermind/issues/85)) ([d3cafb4](https://github.com/videndum/release-mastermind/commit/d3cafb4671e5ab27e55efb60019e6ca8d2b6648a))

### Features

- **@videndum/convention-mastermind,@videndum/label-mastermind,@videndum/release-mastermind:** adds Schedule and refactor all files accordingly ([31ea057](https://github.com/videndum/release-mastermind/commit/31ea05727317e27665c9928d0fe0e6b9b5b0ce34)), closes [#14](https://github.com/videndum/release-mastermind/issues/14)
- **@videndum/convention-mastermind,@videndum/label-mastermind,@videndum/release-mastermind:** schema for JSON - allows for simpler configuration creation ([4b340db](https://github.com/videndum/release-mastermind/commit/4b340dbaf25b93d2a11a75faa58cde28274602ac))
- **convention-mastermind,@videndum/release-mastermind:** convention updates to allow for multiple conventions ([504279b](https://github.com/videndum/release-mastermind/commit/504279bcdddf27aae7d18c7cf1ba10584690d618))
- **convention:** extract conventions ([#64](https://github.com/videndum/release-mastermind/issues/64)) ([7a0add9](https://github.com/videndum/release-mastermind/commit/7a0add95158d3279945e42c6d52eb0f4bdb45d4f))
- enforces conventions ([d739504](https://github.com/videndum/release-mastermind/commit/d7395046e925363d02fa5ec4d8a7341a9d652be6))
- **label:** advanced configs only, and & or ([#57](https://github.com/videndum/release-mastermind/issues/57)) ([dc83523](https://github.com/videndum/release-mastermind/commit/dc835239bbb677190b59b21e580388b281c53673))
- **label:** delete labels ([#23](https://github.com/videndum/release-mastermind/issues/23)) ([47147e7](https://github.com/videndum/release-mastermind/commit/47147e7d5c1d6505906ae95a6b80a102af7edc6d)), closes [#22](https://github.com/videndum/release-mastermind/issues/22)
- **label:** onColumn ([#53](https://github.com/videndum/release-mastermind/issues/53)) ([bdb6d09](https://github.com/videndum/release-mastermind/commit/bdb6d094548019794953ebc26ae191ac2dec3c8c))
- **release:** assign project ([#30](https://github.com/videndum/release-mastermind/issues/30)) ([9bab837](https://github.com/videndum/release-mastermind/commit/9bab83761036be9058429671949b979dd6f22278))
- **release:** hasLabel ([#27](https://github.com/videndum/release-mastermind/issues/27)) ([9469c34](https://github.com/videndum/release-mastermind/commit/9469c34ea2e45f0c0b6f23a370ae4af9360f9370))
- **release:** isLocked ([#69](https://github.com/videndum/release-mastermind/issues/69)) ([7ba2c29](https://github.com/videndum/release-mastermind/commit/7ba2c292fa490b3fbef766805e760c8072d68559))
- **release:** issue conventions ([#18](https://github.com/videndum/release-mastermind/issues/18)) ([3f4ce9c](https://github.com/videndum/release-mastermind/commit/3f4ce9c7b0ccb36a068fba16641f230e5290b2de))
- **release:** merge label mastermind ([#21](https://github.com/videndum/release-mastermind/issues/21)) ([e4a238f](https://github.com/videndum/release-mastermind/commit/e4a238f937a03d810eb15d88cbf4b55351789ba4))
- **release:** project conventions ([#20](https://github.com/videndum/release-mastermind/issues/20)) ([41a73ae](https://github.com/videndum/release-mastermind/commit/41a73ae2887133f0d3ca620effaa7566e03cddc3))
- **release:** sharedConfigs ([#74](https://github.com/videndum/release-mastermind/issues/74)) ([1df3fd1](https://github.com/videndum/release-mastermind/commit/1df3fd1e801eafd56182ad4ac4f67600b0d12eac))
- **release:** synchronise remote boards ([#26](https://github.com/videndum/release-mastermind/issues/26)) ([4d51a9c](https://github.com/videndum/release-mastermind/commit/4d51a9c56acf7790d50d4aa130e870775f779b85))
- **workflow:** update assigned location ([#32](https://github.com/videndum/release-mastermind/issues/32)) ([42716e1](https://github.com/videndum/release-mastermind/commit/42716e16ff105dc66cc275f51f95c56f59e5d499))

### Reverts

- **@videndum/convention-mastermind,@videndum/label-mastermind,@videndum/release-mastermind:** revert bump of @actions/github ([dd4dd97](https://github.com/videndum/release-mastermind/commit/dd4dd97a889614c6eb0a2ab517faf137b33fdd39))

### BREAKING CHANGES

- **@videndum/convention-mastermind,@videndum/label-mastermind,@videndum/release-mastermind:** Possibly breaks configs. Verify your config

# 0.0.0-alpha.9 (2021-08-05)

### Bug Fixes

- **@videndum/label-mastermind,@videndum/release-mastermind:** fixes an issue with the label names updating ([#196](https://github.com/videndum/release-mastermind/issues/196)) ([62bd810](https://github.com/videndum/release-mastermind/commit/62bd810bb591d423b8688fa23124b9c7966e8605))
- **label-mastermind,@videndum/release-mastermind:** label capitalisation adjustments ([ab59810](https://github.com/videndum/release-mastermind/commit/ab59810df38ec80f6989ebaab5a5d64c442b0af1))
- **label:** attempt to fix labeler issues ([cdf67ac](https://github.com/videndum/release-mastermind/commit/cdf67acd9d2c431560bb285f619e026fa5a4e034)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix label-mastermind bug ([#188](https://github.com/videndum/release-mastermind/issues/188)) ([83e25c7](https://github.com/videndum/release-mastermind/commit/83e25c7d706941eb2cce656af148da12e59293da)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix project labelling ([#56](https://github.com/videndum/release-mastermind/issues/56)) ([0815bb4](https://github.com/videndum/release-mastermind/commit/0815bb49352e88c7cda2731e3db7798e808ae102))
- **label:** onColumn ([f3e3fed](https://github.com/videndum/release-mastermind/commit/f3e3fed9b960c2f978189344bdaf7710b65eb956))
- **label:** onColumn ([#55](https://github.com/videndum/release-mastermind/issues/55)) ([767702d](https://github.com/videndum/release-mastermind/commit/767702d6aba1fabf86240970f6ffef33ca1eedb1))
- **release:** config errors causing failure ([#12](https://github.com/videndum/release-mastermind/issues/12)) ([7a7ad52](https://github.com/videndum/release-mastermind/commit/7a7ad5255dfd2ac0345f50e13393a9407f1fdbb6))
- **release:** external project ([#60](https://github.com/videndum/release-mastermind/issues/60)) ([63c1d7e](https://github.com/videndum/release-mastermind/commit/63c1d7ea27ec7be49ff2f8aaebc6737f6c2f7966)), closes [#59](https://github.com/videndum/release-mastermind/issues/59)
- **release:** issues not found ([#36](https://github.com/videndum/release-mastermind/issues/36)) ([1b3fd6b](https://github.com/videndum/release-mastermind/commit/1b3fd6bb8e8e0ef3f22da1ca917c46ab36576a48))
- **release:** issues not found ([#38](https://github.com/videndum/release-mastermind/issues/38)) ([16b26d7](https://github.com/videndum/release-mastermind/commit/16b26d7b5b28437ab03aaee5a4d3445a4069674e))
- **release:** label management not running ([d78ef0a](https://github.com/videndum/release-mastermind/commit/d78ef0a3075ea3b074808b2b13307a1be4ebc4d9))
- **release:** project not found ([9d8dea7](https://github.com/videndum/release-mastermind/commit/9d8dea7ab822b20b8a4a57a22a9f6edf9b0f81de))
- **release:** project_card ID ([#35](https://github.com/videndum/release-mastermind/issues/35)) ([50048c0](https://github.com/videndum/release-mastermind/commit/50048c036bbbbac6c9062ce569a2c03c8ce1716e))
- **release:** return if !labelName ([8971b6a](https://github.com/videndum/release-mastermind/commit/8971b6a870b809adbb70e28b09357e658498d838))
- **release:** toLowerCase required to check label existance ([f813156](https://github.com/videndum/release-mastermind/commit/f813156ca889f60f22ed4cc27da7a83a525bf8d5))
- **release:** undefined errors ([#73](https://github.com/videndum/release-mastermind/issues/73)) ([11c2e32](https://github.com/videndum/release-mastermind/commit/11c2e3256bbd0579b071c342ed42b2985c494ac6))
- **util:** versioning error [#84](https://github.com/videndum/release-mastermind/issues/84) ([#85](https://github.com/videndum/release-mastermind/issues/85)) ([d3cafb4](https://github.com/videndum/release-mastermind/commit/d3cafb4671e5ab27e55efb60019e6ca8d2b6648a))

### Features

- **@videndum/convention-mastermind,@videndum/label-mastermind,@videndum/release-mastermind:** adds Schedule and refactor all files accordingly ([31ea057](https://github.com/videndum/release-mastermind/commit/31ea05727317e27665c9928d0fe0e6b9b5b0ce34)), closes [#14](https://github.com/videndum/release-mastermind/issues/14)
- **convention-mastermind,@videndum/release-mastermind:** convention updates to allow for multiple conventions ([504279b](https://github.com/videndum/release-mastermind/commit/504279bcdddf27aae7d18c7cf1ba10584690d618))
- **convention:** extract conventions ([#64](https://github.com/videndum/release-mastermind/issues/64)) ([7a0add9](https://github.com/videndum/release-mastermind/commit/7a0add95158d3279945e42c6d52eb0f4bdb45d4f))
- enforces conventions ([d739504](https://github.com/videndum/release-mastermind/commit/d7395046e925363d02fa5ec4d8a7341a9d652be6))
- **label:** advanced configs only, and & or ([#57](https://github.com/videndum/release-mastermind/issues/57)) ([dc83523](https://github.com/videndum/release-mastermind/commit/dc835239bbb677190b59b21e580388b281c53673))
- **label:** delete labels ([#23](https://github.com/videndum/release-mastermind/issues/23)) ([47147e7](https://github.com/videndum/release-mastermind/commit/47147e7d5c1d6505906ae95a6b80a102af7edc6d)), closes [#22](https://github.com/videndum/release-mastermind/issues/22)
- **label:** onColumn ([#53](https://github.com/videndum/release-mastermind/issues/53)) ([bdb6d09](https://github.com/videndum/release-mastermind/commit/bdb6d094548019794953ebc26ae191ac2dec3c8c))
- **release:** assign project ([#30](https://github.com/videndum/release-mastermind/issues/30)) ([9bab837](https://github.com/videndum/release-mastermind/commit/9bab83761036be9058429671949b979dd6f22278))
- **release:** hasLabel ([#27](https://github.com/videndum/release-mastermind/issues/27)) ([9469c34](https://github.com/videndum/release-mastermind/commit/9469c34ea2e45f0c0b6f23a370ae4af9360f9370))
- **release:** isLocked ([#69](https://github.com/videndum/release-mastermind/issues/69)) ([7ba2c29](https://github.com/videndum/release-mastermind/commit/7ba2c292fa490b3fbef766805e760c8072d68559))
- **release:** issue conventions ([#18](https://github.com/videndum/release-mastermind/issues/18)) ([3f4ce9c](https://github.com/videndum/release-mastermind/commit/3f4ce9c7b0ccb36a068fba16641f230e5290b2de))
- **release:** merge label mastermind ([#21](https://github.com/videndum/release-mastermind/issues/21)) ([e4a238f](https://github.com/videndum/release-mastermind/commit/e4a238f937a03d810eb15d88cbf4b55351789ba4))
- **release:** project conventions ([#20](https://github.com/videndum/release-mastermind/issues/20)) ([41a73ae](https://github.com/videndum/release-mastermind/commit/41a73ae2887133f0d3ca620effaa7566e03cddc3))
- **release:** sharedConfigs ([#74](https://github.com/videndum/release-mastermind/issues/74)) ([1df3fd1](https://github.com/videndum/release-mastermind/commit/1df3fd1e801eafd56182ad4ac4f67600b0d12eac))
- **release:** synchronise remote boards ([#26](https://github.com/videndum/release-mastermind/issues/26)) ([4d51a9c](https://github.com/videndum/release-mastermind/commit/4d51a9c56acf7790d50d4aa130e870775f779b85))
- **workflow:** update assigned location ([#32](https://github.com/videndum/release-mastermind/issues/32)) ([42716e1](https://github.com/videndum/release-mastermind/commit/42716e16ff105dc66cc275f51f95c56f59e5d499))

### Reverts

- **@videndum/convention-mastermind,@videndum/label-mastermind,@videndum/release-mastermind:** revert bump of @actions/github ([dd4dd97](https://github.com/videndum/release-mastermind/commit/dd4dd97a889614c6eb0a2ab517faf137b33fdd39))

### BREAKING CHANGES

- **@videndum/convention-mastermind,@videndum/label-mastermind,@videndum/release-mastermind:** Possibly breaks configs. Verify your config

# 0.0.0-alpha.8 (2021-08-05)

### Bug Fixes

- **@videndum/label-mastermind,@videndum/release-mastermind:** fixes an issue with the label names updating ([#196](https://github.com/videndum/release-mastermind/issues/196)) ([62bd810](https://github.com/videndum/release-mastermind/commit/62bd810bb591d423b8688fa23124b9c7966e8605))
- **label-mastermind,@videndum/release-mastermind:** label capitalisation adjustments ([ab59810](https://github.com/videndum/release-mastermind/commit/ab59810df38ec80f6989ebaab5a5d64c442b0af1))
- **label:** attempt to fix labeler issues ([cdf67ac](https://github.com/videndum/release-mastermind/commit/cdf67acd9d2c431560bb285f619e026fa5a4e034)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix label-mastermind bug ([#188](https://github.com/videndum/release-mastermind/issues/188)) ([83e25c7](https://github.com/videndum/release-mastermind/commit/83e25c7d706941eb2cce656af148da12e59293da)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix project labelling ([#56](https://github.com/videndum/release-mastermind/issues/56)) ([0815bb4](https://github.com/videndum/release-mastermind/commit/0815bb49352e88c7cda2731e3db7798e808ae102))
- **label:** onColumn ([f3e3fed](https://github.com/videndum/release-mastermind/commit/f3e3fed9b960c2f978189344bdaf7710b65eb956))
- **label:** onColumn ([#55](https://github.com/videndum/release-mastermind/issues/55)) ([767702d](https://github.com/videndum/release-mastermind/commit/767702d6aba1fabf86240970f6ffef33ca1eedb1))
- **release:** config errors causing failure ([#12](https://github.com/videndum/release-mastermind/issues/12)) ([7a7ad52](https://github.com/videndum/release-mastermind/commit/7a7ad5255dfd2ac0345f50e13393a9407f1fdbb6))
- **release:** external project ([#60](https://github.com/videndum/release-mastermind/issues/60)) ([63c1d7e](https://github.com/videndum/release-mastermind/commit/63c1d7ea27ec7be49ff2f8aaebc6737f6c2f7966)), closes [#59](https://github.com/videndum/release-mastermind/issues/59)
- **release:** issues not found ([#36](https://github.com/videndum/release-mastermind/issues/36)) ([1b3fd6b](https://github.com/videndum/release-mastermind/commit/1b3fd6bb8e8e0ef3f22da1ca917c46ab36576a48))
- **release:** issues not found ([#38](https://github.com/videndum/release-mastermind/issues/38)) ([16b26d7](https://github.com/videndum/release-mastermind/commit/16b26d7b5b28437ab03aaee5a4d3445a4069674e))
- **release:** label management not running ([d78ef0a](https://github.com/videndum/release-mastermind/commit/d78ef0a3075ea3b074808b2b13307a1be4ebc4d9))
- **release:** project not found ([9d8dea7](https://github.com/videndum/release-mastermind/commit/9d8dea7ab822b20b8a4a57a22a9f6edf9b0f81de))
- **release:** project_card ID ([#35](https://github.com/videndum/release-mastermind/issues/35)) ([50048c0](https://github.com/videndum/release-mastermind/commit/50048c036bbbbac6c9062ce569a2c03c8ce1716e))
- **release:** return if !labelName ([8971b6a](https://github.com/videndum/release-mastermind/commit/8971b6a870b809adbb70e28b09357e658498d838))
- **release:** toLowerCase required to check label existance ([f813156](https://github.com/videndum/release-mastermind/commit/f813156ca889f60f22ed4cc27da7a83a525bf8d5))
- **release:** undefined errors ([#73](https://github.com/videndum/release-mastermind/issues/73)) ([11c2e32](https://github.com/videndum/release-mastermind/commit/11c2e3256bbd0579b071c342ed42b2985c494ac6))
- **util:** versioning error [#84](https://github.com/videndum/release-mastermind/issues/84) ([#85](https://github.com/videndum/release-mastermind/issues/85)) ([d3cafb4](https://github.com/videndum/release-mastermind/commit/d3cafb4671e5ab27e55efb60019e6ca8d2b6648a))

### Features

- **@videndum/convention-mastermind,@videndum/label-mastermind,@videndum/release-mastermind:** adds Schedule and refactor all files accordingly ([31ea057](https://github.com/videndum/release-mastermind/commit/31ea05727317e27665c9928d0fe0e6b9b5b0ce34)), closes [#14](https://github.com/videndum/release-mastermind/issues/14)
- **convention-mastermind,@videndum/release-mastermind:** convention updates to allow for multiple conventions ([504279b](https://github.com/videndum/release-mastermind/commit/504279bcdddf27aae7d18c7cf1ba10584690d618))
- **convention:** extract conventions ([#64](https://github.com/videndum/release-mastermind/issues/64)) ([7a0add9](https://github.com/videndum/release-mastermind/commit/7a0add95158d3279945e42c6d52eb0f4bdb45d4f))
- enforces conventions ([d739504](https://github.com/videndum/release-mastermind/commit/d7395046e925363d02fa5ec4d8a7341a9d652be6))
- **label:** advanced configs only, and & or ([#57](https://github.com/videndum/release-mastermind/issues/57)) ([dc83523](https://github.com/videndum/release-mastermind/commit/dc835239bbb677190b59b21e580388b281c53673))
- **label:** delete labels ([#23](https://github.com/videndum/release-mastermind/issues/23)) ([47147e7](https://github.com/videndum/release-mastermind/commit/47147e7d5c1d6505906ae95a6b80a102af7edc6d)), closes [#22](https://github.com/videndum/release-mastermind/issues/22)
- **label:** onColumn ([#53](https://github.com/videndum/release-mastermind/issues/53)) ([bdb6d09](https://github.com/videndum/release-mastermind/commit/bdb6d094548019794953ebc26ae191ac2dec3c8c))
- **release:** assign project ([#30](https://github.com/videndum/release-mastermind/issues/30)) ([9bab837](https://github.com/videndum/release-mastermind/commit/9bab83761036be9058429671949b979dd6f22278))
- **release:** hasLabel ([#27](https://github.com/videndum/release-mastermind/issues/27)) ([9469c34](https://github.com/videndum/release-mastermind/commit/9469c34ea2e45f0c0b6f23a370ae4af9360f9370))
- **release:** isLocked ([#69](https://github.com/videndum/release-mastermind/issues/69)) ([7ba2c29](https://github.com/videndum/release-mastermind/commit/7ba2c292fa490b3fbef766805e760c8072d68559))
- **release:** issue conventions ([#18](https://github.com/videndum/release-mastermind/issues/18)) ([3f4ce9c](https://github.com/videndum/release-mastermind/commit/3f4ce9c7b0ccb36a068fba16641f230e5290b2de))
- **release:** merge label mastermind ([#21](https://github.com/videndum/release-mastermind/issues/21)) ([e4a238f](https://github.com/videndum/release-mastermind/commit/e4a238f937a03d810eb15d88cbf4b55351789ba4))
- **release:** project conventions ([#20](https://github.com/videndum/release-mastermind/issues/20)) ([41a73ae](https://github.com/videndum/release-mastermind/commit/41a73ae2887133f0d3ca620effaa7566e03cddc3))
- **release:** sharedConfigs ([#74](https://github.com/videndum/release-mastermind/issues/74)) ([1df3fd1](https://github.com/videndum/release-mastermind/commit/1df3fd1e801eafd56182ad4ac4f67600b0d12eac))
- **release:** synchronise remote boards ([#26](https://github.com/videndum/release-mastermind/issues/26)) ([4d51a9c](https://github.com/videndum/release-mastermind/commit/4d51a9c56acf7790d50d4aa130e870775f779b85))
- **workflow:** update assigned location ([#32](https://github.com/videndum/release-mastermind/issues/32)) ([42716e1](https://github.com/videndum/release-mastermind/commit/42716e16ff105dc66cc275f51f95c56f59e5d499))

### Reverts

- **@videndum/convention-mastermind,@videndum/label-mastermind,@videndum/release-mastermind:** revert bump of @actions/github ([dd4dd97](https://github.com/videndum/release-mastermind/commit/dd4dd97a889614c6eb0a2ab517faf137b33fdd39))

### BREAKING CHANGES

- **@videndum/convention-mastermind,@videndum/label-mastermind,@videndum/release-mastermind:** Possibly breaks configs. Verify your config

# 0.0.0-alpha.7 (2021-08-03)

### Bug Fixes

- **label-mastermind,@videndum/release-mastermind:** label capitalisation adjustments ([ab59810](https://github.com/videndum/release-mastermind/commit/ab59810df38ec80f6989ebaab5a5d64c442b0af1))
- **label:** attempt to fix labeler issues ([cdf67ac](https://github.com/videndum/release-mastermind/commit/cdf67acd9d2c431560bb285f619e026fa5a4e034)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix label-mastermind bug ([#188](https://github.com/videndum/release-mastermind/issues/188)) ([83e25c7](https://github.com/videndum/release-mastermind/commit/83e25c7d706941eb2cce656af148da12e59293da)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix project labelling ([#56](https://github.com/videndum/release-mastermind/issues/56)) ([0815bb4](https://github.com/videndum/release-mastermind/commit/0815bb49352e88c7cda2731e3db7798e808ae102))
- **label:** onColumn ([f3e3fed](https://github.com/videndum/release-mastermind/commit/f3e3fed9b960c2f978189344bdaf7710b65eb956))
- **label:** onColumn ([#55](https://github.com/videndum/release-mastermind/issues/55)) ([767702d](https://github.com/videndum/release-mastermind/commit/767702d6aba1fabf86240970f6ffef33ca1eedb1))
- **release:** config errors causing failure ([#12](https://github.com/videndum/release-mastermind/issues/12)) ([7a7ad52](https://github.com/videndum/release-mastermind/commit/7a7ad5255dfd2ac0345f50e13393a9407f1fdbb6))
- **release:** external project ([#60](https://github.com/videndum/release-mastermind/issues/60)) ([63c1d7e](https://github.com/videndum/release-mastermind/commit/63c1d7ea27ec7be49ff2f8aaebc6737f6c2f7966)), closes [#59](https://github.com/videndum/release-mastermind/issues/59)
- **release:** issues not found ([#36](https://github.com/videndum/release-mastermind/issues/36)) ([1b3fd6b](https://github.com/videndum/release-mastermind/commit/1b3fd6bb8e8e0ef3f22da1ca917c46ab36576a48))
- **release:** issues not found ([#38](https://github.com/videndum/release-mastermind/issues/38)) ([16b26d7](https://github.com/videndum/release-mastermind/commit/16b26d7b5b28437ab03aaee5a4d3445a4069674e))
- **release:** label management not running ([d78ef0a](https://github.com/videndum/release-mastermind/commit/d78ef0a3075ea3b074808b2b13307a1be4ebc4d9))
- **release:** project not found ([9d8dea7](https://github.com/videndum/release-mastermind/commit/9d8dea7ab822b20b8a4a57a22a9f6edf9b0f81de))
- **release:** project_card ID ([#35](https://github.com/videndum/release-mastermind/issues/35)) ([50048c0](https://github.com/videndum/release-mastermind/commit/50048c036bbbbac6c9062ce569a2c03c8ce1716e))
- **release:** return if !labelName ([8971b6a](https://github.com/videndum/release-mastermind/commit/8971b6a870b809adbb70e28b09357e658498d838))
- **release:** toLowerCase required to check label existance ([f813156](https://github.com/videndum/release-mastermind/commit/f813156ca889f60f22ed4cc27da7a83a525bf8d5))
- **release:** undefined errors ([#73](https://github.com/videndum/release-mastermind/issues/73)) ([11c2e32](https://github.com/videndum/release-mastermind/commit/11c2e3256bbd0579b071c342ed42b2985c494ac6))
- **util:** versioning error [#84](https://github.com/videndum/release-mastermind/issues/84) ([#85](https://github.com/videndum/release-mastermind/issues/85)) ([d3cafb4](https://github.com/videndum/release-mastermind/commit/d3cafb4671e5ab27e55efb60019e6ca8d2b6648a))

### Features

- **convention-mastermind,@videndum/release-mastermind:** convention updates to allow for multiple conventions ([504279b](https://github.com/videndum/release-mastermind/commit/504279bcdddf27aae7d18c7cf1ba10584690d618))
- **convention:** extract conventions ([#64](https://github.com/videndum/release-mastermind/issues/64)) ([7a0add9](https://github.com/videndum/release-mastermind/commit/7a0add95158d3279945e42c6d52eb0f4bdb45d4f))
- enforces conventions ([d739504](https://github.com/videndum/release-mastermind/commit/d7395046e925363d02fa5ec4d8a7341a9d652be6))
- **label:** advanced configs only, and & or ([#57](https://github.com/videndum/release-mastermind/issues/57)) ([dc83523](https://github.com/videndum/release-mastermind/commit/dc835239bbb677190b59b21e580388b281c53673))
- **label:** delete labels ([#23](https://github.com/videndum/release-mastermind/issues/23)) ([47147e7](https://github.com/videndum/release-mastermind/commit/47147e7d5c1d6505906ae95a6b80a102af7edc6d)), closes [#22](https://github.com/videndum/release-mastermind/issues/22)
- **label:** onColumn ([#53](https://github.com/videndum/release-mastermind/issues/53)) ([bdb6d09](https://github.com/videndum/release-mastermind/commit/bdb6d094548019794953ebc26ae191ac2dec3c8c))
- **release:** assign project ([#30](https://github.com/videndum/release-mastermind/issues/30)) ([9bab837](https://github.com/videndum/release-mastermind/commit/9bab83761036be9058429671949b979dd6f22278))
- **release:** hasLabel ([#27](https://github.com/videndum/release-mastermind/issues/27)) ([9469c34](https://github.com/videndum/release-mastermind/commit/9469c34ea2e45f0c0b6f23a370ae4af9360f9370))
- **release:** isLocked ([#69](https://github.com/videndum/release-mastermind/issues/69)) ([7ba2c29](https://github.com/videndum/release-mastermind/commit/7ba2c292fa490b3fbef766805e760c8072d68559))
- **release:** issue conventions ([#18](https://github.com/videndum/release-mastermind/issues/18)) ([3f4ce9c](https://github.com/videndum/release-mastermind/commit/3f4ce9c7b0ccb36a068fba16641f230e5290b2de))
- **release:** merge label mastermind ([#21](https://github.com/videndum/release-mastermind/issues/21)) ([e4a238f](https://github.com/videndum/release-mastermind/commit/e4a238f937a03d810eb15d88cbf4b55351789ba4))
- **release:** project conventions ([#20](https://github.com/videndum/release-mastermind/issues/20)) ([41a73ae](https://github.com/videndum/release-mastermind/commit/41a73ae2887133f0d3ca620effaa7566e03cddc3))
- **release:** sharedConfigs ([#74](https://github.com/videndum/release-mastermind/issues/74)) ([1df3fd1](https://github.com/videndum/release-mastermind/commit/1df3fd1e801eafd56182ad4ac4f67600b0d12eac))
- **release:** synchronise remote boards ([#26](https://github.com/videndum/release-mastermind/issues/26)) ([4d51a9c](https://github.com/videndum/release-mastermind/commit/4d51a9c56acf7790d50d4aa130e870775f779b85))
- **workflow:** update assigned location ([#32](https://github.com/videndum/release-mastermind/issues/32)) ([42716e1](https://github.com/videndum/release-mastermind/commit/42716e16ff105dc66cc275f51f95c56f59e5d499))

# 0.0.0-alpha.6 (2021-08-03)

### Bug Fixes

- **label-mastermind,@videndum/release-mastermind:** label capitalisation adjustments ([ab59810](https://github.com/videndum/release-mastermind/commit/ab59810df38ec80f6989ebaab5a5d64c442b0af1))
- **label:** attempt to fix labeler issues ([cdf67ac](https://github.com/videndum/release-mastermind/commit/cdf67acd9d2c431560bb285f619e026fa5a4e034)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix label-mastermind bug ([#188](https://github.com/videndum/release-mastermind/issues/188)) ([83e25c7](https://github.com/videndum/release-mastermind/commit/83e25c7d706941eb2cce656af148da12e59293da)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix project labelling ([#56](https://github.com/videndum/release-mastermind/issues/56)) ([0815bb4](https://github.com/videndum/release-mastermind/commit/0815bb49352e88c7cda2731e3db7798e808ae102))
- **label:** onColumn ([f3e3fed](https://github.com/videndum/release-mastermind/commit/f3e3fed9b960c2f978189344bdaf7710b65eb956))
- **label:** onColumn ([#55](https://github.com/videndum/release-mastermind/issues/55)) ([767702d](https://github.com/videndum/release-mastermind/commit/767702d6aba1fabf86240970f6ffef33ca1eedb1))
- **release:** config errors causing failure ([#12](https://github.com/videndum/release-mastermind/issues/12)) ([7a7ad52](https://github.com/videndum/release-mastermind/commit/7a7ad5255dfd2ac0345f50e13393a9407f1fdbb6))
- **release:** external project ([#60](https://github.com/videndum/release-mastermind/issues/60)) ([63c1d7e](https://github.com/videndum/release-mastermind/commit/63c1d7ea27ec7be49ff2f8aaebc6737f6c2f7966)), closes [#59](https://github.com/videndum/release-mastermind/issues/59)
- **release:** issues not found ([#36](https://github.com/videndum/release-mastermind/issues/36)) ([1b3fd6b](https://github.com/videndum/release-mastermind/commit/1b3fd6bb8e8e0ef3f22da1ca917c46ab36576a48))
- **release:** issues not found ([#38](https://github.com/videndum/release-mastermind/issues/38)) ([16b26d7](https://github.com/videndum/release-mastermind/commit/16b26d7b5b28437ab03aaee5a4d3445a4069674e))
- **release:** label management not running ([d78ef0a](https://github.com/videndum/release-mastermind/commit/d78ef0a3075ea3b074808b2b13307a1be4ebc4d9))
- **release:** project not found ([9d8dea7](https://github.com/videndum/release-mastermind/commit/9d8dea7ab822b20b8a4a57a22a9f6edf9b0f81de))
- **release:** project_card ID ([#35](https://github.com/videndum/release-mastermind/issues/35)) ([50048c0](https://github.com/videndum/release-mastermind/commit/50048c036bbbbac6c9062ce569a2c03c8ce1716e))
- **release:** return if !labelName ([8971b6a](https://github.com/videndum/release-mastermind/commit/8971b6a870b809adbb70e28b09357e658498d838))
- **release:** toLowerCase required to check label existance ([f813156](https://github.com/videndum/release-mastermind/commit/f813156ca889f60f22ed4cc27da7a83a525bf8d5))
- **release:** undefined errors ([#73](https://github.com/videndum/release-mastermind/issues/73)) ([11c2e32](https://github.com/videndum/release-mastermind/commit/11c2e3256bbd0579b071c342ed42b2985c494ac6))
- **util:** versioning error [#84](https://github.com/videndum/release-mastermind/issues/84) ([#85](https://github.com/videndum/release-mastermind/issues/85)) ([d3cafb4](https://github.com/videndum/release-mastermind/commit/d3cafb4671e5ab27e55efb60019e6ca8d2b6648a))

### Features

- **convention:** extract conventions ([#64](https://github.com/videndum/release-mastermind/issues/64)) ([7a0add9](https://github.com/videndum/release-mastermind/commit/7a0add95158d3279945e42c6d52eb0f4bdb45d4f))
- enforces conventions ([d739504](https://github.com/videndum/release-mastermind/commit/d7395046e925363d02fa5ec4d8a7341a9d652be6))
- **label:** advanced configs only, and & or ([#57](https://github.com/videndum/release-mastermind/issues/57)) ([dc83523](https://github.com/videndum/release-mastermind/commit/dc835239bbb677190b59b21e580388b281c53673))
- **label:** delete labels ([#23](https://github.com/videndum/release-mastermind/issues/23)) ([47147e7](https://github.com/videndum/release-mastermind/commit/47147e7d5c1d6505906ae95a6b80a102af7edc6d)), closes [#22](https://github.com/videndum/release-mastermind/issues/22)
- **label:** onColumn ([#53](https://github.com/videndum/release-mastermind/issues/53)) ([bdb6d09](https://github.com/videndum/release-mastermind/commit/bdb6d094548019794953ebc26ae191ac2dec3c8c))
- **release:** assign project ([#30](https://github.com/videndum/release-mastermind/issues/30)) ([9bab837](https://github.com/videndum/release-mastermind/commit/9bab83761036be9058429671949b979dd6f22278))
- **release:** hasLabel ([#27](https://github.com/videndum/release-mastermind/issues/27)) ([9469c34](https://github.com/videndum/release-mastermind/commit/9469c34ea2e45f0c0b6f23a370ae4af9360f9370))
- **release:** isLocked ([#69](https://github.com/videndum/release-mastermind/issues/69)) ([7ba2c29](https://github.com/videndum/release-mastermind/commit/7ba2c292fa490b3fbef766805e760c8072d68559))
- **release:** issue conventions ([#18](https://github.com/videndum/release-mastermind/issues/18)) ([3f4ce9c](https://github.com/videndum/release-mastermind/commit/3f4ce9c7b0ccb36a068fba16641f230e5290b2de))
- **release:** merge label mastermind ([#21](https://github.com/videndum/release-mastermind/issues/21)) ([e4a238f](https://github.com/videndum/release-mastermind/commit/e4a238f937a03d810eb15d88cbf4b55351789ba4))
- **release:** project conventions ([#20](https://github.com/videndum/release-mastermind/issues/20)) ([41a73ae](https://github.com/videndum/release-mastermind/commit/41a73ae2887133f0d3ca620effaa7566e03cddc3))
- **release:** sharedConfigs ([#74](https://github.com/videndum/release-mastermind/issues/74)) ([1df3fd1](https://github.com/videndum/release-mastermind/commit/1df3fd1e801eafd56182ad4ac4f67600b0d12eac))
- **release:** synchronise remote boards ([#26](https://github.com/videndum/release-mastermind/issues/26)) ([4d51a9c](https://github.com/videndum/release-mastermind/commit/4d51a9c56acf7790d50d4aa130e870775f779b85))
- **workflow:** update assigned location ([#32](https://github.com/videndum/release-mastermind/issues/32)) ([42716e1](https://github.com/videndum/release-mastermind/commit/42716e16ff105dc66cc275f51f95c56f59e5d499))

# 0.0.0-alpha.5 (2021-08-03)

### Bug Fixes

- **label:** attempt to fix labeler issues ([cdf67ac](https://github.com/videndum/release-mastermind/commit/cdf67acd9d2c431560bb285f619e026fa5a4e034)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix label-mastermind bug ([#188](https://github.com/videndum/release-mastermind/issues/188)) ([83e25c7](https://github.com/videndum/release-mastermind/commit/83e25c7d706941eb2cce656af148da12e59293da)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix project labelling ([#56](https://github.com/videndum/release-mastermind/issues/56)) ([0815bb4](https://github.com/videndum/release-mastermind/commit/0815bb49352e88c7cda2731e3db7798e808ae102))
- **label:** onColumn ([f3e3fed](https://github.com/videndum/release-mastermind/commit/f3e3fed9b960c2f978189344bdaf7710b65eb956))
- **label:** onColumn ([#55](https://github.com/videndum/release-mastermind/issues/55)) ([767702d](https://github.com/videndum/release-mastermind/commit/767702d6aba1fabf86240970f6ffef33ca1eedb1))
- **release:** config errors causing failure ([#12](https://github.com/videndum/release-mastermind/issues/12)) ([7a7ad52](https://github.com/videndum/release-mastermind/commit/7a7ad5255dfd2ac0345f50e13393a9407f1fdbb6))
- **release:** external project ([#60](https://github.com/videndum/release-mastermind/issues/60)) ([63c1d7e](https://github.com/videndum/release-mastermind/commit/63c1d7ea27ec7be49ff2f8aaebc6737f6c2f7966)), closes [#59](https://github.com/videndum/release-mastermind/issues/59)
- **release:** issues not found ([#36](https://github.com/videndum/release-mastermind/issues/36)) ([1b3fd6b](https://github.com/videndum/release-mastermind/commit/1b3fd6bb8e8e0ef3f22da1ca917c46ab36576a48))
- **release:** issues not found ([#38](https://github.com/videndum/release-mastermind/issues/38)) ([16b26d7](https://github.com/videndum/release-mastermind/commit/16b26d7b5b28437ab03aaee5a4d3445a4069674e))
- **release:** label management not running ([d78ef0a](https://github.com/videndum/release-mastermind/commit/d78ef0a3075ea3b074808b2b13307a1be4ebc4d9))
- **release:** project not found ([9d8dea7](https://github.com/videndum/release-mastermind/commit/9d8dea7ab822b20b8a4a57a22a9f6edf9b0f81de))
- **release:** project_card ID ([#35](https://github.com/videndum/release-mastermind/issues/35)) ([50048c0](https://github.com/videndum/release-mastermind/commit/50048c036bbbbac6c9062ce569a2c03c8ce1716e))
- **release:** return if !labelName ([8971b6a](https://github.com/videndum/release-mastermind/commit/8971b6a870b809adbb70e28b09357e658498d838))
- **release:** toLowerCase required to check label existance ([f813156](https://github.com/videndum/release-mastermind/commit/f813156ca889f60f22ed4cc27da7a83a525bf8d5))
- **release:** undefined errors ([#73](https://github.com/videndum/release-mastermind/issues/73)) ([11c2e32](https://github.com/videndum/release-mastermind/commit/11c2e3256bbd0579b071c342ed42b2985c494ac6))
- **util:** versioning error [#84](https://github.com/videndum/release-mastermind/issues/84) ([#85](https://github.com/videndum/release-mastermind/issues/85)) ([d3cafb4](https://github.com/videndum/release-mastermind/commit/d3cafb4671e5ab27e55efb60019e6ca8d2b6648a))

### Features

- **convention:** extract conventions ([#64](https://github.com/videndum/release-mastermind/issues/64)) ([7a0add9](https://github.com/videndum/release-mastermind/commit/7a0add95158d3279945e42c6d52eb0f4bdb45d4f))
- enforces conventions ([d739504](https://github.com/videndum/release-mastermind/commit/d7395046e925363d02fa5ec4d8a7341a9d652be6))
- **label:** advanced configs only, and & or ([#57](https://github.com/videndum/release-mastermind/issues/57)) ([dc83523](https://github.com/videndum/release-mastermind/commit/dc835239bbb677190b59b21e580388b281c53673))
- **label:** delete labels ([#23](https://github.com/videndum/release-mastermind/issues/23)) ([47147e7](https://github.com/videndum/release-mastermind/commit/47147e7d5c1d6505906ae95a6b80a102af7edc6d)), closes [#22](https://github.com/videndum/release-mastermind/issues/22)
- **label:** onColumn ([#53](https://github.com/videndum/release-mastermind/issues/53)) ([bdb6d09](https://github.com/videndum/release-mastermind/commit/bdb6d094548019794953ebc26ae191ac2dec3c8c))
- **release:** assign project ([#30](https://github.com/videndum/release-mastermind/issues/30)) ([9bab837](https://github.com/videndum/release-mastermind/commit/9bab83761036be9058429671949b979dd6f22278))
- **release:** hasLabel ([#27](https://github.com/videndum/release-mastermind/issues/27)) ([9469c34](https://github.com/videndum/release-mastermind/commit/9469c34ea2e45f0c0b6f23a370ae4af9360f9370))
- **release:** isLocked ([#69](https://github.com/videndum/release-mastermind/issues/69)) ([7ba2c29](https://github.com/videndum/release-mastermind/commit/7ba2c292fa490b3fbef766805e760c8072d68559))
- **release:** issue conventions ([#18](https://github.com/videndum/release-mastermind/issues/18)) ([3f4ce9c](https://github.com/videndum/release-mastermind/commit/3f4ce9c7b0ccb36a068fba16641f230e5290b2de))
- **release:** merge label mastermind ([#21](https://github.com/videndum/release-mastermind/issues/21)) ([e4a238f](https://github.com/videndum/release-mastermind/commit/e4a238f937a03d810eb15d88cbf4b55351789ba4))
- **release:** project conventions ([#20](https://github.com/videndum/release-mastermind/issues/20)) ([41a73ae](https://github.com/videndum/release-mastermind/commit/41a73ae2887133f0d3ca620effaa7566e03cddc3))
- **release:** sharedConfigs ([#74](https://github.com/videndum/release-mastermind/issues/74)) ([1df3fd1](https://github.com/videndum/release-mastermind/commit/1df3fd1e801eafd56182ad4ac4f67600b0d12eac))
- **release:** synchronise remote boards ([#26](https://github.com/videndum/release-mastermind/issues/26)) ([4d51a9c](https://github.com/videndum/release-mastermind/commit/4d51a9c56acf7790d50d4aa130e870775f779b85))
- **workflow:** update assigned location ([#32](https://github.com/videndum/release-mastermind/issues/32)) ([42716e1](https://github.com/videndum/release-mastermind/commit/42716e16ff105dc66cc275f51f95c56f59e5d499))

# 0.0.0-alpha.4 (2021-07-28)

### Bug Fixes

- **convention-mastermind,label-mastermind,@videndum/release-mastermind:** adds dryRun input field ([43b25e9](https://github.com/videndum/release-mastermind/commit/43b25e91060e23dfc0ea84b5c3943cbc8e8933f1))
- **convention-mastermind,label-mastermind,@videndum/release-mastermind:** fixes the no index issue ([8f7d713](https://github.com/videndum/release-mastermind/commit/8f7d7134e21416c3dbbf6580cb003d87b5bea7c3))
- **label:** attempt to fix labeler issues ([cdf67ac](https://github.com/videndum/release-mastermind/commit/cdf67acd9d2c431560bb285f619e026fa5a4e034)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix label-mastermind bug ([#188](https://github.com/videndum/release-mastermind/issues/188)) ([83e25c7](https://github.com/videndum/release-mastermind/commit/83e25c7d706941eb2cce656af148da12e59293da)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix project labelling ([#56](https://github.com/videndum/release-mastermind/issues/56)) ([0815bb4](https://github.com/videndum/release-mastermind/commit/0815bb49352e88c7cda2731e3db7798e808ae102))
- **label:** onColumn ([f3e3fed](https://github.com/videndum/release-mastermind/commit/f3e3fed9b960c2f978189344bdaf7710b65eb956))
- **label:** onColumn ([#55](https://github.com/videndum/release-mastermind/issues/55)) ([767702d](https://github.com/videndum/release-mastermind/commit/767702d6aba1fabf86240970f6ffef33ca1eedb1))
- **release:** config errors causing failure ([#12](https://github.com/videndum/release-mastermind/issues/12)) ([7a7ad52](https://github.com/videndum/release-mastermind/commit/7a7ad5255dfd2ac0345f50e13393a9407f1fdbb6))
- **release:** external project ([#60](https://github.com/videndum/release-mastermind/issues/60)) ([63c1d7e](https://github.com/videndum/release-mastermind/commit/63c1d7ea27ec7be49ff2f8aaebc6737f6c2f7966)), closes [#59](https://github.com/videndum/release-mastermind/issues/59)
- **release:** issues not found ([#36](https://github.com/videndum/release-mastermind/issues/36)) ([1b3fd6b](https://github.com/videndum/release-mastermind/commit/1b3fd6bb8e8e0ef3f22da1ca917c46ab36576a48))
- **release:** issues not found ([#38](https://github.com/videndum/release-mastermind/issues/38)) ([16b26d7](https://github.com/videndum/release-mastermind/commit/16b26d7b5b28437ab03aaee5a4d3445a4069674e))
- **release:** label management not running ([d78ef0a](https://github.com/videndum/release-mastermind/commit/d78ef0a3075ea3b074808b2b13307a1be4ebc4d9))
- **release:** project not found ([9d8dea7](https://github.com/videndum/release-mastermind/commit/9d8dea7ab822b20b8a4a57a22a9f6edf9b0f81de))
- **release:** project_card ID ([#35](https://github.com/videndum/release-mastermind/issues/35)) ([50048c0](https://github.com/videndum/release-mastermind/commit/50048c036bbbbac6c9062ce569a2c03c8ce1716e))
- **release:** return if !labelName ([8971b6a](https://github.com/videndum/release-mastermind/commit/8971b6a870b809adbb70e28b09357e658498d838))
- **release:** toLowerCase required to check label existance ([f813156](https://github.com/videndum/release-mastermind/commit/f813156ca889f60f22ed4cc27da7a83a525bf8d5))
- **release:** undefined errors ([#73](https://github.com/videndum/release-mastermind/issues/73)) ([11c2e32](https://github.com/videndum/release-mastermind/commit/11c2e3256bbd0579b071c342ed42b2985c494ac6))
- **util:** versioning error [#84](https://github.com/videndum/release-mastermind/issues/84) ([#85](https://github.com/videndum/release-mastermind/issues/85)) ([d3cafb4](https://github.com/videndum/release-mastermind/commit/d3cafb4671e5ab27e55efb60019e6ca8d2b6648a))

### Features

- **convention:** extract conventions ([#64](https://github.com/videndum/release-mastermind/issues/64)) ([7a0add9](https://github.com/videndum/release-mastermind/commit/7a0add95158d3279945e42c6d52eb0f4bdb45d4f))
- enforces conventions ([d739504](https://github.com/videndum/release-mastermind/commit/d7395046e925363d02fa5ec4d8a7341a9d652be6))
- **label:** advanced configs only, and & or ([#57](https://github.com/videndum/release-mastermind/issues/57)) ([dc83523](https://github.com/videndum/release-mastermind/commit/dc835239bbb677190b59b21e580388b281c53673))
- **label:** delete labels ([#23](https://github.com/videndum/release-mastermind/issues/23)) ([47147e7](https://github.com/videndum/release-mastermind/commit/47147e7d5c1d6505906ae95a6b80a102af7edc6d)), closes [#22](https://github.com/videndum/release-mastermind/issues/22)
- **label:** onColumn ([#53](https://github.com/videndum/release-mastermind/issues/53)) ([bdb6d09](https://github.com/videndum/release-mastermind/commit/bdb6d094548019794953ebc26ae191ac2dec3c8c))
- **release:** assign project ([#30](https://github.com/videndum/release-mastermind/issues/30)) ([9bab837](https://github.com/videndum/release-mastermind/commit/9bab83761036be9058429671949b979dd6f22278))
- **release:** hasLabel ([#27](https://github.com/videndum/release-mastermind/issues/27)) ([9469c34](https://github.com/videndum/release-mastermind/commit/9469c34ea2e45f0c0b6f23a370ae4af9360f9370))
- **release:** isLocked ([#69](https://github.com/videndum/release-mastermind/issues/69)) ([7ba2c29](https://github.com/videndum/release-mastermind/commit/7ba2c292fa490b3fbef766805e760c8072d68559))
- **release:** issue conventions ([#18](https://github.com/videndum/release-mastermind/issues/18)) ([3f4ce9c](https://github.com/videndum/release-mastermind/commit/3f4ce9c7b0ccb36a068fba16641f230e5290b2de))
- **release:** merge label mastermind ([#21](https://github.com/videndum/release-mastermind/issues/21)) ([e4a238f](https://github.com/videndum/release-mastermind/commit/e4a238f937a03d810eb15d88cbf4b55351789ba4))
- **release:** project conventions ([#20](https://github.com/videndum/release-mastermind/issues/20)) ([41a73ae](https://github.com/videndum/release-mastermind/commit/41a73ae2887133f0d3ca620effaa7566e03cddc3))
- **release:** sharedConfigs ([#74](https://github.com/videndum/release-mastermind/issues/74)) ([1df3fd1](https://github.com/videndum/release-mastermind/commit/1df3fd1e801eafd56182ad4ac4f67600b0d12eac))
- **release:** synchronise remote boards ([#26](https://github.com/videndum/release-mastermind/issues/26)) ([4d51a9c](https://github.com/videndum/release-mastermind/commit/4d51a9c56acf7790d50d4aa130e870775f779b85))
- **workflow:** update assigned location ([#32](https://github.com/videndum/release-mastermind/issues/32)) ([42716e1](https://github.com/videndum/release-mastermind/commit/42716e16ff105dc66cc275f51f95c56f59e5d499))

# 0.0.0-alpha.3 (2021-07-28)

### Bug Fixes

- **convention-mastermind,label-mastermind,@videndum/release-mastermind:** adds dryRun input field ([43b25e9](https://github.com/videndum/release-mastermind/commit/43b25e91060e23dfc0ea84b5c3943cbc8e8933f1))
- **label:** attempt to fix labeler issues ([cdf67ac](https://github.com/videndum/release-mastermind/commit/cdf67acd9d2c431560bb285f619e026fa5a4e034)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix label-mastermind bug ([#188](https://github.com/videndum/release-mastermind/issues/188)) ([83e25c7](https://github.com/videndum/release-mastermind/commit/83e25c7d706941eb2cce656af148da12e59293da)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix project labelling ([#56](https://github.com/videndum/release-mastermind/issues/56)) ([0815bb4](https://github.com/videndum/release-mastermind/commit/0815bb49352e88c7cda2731e3db7798e808ae102))
- **label:** onColumn ([f3e3fed](https://github.com/videndum/release-mastermind/commit/f3e3fed9b960c2f978189344bdaf7710b65eb956))
- **label:** onColumn ([#55](https://github.com/videndum/release-mastermind/issues/55)) ([767702d](https://github.com/videndum/release-mastermind/commit/767702d6aba1fabf86240970f6ffef33ca1eedb1))
- **release:** config errors causing failure ([#12](https://github.com/videndum/release-mastermind/issues/12)) ([7a7ad52](https://github.com/videndum/release-mastermind/commit/7a7ad5255dfd2ac0345f50e13393a9407f1fdbb6))
- **release:** external project ([#60](https://github.com/videndum/release-mastermind/issues/60)) ([63c1d7e](https://github.com/videndum/release-mastermind/commit/63c1d7ea27ec7be49ff2f8aaebc6737f6c2f7966)), closes [#59](https://github.com/videndum/release-mastermind/issues/59)
- **release:** issues not found ([#36](https://github.com/videndum/release-mastermind/issues/36)) ([1b3fd6b](https://github.com/videndum/release-mastermind/commit/1b3fd6bb8e8e0ef3f22da1ca917c46ab36576a48))
- **release:** issues not found ([#38](https://github.com/videndum/release-mastermind/issues/38)) ([16b26d7](https://github.com/videndum/release-mastermind/commit/16b26d7b5b28437ab03aaee5a4d3445a4069674e))
- **release:** label management not running ([d78ef0a](https://github.com/videndum/release-mastermind/commit/d78ef0a3075ea3b074808b2b13307a1be4ebc4d9))
- **release:** project not found ([9d8dea7](https://github.com/videndum/release-mastermind/commit/9d8dea7ab822b20b8a4a57a22a9f6edf9b0f81de))
- **release:** project_card ID ([#35](https://github.com/videndum/release-mastermind/issues/35)) ([50048c0](https://github.com/videndum/release-mastermind/commit/50048c036bbbbac6c9062ce569a2c03c8ce1716e))
- **release:** return if !labelName ([8971b6a](https://github.com/videndum/release-mastermind/commit/8971b6a870b809adbb70e28b09357e658498d838))
- **release:** toLowerCase required to check label existance ([f813156](https://github.com/videndum/release-mastermind/commit/f813156ca889f60f22ed4cc27da7a83a525bf8d5))
- **release:** undefined errors ([#73](https://github.com/videndum/release-mastermind/issues/73)) ([11c2e32](https://github.com/videndum/release-mastermind/commit/11c2e3256bbd0579b071c342ed42b2985c494ac6))
- **util:** versioning error [#84](https://github.com/videndum/release-mastermind/issues/84) ([#85](https://github.com/videndum/release-mastermind/issues/85)) ([d3cafb4](https://github.com/videndum/release-mastermind/commit/d3cafb4671e5ab27e55efb60019e6ca8d2b6648a))

### Features

- **convention:** extract conventions ([#64](https://github.com/videndum/release-mastermind/issues/64)) ([7a0add9](https://github.com/videndum/release-mastermind/commit/7a0add95158d3279945e42c6d52eb0f4bdb45d4f))
- enforces conventions ([d739504](https://github.com/videndum/release-mastermind/commit/d7395046e925363d02fa5ec4d8a7341a9d652be6))
- **label:** advanced configs only, and & or ([#57](https://github.com/videndum/release-mastermind/issues/57)) ([dc83523](https://github.com/videndum/release-mastermind/commit/dc835239bbb677190b59b21e580388b281c53673))
- **label:** delete labels ([#23](https://github.com/videndum/release-mastermind/issues/23)) ([47147e7](https://github.com/videndum/release-mastermind/commit/47147e7d5c1d6505906ae95a6b80a102af7edc6d)), closes [#22](https://github.com/videndum/release-mastermind/issues/22)
- **label:** onColumn ([#53](https://github.com/videndum/release-mastermind/issues/53)) ([bdb6d09](https://github.com/videndum/release-mastermind/commit/bdb6d094548019794953ebc26ae191ac2dec3c8c))
- **release:** assign project ([#30](https://github.com/videndum/release-mastermind/issues/30)) ([9bab837](https://github.com/videndum/release-mastermind/commit/9bab83761036be9058429671949b979dd6f22278))
- **release:** hasLabel ([#27](https://github.com/videndum/release-mastermind/issues/27)) ([9469c34](https://github.com/videndum/release-mastermind/commit/9469c34ea2e45f0c0b6f23a370ae4af9360f9370))
- **release:** isLocked ([#69](https://github.com/videndum/release-mastermind/issues/69)) ([7ba2c29](https://github.com/videndum/release-mastermind/commit/7ba2c292fa490b3fbef766805e760c8072d68559))
- **release:** issue conventions ([#18](https://github.com/videndum/release-mastermind/issues/18)) ([3f4ce9c](https://github.com/videndum/release-mastermind/commit/3f4ce9c7b0ccb36a068fba16641f230e5290b2de))
- **release:** merge label mastermind ([#21](https://github.com/videndum/release-mastermind/issues/21)) ([e4a238f](https://github.com/videndum/release-mastermind/commit/e4a238f937a03d810eb15d88cbf4b55351789ba4))
- **release:** project conventions ([#20](https://github.com/videndum/release-mastermind/issues/20)) ([41a73ae](https://github.com/videndum/release-mastermind/commit/41a73ae2887133f0d3ca620effaa7566e03cddc3))
- **release:** sharedConfigs ([#74](https://github.com/videndum/release-mastermind/issues/74)) ([1df3fd1](https://github.com/videndum/release-mastermind/commit/1df3fd1e801eafd56182ad4ac4f67600b0d12eac))
- **release:** synchronise remote boards ([#26](https://github.com/videndum/release-mastermind/issues/26)) ([4d51a9c](https://github.com/videndum/release-mastermind/commit/4d51a9c56acf7790d50d4aa130e870775f779b85))
- **workflow:** update assigned location ([#32](https://github.com/videndum/release-mastermind/issues/32)) ([42716e1](https://github.com/videndum/release-mastermind/commit/42716e16ff105dc66cc275f51f95c56f59e5d499))

## 0.0.0-alpha.2 (2021-07-28)

### Features

- **convention:** extract conventions ([#64](https://github.com/videndum/release-mastermind/issues/64)) ([7a0add9](https://github.com/videndum/release-mastermind/commit/7a0add95158d3279945e42c6d52eb0f4bdb45d4f))
- **label:** advanced configs only, and & or ([#57](https://github.com/videndum/release-mastermind/issues/57)) ([dc83523](https://github.com/videndum/release-mastermind/commit/dc835239bbb677190b59b21e580388b281c53673))
- **label:** delete labels ([#23](https://github.com/videndum/release-mastermind/issues/23)) ([47147e7](https://github.com/videndum/release-mastermind/commit/47147e7d5c1d6505906ae95a6b80a102af7edc6d)), closes [#22](https://github.com/videndum/release-mastermind/issues/22)
- **label:** onColumn ([#53](https://github.com/videndum/release-mastermind/issues/53)) ([bdb6d09](https://github.com/videndum/release-mastermind/commit/bdb6d094548019794953ebc26ae191ac2dec3c8c))
- **release:** assign project ([#30](https://github.com/videndum/release-mastermind/issues/30)) ([9bab837](https://github.com/videndum/release-mastermind/commit/9bab83761036be9058429671949b979dd6f22278))
- **release:** hasLabel ([#27](https://github.com/videndum/release-mastermind/issues/27)) ([9469c34](https://github.com/videndum/release-mastermind/commit/9469c34ea2e45f0c0b6f23a370ae4af9360f9370))
- **release:** isLocked ([#69](https://github.com/videndum/release-mastermind/issues/69)) ([7ba2c29](https://github.com/videndum/release-mastermind/commit/7ba2c292fa490b3fbef766805e760c8072d68559))
- **release:** issue conventions ([#18](https://github.com/videndum/release-mastermind/issues/18)) ([3f4ce9c](https://github.com/videndum/release-mastermind/commit/3f4ce9c7b0ccb36a068fba16641f230e5290b2de))
- **release:** merge label mastermind ([#21](https://github.com/videndum/release-mastermind/issues/21)) ([e4a238f](https://github.com/videndum/release-mastermind/commit/e4a238f937a03d810eb15d88cbf4b55351789ba4))
- **release:** project conventions ([#20](https://github.com/videndum/release-mastermind/issues/20)) ([41a73ae](https://github.com/videndum/release-mastermind/commit/41a73ae2887133f0d3ca620effaa7566e03cddc3))
- **release:** sharedConfigs ([#74](https://github.com/videndum/release-mastermind/issues/74)) ([1df3fd1](https://github.com/videndum/release-mastermind/commit/1df3fd1e801eafd56182ad4ac4f67600b0d12eac))
- **release:** synchronise remote boards ([#26](https://github.com/videndum/release-mastermind/issues/26)) ([4d51a9c](https://github.com/videndum/release-mastermind/commit/4d51a9c56acf7790d50d4aa130e870775f779b85))
- **util:** skip delete ([#87](https://github.com/videndum/release-mastermind/issues/87)) ([f6475b0](https://github.com/videndum/release-mastermind/commit/f6475b0bcf0ed60e0661ade674145c5ac1bda42a))
- **workflow:** update assigned location ([#32](https://github.com/videndum/release-mastermind/issues/32)) ([42716e1](https://github.com/videndum/release-mastermind/commit/42716e16ff105dc66cc275f51f95c56f59e5d499))
- enforces conventions ([d739504](https://github.com/videndum/release-mastermind/commit/d7395046e925363d02fa5ec4d8a7341a9d652be6))

### Bug Fixes

- **label:** attempt to fix labeler issues ([cdf67ac](https://github.com/videndum/release-mastermind/commit/cdf67acd9d2c431560bb285f619e026fa5a4e034)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix label-mastermind bug ([#188](https://github.com/videndum/release-mastermind/issues/188)) ([83e25c7](https://github.com/videndum/release-mastermind/commit/83e25c7d706941eb2cce656af148da12e59293da)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix project labelling ([#56](https://github.com/videndum/release-mastermind/issues/56)) ([0815bb4](https://github.com/videndum/release-mastermind/commit/0815bb49352e88c7cda2731e3db7798e808ae102))
- **label:** onColumn ([f3e3fed](https://github.com/videndum/release-mastermind/commit/f3e3fed9b960c2f978189344bdaf7710b65eb956))
- **label:** onColumn ([#55](https://github.com/videndum/release-mastermind/issues/55)) ([767702d](https://github.com/videndum/release-mastermind/commit/767702d6aba1fabf86240970f6ffef33ca1eedb1))
- **release:** config errors causing failure ([#12](https://github.com/videndum/release-mastermind/issues/12)) ([7a7ad52](https://github.com/videndum/release-mastermind/commit/7a7ad5255dfd2ac0345f50e13393a9407f1fdbb6))
- **release:** external project ([#60](https://github.com/videndum/release-mastermind/issues/60)) ([63c1d7e](https://github.com/videndum/release-mastermind/commit/63c1d7ea27ec7be49ff2f8aaebc6737f6c2f7966)), closes [#59](https://github.com/videndum/release-mastermind/issues/59)
- **release:** issues not found ([#36](https://github.com/videndum/release-mastermind/issues/36)) ([1b3fd6b](https://github.com/videndum/release-mastermind/commit/1b3fd6bb8e8e0ef3f22da1ca917c46ab36576a48))
- **release:** issues not found ([#38](https://github.com/videndum/release-mastermind/issues/38)) ([16b26d7](https://github.com/videndum/release-mastermind/commit/16b26d7b5b28437ab03aaee5a4d3445a4069674e))
- **release:** label management not running ([d78ef0a](https://github.com/videndum/release-mastermind/commit/d78ef0a3075ea3b074808b2b13307a1be4ebc4d9))
- **release:** project not found ([9d8dea7](https://github.com/videndum/release-mastermind/commit/9d8dea7ab822b20b8a4a57a22a9f6edf9b0f81de))
- **release:** project_card ID ([#35](https://github.com/videndum/release-mastermind/issues/35)) ([50048c0](https://github.com/videndum/release-mastermind/commit/50048c036bbbbac6c9062ce569a2c03c8ce1716e))
- **release:** return if !labelName ([8971b6a](https://github.com/videndum/release-mastermind/commit/8971b6a870b809adbb70e28b09357e658498d838))
- **release:** toLowerCase required to check label existance ([f813156](https://github.com/videndum/release-mastermind/commit/f813156ca889f60f22ed4cc27da7a83a525bf8d5))
- **release:** undefined errors ([#73](https://github.com/videndum/release-mastermind/issues/73)) ([11c2e32](https://github.com/videndum/release-mastermind/commit/11c2e3256bbd0579b071c342ed42b2985c494ac6))
- **util:** versioning error ([c011ff2](https://github.com/videndum/release-mastermind/commit/c011ff2e03e11a3c40b026255b240fe10e03a5ff))
- **util:** versioning error [#84](https://github.com/videndum/release-mastermind/issues/84) ([#85](https://github.com/videndum/release-mastermind/issues/85)) ([d3cafb4](https://github.com/videndum/release-mastermind/commit/d3cafb4671e5ab27e55efb60019e6ca8d2b6648a))

## 0.0.0-alpha.1 (2021-07-28)

### Features

- **convention:** extract conventions ([#64](https://github.com/videndum/release-mastermind/issues/64)) ([7a0add9](https://github.com/videndum/release-mastermind/commit/7a0add95158d3279945e42c6d52eb0f4bdb45d4f))
- **label:** advanced configs only, and & or ([#57](https://github.com/videndum/release-mastermind/issues/57)) ([dc83523](https://github.com/videndum/release-mastermind/commit/dc835239bbb677190b59b21e580388b281c53673))
- **label:** delete labels ([#23](https://github.com/videndum/release-mastermind/issues/23)) ([47147e7](https://github.com/videndum/release-mastermind/commit/47147e7d5c1d6505906ae95a6b80a102af7edc6d)), closes [#22](https://github.com/videndum/release-mastermind/issues/22)
- **label:** onColumn ([#53](https://github.com/videndum/release-mastermind/issues/53)) ([bdb6d09](https://github.com/videndum/release-mastermind/commit/bdb6d094548019794953ebc26ae191ac2dec3c8c))
- **release:** assign project ([#30](https://github.com/videndum/release-mastermind/issues/30)) ([9bab837](https://github.com/videndum/release-mastermind/commit/9bab83761036be9058429671949b979dd6f22278))
- **release:** hasLabel ([#27](https://github.com/videndum/release-mastermind/issues/27)) ([9469c34](https://github.com/videndum/release-mastermind/commit/9469c34ea2e45f0c0b6f23a370ae4af9360f9370))
- **release:** isLocked ([#69](https://github.com/videndum/release-mastermind/issues/69)) ([7ba2c29](https://github.com/videndum/release-mastermind/commit/7ba2c292fa490b3fbef766805e760c8072d68559))
- **release:** issue conventions ([#18](https://github.com/videndum/release-mastermind/issues/18)) ([3f4ce9c](https://github.com/videndum/release-mastermind/commit/3f4ce9c7b0ccb36a068fba16641f230e5290b2de))
- **release:** merge label mastermind ([#21](https://github.com/videndum/release-mastermind/issues/21)) ([e4a238f](https://github.com/videndum/release-mastermind/commit/e4a238f937a03d810eb15d88cbf4b55351789ba4))
- **release:** project conventions ([#20](https://github.com/videndum/release-mastermind/issues/20)) ([41a73ae](https://github.com/videndum/release-mastermind/commit/41a73ae2887133f0d3ca620effaa7566e03cddc3))
- **release:** sharedConfigs ([#74](https://github.com/videndum/release-mastermind/issues/74)) ([1df3fd1](https://github.com/videndum/release-mastermind/commit/1df3fd1e801eafd56182ad4ac4f67600b0d12eac))
- **release:** synchronise remote boards ([#26](https://github.com/videndum/release-mastermind/issues/26)) ([4d51a9c](https://github.com/videndum/release-mastermind/commit/4d51a9c56acf7790d50d4aa130e870775f779b85))
- **util:** skip delete ([#87](https://github.com/videndum/release-mastermind/issues/87)) ([f6475b0](https://github.com/videndum/release-mastermind/commit/f6475b0bcf0ed60e0661ade674145c5ac1bda42a))
- **workflow:** update assigned location ([#32](https://github.com/videndum/release-mastermind/issues/32)) ([42716e1](https://github.com/videndum/release-mastermind/commit/42716e16ff105dc66cc275f51f95c56f59e5d499))
- enforces conventions ([d739504](https://github.com/videndum/release-mastermind/commit/d7395046e925363d02fa5ec4d8a7341a9d652be6))

### Bug Fixes

- **label:** fix label-mastermind bug ([#188](https://github.com/videndum/release-mastermind/issues/188)) ([83e25c7](https://github.com/videndum/release-mastermind/commit/83e25c7d706941eb2cce656af148da12e59293da)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix project labelling ([#56](https://github.com/videndum/release-mastermind/issues/56)) ([0815bb4](https://github.com/videndum/release-mastermind/commit/0815bb49352e88c7cda2731e3db7798e808ae102))
- **label:** onColumn ([f3e3fed](https://github.com/videndum/release-mastermind/commit/f3e3fed9b960c2f978189344bdaf7710b65eb956))
- **label:** onColumn ([#55](https://github.com/videndum/release-mastermind/issues/55)) ([767702d](https://github.com/videndum/release-mastermind/commit/767702d6aba1fabf86240970f6ffef33ca1eedb1))
- **release:** config errors causing failure ([#12](https://github.com/videndum/release-mastermind/issues/12)) ([7a7ad52](https://github.com/videndum/release-mastermind/commit/7a7ad5255dfd2ac0345f50e13393a9407f1fdbb6))
- **release:** external project ([#60](https://github.com/videndum/release-mastermind/issues/60)) ([63c1d7e](https://github.com/videndum/release-mastermind/commit/63c1d7ea27ec7be49ff2f8aaebc6737f6c2f7966)), closes [#59](https://github.com/videndum/release-mastermind/issues/59)
- **release:** issues not found ([#36](https://github.com/videndum/release-mastermind/issues/36)) ([1b3fd6b](https://github.com/videndum/release-mastermind/commit/1b3fd6bb8e8e0ef3f22da1ca917c46ab36576a48))
- **release:** issues not found ([#38](https://github.com/videndum/release-mastermind/issues/38)) ([16b26d7](https://github.com/videndum/release-mastermind/commit/16b26d7b5b28437ab03aaee5a4d3445a4069674e))
- **release:** label management not running ([d78ef0a](https://github.com/videndum/release-mastermind/commit/d78ef0a3075ea3b074808b2b13307a1be4ebc4d9))
- **release:** project not found ([9d8dea7](https://github.com/videndum/release-mastermind/commit/9d8dea7ab822b20b8a4a57a22a9f6edf9b0f81de))
- **release:** project_card ID ([#35](https://github.com/videndum/release-mastermind/issues/35)) ([50048c0](https://github.com/videndum/release-mastermind/commit/50048c036bbbbac6c9062ce569a2c03c8ce1716e))
- **release:** return if !labelName ([8971b6a](https://github.com/videndum/release-mastermind/commit/8971b6a870b809adbb70e28b09357e658498d838))
- **release:** toLowerCase required to check label existance ([f813156](https://github.com/videndum/release-mastermind/commit/f813156ca889f60f22ed4cc27da7a83a525bf8d5))
- **release:** undefined errors ([#73](https://github.com/videndum/release-mastermind/issues/73)) ([11c2e32](https://github.com/videndum/release-mastermind/commit/11c2e3256bbd0579b071c342ed42b2985c494ac6))
- **util:** versioning error ([c011ff2](https://github.com/videndum/release-mastermind/commit/c011ff2e03e11a3c40b026255b240fe10e03a5ff))
- **util:** versioning error [#84](https://github.com/videndum/release-mastermind/issues/84) ([#85](https://github.com/videndum/release-mastermind/issues/85)) ([d3cafb4](https://github.com/videndum/release-mastermind/commit/d3cafb4671e5ab27e55efb60019e6ca8d2b6648a))

## 0.0.0-alpha.0 (2021-07-28)

### Features

- **convention:** extract conventions ([#64](https://github.com/videndum/release-mastermind/issues/64)) ([7a0add9](https://github.com/videndum/release-mastermind/commit/7a0add95158d3279945e42c6d52eb0f4bdb45d4f))
- **label:** advanced configs only, and & or ([#57](https://github.com/videndum/release-mastermind/issues/57)) ([dc83523](https://github.com/videndum/release-mastermind/commit/dc835239bbb677190b59b21e580388b281c53673))
- **label:** delete labels ([#23](https://github.com/videndum/release-mastermind/issues/23)) ([47147e7](https://github.com/videndum/release-mastermind/commit/47147e7d5c1d6505906ae95a6b80a102af7edc6d)), closes [#22](https://github.com/videndum/release-mastermind/issues/22)
- **label:** onColumn ([#53](https://github.com/videndum/release-mastermind/issues/53)) ([bdb6d09](https://github.com/videndum/release-mastermind/commit/bdb6d094548019794953ebc26ae191ac2dec3c8c))
- **release:** assign project ([#30](https://github.com/videndum/release-mastermind/issues/30)) ([9bab837](https://github.com/videndum/release-mastermind/commit/9bab83761036be9058429671949b979dd6f22278))
- **release:** hasLabel ([#27](https://github.com/videndum/release-mastermind/issues/27)) ([9469c34](https://github.com/videndum/release-mastermind/commit/9469c34ea2e45f0c0b6f23a370ae4af9360f9370))
- **release:** isLocked ([#69](https://github.com/videndum/release-mastermind/issues/69)) ([7ba2c29](https://github.com/videndum/release-mastermind/commit/7ba2c292fa490b3fbef766805e760c8072d68559))
- **release:** issue conventions ([#18](https://github.com/videndum/release-mastermind/issues/18)) ([3f4ce9c](https://github.com/videndum/release-mastermind/commit/3f4ce9c7b0ccb36a068fba16641f230e5290b2de))
- **release:** merge label mastermind ([#21](https://github.com/videndum/release-mastermind/issues/21)) ([e4a238f](https://github.com/videndum/release-mastermind/commit/e4a238f937a03d810eb15d88cbf4b55351789ba4))
- **release:** project conventions ([#20](https://github.com/videndum/release-mastermind/issues/20)) ([41a73ae](https://github.com/videndum/release-mastermind/commit/41a73ae2887133f0d3ca620effaa7566e03cddc3))
- **release:** sharedConfigs ([#74](https://github.com/videndum/release-mastermind/issues/74)) ([1df3fd1](https://github.com/videndum/release-mastermind/commit/1df3fd1e801eafd56182ad4ac4f67600b0d12eac))
- **release:** synchronise remote boards ([#26](https://github.com/videndum/release-mastermind/issues/26)) ([4d51a9c](https://github.com/videndum/release-mastermind/commit/4d51a9c56acf7790d50d4aa130e870775f779b85))
- **util:** skip delete ([#87](https://github.com/videndum/release-mastermind/issues/87)) ([f6475b0](https://github.com/videndum/release-mastermind/commit/f6475b0bcf0ed60e0661ade674145c5ac1bda42a))
- **workflow:** update assigned location ([#32](https://github.com/videndum/release-mastermind/issues/32)) ([42716e1](https://github.com/videndum/release-mastermind/commit/42716e16ff105dc66cc275f51f95c56f59e5d499))
- enforces conventions ([d739504](https://github.com/videndum/release-mastermind/commit/d7395046e925363d02fa5ec4d8a7341a9d652be6))

### Bug Fixes

- **label:** fix label-mastermind bug ([#188](https://github.com/videndum/release-mastermind/issues/188)) ([83e25c7](https://github.com/videndum/release-mastermind/commit/83e25c7d706941eb2cce656af148da12e59293da)), closes [#166](https://github.com/videndum/release-mastermind/issues/166)
- **label:** fix project labelling ([#56](https://github.com/videndum/release-mastermind/issues/56)) ([0815bb4](https://github.com/videndum/release-mastermind/commit/0815bb49352e88c7cda2731e3db7798e808ae102))
- **label:** onColumn ([f3e3fed](https://github.com/videndum/release-mastermind/commit/f3e3fed9b960c2f978189344bdaf7710b65eb956))
- **label:** onColumn ([#55](https://github.com/videndum/release-mastermind/issues/55)) ([767702d](https://github.com/videndum/release-mastermind/commit/767702d6aba1fabf86240970f6ffef33ca1eedb1))
- **release:** config errors causing failure ([#12](https://github.com/videndum/release-mastermind/issues/12)) ([7a7ad52](https://github.com/videndum/release-mastermind/commit/7a7ad5255dfd2ac0345f50e13393a9407f1fdbb6))
- **release:** external project ([#60](https://github.com/videndum/release-mastermind/issues/60)) ([63c1d7e](https://github.com/videndum/release-mastermind/commit/63c1d7ea27ec7be49ff2f8aaebc6737f6c2f7966)), closes [#59](https://github.com/videndum/release-mastermind/issues/59)
- **release:** issues not found ([#36](https://github.com/videndum/release-mastermind/issues/36)) ([1b3fd6b](https://github.com/videndum/release-mastermind/commit/1b3fd6bb8e8e0ef3f22da1ca917c46ab36576a48))
- **release:** issues not found ([#38](https://github.com/videndum/release-mastermind/issues/38)) ([16b26d7](https://github.com/videndum/release-mastermind/commit/16b26d7b5b28437ab03aaee5a4d3445a4069674e))
- **release:** label management not running ([d78ef0a](https://github.com/videndum/release-mastermind/commit/d78ef0a3075ea3b074808b2b13307a1be4ebc4d9))
- **release:** project not found ([9d8dea7](https://github.com/videndum/release-mastermind/commit/9d8dea7ab822b20b8a4a57a22a9f6edf9b0f81de))
- **release:** project_card ID ([#35](https://github.com/videndum/release-mastermind/issues/35)) ([50048c0](https://github.com/videndum/release-mastermind/commit/50048c036bbbbac6c9062ce569a2c03c8ce1716e))
- **release:** return if !labelName ([8971b6a](https://github.com/videndum/release-mastermind/commit/8971b6a870b809adbb70e28b09357e658498d838))
- **release:** toLowerCase required to check label existance ([f813156](https://github.com/videndum/release-mastermind/commit/f813156ca889f60f22ed4cc27da7a83a525bf8d5))
- **release:** undefined errors ([#73](https://github.com/videndum/release-mastermind/issues/73)) ([11c2e32](https://github.com/videndum/release-mastermind/commit/11c2e3256bbd0579b071c342ed42b2985c494ac6))
- **util:** versioning error ([c011ff2](https://github.com/videndum/release-mastermind/commit/c011ff2e03e11a3c40b026255b240fe10e03a5ff))
- **util:** versioning error [#84](https://github.com/videndum/release-mastermind/issues/84) ([#85](https://github.com/videndum/release-mastermind/issues/85)) ([d3cafb4](https://github.com/videndum/release-mastermind/commit/d3cafb4671e5ab27e55efb60019e6ca8d2b6648a))
