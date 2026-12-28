import { canCall, whoAnswers } from '@scam-simulator/story';
import { useState } from 'react';
import { nameOf } from '../../lib/names.ts';
import { words } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import styles from './Phone.module.css';

/** The contacts that you saved yourself. You can call them at any time. */
export default function People() {
  const { day, state, language, make } = useSession();
  const text = useText();
  const [message, setMessage] = useState('');

  const call = (who: string) => {
    if (whoAnswers(day, state, who)) make({ call: who });
    else setMessage(text(canCall(day, state) ? words.noAnswer : words.busy));
  };

  return (
    <div className={styles.app}>
      <h2>{text(words.people)}</h2>
      <p role="status" className={styles.hint}>
        {message}
      </p>
      <ul className={styles.rows}>
        {Object.entries(day.contacts)
          .filter(([who, { isSaved }]) => isSaved && who !== 'chatapp')
          .map(([who, { number }]) => (
            <li key={who}>
              <span>
                {nameOf(day, who, language)} <small dir="ltr">{number}</small>
              </span>
              <button
                type="button"
                aria-label={`${text(words.call)}: ${nameOf(day, who, language)}`}
                onClick={() => call(who)}
              >
                {text(words.call)}
              </button>
            </li>
          ))}
      </ul>
    </div>
  );
}
