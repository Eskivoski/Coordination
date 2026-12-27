# M07-02 · Remove obsolete code and isolate the old board

[Itinerary](../Scenarios/Midway-v07.md) · [Audit](../Scenarios/Midway-v07-audit.md) · [v.07](../Midway%20Dec%2027%20v.07.html)

| Field | Assignment |
| --- | --- |
| Status | Planned · waiting for prerequisites |
| Work area | Core · A |
| Scope | Core · interface/web/{index.html,game.js,interface.js,text.js}, tests |
| Requires | [01](../Scenarios/Midway-v07-01-baseline.md) |
| Unlocks | [03](../Core/Midway-v07-03-protocol.md) |
| Related work | [Core #163](https://github.com/Eskivoski/Core/pull/163) · [Core #179](https://github.com/Eskivoski/Core/pull/179) · [Core #180](https://github.com/Eskivoski/Core/pull/180) |

## Goal

Clear the old presentation out of the migration path before adding any v.07 code.

## Implementation

Trace CSS selectors, DOM reads, dynamic strings, listeners, timers, sprites, generated assets and test hooks to their consumers. Separate receive, remote, retryPost, session renewal, chat sequence and replay transport from rendering. Remove proven dead code, stale diagnostics, duplicate overrides and orphan fixtures in small commits. Quarantine still-used presentation behind a single entry until cutover. List each survivor and its deletion owner.

## Acceptance criteria

- [ ] Show a before/after reachability inventory including dynamic references and non-Midway consumers.
- [ ] Repeat baseline commands and reconnect with the same results.
- [ ] The cleanup diff contains no new UI or rule changes.
- [ ] No reference HTML, history, translations in use or recovery fixture is deleted.

## Handoff

Record the task PR, exact input and output commits, test evidence and remaining findings here. Follow the [combined review process](../Scenarios/Midway-v07.md#review-and-handoff).
