# Midway Dec 27 v.08 color reference

Use the approved v.08 palette for the Midway board and unit counters. The reference is [Midway Dec 27 v.08.html](Midway%20Dec%2027%20v.08.html) with SHA-256 `3ab23c416c06ddef50d2730bdec5c7f4b072e4b1b340c65e37244b05de4e3597`.

| Component | Background or fill | Ink or border |
| --- | --- | --- |
| US aircraft counter | `#102e48` | `#f0f5f2` ink · `#44657c` border |
| Japanese aircraft counter | `#123d38` | `#f0f5f2` ink · `#44776b` border |
| Surface counter, both sides | `#f2ecdc` | `#193446` ink · `#cfc8b3` panel border |
| Unknown contact counter in the v.08 panel | `#2c414e` | `#d0dce0` ink · `#587581` border |
| Standard chart | `#c9e0ed` ocean | `#37525c` chart ink |
| US and Japanese chart symbols | `#10417b` US · `#216340` Japan | |
| US and Japanese guide silhouettes | `#87c2ff` US · `#9bd5a8` Japan | |
| Interface | `#10191e` background · `#162329` panel | `#ecf2ed` text |

The [Library palette](https://github.com/Eskivoski/Library/blob/main/scenarios/midway-1942/colors.json) supplies the standard ocean, surface contact colors, and counter face and ink. Core applies the counter theme when projecting live and replay data and when generating previews and editor views. The table also records the v.08 panel border and unknown-contact colors for the interface migration. Edition 1 retains its existing counter geometry and high-contrast mode.

The presentation overlay preserves the Edition 1 scenario 4 and rules 3 fingerprint `e28651f0ee7b79edb6b5827b0afff6dd902e2ac1da13a11d4edc7e3932f8d279`.
