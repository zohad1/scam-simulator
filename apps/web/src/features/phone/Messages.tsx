import { useState } from 'react';
import { nameOf } from '../../lib/names.ts';
import { threadsOf } from '../../lib/threads.ts';
import { words } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import styles from './Phone.module.css';
import { Conversation } from './Talk.tsx';

/** Every conversation, to read again. */
export default function Messages() {
  const { day, state, language } = useSession();
  const text = useText();
  const [opened, setOpened] = useState<string | null>(null);
  const threads = threadsOf(day, state);
  const thread = threads.find(({ key }) => key === opened);
  if (thread) {
    return (
      <>
        <button type="button" className={styles.back} onClick={() => setOpened(null)}>
          {text(words.back)}
        </button>
        <Conversation entries={thread.entries} who={thread.who} />
      </>
    );
  }
  return (
    <div className={styles.app}>
      <h2>{text(words.messages)}</h2>
      <ul className={styles.threads}>
        {threads.map(({ key, who, entries }) => {
          const last = entries.findLast((entry) => 'text' in entry && entry.kind !== 'act');
          return (
            <li key={key}>
              <button type="button" onClick={() => setOpened(key)}>
                <strong>{nameOf(day, who, language)}</strong>
                <span>{last && 'text' in last && text(last.text)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
