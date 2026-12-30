# Battle over Britain Dec 28 v.13

Included in the [v.14 release](https://github.com/Eskivoski/Library/pull/62).

## Changes and browser verification

Controlled checks in Microsoft Edge produced the following results.

| Change | Observed result |
| --- | --- |
| Available Airfields toggles reachable friendly airfields for airborne formations. The list shows estimated time to arrival and landing fuel reserve, ordered by arrival time. | With the same bomber formation first undamaged and then damaged, the button showed nine options with time and reserve estimates in each case. Toggling it off hid the list and cleared the map selection. |
| The Luftwaffe contact list marks RAF airfields reported closed or destroyed in red. | Both simulated observations produced the corresponding status in red (#ff8d8d). |
| The bombing target selector lists destinations alphabetically. | The direct bombing order listed 17 destinations from Andover through Warmwell in alphabetical order. |
| The legend reserves a 26 px column for symbols and aligns wrapped text in a separate column. | Edge reported an 8 px gap between the columns. |
