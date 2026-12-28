import { words } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import Choices from './Choices.tsx';
import styles from './Phone.module.css';
import Line from './Thread.tsx';

/** The false page. Its fields are only drawn, so nobody can type real details into them. */
export default function WebPage() {
  const { day, state } = useSession();
  const text = useText();
  const { address, title, text: threat, fields } = day.page;
  const news = state.log.filter(
    (entry) => entry.move === state.moves.length && entry.place === 'page' && !entry.isMine,
  );
  return (
    <>
      <p className={styles.address} dir="ltr">
        {address}
      </p>
      <div className={styles.web}>
        <h2>{text(title)}</h2>
        {news.length === 0 ? (
          <>
            <p>{text(threat)}</p>
            <ul aria-label={text(words.fields)}>
              {fields.map((field) => (
                <li key={field.en}>{text(field)}</li>
              ))}
            </ul>
          </>
        ) : (
          news.map((entry, i) => <Line key={i} entry={entry} />)
        )}
      </div>
      <Choices />
    </>
  );
}
