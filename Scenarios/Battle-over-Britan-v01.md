# Battle over Britan v.01

This standalone Battle of Britain scenario is based on Test 6. See the [Library pull request](https://github.com/Eskivoski/Library/pull/49) and the [HTML at the uploaded commit](https://github.com/Eskivoski/Library/blob/ee8b11dbfd6c2c018b99ab65e622993f527e7f83/scenarios/Battle%20of%20Britain%20v.2/Battle%20over%20Britan%20v.01.html).

## Rearming and refueling

Nominal service times at an undamaged airfield now depend on the aircraft model.

| Aircraft | Minutes |
| --- | ---: |
| Hurricane | 18 |
| Spitfire | 20 |
| Bf 109 | 20 |
| Bf 110 | 25 |
| Ju 87 | 35 |
| Do 17 | 40 |
| Ju 88 | 45 |

Airfield damage still lengthens service, and aircraft cards show the nominal duration.

## Anti-aircraft fire against waves

When the first formation reaches the target, anti-aircraft fire is resolved jointly for attacking formations from its wave on final approach within 3 km of the same target. Hits are allocated according to aircraft count and altitude. Escorts are excluded, and late attackers face fire on arrival.

## Partial execution of group orders

The order panel identifies eligible formations and explains why others cannot carry out the order. Confirmation applies the order to eligible formations and leaves the others on their existing orders. The operations log records partial execution. Transfers allocate available parking in selection order. Coordinated attacks with a scheduled rendezvous still require joint validation.

## Verification

Engine checks covered all seven service times, joint anti-aircraft resolution, partial orders involving bombers and escorts, and transfers with limited parking. Browser playtesting and a new balance assessment are pending.
