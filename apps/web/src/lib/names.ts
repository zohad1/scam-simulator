import type { Day, Language } from '@scam-simulator/story';

/** The name that the phone shows: a saved name, or only the number. */
export function nameOf(day: Day, who: string, language: Language): string {
  const contact = day.contacts[who];
  // Numbers are always written from left to right.
  return contact?.name?.[language] ?? `\u2066${contact?.number ?? ''}\u2069`;
}

export const isSaved = (day: Day, who: string) => day.contacts[who]?.isSaved ?? false;
