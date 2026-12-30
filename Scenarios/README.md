# Scenarios

Scenario setup, objectives, initial forces, balance, and playtesting.

## Questions

Record the question, relevant context, and any decision or answer.

## Bugs

Record the affected version, steps to reproduce, expected and actual behavior, and status.

## Development tasks

Record the goal, acceptance criteria, status, and links to related issues or pull requests.

### Battle over Britain v.20–v.24

[Changes and browser verification](BoB-v20-v24.md)

### Battle over Britain Dec 28 v.19

[Luftwaffe changes and simulation results](Battle-over-Britain-Dec-28-v19.md)

### Battle over Britain Dec 28 v.18

[Luftwaffe changes and simulation results](Battle-over-Britain-Dec-28-v18.md)

### Battle over Britain Dec 28 v.17

[Luftwaffe changes and simulation results](Battle-over-Britain-Dec-28-v17.md)

### Battle over Britain Dec 28 v.16

[RAF changes and simulation results](Battle-over-Britain-Dec-28-v16.md)

### Battle over Britain Dec 28 v.15

[RAF changes and simulation results](Battle-over-Britain-Dec-28-v15.md)

### Battle over Britain Dec 28 v.14

[Changes and browser verification](Battle-over-Britain-Dec-28-v14.md)

### Battle over Britain Dec 28 v.13

[Changes and browser verification](Battle-over-Britain-Dec-28-v13.md)

### Battle over Britain Dec 28 v.12

[Changes and browser verification](Battle-over-Britain-Dec-28-v12.md)

### Battle over Britain Dec 28 v.11

[Changes and browser verification](Battle-over-Britain-Dec-28-v11.md)

### Battle over Britain Dec 28 v.10

[Change and browser verification](Battle-over-Britain-Dec-28-v10.md)

### Battle over Britain Dec 28 v.08

[Changes and browser verification](Battle-over-Britain-Dec-28-v08.md)

### Battle over Britain Dec 28 v.06

[Changes and browser verification](Battle-over-Britain-Dec-28-v06.md)

### Battle over Britain four-player mode

[Proposal for assignments, joint attacks, and pauses](Battle-over-Britain-four-player-proposal.md)

### Battle over Britain Dec 28 v.02

[Scenario changes and browser verification](Battle-over-Britain-Dec-28-v02.md)

### Battle over Britan v.01

[Scenario changes and verification](Battle-over-Britan-v01.md)

### Midway visual reference

[Approved Midway Dec 27 v.08 palette](Midway-v08-palette.md)

### Midway Dec 27 v.07

[Migration itinerary](../Scenarios/Midway-v07.md) · [Engineering audit](../Scenarios/Midway-v07-audit.md)

- [M07-01 · Freeze the playable comparison cases](Midway-v07-01-baseline.md)
- [M07-06 · Move the scenario to 385 × 280 NM](Midway-v07-06-map.md)
- [M07-26 · Measure outcomes before promotion](Midway-v07-26-balance.md)
- [M07-28 · Review the combined candidate with two seats](Midway-v07-28-acceptance.md)

### Midway — Catalina group silhouette
- Affected version: Midway Dec 27 v.07.
- Bug: the general Catalina unit silhouette used the heading of the first free pair, so it could point opposite to the group's overall movement after a route change.
- Correction: v.08 derives the general silhouette heading from the count-weighted headings of the airborne pairs; individual pairs retain their own route headings.
- Status: implemented in Midway Dec 27 v.08; manual browser verification pending.
