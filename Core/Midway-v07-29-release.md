# M07-29 · Rehearse release, recovery and rollback

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Private rehearsal recorded · blocked on [#30](https://github.com/Eskivoski/Coordination/issues/30) and central review |
| Work area | Core · H |
| Scope | Core · scripts/{pilot-release,midway-release,midway-install}.cjs and deployment records |
| Requires | [28](../Scenarios/Midway-v07-28-acceptance.md) |
| Unlocks | Separate deployment decision |
| Related work | [Core #173](https://github.com/Eskivoski/Core/pull/173) · [Core #174](https://github.com/Eskivoski/Core/pull/174) |

## Goal

Produce a reproducible candidate and a reversible operational handoff.

## Implementation

Rebuild from reviewed commits twice. Replace stale paired-package pins with verified artifacts and document loader support for every retained room version. Rehearse installation on a disposable service with synthetic old and new saves. Exercise rollback including saves created after activation. Keep recovery data outside the application bundle.

## Acceptance criteria

- [ ] Verify equal file hashes and package manifests, solo and PvP start and resume, current public assets and rejection of a mismatched package.
- [ ] Prove older binaries never overwrite newer saves.
- [ ] If they cannot read them, retain a compatible service path before promotion.
- [ ] Record activation and abort steps for a separately authorized deployment.

## Handoff

Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff). The checklist remains open for final acceptance.

[Coordination #94](https://github.com/Eskivoski/Coordination/pull/94) records the [rehearsal evidence](https://github.com/Eskivoski/Coordination/commit/0457759b8f33591202883e74af6e309b5c7fe693). See the [M07-28 central checks](https://github.com/Eskivoski/Coordination/blob/b415fa03c452f44b7979acd5d366bf9fcb5f9b02/Scenarios/Midway-v07-28-technical.md) for separate simulation results and outstanding player review.

## Private rehearsal on the #220 inputs

[Issue #31](https://github.com/Eskivoski/Coordination/issues/31) · [Core #224](https://github.com/Eskivoski/Core/pull/224) at [`00558161f94341963d4bec385fdd1d11e8caa869`](https://github.com/Eskivoski/Core/commit/00558161f94341963d4bec385fdd1d11e8caa869) · [Commands and test counts](Midway-v07-29-rehearsal.md)

**Hold promotion.** The installed package creates **E01, scenario 4 / rules 3**, using the v.07 board. **Scenario 6 / rules 5** ran only in a local test process with the full source Library. There is no 6/5 installed reader, writer or release channel. The independent blockers are [combined acceptance #30](https://github.com/Eskivoski/Coordination/issues/30), [reuse permission](../Library/Midway-v07-15-assets.md#provenance-and-reuse), verification of the final integrated package and a separate deployment decision.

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

1. **Keep admissions closed** until the combined review, rights and separate deployment decision are recorded. The archive contains the restricted artwork and sound even with the media route off. The switch for private loopback tests cannot enable a public board. Require a reviewed, authorized public asset path and a new verification of the final integrated inputs.
2. **Prepare the rollback path first.** Retain each matching Website, Core, Library, tool revision, release record and private configuration. Inventory the actual proxy routes, updater, restart policy, users, permissions and stores. Freeze new sessions and commands, pause clocks, drain requests, stop all writers and confirm exit. Make a protected consistent checkpoint including room files, journals, WAL/SHM, SQLite, grants, revocations and key recovery material outside every web root and package. Hash it and test restoration on an independent copy. Reconcile pending writes before any opening.
3. **Stage an independent installation.** Repeat the two exports and [L06 verification](https://github.com/Eskivoski/Core/blob/00558161f94341963d4bec385fdd1d11e8caa869/docs/l06-midway-install.md) in new directories using the externally approved digests. Serve only the matching Website and route `/play/midway` to the validated service. Keep the application read-only. Assign one writer per private store and deny all old binaries access to later stores. Keep incompatible cohorts isolated behind their verified compatible service. Block cutover if an existing room cannot be routed and reauthenticated safely.
4. **Before opening**, verify actual served bytes and configuration, saved identities and time, grants, guest ownership, invitation quotas, consent, notes, both replay perspectives, privacy, restart and new saves. Check old and new links under the intended origin. Switch the matched site and service together only after the authorized checks pass. Monitor recovery errors, asset mismatches and unexpected writes.
5. **Abort on any discrepancy.** Stop admissions and the writer, isolate partial installs, capture another consistent checkpoint and protect both generations. With zero intervening writes proven, restore the verified original pair and matching state on a new path. With progress, exercise the prior package only on a clone of the latest stopped data. If a reader, chart, consent, replay, account or entitlement check fails, keep traffic closed and recover forward on the last fully compatible installation. Never replace newer data with the earlier backup. Reverify before reopening. Roll back whole packages, never a renderer flag.

No live inventory, real user sessions, public distribution, external service change or human approval formed part of this exercise. Central review owns the final pins, acceptance and closure.
