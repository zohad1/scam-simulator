import type { Day, Episode, Result } from '@scam-simulator/story';
import type { Ending } from './tallies.ts';

/** Every event of the day with the ways in which it can end. Taken from the story itself. */
export const possibleEndings = (day: Day): Map<string, Set<Result>> =>
  new Map(day.episodes.map((episode) => [episode.id, resultsOf(episode)]));

const resultsOf = ({ scenes }: Episode) =>
  new Set(Object.values(scenes).flatMap(({ end }) => (end ? [end.result] : [])));

/** The JSON schema of a finished day: each event exactly once, with an ending that it has. */
export function dayBody(day: Day) {
  const endings = [...possibleEndings(day)];
  return {
    type: 'object',
    additionalProperties: false,
    required: endings.map(([id]) => id),
    properties: Object.fromEntries(
      endings.map(([id, results]) => [id, { type: 'string', enum: [...results] }]),
    ),
  };
}

export const toEndings = (body: Record<string, Result>): Ending[] =>
  Object.entries(body).map(([episode, result]) => ({ episode, result }));
