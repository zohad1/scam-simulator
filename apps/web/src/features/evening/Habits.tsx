import Rosette from '../../art/Rosette.tsx';
import Strip from '../../art/Strip.tsx';
import { habits, words } from '../../lib/words.ts';
import { useText } from '../store.ts';
import styles from './Habits.module.css';

/** A poster for the wall at home. It is the only thing that is printed. */
export default function Habits() {
  const text = useText();
  return (
    <>
      <section className={styles.poster} aria-labelledby="habits-title">
        <Strip className={styles.strip} />
        <div className={styles.inside}>
          <Rosette className={styles.flower} />
          <p className={styles.proverb}>{text(words.proverb)}</p>
          <h2 id="habits-title">{text(words.habits)}</h2>
          <ol>
            {habits.map(({ title, text: more }) => (
              <li key={title.en}>
                <strong>{text(title)}</strong>
                <p>{text(more)}</p>
              </li>
            ))}
          </ol>
          <p className={styles.report}>{text(words.report)}</p>
        </div>
        <Strip className={styles.strip} />
      </section>
      <button type="button" className={styles.print} onClick={() => print()}>
        {text(words.print)}
      </button>
    </>
  );
}
