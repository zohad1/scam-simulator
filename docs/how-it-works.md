# How it works

## 1. An event is a graph

`episodes/rider.ts` has seven scenes. A scene says where you are (SMS, chat, call, page), what appears, and what you can choose. A scene without choices is an end, with one of five results:

| | Good | Bad |
| --- | --- | --- |
| Scam | `safe` | `lost` money, `taken` account |
| Real | `kept` | `missed` |

Refusing everybody is not a good strategy here, just as in life.

## 2. A day is a list of moves

A move is the number of a choice, a call to somebody, or "next". `replay(day, moves)` builds the whole state again. That is why a reload of the page loses nothing: only the list is stored, in the browser.

## 3. Checking is part of the game

You can open the wallet, old messages and contacts at any time. If you call the right person, `calls` in the event says which scene begins. Nobody tells you that you should.

This is the real lesson. Reading a message closely helps less than checking it somewhere else.

## 4. The explanation comes in the evening

During the day you see only what a phone would show. The money is gone, but no red screen appears. In the evening everybody gets the explanation, also for the events that went well.

## 5. Two directions

Urdu runs from right to left. The style sheets use `inline-start` instead of `left`, so one sheet serves both. Numbers and web addresses stay from left to right, in one piece.

Nastaliq letters hang from a slanted line and need about twice the line height.

## 6. The art is code

`Rosette.tsx` turns one petal around a centre, in six rings. `Frame.tsx` places circles at equal steps along a rounded rectangle. There are no image files.

## Questions you might be asked

**Why not use AI for the scammer?**
It would cost money for each visitor, nobody could check its sentences, and it would be a tool that writes scams on request.

**How do you know that every path makes sense?**
The tests walk all 109 ways through the events. They cannot judge the wording. That needs people.

**Does it really protect anybody?**
That is not known. The design follows published studies, but this simulator was not tested in one.

**What does the server know about a visitor?**
Only that some day ended this way. It adds 1 to each of ten sums.
