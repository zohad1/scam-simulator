# 1. The day is data, and tests walk every way through it

**Status:** accepted, December 2026

## The question

The visitor talks to scammers and to real people. Who writes the answers, and how do we know that no conversation ends in a wrong or unfair way?

## What was compared

| | A language model plays the scammer | A story engine (Ink) | Videos with questions | Own data, small engine |
| --- | --- | --- | --- | --- |
| Free answers | Yes | No | No | No |
| Costs per visitor | Yes, and a key | None | None | None |
| Same quality for everybody | No | Yes | Yes | Yes |
| Can be used to write real scams | Yes | No | No | No |
| Phone, wallet and calls at the same time | Possible | With extra code | No | Yes |
| Every ending can be tested | No | With extra code | Yes | Yes |
| Size, compressed | Large library or server | 31 kB | Many MB | 127 lines of code |

## Decision

Each event is a small graph of scenes, written as typed data in two languages. An engine of 127 lines plays it. A day is only a list of moves, so the same moves always give the same day.

A model would be more surprising. It would also be a machine that writes convincing scams on request, and nobody could check every sentence before a visitor sees it.

## What the tests prove

There are 109 ways through the ten events, and about 900 million different days. Events do not change each other, so walking the 109 ways is enough. The tests check that:

- every scene can be reached, and every way ends
- there is always a good way out until money was paid
- every real event can be refused, and every scam can succeed
- each quoted sign was really shown
- both languages are complete
- all numbers and addresses are ones that cannot exist

This found a real mistake: hanging up on the false fraud department and calling back could go on forever.

## Consequences

- Visitors choose from answers and cannot write their own.
- A new event needs only data, but in both languages.
- Somebody who plays twice knows the day. Research says that practice fades after weeks, so more days would be the next step.
