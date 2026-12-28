import { useState } from 'react';
import { countDay, type Tallies } from '../../lib/api.ts';
import { words } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import styles from './Evening.module.css';

/** Adds this day to the count, only if the visitor wants it. */
export default function Count({
  hasServer,
  onCounted,
}: {
  hasServer: boolean;
  onCounted: (tallies: Tallies) => void;
}) {
  const outcomes = useSession((session) => session.state.outcomes);
  const text = useText();
  const [status, setStatus] = useState<'open' | 'sending' | 'counted' | 'failed'>('open');
  if (!hasServer) return null;

  const send = async () => {
    setStatus('sending');
    try {
      onCounted(await countDay(outcomes));
      setStatus('counted');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <section className={styles.count}>
      {status !== 'counted' && (
        <button type="button" disabled={status === 'sending'} onClick={send}>
          {text(words.count)}
        </button>
      )}
      <p>{text(words.countHint)}</p>
      <p role="status">
        {status === 'counted' && text(words.counted)}
        {status === 'failed' && text(words.countFailed)}
      </p>
    </section>
  );
}
