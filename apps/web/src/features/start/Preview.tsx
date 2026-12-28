import type { Item } from '@scam-simulator/story';
import { nameOf } from '../../lib/names.ts';
import Said from '../../lib/Said.tsx';
import phone from '../phone/Phone.module.css';
import { useSession, useText } from '../store.ts';
import styles from './Start.module.css';

/** A few moments of the day, on the lock screen. */
const SHOWN = [
  { episode: 'parcel-fee', scene: 'sms' },
  { episode: 'puncture', scene: 'request' },
  { episode: 'lent-code', scene: 'request' },
  { episode: 'inspector', scene: 'after' },
];

export default function Preview() {
  const { day, language } = useSession();
  const text = useText();
  return (
    <div className={phone.phone} aria-hidden="true">
      <div className={styles.lock}>
        <p className={styles.time}>09:10</p>
        {SHOWN.map(({ episode, scene }) => {
          const found = day.episodes.find(({ id }) => id === episode)?.scenes[scene];
          const item = found?.items.findLast(
            (candidate): candidate is Item & { kind: 'message' | 'sms' } =>
              candidate.kind === 'message' || candidate.kind === 'sms',
          );
          if (!found || !item) return null;
          return (
            <div key={episode} className={styles.teaser}>
              <strong>{nameOf(day, found.who, language)}</strong>
              <p>
                <Said>{text(item.text)}</Said>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
