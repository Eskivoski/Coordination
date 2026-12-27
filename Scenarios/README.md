# Scenarios

Scenario setup, objectives, initial forces, balance, and playtesting.

## Questions

Record the question, relevant context, and any decision or answer.

## Bugs

Record the affected version, steps to reproduce, expected and actual behavior, and status.

## Development tasks

Record the goal, acceptance criteria, status, and links to related issues or pull requests.


### Midway — Catalina group silhouette
- Affected version: Midway Dec 27 v.07.
- Bug: the general Catalina unit silhouette used the heading of the first free pair, so it could point opposite to the group's overall movement after a route change.
- Correction: v.08 derives the general silhouette heading from the count-weighted headings of the airborne pairs; individual pairs retain their own route headings.
- Status: implemented in Midway Dec 27 v.08; manual browser verification pending.
