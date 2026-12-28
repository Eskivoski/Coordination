# Battle over Britain Dec 28 v.02

[Library pull request #55](https://github.com/Eskivoski/Library/pull/55)

## Changes

- Combat markers separate by 36 canvas pixels for a two-formation engagement. Opposing silhouettes face each other, orange combat rings remain visible, and the actual heading is used again after combat. The display offset also applies to hit testing and to newly recorded replay frames.
- The Units roster names identified opponents and shows the available contact label for unidentified opponents.
- Automatic RAF interceptions prefer Bf 109 and Bf 110 contacts for Spitfires and Do 17, Ju 87, and Ju 88 contacts for Hurricanes. The preference uses available identification and leaves other eligible contacts as fallbacks. Manual targeting remains unchanged.
- Four-player mode is deferred.

## Browser verification

All 15 checks passed in a controlled Chrome scenario. A temporary copy supplied the test positions and contact state. The published HTML contains no test hooks.

| Checks | Result |
| --- | --- |
| Spitfire prefers a Bf 109 over a closer Do 17 and also prefers a Bf 110 | 2 passed |
| Hurricane prefers a Do 17 over a closer Bf 109 and also prefers Ju 87 and Ju 88 contacts | 3 passed |
| Unidentified contacts do not reveal aircraft type, manual orders retain their target, and automatic encounters within 10 km apply the preference | 3 passed |
| The Units roster shows the identified opponent's name or the unidentified opponent's contact number | 2 passed |
| Combat markers are spaced apart, face one another, remain selectable, show orange rings, and revert to actual heading after combat | 5 passed |

The checks covered the requested behavior in a controlled setup. They did not constitute a full match or a new balance assessment.
