import { type Entry, sceneOf } from '@scam-simulator/story';
import { useEffect, useRef } from 'react';
import { isSaved, nameOf } from '../../lib/names.ts';
import { useReveal } from '../../lib/reveal.ts';
import { threadOf } from '../../lib/threads.ts';
import { words } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import Choices from './Choices.tsx';
import styles from './Phone.module.css';
import Line from './Thread.tsx';

/** A conversation by SMS or chat, with everything that was written before. */
export default function Talk() {
  const { day, state } = useSession();
  const { place, who } = sceneOf(day, state);
  return (
    <Conversation entries={threadOf(day, state, place === 'chat' ? 'chat' : 'sms', who)} who={who}>
      <Choices />
    </Conversation>
  );
}

export function Conversation({
  entries,
  who,
  children,
}: {
  entries: Entry[];
  who: string;
  children?: React.ReactNode;
}) {
  const { day, state, language } = useSession();
  const text = useText();
  const { visible, isDone, skip } = useReveal(entries.length, knownIn(entries, state.moves.length));
  const end = useRef<HTMLDivElement>(null);

  // Follow every new line.
  useEffect(() => {
    if (end.current) end.current.scrollTop = end.current.scrollHeight;
  }, [visible, isDone]);

  return (
    <>
      <header className={styles.who}>
        <strong>{nameOf(day, who, language)}</strong>
        {!isSaved(day, who) && <small>{text(words.unknown)}</small>}
      </header>
      <div className={styles.thread} role="log" ref={end}>
        {entries.slice(0, visible).map((entry, i) => (
          <Line key={i} entry={entry} />
        ))}
      </div>
      {isDone ? children : <Skip onSkip={skip} />}
    </>
  );
}

export function Skip({ onSkip }: { onSkip: () => void }) {
  const text = useText();
  return (
    <button type="button" className={styles.skip} onClick={onSkip}>
      <span className={styles.dots}>
        <i />
        <i />
        <i />
      </span>
      <span className={styles.skipText}>{text(words.skip)}</span>
    </button>
  );
}

/** How many lines were there before the last move, and what you said in it. */
export function knownIn(entries: Entry[], move: number): number {
  const fresh = entries.findIndex((entry) => entry.move === move && !entry.isMine);
  return fresh < 0 ? entries.length : fresh;
}
