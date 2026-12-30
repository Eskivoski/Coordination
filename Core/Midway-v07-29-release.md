# M07-29 · Rehearse release, recovery and rollback

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Complete · deployed and verified · [issue #31](https://github.com/Eskivoski/Coordination/issues/31) |
| Work area | Core · H |
| Scope | Core · scripts/{pilot-release,midway-release,midway-install}.cjs and deployment records |
| Requires | [28](../Scenarios/Midway-v07-28-acceptance.md) |
| Unlocks | [Production website review #97](https://github.com/Eskivoski/Coordination/issues/97) |
| Related work | [Core #173](https://github.com/Eskivoski/Core/pull/173) · [Core #174](https://github.com/Eskivoski/Core/pull/174) |

## Goal

Produce a reproducible candidate and a reversible operational handoff.

## Implementation

Rebuild from reviewed commits twice. Replace stale paired-package pins with verified artifacts and document loader support for every retained room version. Rehearse installation on a disposable service with synthetic old and new saves. Exercise rollback including saves created after activation. Keep recovery data outside the application bundle.

## Acceptance criteria

- [x] Verify equal file hashes and package manifests, solo and PvP start and resume, current public assets and rejection of a mismatched package.
- [x] Prove older binaries never overwrite newer saves.
- [x] If they cannot read them, retain a compatible service path before promotion.
- [x] Record activation and abort steps for a separately authorized deployment.

## Production rollout

[Midway 1942 · v6/5](https://eskivoski.infotec.cc/play/midway/?scenarioId=midway-1942) went live on 2026-12-30 at 19:44:15 UTC. The installed service selects scenario 6 / rules 5 for new demo, solo and PvP rooms. It looks up existing rooms by their saved definition. All three retained rooms use E01 4/3, organization format 2. They keep the same map, rules, seats and history. Both editions use the v.07 interface.

| Reviewed input | Production revision |
| --- | --- |
| [Core](https://github.com/Eskivoski/Core/commit/5254b4e0f347435eb77e77a9ec7553bf1ecd3649) | `5254b4e0f347435eb77e77a9ec7553bf1ecd3649` · tree `47a9b480c009b262a224f3168e7f927404baf97c` |
| [Library](https://github.com/Eskivoski/Library/commit/f0d340a2036a383ceea1247df929df2099dfe68a) | `f0d340a2036a383ceea1247df929df2099dfe68a` |
| [Website](https://github.com/Eskivoski/Website/commit/1712df73520559ea8dcc2fa78551b3d43a6d06a9) | `1712df73520559ea8dcc2fa78551b3d43a6d06a9` |
| Source manifest · 664 files | `c1721315350f71234f7e460836f04cfa81579323a2c3d557f1c23b29cbdda8f2` |
| Runtime manifest · 175 files | `1d9b86de9e550b7871cf8cf10590750a10a34d9784550daf2f4671566f78b118` |
| Runtime ZIP | `b7a862253ca4816a536b56799b3a68bfc8ff3184ba67ca22357e3e90244ce3d0` |
| New 6/5 definition | `1baa2204318b8781f60b3198bbb9fa187a5b5974c5137173a1a1bc5137d1d2e2` |
| Retained 4/3 definition | `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279` |

### Integrated checks

- [Core #227](https://github.com/Eskivoski/Core/pull/227) enabled explicit HTTPS media delivery. [Core #229](https://github.com/Eskivoski/Core/pull/229) registered the two readers. [Core #230](https://github.com/Eskivoski/Core/pull/230) exercised the browser after activation. [Core #228](https://github.com/Eskivoski/Core/pull/228) packaged both definitions and checked the installer. The service runs with `MIDWAY_V07_RULES=1` and `MIDWAY_V07_PUBLIC_ASSETS=1`. The reference-only setting remains off.
- The combined rehearsal passed 516 Core tests, three browser activation cases and eight release checks. The browser switched editions, recovered both PvP formats and compared private views and both replays through minute 420. The installed tests used local identities. A subsequent packaging check caught a stray empty directory in the missing-validator test. The corrected export and install suites passed 18/18.
- Two builds from the merged revisions reproduced both manifests. All 175 installed files matched the rehearsed payload. Seven final service and runtime checks passed. The [release fixture](https://github.com/Eskivoski/Core/blob/5254b4e0f347435eb77e77a9ec7553bf1ecd3649/tests/fixtures/m07-29-packages.cjs) accepts `M07_RELEASE_V07_PINS` with the Core commit, source digest and runtime digest above, joined by colons. Keep the historical checkouts and their pins separate.
- On the VPS the previous manifest matched the historical package. Two rooms were in setup and one was paused. Every host binding passed the current access and retention checks. A private copy started and stopped cleanly on the candidate. All saved fields, four profiles and zero invitations matched. The cutover verified a private backup, stopped the old writer and checked the stopped state before starting the new writer in a separate data directory. Only `pilot-access.js` changed among 26 Website files.
- The live service reported zero automatic restarts and no recovery errors. The external check matched SHA-256 for 78 HTTPS URLs, including all 17 media assets. The public configuration supplied the 6/5 digest. Chrome showed **Midway 1942 · v6/5** and the sign-in form. My Games required authentication. The old renderer and private source paths returned 404.

### Recovery after activation

The service unit points to the new release and its private environment file selects the active generation. Read the running process settings to locate both the current room directory and SQLite database. The former data directory and pre-switch copies are historical. Keep them protected. Never restart the earlier writer against current data or replace newer progress with those copies.

If service recovery is required, stop admissions and the writer, checkpoint the complete current generation and current authorization inputs, then restore a separate copy on the verified dual installation with both production flags and the existing organization settings. Check the room identities, seat access, clocks, history, notes, entitlements and matching Website before opening traffic. The previous binary cannot resume 6/5 saves. Preserve both generations and recover forward if any 6/5 room or newer activity exists.

No real account was used to play or resume a live game. [Website review #97](https://github.com/Eskivoski/Coordination/issues/97) tracks human play, physical devices, accessibility and balance observations separately.

## Production decision

On 2026-12-30 the owner authorized deployment of the full v.07 game and [confirmed ownership of the website media](../Library/Midway-v07-15-assets.md#production-use). Use scenario 6 / rules 5 for new rooms. Retain the original definition, history and access controls of every existing room. Verify both cohorts on the installed service and an isolated restore before switching traffic. Track player observations in [#97](https://github.com/Eskivoski/Coordination/issues/97) after activation.

The reports below describe earlier rehearsals on E01. Their publication holds apply to those builds. Authorization does not establish that the new build was installed or that the production inventory passed.

## Historical rehearsal handoff

Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff). The earlier private rehearsal did not include live inventory. See [Production rollout](#production-rollout) for the later operational evidence.

[Coordination #94](https://github.com/Eskivoski/Coordination/pull/94) records the [rehearsal evidence](https://github.com/Eskivoski/Coordination/commit/0457759b8f33591202883e74af6e309b5c7fe693). See the [M07-28 central checks](https://github.com/Eskivoski/Coordination/blob/b415fa03c452f44b7979acd5d366bf9fcb5f9b02/Scenarios/Midway-v07-28-technical.md) for separate simulation results and outstanding player review.

## Central verification after the report fix

The integrated rehearsal passed for the pinned E01 4/3 package below. **This earlier package was held.** The offline 6/5 preview has no installed reader. The [technical review](../Scenarios/Midway-v07-28-acceptance.md) is complete. Confirm the compatible service path, public reuse permission and a separate deployment decision before activation. Player checks move to the [production website review #97](https://github.com/Eskivoski/Coordination/issues/97) after rollout.

| Input | Commit | Tree |
| --- | --- | --- |
| [Core #226](https://github.com/Eskivoski/Core/pull/226) | `6fad869c74d182e9a73202bbc253783e0956e15d` | `ae289b70f60c4b904527633597e48dc34df0b2d0` |
| [Library](https://github.com/Eskivoski/Library/commit/f0d340a2036a383ceea1247df929df2099dfe68a) | `f0d340a2036a383ceea1247df929df2099dfe68a` | `cd5acb170b22873a77d4f41de0d19348e8f14af5` |
| [Website #46](https://github.com/Eskivoski/Website/pull/46) | `1712df73520559ea8dcc2fa78551b3d43a6d06a9` | `5346b47dd556cf6667b3eb20a5c42615793f2a96` |

| Verified output | Files | Manifest SHA-256 |
| --- | ---: | --- |
| V05 source | 662 | `97a0f43f3867168f7dc6872be61a4d25b1e0f6dc434d92ebfa948346bdb529f6` |
| L03 runtime and L06 installation | 170 | `ecdfedaecb5afb593a4c5749c667c8b886bc20cc2f0380f0ca33dc4c4f1896cf` |

Two exports matched file by file, including the manifests. Both independently rebuilt installations reproduced the digests. Compared with the #220 runtime, 169 files retained identical paths and bytes. Only `Core/interface/web/v07/board.css` changed, to SHA-256 `55ed12ec6ec02b661bb09ff93825c815d991edf8f53b755383789b194465e37b`. [Core #225](https://github.com/Eskivoski/Core/pull/225) keeps the urgent actions visible above a long history. The map, scenario fingerprint and save formats are unchanged.

[Core #223](https://github.com/Eskivoski/Core/pull/223) and #226 admitted six exact source paths for reviewed Battle over Britain prototypes. None entered the runtime. Use the pinned Library commit. A later check against `c97de3c8344bbb185cade08250393639f1734cf9` rejected the new v.16 source path before export. That HTML is the only change from the rehearsal input. Preserve the path checks and review any additional source separately.

### Results and reproduction

[Core #224](https://github.com/Eskivoski/Core/pull/224) merged at `d966cefdcd1f938264c200bc7c46c6e4d9e109bb` after six rollback checks and 21 fixture regressions. [Coordination #94](https://github.com/Eskivoski/Coordination/pull/94) merged at `19a1d9e6c575ef3efbf71db01b05abc429f7ec62`. Central review then repeated the following checks after integrating #225 and #226. Counts are separate runs with overlapping coverage. Each finished with zero failures and zero skips.

| Check | Passed | Observation |
| --- | ---: | --- |
| V05 on the combined tree before merge | 7 | Exported the reviewed bytes and rejected neighboring names. The local merge commit had different provenance, so only the post-merge digests above identify this package. |
| L01, L03 and L06 | 25 | Service start, runtime selection, manifest tampering, installation failures and preservation of occupied destinations |
| Installed assets, retired board checks and HTTPS PvP | 6 | Identical replay through 421 frames, one action per click, opt-in assets only |
| Installed organized HTTPS PvP | 1 | Identical replay through 422 frames |
| Rebuilt installations with the current pins | 6 | Crossed packages failed closed. Both save formats survived solo and PvP restarts and the cold-copy rollback. The original preview reader resumed 6/5 after all three installed readers rejected incompatible files. |

The non-overwrite check covers incompatible 6/5, expired and future-format saves on disposable copies. The older service can write compatible E01 saves. In both E01 formats, the private chart survived a write by Prior and returned on the current service. Prior still cannot show it or save a chart edit. **Do not give an old installation write access to the active store.** Keep a compatible service for each retained cohort and use the [activation and abort procedure](#activation-and-abort-procedure). The rehearsal used synthetic rooms on loopback. It cannot certify an inventory of live rooms.

For the integrated run, follow the [rehearsal recipe](Midway-v07-29-rehearsal.md#repeat-in-a-new-laboratory) with the three commits above. The clean `Release220` tool worktree and the separate disposable Core test worktree both start at the new Core commit. The directory name is fixed in the test. In the disposable test worktree only, replace the five values of `current` in [the package fixture](https://github.com/Eskivoski/Core/blob/6fad869c74d182e9a73202bbc253783e0956e15d/tests/fixtures/m07-29-packages.cjs) with the three commits and two manifest digests above. Leave `previous`, `original`, the prior tool worktrees, the Coordination clock revision and every assertion unchanged. Check that the local diff is exactly five changed lines. Use the new digests for `L03_V17_SHA256` and `MIDWAY_RUNTIME_SHA256`. Repeat the package builder, release tests, installer checks and both L05 configurations. Keep all output private and outside the worktrees.

## Private rehearsal on the #220 inputs

[Issue #31](https://github.com/Eskivoski/Coordination/issues/31) · [Core #224](https://github.com/Eskivoski/Core/pull/224) at [`00558161f94341963d4bec385fdd1d11e8caa869`](https://github.com/Eskivoski/Core/commit/00558161f94341963d4bec385fdd1d11e8caa869) · [Commands and test counts](Midway-v07-29-rehearsal.md)

**Historical hold.** The earlier installed package creates **E01, scenario 4 / rules 3**, using the v.07 board. **Scenario 6 / rules 5** ran only in a local test process with the full source Library. There is no 6/5 installed reader, writer or release channel. The remaining requirements are a compatible service for retained rooms, [reuse permission](../Library/Midway-v07-15-assets.md#provenance-and-reuse), and a separate deployment decision.

### Verified inputs and artifacts

The test worktree and the exported application have different commits. Coordination input was `c8ff8ab72828bc40eb901527640adaa02eba1525`. The [builder](https://github.com/Eskivoski/Core/blob/00558161f94341963d4bec385fdd1d11e8caa869/tests/fixtures/m07-29-packages.cjs) reads pinned Git objects and uses separate clean tool worktrees. It keeps the [pre-retirement package](Midway-v07-27-retirement.md#central-verification) independent of later Library and Website changes. The stacked 5/4 drafts [#173](https://github.com/Eskivoski/Core/pull/173) and [#174](https://github.com/Eskivoski/Core/pull/174) are historical references. Their paired installer, digest and edition switch do not apply here.

| Copy | Core | Library | Website |
| --- | --- | --- | --- |
| A and B, independent v.07 builds | `04a118cbdca6793ae6da2f886d401df335c7565d` | `756fb4254fc48a981fe9a844769a2a8247d23631` | `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |
| Prior, before board retirement | `a57cfce926f5d234c0738eec92c3f4ce4b5d02d3` | `756fb4254fc48a981fe9a844769a2a8247d23631` | `cdb67e4d90c20491d0d97bba1c306a83522e0d06` |
| Historical, reconstructed E01 | `e7e5e30e2dc72372918aae9e3db6d53ca84ecc41` | `5947e22108dd25724a437157cfbabfe8da982425` | `e1cbfe687b015c8551eced4cfb84e36603c8b890` |

| Copy | V05 source files and manifest SHA-256 | L03 runtime files and manifest SHA-256 after L06 installation |
| --- | --- | --- |
| A and B | 654 · `ea536a2bed693e9471d180fa8d6f09c91c14d59a7e6d2d5765f03467384da249` | 170 · `b6f663c133876a665d8e27b2267a62981dd01d3a614a32d4aa704b5c9e9face6` |
| Prior | 679 · `ac712b9399bb542f5a48976bc4f6a0ee5cfab5bf5944429a73876e10491cbc91` | 143 · `4ea77a5f0db738c3c6db885b35c6b854c4f0dd9276ec12cc9d9342af2d262335` |
| Historical | 571 · `387158e280aee0bf1e0a3c580bf256aa6c3f59991831a565f6311d6da6ee193c` | 123 · `89bcea937b903ba342266469c3ce982ef0cdfbde072c69f18c0d82b52d524eed` |

Each count excludes its own manifest. A and B matched on every path and SHA-256 at all three stages. Their installed trees contain 60 Core, 84 Library and 26 Website files. Historical's own exporter stopped at `Core/docs/master/images/groups/sightings.png`. Prior's reviewed tools exported, built and installed the unchanged historical commits. Historical's original runtime verifier independently accepted the result. This reconstruction makes no assertion about bytes currently served anywhere.

These digests describe the pinned exercise only. The later V05 exporter in [Core #223](https://github.com/Eskivoski/Core/pull/223) at `946cbb315a8ab28c04c5adb99b25947e2205e0ae`, [Website #46](https://github.com/Eskivoski/Website/pull/46) at `1712df73520559ea8dcc2fa78551b3d43a6d06a9` and subsequent acceptance fixes require a separate central build record. Never substitute a later branch tip under one of these digests.

### Recovery findings

- For each save/history format, Historical started one solo and one sponsored PvP room. A resumed both and added a second pair. B recovered all four from stopped copies. Prior advanced independent copies of all four. A then reopened those copies and advanced again. Both seats had to agree after PvP restart. Old orders failed, stale and failed checkpoints preserved the previous bytes, and the private charts returned to their owners. Each stopped copy included private configuration, room files and the profile and invitation database. SQLite integrity, foreign keys, sponsorship and seat bindings passed. A revoked host blocked guest access.
- **Prior cannot provide full service for a v.07 save.** It accepts the same 4/3 identity and can write it. The initial comparison failed for both formats because Prior omitted the saved chart. Its checkpoint route returned 404. The files retained the notes and revisions through a write, and A exposed them again. Treat the older process as a writer even during recovery. Give it only a disposable copy. Keep a verified v.07 service available for the latest saves.
- Completing the post-cutover PvP room on B with an assisted simulation clock produced identical replay hashes for both seats across B, Prior and A, through minute 420. Standard and organized rooms yielded 421 and 422 frames respectively. A separate installed browser run matched those counts.
- The [6/5 test process](https://github.com/Eskivoski/Core/blob/00558161f94341963d4bec385fdd1d11e8caa869/tests/fixtures/m07-12-room.cjs) saved solo and PvP at minute 1 in both formats, including an actual split for 2/2. For each format, Historical, Prior and A each received four disposable files, including an expired copy and a future save version. All 24 file checks preserved their hashes. Owners received 409 for state, orders, deletion and replay. Outsiders received 404 for state. The original preview reader recovered the valid files, preserved the history prefix and private charts, advanced with consent and saved again at minute 2. A test reader cannot serve retained production rooms.

### Reader and routing requirements

Inventory the full scenario, ruleset, definition schema and SHA-256, save/history pair, organization policy, account bindings and original package for **every** stopped file. Use the complete [definition hashes](https://github.com/Eskivoski/Core/blob/04a118cbdca6793ae6da2f886d401df335c7565d/tests/midway-archive-readers.cjs) and [archive revision map](https://github.com/Eskivoski/Core/blob/04a118cbdca6793ae6da2f886d401df335c7565d/docs/midway-room-versions.md). The installed entry point has one Library root and forbids an external scenario catalog. The multi-root source tests establish reader behavior only.

| Scenario / rules | Verified recovery path |
| --- | --- |
| Unversioned IC 004 | Retain the compatible original root and legacy bindings. Only files lacking all three format markers qualify. Preserve partial headers for investigation. |
| 1/1 | Legacy, Pilot and V1 are distinct. Use their exact roots. Legacy supports standard saves only. Pilot and V1 passed standard and organized recovery. |
| 2/1 and 3/2 | V2 and V3 respectively, both formats. Keep a matching service and store for these rooms. The archived and current reader tests covered 13 checkpoints in both catalog orders plus three earlier 4/3 launch and withdrawal cases. |
| 4/3 | A and B use definition `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`. Use 1/1 for standard rooms. Keep 2/2 organization and the saved grouping policy enabled where required. Turning off organization blocked recovery without modifying the files. |
| 5/4 | Use only the original matched Core2/D2, Core3/D3, Core4/D4, Core5/D5 or DraftCore/Draft pair. All ten generated files continued under their own readers and were rejected intact by the current source catalog. |
| 6/5 | Definition `1baa2204318b8781f60b3198bbb9fa187a5b5974c5137173a1a1bc5137d1d2e2`. Preserve the source and preview fixtures separately. Block promotion if a real save needs this reader. |
| Unknown or inconsistent | Quarantine unchanged, including expired and unlisted files. Never edit the header, convert fuel or distances, or infer a reader from the board. |

### Activation and abort procedure

1. **Keep admissions closed** until compatible routing, reuse permission and a separate deployment decision are recorded. The archive contains the restricted artwork and sound even with the media route off. The switch for private loopback tests cannot enable a public board. Require a reviewed, authorized public asset path and a new verification of the final integrated inputs.
2. **Prepare the rollback path first.** Retain each matching Website, Core, Library, tool revision, release record and private configuration. Inventory the actual proxy routes, updater, restart policy, users, permissions and stores. Freeze new sessions and commands, pause clocks, drain requests, stop all writers and confirm exit. Make a protected consistent checkpoint including room files, journals, WAL/SHM, SQLite, grants, revocations and key recovery material outside every web root and package. Hash it and test restoration on an independent copy. Reconcile pending writes before any opening.
3. **Stage an independent installation.** Repeat the two exports and [L06 verification](https://github.com/Eskivoski/Core/blob/00558161f94341963d4bec385fdd1d11e8caa869/docs/l06-midway-install.md) in new directories using the externally approved digests. Serve only the matching Website and route `/play/midway` to the validated service. Keep the application read-only. Assign one writer per private store and deny all old binaries access to later stores. Keep incompatible cohorts isolated behind their verified compatible service. Block cutover if an existing room cannot be routed and reauthenticated safely.
4. **Before opening**, verify actual served bytes and configuration, saved identities and time, grants, guest ownership, invitation quotas, consent, notes, both replay perspectives, privacy, restart and new saves. Check old and new links under the intended origin. Switch the matched site and service together only after the authorized checks pass. Monitor recovery errors, asset mismatches and unexpected writes.
5. **Abort on any discrepancy.** Stop admissions and the writer, isolate partial installs, capture another consistent checkpoint and protect both generations. With zero intervening writes proven, restore the verified original pair and matching state on a new path. With progress, exercise the prior package only on a clone of the latest stopped data. If a reader, chart, consent, replay, account or entitlement check fails, keep traffic closed and recover forward on the last fully compatible installation. Never replace newer data with the earlier backup. Reverify before reopening. Roll back whole packages, never a renderer flag.

After authorized web activation, record the served build and edition in the [production website review #97](https://github.com/Eskivoski/Coordination/issues/97). Keep 6/5 observations distinct from E01. Apply the abort procedure if a blocking regression appears.

No live inventory, real user sessions, public distribution, external service change or human approval formed part of this exercise. Central review owns the final pins, acceptance and closure.
