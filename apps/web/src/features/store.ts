import {
  type Day,
  day,
  type Language,
  type Move,
  move,
  replay,
  type State,
  start,
  type Text,
} from '@scam-simulator/story';
import { create } from 'zustand';

export type App = 'now' | 'messages' | 'wallet' | 'people';
export type Stage = 'start' | 'day' | 'evening';

const STORED_MOVES = 'scam-simulator:moves';

interface Session {
  day: Day;
  language: Language;
  stage: Stage;
  state: State;
  /** What is open on the phone. `now` is what is happening. */
  app: App;
  setLanguage: (language: Language) => void;
  begin: () => void;
  make: (next: Move) => void;
  open: (app: App) => void;
  again: () => void;
}

/** A day is only a list of moves, so it survives a reload of the page. */
function restore(): State {
  try {
    return replay(day, JSON.parse(sessionStorage.getItem(STORED_MOVES) ?? '[]'));
  } catch {
    return start(day);
  }
}

function store(moves: Move[]) {
  try {
    sessionStorage.setItem(STORED_MOVES, JSON.stringify(moves));
  } catch {
    // Without storage, the day only lasts as long as the page.
  }
}

const wantsUrdu = () =>
  location.hash === '#ur' || (location.hash !== '#en' && navigator.language.startsWith('ur'));

const restored = restore();

export const useSession = create<Session>((set, get) => ({
  day,
  language: wantsUrdu() ? 'ur' : 'en',
  stage: restored.isOver ? 'evening' : 'start',
  state: restored,
  app: 'now',

  setLanguage: (language) => {
    history.replaceState(null, '', `#${language}`);
    set({ language });
  },
  begin: () => set({ stage: 'day', app: 'now' }),
  make: (next) => {
    const state = move(day, get().state, next);
    store(state.moves);
    set({ state, app: 'now', stage: state.isOver ? 'evening' : 'day' });
  },
  open: (app) => set({ app }),
  again: () => {
    store([]);
    set({ state: start(day), stage: 'day', app: 'now' });
  },
}));

/** Picks the visitor's language. */
export function useText() {
  const language = useSession((session) => session.language);
  return (text: Text) => text[language];
}
