# Battle over Britain Dec 28 v.06

[Library pull request #57](https://github.com/Eskivoski/Library/pull/57)

## Changes

- The Units panel shows a direct recovery airfield and estimated fuel reserve. If the assigned base is closed or lacks space, the panel can show an alternative and the reason for the diversion. Bomber details show assigned escorts, estimated rendezvous, and estimated reserve after completing the escort.
- Contact details separate assigned interceptors from additional candidates. The Luftwaffe can see eligible bombers for a selected ground target, with outbound time and the estimated reserve after returning.
- Friendly airfield details split ready formations into fighters and bombers and show the next estimated rearm or refuel completion.
- The bombing order editor compares base damage and estimated radar exposure by altitude.
- The Dowding and Kesselring advisors were removed. The Luftwaffe AI still uses the same radar exposure calculation for route planning.

## Browser verification

The first controlled Chrome run exposed a navigation error when opening Contacts. The panel controller was restored to the scenario scope, and the checks were rerun on the corrected v.06.

| Check | Observed result |
| --- | --- |
| Unit recovery | Exeter was shown for direct recovery. Closing its runways changed the destination to Warmwell and showed the closure reason and a new reserve estimate. |
| Escort | The bomber detail showed an escort at rendezvous with 33.6 min estimated reserve after escorting to Manston and returning. |
| Contacts and bombing options | Contact 2 listed No. 87 Squadron as assigned, separately from the available interceptors. Manston showed eligible bombers with outbound times and estimated reserves. |
| Airfield readiness | The ready fighter count fell when its formation entered servicing. The airfield detail showed the next completion in 8 min. |
| Advisors and bombing editor | Neither advisor appeared. The editor displayed damage and estimated radar coverage for all three altitudes. |
| AI radar use | The controlled run recorded nine calls to the radar exposure calculation during the AI's first raid. |

The browser check used a controlled setup. It did not cover a full match or reassess balance.
