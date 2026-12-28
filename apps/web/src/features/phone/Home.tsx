import { episodeOf } from '@scam-simulator/story';
import { minutesIn, timeOf } from '../../lib/clock.ts';
import { useSession } from '../store.ts';
import Choices from './Choices.tsx';
import styles from './Phone.module.css';
import Line from './Thread.tsx';

/** The lock screen, between two events. */
export default function Home() {
  const { day, state } = useSession();
  const news = state.log.filter(
    (entry) => entry.move === state.moves.length && entry.kind !== 'sms' && !entry.isMine,
  );
  return (
    <div className={styles.home}>
      <p className={styles.clock}>{timeOf(episodeOf(day, state).at, minutesIn(state))}</p>
      <div className={styles.news} role="log">
        {news.map((entry, i) => (
          <Line key={i} entry={entry} />
        ))}
      </div>
      <Choices />
    </div>
  );
}
