# M07-15 · Extract the reference art and detection sound

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | In progress · [issue #17](https://github.com/Eskivoski/Coordination/issues/17) |
| Work area | Library · D |
| Scope | Library · runtime assets and metadata, Core · asset routes and policy |
| Requires | [05](../Library/Midway-v07-05-sources.md) · [07](../Units/Midway-v07-07-profiles.md) |
| Unlocks | [16](../Core/Midway-v07-16-shell.md) |
| Related work | [Library #46](https://github.com/Eskivoski/Library/pull/46) · [Core #179](https://github.com/Eskivoski/Core/pull/179) · [Core #171](https://github.com/Eskivoski/Core/pull/171) |

## Goal

Provide the actual v.07 visual and audio resources without importing its monolith.

## Implementation

Use the [approved Midway Dec 27 v.08 palette](../Scenarios/Midway-v08-palette.md) for all colors in the migrated board.

Inventory the 14 embedded JPEG portraits, shared scout mappings, silhouettes, flags, atoll paths, palette tokens and radar PCM. Record origin, digest, dimensions and reuse rights. Extract each unique resource once. Expose a same-origin manifest, retain provenance outside the runtime and map the 26 existing symbols to the new renderer.

## Acceptance criteria

- [ ] Resolve all 16 aircraft entries, both flags, ship silhouettes, missing-image fallback and the reference alarm.
- [ ] Verify hashes, cache handling, MIME and content policy in a packaged build.
- [ ] No duplicate data URIs, speculative substitute art or old textures are loaded.

## Handoff

Work alongside [M07-08](../Units/Midway-v07-08-roster.md). Verify asset provenance and package behavior before the board consumes the new manifest.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
