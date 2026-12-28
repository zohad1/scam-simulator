import { rupees, words } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import styles from './Phone.module.css';

export default function Wallet() {
  const { day, state, language } = useSession();
  const text = useText();
  const payments = state.log.filter((entry) => entry.kind === 'money').reverse();
  return (
    <div className={styles.app}>
      <h2>{text(words.wallet)}</h2>
      <p className={styles.balance}>
        <small>{text(words.balance)}</small>
        <strong>{rupees(state.money, language)}</strong>
      </p>
      <ul className={styles.rows}>
        {payments.map((entry) => (
          <li key={`${entry.move}`}>
            <span>
              {text(entry.with)} <small>{entry.at}</small>
            </span>
            <bdi>{`${entry.amount < 0 ? '−' : '+'}${rupees(Math.abs(entry.amount), language)}`}</bdi>
          </li>
        ))}
        <li>
          <span>{text(words.salary)}</span>
          <bdi>{rupees(day.money, language)}</bdi>
        </li>
      </ul>
    </div>
  );
}
