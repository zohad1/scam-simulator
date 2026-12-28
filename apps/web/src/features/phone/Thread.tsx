import type { Entry } from '@scam-simulator/story';
import Said from '../../lib/Said.tsx';
import { rupees } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import styles from './Thread.module.css';

/** One line of a conversation. */
export default function Line({ entry }: { entry: Entry }) {
  const { language } = useSession();
  const text = useText();
  if (entry.kind === 'money') {
    const sign = entry.amount < 0 ? '−' : '+';
    return (
      <p className={styles.money}>
        <bdi>{`${sign}${rupees(Math.abs(entry.amount), language)}`}</bdi> {text(entry.with)}
      </p>
    );
  }
  if (entry.kind === 'notice') return <p className={styles.notice}>{text(entry.text)}</p>;
  if (entry.kind === 'act') return null;
  return (
    <p className={styles.bubble} data-mine={entry.isMine || undefined} data-kind={entry.kind}>
      <Said>{text(entry.text)}</Said>
    </p>
  );
}
