import { words } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import styles from './Start.module.css';

/** What this is, and later how far the day has come. */
export default function Intro() {
  const { stage, state, day, begin } = useSession();
  const text = useText();
  if (stage === 'day') {
    return (
      <aside className={styles.aside}>
        <ol className={styles.day}>
          {day.episodes.map(({ id, at }, i) => (
            <li key={id} data-now={i === state.episode || undefined} data-past={i < state.episode}>
              {at}
            </li>
          ))}
        </ol>
        <p>{text(words.toolsHint)}</p>
      </aside>
    );
  }
  return (
    <div className={styles.intro}>
      <h1>{text(words.title)}</h1>
      <p>{text(words.intro)}</p>
      <button type="button" onClick={begin}>
        {text(state.moves.length > 0 ? words.resume : words.begin)}
      </button>
      <small>{text(words.duration)}</small>
    </div>
  );
}
