import { sceneOf } from '@scam-simulator/story';
import { useEffect, useRef } from 'react';
import { nameOf } from '../../lib/names.ts';
import { useReveal } from '../../lib/reveal.ts';
import { words } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import Choices from './Choices.tsx';
import styles from './Phone.module.css';
import { knownIn, Skip } from './Talk.tsx';
import Line from './Thread.tsx';

/** A call, written out. */
export default function Call() {
  const { day, state, language } = useSession();
  const text = useText();
  const { who } = sceneOf(day, state);
  const lines = state.log.filter(
    (entry) =>
      entry.episode === state.episode &&
      entry.place === 'call' &&
      entry.who === who &&
      entry.kind !== 'act',
  );
  const { visible, isDone, skip } = useReveal(lines.length, knownIn(lines, state.moves.length));
  const end = useRef<HTMLDivElement>(null);

  // Follow every new line.
  useEffect(() => {
    if (end.current) end.current.scrollTop = end.current.scrollHeight;
  }, [visible, isDone]);

  return (
    <div className={styles.call}>
      <header className={styles.who}>
        <strong>{nameOf(day, who, language)}</strong>
        <small>{text(words.inCall)}</small>
      </header>
      <div className={styles.thread} role="log" ref={end}>
        {lines.slice(0, visible).map((entry, i) => (
          <Line key={i} entry={entry} />
        ))}
      </div>
      {isDone ? <Choices /> : <Skip onSkip={skip} />}
    </div>
  );
}
