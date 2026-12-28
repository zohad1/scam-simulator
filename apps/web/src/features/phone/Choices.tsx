import { type Language, sceneOf } from '@scam-simulator/story';
import { words } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import styles from './Choices.module.css';

/** What you can say or do now. */
export default function Choices() {
  const { day, state, language, make } = useSession();
  const text = useText();
  const { choices = [], end } = sceneOf(day, state);
  if (end) {
    const isLast = state.episode === day.episodes.length - 1;
    return (
      <div className={styles.choices}>
        <button type="button" className={styles.next} onClick={() => make('next')}>
          {text(isLast ? words.toEvening : words.later)}
        </button>
      </div>
    );
  }
  return (
    <div className={styles.choices}>
      {choices.map(({ say, act, to }, i) => (
        <button
          key={`${to}-${i}`}
          type="button"
          className={say ? styles.say : styles.act}
          onClick={() => make(i)}
        >
          {say ? quoted(text(say), language) : act && text(act)}
        </button>
      ))}
    </div>
  );
}

const quoted = (said: string, language: Language) =>
  language === 'en' ? `“${said}”` : `”${said}“`;
