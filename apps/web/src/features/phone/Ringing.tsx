import { sceneOf } from '@scam-simulator/story';
import { isSaved, nameOf } from '../../lib/names.ts';
import { words } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import Choices from './Choices.tsx';
import { Icon } from './Icon.tsx';
import styles from './Phone.module.css';

export default function Ringing() {
  const { day, state, language } = useSession();
  const text = useText();
  const { who } = sceneOf(day, state);
  return (
    <>
      <div className={styles.ringing}>
        <span className={styles.bell}>
          <Icon name="phone" />
        </span>
        <h2>{nameOf(day, who, language)}</h2>
        <p>{text(words.calling)}</p>
        {!isSaved(day, who) && <p>{text(words.unknown)}</p>}
      </div>
      <Choices />
    </>
  );
}
