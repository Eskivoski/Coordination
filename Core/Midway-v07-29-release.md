# M07-29 · Rehearse release, recovery and rollback

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Planned · waiting for prerequisites |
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

Use the [board retirement results](Midway-v07-27-retirement.md#central-verification) to distinguish a package rollback from a renderer switch. Verify the Library input before building. The exporter rejected the newer Library revision on both sides of the board change. Preserve the path checks and record the precise revision used.

The package includes the [M07-15 media and traced art](../Library/Midway-v07-15-assets.md#provenance-and-reuse) even when the asset route is disabled. Record confirmation of reuse rights before public distribution or public activation. Local verification can proceed.

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
