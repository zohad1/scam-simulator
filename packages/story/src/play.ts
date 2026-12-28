import type { Choice, Day, Episode, Item, Place, Result, Scene, Text } from './types.ts';

/** The number of a choice, the name of somebody you call, or on to the next event. */
export type Move = number | { call: string } | 'next';

/** One thing that happened, in the order in which it happened. */
export type Entry = {
  episode: number;
  /** How many moves had been made before it. */
  move: number;
  at: string;
  place: Place;
  who: string;
  isMine: boolean;
} & (Item | { kind: 'act'; text: Text });

export interface Outcome {
  episode: string;
  result: Result;
  /** What was paid to scammers. */
  lost: number;
  note: Text;
}

export interface State {
  moves: Move[];
  episode: number;
  sceneId: string;
  money: number;
  log: Entry[];
  outcomes: Outcome[];
  isOver: boolean;
}

export class MoveError extends Error {}

export const episodeOf = (day: Day, state: State): Episode => {
  const episode = day.episodes[state.episode];
  if (!episode) throw new MoveError(`There is no event ${state.episode}`);
  return episode;
};

export const sceneOf = (day: Day, state: State): Scene => {
  const scene = episodeOf(day, state).scenes[state.sceneId];
  if (!scene) throw new MoveError(`There is no scene ${state.sceneId}`);
  return scene;
};

export function start(day: Day): State {
  const empty: State = {
    moves: [],
    episode: 0,
    sceneId: '',
    money: day.money,
    log: [],
    outcomes: [],
    isOver: false,
  };
  return enter(day, empty, episodeOf(day, empty).first);
}

/** The state after one more move. The old state stays as it is. */
export function move(day: Day, state: State, next: Move): State {
  if (state.isOver) throw new MoveError('The day is over');
  const moved = { ...state, moves: [...state.moves, next] };
  if (next === 'next') return goOn(day, moved);
  if (typeof next === 'object') {
    const answer = whoAnswers(day, state, next.call);
    if (!answer) throw new MoveError(`${next.call} does not answer`);
    return enter(day, moved, answer);
  }
  const choice = sceneOf(day, state).choices?.[next];
  if (!choice) throw new MoveError(`There is no choice ${next}`);
  return enter(day, say(day, moved, choice), choice.to);
}

/** The same day again, from the list of moves. */
export const replay = (day: Day, moves: Move[]): State =>
  moves.reduce((state, next) => move(day, state, next), start(day));

/** The scene that begins if you call somebody now, or `null` if nobody has news for you. */
export function whoAnswers(day: Day, state: State, who: string): string | null {
  if (!canCall(day, state)) return null;
  const { calls } = episodeOf(day, state);
  return Object.hasOwn(calls, who) ? (calls[who] ?? null) : null;
}

/** You cannot call somebody else in the middle of a call. */
export function canCall(day: Day, state: State): boolean {
  const { place, end } = sceneOf(day, state);
  return !state.isOver && !end && place !== 'call' && place !== 'ringing';
}

function goOn(day: Day, state: State): State {
  if (!sceneOf(day, state).end) throw new MoveError('This event has not ended');
  const episode = state.episode + 1;
  const following = day.episodes[episode];
  return following
    ? enter(day, { ...state, episode }, following.first)
    : { ...state, isOver: true };
}

function say(day: Day, state: State, { say, act }: Choice): State {
  const { place, who } = sceneOf(day, state);
  const text = say ?? act;
  if (!text) return state;
  const kind = !say ? 'act' : place === 'call' ? 'voice' : 'message';
  const entry: Entry = { ...stamp(day, state), place, who, isMine: true, kind, text };
  return { ...state, log: [...state.log, entry] };
}

function enter(day: Day, state: State, sceneId: string): State {
  const episode = episodeOf(day, state);
  const scene = episode.scenes[sceneId];
  if (!scene) throw new MoveError(`There is no scene ${sceneId}`);
  const { place, who, items, end } = scene;
  const entered = scene.items.map(
    (item): Entry => ({
      ...stamp(day, state),
      place: item.kind === 'sms' ? 'sms' : place,
      who: item.kind === 'sms' ? item.from : who,
      isMine: false,
      ...item,
    }),
  );
  const log = [...state.log, ...entered];
  const money = items.reduce((sum, item) => sum + amountOf(item), state.money);
  if (!end) return { ...state, sceneId, log, money };

  const paid = log
    .filter((entry) => entry.episode === state.episode)
    .reduce((sum, entry) => sum - amountOf(entry), 0);
  const lost = episode.kind === 'scam' ? paid : 0;
  const outcome: Outcome = { episode: episode.id, ...end, lost };
  return { ...state, sceneId, log, money, outcomes: [...state.outcomes, outcome] };
}

const amountOf = (item: { kind: string }) =>
  'amount' in item && typeof item.amount === 'number' ? item.amount : 0;

const stamp = (day: Day, state: State) => ({
  episode: state.episode,
  move: state.moves.length,
  at: episodeOf(day, state).at,
});
