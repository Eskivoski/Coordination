# Battle over Britain Dec 28 v.14

[Library pull request #62](https://github.com/Eskivoski/Library/pull/62) · [Previous changes in v.13](Battle-over-Britain-Dec-28-v13.md)

## Change

The legend stays at the bottom of the map sidebar. Unit details and orders scroll independently above it. The expanded legend has its own scroll area for the symbols.

## Browser verification

In Microsoft Edge at 1366 × 768, a controlled check filled the selected unit panel with 150 lines. Scrolling the unit information by 2,000 pixels left the legend control at the same vertical position in each of three states.

| State | Control position before and after scrolling |
| --- | --- |
| Collapsed | 607 px |
| Expanded | 386 px |
| Collapsed again | 607 px |

The bottom of the legend stayed about 5 px above the bottom of the sidebar throughout the check.
