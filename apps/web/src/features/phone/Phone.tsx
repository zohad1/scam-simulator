import { episodeOf, type Place, sceneOf } from '@scam-simulator/story';
import { type ReactNode, useEffect, useRef } from 'react';
import { minutesIn, timeOf } from '../../lib/clock.ts';
import { words } from '../../lib/words.ts';
import { type App, useSession, useText } from '../store.ts';
import Banner from './Banner.tsx';
import Call from './Call.tsx';
import Home from './Home.tsx';
import { Icon } from './Icon.tsx';
import Messages from './Messages.tsx';
import People from './People.tsx';
import styles from './Phone.module.css';
import Ringing from './Ringing.tsx';
import Talk from './Talk.tsx';
import Wallet from './Wallet.tsx';
import WebPage from './WebPage.tsx';

const APPS: App[] = ['now', 'messages', 'wallet', 'people'];

const views: Record<Place, () => ReactNode> = {
  sms: Talk,
  chat: Talk,
  ringing: Ringing,
  call: Call,
  page: WebPage,
  home: Home,
};

export default function Phone() {
  const { day, state, app, open } = useSession();
  const text = useText();
  const screen = useRef<HTMLDivElement>(null);
  const moves = state.moves.length;

  // The button that was pressed is gone, so the keyboard goes on from the new screen.
  useEffect(() => {
    screen.current?.focus({ preventScroll: true });
  }, [moves, app]);

  const Now = views[sceneOf(day, state).place];
  return (
    <section className={styles.phone} aria-label={text(words.phone)}>
      <h1 className="visually-hidden">{text(words.phone)}</h1>
      <div className={styles.status}>
        <time>{timeOf(episodeOf(day, state).at, minutesIn(state))}</time>
        <Icon name="battery" />
      </div>
      <div className={styles.screen} ref={screen} tabIndex={-1}>
        {app === 'now' && (
          <>
            <Banner />
            <Now />
          </>
        )}
        {app === 'messages' && <Messages />}
        {app === 'wallet' && <Wallet />}
        {app === 'people' && <People />}
      </div>
      <nav className={styles.dock}>
        {APPS.map((name) => (
          <button
            key={name}
            type="button"
            aria-current={app === name ? 'page' : undefined}
            onClick={() => open(name)}
          >
            <Icon name={name} />
            {text(words[name])}
          </button>
        ))}
      </nav>
    </section>
  );
}
