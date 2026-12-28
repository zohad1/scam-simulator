import type { Day, Entry, State } from '@scam-simulator/story';

type Written = 'sms' | 'chat';

/** Everything written with one person, from before today until now. */
export function threadOf(day: Day, { log }: State, place: Written, who: string): Entry[] {
  const past = day.past
    .filter((entry) => entry.place === place && entry.who === who)
    .map(
      (entry): Entry => ({
        ...entry,
        kind: 'message',
        episode: -1,
        move: -1,
        at: '',
        isMine: entry.isMine ?? false,
      }),
    );
  return [...past, ...log.filter((entry) => entry.place === place && entry.who === who)];
}

/** All conversations, the latest first. */
export function threadsOf(day: Day, state: State) {
  const all = [...day.past, ...state.log].filter(
    (entry) => entry.place === 'sms' || entry.place === 'chat',
  );
  const keys = [...new Set(all.map(({ place, who }) => `${place}/${who}`).reverse())];
  return keys.map((key) => {
    const [place, who] = key.split('/') as [Written, string];
    return { key, place, who, entries: threadOf(day, state, place, who) };
  });
}
