# Battle over Britain Dec 28 v.12

[Library pull request #61](https://github.com/Eskivoski/Library/pull/61)

## Changes

- Formations free to attack can leave the rendezvous once they are assembled and at least one attacker can proceed. A formation already in combat does not hold up the others.
- The notice beside Coordinated Attacks shows how many formations are in combat and how many are continuing toward the target.
- Help explains how the rendezvous works, what happens when a formation is intercepted, and how to read the notice.
- The Losses filter shows only eliminated friendly formations and confirmed enemy formations in red. Enemy entries use the contact number and include the designation when known. Partial losses remain in the combat results.

## Browser verification

In a controlled Microsoft Edge session, a fighter intercepted one of three bombers at the rendezvous. The two free bombers received their attack orders, and advancing the simulation moved a free bomber toward the target. The notice showed one formation in combat and two continuing.

The Losses filter showed the enemy elimination by contact number in the Luftwaffe view and the friendly elimination by designation in the RAF view. A partial air defense loss entered in the same setup did not appear in the filter.
