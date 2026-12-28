import { describe, expect, it } from 'vitest';
import {
  canCall,
  day,
  type Move,
  move,
  replay,
  type State,
  sceneOf,
  start,
  whoAnswers,
} from '../src/index.ts';

const possible = (state: State): Move[] => {
  if (state.isOver) return [];
  const { choices, end } = sceneOf(day, state);
  if (end) return ['next'];
  const calls = Object.keys(day.contacts).filter((who) => whoAnswers(day, state, who));
  return [...(choices ?? []).map((_, i) => i), ...calls.map((call) => ({ call }))];
};

/** Every way through each event. An event does not change the ones after it. */
function everyWay() {
  let ways = [start(day)];
  const perEpisode: State[][] = [];
  for (const [i] of day.episodes.entries()) {
    const ended: State[] = [];
    const open = [...ways];
    while (open.length > 0) {
      const state = open.pop() as State;
      if (sceneOf(day, state).end) ended.push(state);
      else open.push(...possible(state).map((next) => move(day, state, next)));
      if (ended.length > 10_000) throw new Error('This never ends');
    }
    perEpisode[i] = ended;
    ways = [move(day, ended[0] as State, 'next')];
  }
  return perEpisode;
}

const ways = everyWay();

describe('playing the day', () => {
  it('ends in every way through every event', () => {
    for (const [i, ended] of ways.entries()) {
      expect(ended.length).toBeGreaterThan(1);
      for (const { outcomes } of ended) expect(outcomes).toHaveLength(i + 1);
    }
  });

  it('never takes more money than there is', () => {
    const before = [day.money, ...ways.map((ended) => ended[0]?.money ?? 0)];
    const worst = ways.map((ended, i) =>
      Math.max(...ended.map(({ money }) => (before[i] ?? 0) - money)),
    );
    expect(worst.reduce((sum, amount) => sum + amount, 0)).toBeLessThanOrEqual(day.money);
  });

  it('counts only money that scammers took', () => {
    const job = ways[2]?.map(({ outcomes }) => outcomes.at(-1)?.lost) ?? [];
    expect([...new Set(job)].sort((a = 0, b = 0) => a - b)).toEqual([-300, 0, 4700, 16700]);
    const puncture = ways[4]?.map(({ outcomes }) => outcomes.at(-1)?.lost) ?? [];
    expect(new Set(puncture)).toEqual(new Set([0]));
  });

  it('gives the same day for the same moves', () => {
    const last = ways.at(-1)?.[0] as State;
    const over = move(day, last, 'next');
    expect(over.isOver).toBe(true);
    expect(replay(day, over.moves)).toEqual(over);
  });

  it('refuses moves that are not possible', () => {
    const begin = start(day);
    expect(() => move(day, begin, 7)).toThrow('no choice');
    expect(() => move(day, begin, 'next')).toThrow('not ended');
    expect(() => move(day, begin, { call: 'sana' })).toThrow('does not answer');
    expect(() => move(day, begin, { call: 'toString' })).toThrow('does not answer');
    const ringing = move(day, begin, 0);
    expect(canCall(day, ringing)).toBe(false);
  });

  it('keeps what everybody said, in order', () => {
    const state = replay(day, [0, 0, 0, 0]);
    expect(state.log.map(({ kind, isMine }) => [kind, isMine])).toEqual([
      ['message', false],
      ['act', true],
      ['act', true],
      ['voice', false],
      ['voice', true],
      ['notice', false],
      ['voice', false],
      ['voice', true],
    ]);
    expect(state.outcomes[0]).toMatchObject({ episode: 'rider', result: 'kept', lost: 0 });
  });
});

if (process.env.SHOW) {
  console.log(ways.map((w, i) => `${day.episodes[i]?.id} ${w.length}`).join('\n'));
}
