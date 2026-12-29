# Battle over Britain Dec 28 v.10

[Library pull request #59](https://github.com/Eskivoski/Library/pull/59)

## Change

The enemy contact list and contact details show how many completed game minutes have elapsed since the last observation of a lost contact. Both displays update as game time advances. Reacquiring the contact clears the message and provides a new observation time.

## Browser verification

All six checks passed in a controlled Chrome scenario. Each check covered both the list and the detail panel.

| Scenario | Observed result |
| --- | --- |
| Active contact | No lost-contact message |
| Half a minute since the last observation | Message showed 0 minutes |
| One minute since the last observation | Message showed 1 minute in the singular |
| 4.9 minutes since the last observation | Message showed 4 completed minutes |
| Contact reacquired | Message cleared |
| Contact lost again, 2.25 minutes after the new observation | Message showed 2 minutes measured from the new observation |

The browser check covered the display and timer behavior in a controlled setup.
