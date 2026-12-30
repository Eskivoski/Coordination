# Battle over Britain Dec 28 v.16

[Library release #63](https://github.com/Eskivoski/Library/pull/63) · [v.15 baseline](Battle-over-Britain-Dec-28-v15.md)

## RAF decisions

- Prioritize up to two sectors using observed approaches and recent damage. Place patrols about 35 km along the incoming route when the heading is known. Use observed altitude, fuel and available reserves to plan patrols and relief.
- Transfer fighters from quiet sectors to operational bases near threatened airfields. Retain local cover and check capacity, returning aircraft, fuel and time before dispatch.

## Simulation setup

Six full AI versus AI games ran in Microsoft Edge from 04:30 to 19:00. A temporary harness ran both sides in 15-second game-time increments. Each German strategy faced two RAF reserve policies, conservative (four formations) and aggressive (one). The combat and damage generators used seed 103 for large eastern raids, 104 for medium western raids and 105 for frequent small raids. Both versions used the same pairings and seeds. Each German strategy has only one seed, so the results describe these matchups and cannot isolate strategy effects from random variation.

## Results

Scores list the Luftwaffe first and the RAF second. Transfer counts show distinct formations issued transfer orders in each game. Patrol counts measure orders.

| German raids | RAF policy | v.15 | v.16 | v.16 outcome | Patrols | Formations ordered to transfer | Primary airfields destroyed in v.16 |
| --- | --- | ---: | ---: | --- | ---: | ---: | --- |
| Large, east | Conservative | 58–42 | 45–55 | Marginal RAF victory | 26 | 2 | Hornchurch |
| Large, east | Aggressive | 52–48 | 43–57 | Marginal RAF victory | 36 | 2 | Hornchurch |
| Medium, west | Conservative | 59–41 | 41–59 | Marginal RAF victory | 30 | 4 | Tangmere |
| Medium, west | Aggressive | 59–41 | 54–46 | Marginal German victory | 39 | 5 | Tangmere, Hornchurch |
| Small, frequent | Conservative | 55–45 | 51–49 | Draw | 42 | 5 | Tangmere |
| Small, frequent | Aggressive | 54–46 | 48–52 | Draw | 60 | 6 | Middle Wallop, Tangmere |

The RAF earned three marginal victories and Germany one, with two draws. Mean scores shifted from 56.2–43.8 to 47–53. No RAF formation was lost to fuel exhaustion in these six v.16 games.

| Primary airfield | Games destroyed in v.15 | Games destroyed in v.16 |
| --- | ---: | ---: |
| Exeter | 0 | 0 |
| Middle Wallop | 2 | 1 |
| Tangmere | 5 | 4 |
| Hornchurch | 6 | 3 |
| Debden | 1 | 0 |
| Total across six games | 14 | 8 |
