# Battle over Britain v.20–v.24

[Library release #65](https://github.com/Eskivoski/Library/pull/65)

## v.20 — Aircraft identification and reports

- Added aircraft types to eliminated contact rows and detail cards, and to friendly and enemy elimination entries in the report.
- Hid the 04:30 deployment label when the game starts and added aircraft types to airfield repair details.
- In controlled Microsoft Edge checks, the contact screens, report, deployment label, and repair details behaved as expected. A Spitfire with ten minutes of ammunition fought for six minutes and retained four. With four minutes available, combat ended when the ammunition ran out.

## v.21 — Ferry controls and damaged fighters

- Added altitude and speed controls, estimated arrival time, and estimated landing fuel reserve for repaired fighters in transit. Added current speed to airborne formation detail cards.
- Damaged fighters now detach and return individually. Their assigned base takes priority when a workshop and sufficient fuel reserve are available. The remaining aircraft can continue their orders.
- In Edge, two damaged Spitfires returned separately to Warmwell and entered repair while the four operational aircraft retained their interception order. The ferry controls and updated arrival and fuel estimates were also checked.

## v.22 — Manual interception after combat

- An explicit player order to intercept the same enemy lifts the 10 km post-combat separation restriction. Automatic interception keeps the restriction.
- In Edge, eight operational fighters of I./JG 2 re-engaged No. 87 Squadron from about 162 metres after a manual order. The first engagement lasted six minutes and the second used the remaining four minutes of ammunition. The formation then returned automatically. The control case without a manual override remained blocked at close range.

## v.23 — Eliminated contacts

- Added a separate collapsible list and counter for eliminated air contacts on both sides. Eliminated contacts no longer show hover labels at their last known positions.
- In Edge, both sides showed the eliminated contact in its own list and could open its detail card. Its map label stayed hidden even with that card selected. Active contacts still displayed their hover labels.

## v.24 — Automatic victory by elimination

- Either side wins immediately when the opposition loses all its air formations. Losing the final formations on both sides in the same resolution produces a draw.
- Grounded formations and formations with recoverable aircraft still count. Detachments and bombers are included. If both sides have surviving formations at 19:00, the normal points system decides the result.
- Controlled Edge scenarios verified automatic victory for each side, simultaneous elimination, and the result panel. The game continued with a grounded formation, recoverable aircraft in a workshop, or only German bombers remaining. A separate scenario reached 19:00 and used the points system. Saved result restoration preserved the verdict.
