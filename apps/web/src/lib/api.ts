import type { Outcome, Result } from '@scam-simulator/story';

export type Tallies = Record<string, Partial<Record<Result, number>>>;

/** The count is optional. Without a server, the site shows no numbers. */
export async function readTallies(): Promise<Tallies | null> {
  try {
    const response = await fetch('/api/tallies', { signal: AbortSignal.timeout(4000) });
    if (!response.ok || !response.headers.get('content-type')?.includes('json')) return null;
    return (await response.json()).tallies ?? null;
  } catch {
    return null;
  }
}

export async function countDay(outcomes: Outcome[]): Promise<Tallies> {
  const response = await fetch('/api/days', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(
      Object.fromEntries(outcomes.map(({ episode, result }) => [episode, result])),
    ),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('not counted');
  return (await response.json()).tallies;
}

/** Fewer days than this say nothing, and could be read as somebody's day. */
const ENOUGH = 30;

/** How many in ten went wrong, or `null` if there are too few days. */
export function wrongInTen(tallies: Tallies | null, episode: string): number | null {
  const counts = tallies?.[episode];
  if (!counts) return null;
  const all = Object.values(counts).reduce((sum, count) => sum + count, 0);
  if (all < ENOUGH) return null;
  const right = (counts.safe ?? 0) + (counts.kept ?? 0);
  return Math.round(((all - right) / all) * 10);
}
