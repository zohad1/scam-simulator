export type Language = 'en' | 'ur';
export type Text = Record<Language, string>;

export interface Contact {
  name: Text | null;
  number: string;
  /** Saved in the phone before the day began. */
  isSaved: boolean;
}

/** Something that the phone shows or that you notice. */
export type Item =
  | { kind: 'message'; text: Text }
  /** An SMS from somebody else, while something is going on. */
  | { kind: 'sms'; from: string; text: Text }
  | { kind: 'voice'; text: Text }
  | { kind: 'notice'; text: Text }
  | { kind: 'money'; amount: number; with: Text };

export interface Choice {
  /** What you say or write, or else what you do. */
  say?: Text;
  act?: Text;
  to: string;
}

/**
 * How an event ended.
 * Scams: `safe`, `lost` money, or `taken` account. Real ones: `kept` or `missed`.
 */
export type Result = 'safe' | 'lost' | 'taken' | 'kept' | 'missed';

export interface End {
  result: Result;
  /** Told at the end of the day, not before. */
  note: Text;
}

export type Place = 'sms' | 'chat' | 'ringing' | 'call' | 'page' | 'home';

export interface Scene {
  place: Place;
  /** Whom you are dealing with. */
  who: string;
  items: Item[];
  choices?: Choice[];
  end?: End;
}

/** Something that could have told you what this was. */
export interface Sign {
  quote: Text;
  why: Text;
}

export interface Episode {
  id: string;
  at: string;
  kind: 'scam' | 'real';
  title: Text;
  first: string;
  scenes: Record<string, Scene>;
  /** What happens if you call somebody yourself. */
  calls: Record<string, string>;
  signs: Sign[];
  rule: Text;
  source?: { text: Text; url: string };
}

export interface Page {
  address: string;
  title: Text;
  text: Text;
  fields: Text[];
}

export interface Day {
  money: number;
  contacts: Record<string, Contact>;
  /** Messages from before today. */
  past: { place: 'sms' | 'chat'; who: string; isMine?: boolean; text: Text }[];
  page: Page;
  episodes: Episode[];
}
