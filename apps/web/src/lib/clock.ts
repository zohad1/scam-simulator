import type { State } from '@scam-simulator/story';

/** Every move takes a minute. */
export function timeOf(at: string, minutes: number): string {
  const [hours = 0, start = 0] = at.split(':').map(Number);
  const total = hours * 60 + start + minutes;
  const two = (value: number) => String(value).padStart(2, '0');
  return `${two(Math.floor(total / 60) % 24)}:${two(total % 60)}`;
}

export function minutesIn({ log, moves, episode }: State): number {
  const first = log.find((entry) => entry.episode === episode);
  return first ? moves.length - first.move : 0;
}
