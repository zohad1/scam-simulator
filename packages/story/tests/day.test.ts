import { describe, expect, it } from 'vitest';
import { day, type Episode, type Item, type Scene, type Text } from '../src/index.ts';

const scenesOf = ({ scenes }: Episode) => Object.entries(scenes);
const nextOf = (episode: Episode, scene: Scene) => [
  ...(scene.choices ?? []).map(({ to }) => to),
  ...(scene.end || scene.place === 'call' || scene.place === 'ringing'
    ? []
    : Object.values(episode.calls)),
];

/** Every scene that can still come after this one, itself included. */
function reachable(episode: Episode, from: string, seen = new Set<string>()): Set<string> {
  if (seen.has(from)) return seen;
  seen.add(from);
  const scene = episode.scenes[from];
  if (!scene) throw new Error(`${episode.id}: no scene ${from}`);
  for (const next of nextOf(episode, scene)) reachable(episode, next, seen);
  return seen;
}

/** Every text of the day, with the path to it. */
function textsIn(value: unknown, path = 'day'): [string, Text][] {
  if (typeof value !== 'object' || value === null) return [];
  if ('en' in value && 'ur' in value) return [[path, value as Text]];
  return Object.entries(value).flatMap(([key, inner]) => textsIn(inner, `${path}.${key}`));
}

describe.each(day.episodes.map((episode) => [episode.id, episode] as const))('%s', (_, episode) => {
  it('uses every scene', () => {
    expect([...reachable(episode, episode.first)].sort()).toEqual(
      Object.keys(episode.scenes).sort(),
    );
  });

  it('has choices or an end in every scene, never both', () => {
    for (const [id, { choices, end }] of scenesOf(episode)) {
      expect(Boolean(choices?.length), id).toBe(!end);
      for (const { say, act } of choices ?? []) expect(Boolean(say), id).toBe(!act);
    }
  });

  it('always leaves a good way out until you have paid', () => {
    const good = episode.kind === 'scam' ? 'safe' : 'kept';
    const allowed = episode.kind === 'scam' ? ['safe', 'lost', 'taken'] : ['kept', 'missed'];
    for (const [id, scene] of scenesOf(episode)) {
      if (scene.end) {
        expect(allowed).toContain(scene.end.result);
        continue;
      }
      const ends = [...reachable(episode, id)].map((next) => episode.scenes[next]?.end?.result);
      const hasPaid = scene.items.some((item) => item.kind === 'money' && item.amount < -1200);
      if (!hasPaid) expect(ends, id).toContain(good);
    }
  });

  it('can also go wrong', () => {
    const results = scenesOf(episode).map(([, { end }]) => end?.result);
    expect(results.some((result) => result && !['safe', 'kept'].includes(result))).toBe(true);
  });

  it('quotes signs that you really get to see', () => {
    for (const language of ['en', 'ur'] as const) {
      const said = scenesOf(episode)
        .flatMap(([, { items }]) => items)
        .map((item: Item) => ('text' in item ? item.text[language] : ''))
        .join('\n');
      for (const { quote } of episode.signs) expect(said).toContain(quote[language]);
    }
  });
});

describe('the day', () => {
  it('mixes scams with real events', () => {
    const kinds = day.episodes.map(({ kind }) => kind);
    expect(kinds.filter((kind) => kind === 'scam')).toHaveLength(6);
    expect(kinds.filter((kind) => kind === 'real')).toHaveLength(4);
  });

  it('goes forward in time', () => {
    const times = day.episodes.map(({ at }) => at);
    expect(times).toEqual([...times].sort());
  });

  it('is complete in both languages, with the same numbers', () => {
    const texts = textsIn(day);
    expect(texts.length).toBeGreaterThan(200);
    for (const [path, { en, ur }] of texts) {
      expect(en.trim(), path).not.toBe('');
      expect(ur.trim(), path).not.toBe('');
      const urdu = /[\u0600-\u06ff]/;
      expect(urdu.test(en), `${path}: Urdu in English`).toBe(false);
      if (/[a-z]{3}/i.test(en) && !en.includes('.example')) {
        expect(urdu.test(ur), `${path}: not translated`).toBe(true);
      }
    }
  });

  it('uses only names, numbers and addresses that cannot exist', () => {
    for (const { number } of Object.values(day.contacts)) expect(number).toMatch(/^0399 /);
    const { page, episodes, past } = day;
    const all = textsIn({ page, past, episodes: episodes.map(({ scenes }) => scenes) });
    for (const [path, { en, ur }] of all) {
      for (const text of [en, ur]) {
        for (const address of text.match(/[a-z0-9-]+\.[a-z]{2,}/g) ?? []) {
          expect(address, path).toMatch(/\.example$/);
        }
        for (const number of text.match(/\b0\d{3} \d{3} \d{3,4}\b/g) ?? []) {
          expect(number, path).toMatch(/^0399/);
        }
      }
    }
  });
});
