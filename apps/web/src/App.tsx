import { useEffect } from 'react';
import styles from './App.module.css';
import Frame from './art/Frame.tsx';
import Rosette from './art/Rosette.tsx';
import Strip from './art/Strip.tsx';
import Evening from './features/evening/Evening.tsx';
import Phone from './features/phone/Phone.tsx';
import Intro from './features/start/Intro.tsx';
import Preview from './features/start/Preview.tsx';
import { useSession, useText } from './features/store.ts';
import { words } from './lib/words.ts';

export default function App() {
  const { language, stage, setLanguage } = useSession();
  const text = useText();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
  }, [language]);

  // Each stage begins at the top. In new browsers, scrollTo returns a promise.
  useEffect(() => {
    scrollTo(0, 0);
  }, [stage]);

  const other = language === 'en' ? 'ur' : 'en';
  return (
    <div className={styles.page} data-stage={stage}>
      <Strip className={styles.top} />
      <header className={styles.header}>
        <p className={styles.name}>{text(words.name)}</p>
        <button type="button" lang={other} onClick={() => setLanguage(other)}>
          {text(words.otherLanguage)}
        </button>
      </header>
      {stage === 'evening' ? (
        <Evening />
      ) : (
        <main className={styles.panel}>
          <Rosette className={styles.flowerA} />
          <Rosette className={styles.flowerB} />
          <Intro />
          <div className={styles.stage}>
            <Frame className={styles.frame} />
            {stage === 'start' ? <Preview /> : <Phone />}
          </div>
        </main>
      )}
      <Strip className={styles.bottom} />
    </div>
  );
}
