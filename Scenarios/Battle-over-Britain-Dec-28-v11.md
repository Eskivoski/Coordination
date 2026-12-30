# Battle over Britain Dec 28 v.11

[Library pull request #60](https://github.com/Eskivoski/Library/pull/60)

## Changes and browser verification

All five checks passed in controlled scenarios in Microsoft Edge. The checks exercised the interface and its behavior for the conditions below.

| Change | Observed result |
| --- | --- |
| Combat starts are shown in yellow for both sides, regardless of who initiates combat. | The RAF and Luftwaffe reports both showed yellow combat entries with each side as the initiator in turn. |
| Automatic return due to depleted ammunition stays in the normal report. | The return entry appeared in the report and the urgent banner stayed hidden. |
| A formation returning to its assigned airfield shows one estimated landing reserve. | The formation panel showed the landing ETA and a single reserve estimate. |
| Eliminated contacts appear in red at the end of the contact list. | Two eliminated contacts appeared in red below the active and lost contacts. |
| Route orders use distinct labels, “Ametrallar por ruta” and “Bombardear por ruta”. | With Bf 110s and bombers selected, both buttons appeared and each opened its corresponding order editor. |
