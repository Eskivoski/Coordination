# Battle over Britain Dec 28 v.08

[Library pull request #58](https://github.com/Eskivoski/Library/pull/58)

## Changes and browser verification

All ten checks passed in a controlled Chrome scenario.

| Change | Observed result |
| --- | --- |
| The Chain Home legend uses the same blue as the map symbol. | The computed legend color matched the map symbol color, `#156276`. |
| The airfield list breaks down occupied places between aircraft in formations and aircraft under repair or awaiting rejoining. | Hornchurch showed 15 of 24 places occupied, with 12 aircraft in formations and 3 under repair or awaiting rejoining. |
| Airfield details show squadron, aircraft count, and estimated repair time adjusted for workshop condition. Repaired aircraft awaiting rejoining are listed separately. | With the airfield at 75% condition, two No. 54 Squadron aircraft showed 20 minutes remaining. A repaired No. 41 Squadron aircraft appeared separately. |
| Valid orders can replace a pending order during takeoff preparation while preserving the original departure time. The forecast includes only the preparation time that remains. | With two minutes left, Plot Route was replaced by Intercept through the interface. The formation remained on the ground until the original departure at 04:33 and took off with the new order. |

The browser check used a controlled setup and did not cover a full match.
