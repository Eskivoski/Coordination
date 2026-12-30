# Battle over Britain Dec 28 v.19

[Library release #64](https://github.com/Eskivoski/Library/pull/64)

## Luftwaffe changes and results

Small raids can commit a second bomber formation when recent damage reports and light resistance suggest an opportunity. The AI gives such targets extra priority and requires an intervening raid before concentrating again.

The first series produced seven German wins, six RAF wins and five draws. Mean scores were 50.2 for Germany and 49.8 for the RAF. The 12 large and medium raid scores matched v.18. Small raids averaged 50.0 points, up from 40.7.

## Matched series

All 18 AI versus AI games ran from 04:30 to 19:00 in Microsoft Edge. Each attack strategy faced conservative and aggressive RAF policies with reserve settings of four and one formations respectively. The listed seed initialized combat and damage rolls. Versions 17 through 19 used the same pairings. A German score of 48–52 counts as a draw.

| German raids | RAF policy | Seed | Luftwaffe | RAF | Outcome |
| --- | --- | ---: | ---: | ---: | --- |
| Large, east | Conservative | 103 | 57 | 43 | Luftwaffe |
| Large, east | Aggressive | 103 | 47 | 53 | RAF |
| Medium, west | Conservative | 104 | 49 | 51 | Draw |
| Medium, west | Aggressive | 104 | 59 | 41 | Luftwaffe |
| Small, frequent | Conservative | 105 | 49 | 51 | Draw |
| Small, frequent | Aggressive | 105 | 55 | 45 | Luftwaffe |
| Large, east | Conservative | 203 | 41 | 59 | RAF |
| Large, east | Aggressive | 203 | 56 | 44 | Luftwaffe |
| Medium, west | Conservative | 204 | 49 | 51 | Draw |
| Medium, west | Aggressive | 204 | 59 | 41 | Luftwaffe |
| Small, frequent | Conservative | 205 | 36 | 64 | RAF |
| Small, frequent | Aggressive | 205 | 39 | 61 | RAF |
| Large, east | Conservative | 303 | 52 | 48 | Draw |
| Large, east | Aggressive | 303 | 51 | 49 | Draw |
| Medium, west | Conservative | 304 | 40 | 60 | RAF |
| Medium, west | Aggressive | 304 | 43 | 57 | RAF |
| Small, frequent | Conservative | 305 | 67 | 33 | Luftwaffe |
| Small, frequent | Aggressive | 305 | 54 | 46 | Luftwaffe |

## Independent validation

Another 18 full games used a distinct new seed per game. Both sides won eight games and two ended in draws. Mean scores were 49.1 for Germany and 50.9 for the RAF.

| German raids | RAF policy | Seed | Luftwaffe | RAF | Outcome |
| --- | --- | ---: | ---: | ---: | --- |
| Large, east | Conservative | 49949827 | 48 | 52 | Draw |
| Large, east | Aggressive | 56287123 | 42 | 58 | RAF |
| Medium, west | Conservative | 26825493 | 54 | 46 | Luftwaffe |
| Medium, west | Aggressive | 10605895 | 54 | 46 | Luftwaffe |
| Small, frequent | Conservative | 28082936 | 45 | 55 | RAF |
| Small, frequent | Aggressive | 17385094 | 43 | 57 | RAF |
| Large, east | Conservative | 19520615 | 62 | 38 | Luftwaffe |
| Large, east | Aggressive | 77893702 | 63 | 37 | Luftwaffe |
| Medium, west | Conservative | 43533431 | 51 | 49 | Draw |
| Medium, west | Aggressive | 44479190 | 56 | 44 | Luftwaffe |
| Small, frequent | Conservative | 16079858 | 41 | 59 | RAF |
| Small, frequent | Aggressive | 39036461 | 38 | 62 | RAF |
| Large, east | Conservative | 40146453 | 36 | 64 | RAF |
| Large, east | Aggressive | 25227183 | 54 | 46 | Luftwaffe |
| Medium, west | Conservative | 59993784 | 56 | 44 | Luftwaffe |
| Medium, west | Aggressive | 25620268 | 54 | 46 | Luftwaffe |
| Small, frequent | Conservative | 24829608 | 46 | 54 | RAF |
| Small, frequent | Aggressive | 28944804 | 41 | 59 | RAF |

## Combined results

| German raids | German wins | Draws | RAF wins | Mean German score |
| --- | ---: | ---: | ---: | ---: |
| Large, east | 5 | 3 | 4 | 50.8 |
| Medium, west | 7 | 3 | 2 | 52.0 |
| Small, frequent | 3 | 1 | 8 | 46.2 |
| All 36 games | 15 | 7 | 14 | 49.6 |

The RAF averaged 50.4 points overall. Small raids lost all six independent games, averaging 42.3 German points. The overall balance therefore depends on the mix of strategies. The first series informed tuning, so the second series provides the independent check.
