import { nameOf } from '../../lib/names.ts';
import Said from '../../lib/Said.tsx';
import { useSession, useText } from '../store.ts';
import styles from './Phone.module.css';

/** An SMS that came while something else was going on. */
export default function Banner() {
  const { day, state, language } = useSession();
  const text = useText();
  const sms = state.log.findLast(
    (entry) => entry.episode === state.episode && entry.kind === 'sms',
  );
  if (sms?.kind !== 'sms') return null;
  return (
    <div className={styles.banner} role="status">
      <strong>{nameOf(day, sms.who, language)}</strong>
      <p>
        <Said>{text(sms.text)}</Said>
      </p>
    </div>
  );
}
