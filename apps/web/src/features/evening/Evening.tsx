import type { Episode, Outcome } from '@scam-simulator/story';
import { useEffect, useState } from 'react';
import { readTallies, type Tallies, wrongInTen } from '../../lib/api.ts';
import Said from '../../lib/Said.tsx';
import { results, rupees, verdict, words } from '../../lib/words.ts';
import { useSession, useText } from '../store.ts';
import Count from './Count.tsx';
import styles from './Evening.module.css';
import Habits from './Habits.tsx';

/** Everything is explained here, after the day, to everybody. */
export default function Evening() {
  const { day, state, language, again } = useSession();
  const text = useText();
  const [tallies, setTallies] = useState<Tallies | null>(null);
  useEffect(() => {
    void readTallies().then(setTallies);
  }, []);

  const { outcomes } = state;
  const lost = outcomes.reduce((sum, outcome) => sum + Math.max(0, outcome.lost), 0);
  const count = (result: Outcome['result']) =>
    outcomes.filter((outcome) => outcome.result === result).length;

  return (
    <main className={styles.evening}>
      <header className={styles.verdict}>
        <h1>{verdict({ lost, taken: count('taken'), missed: count('missed') }, language)}</h1>
        <button type="button" onClick={again}>
          {text(words.again)}
        </button>
      </header>
      <section className={styles.day} aria-labelledby="again-title">
        <h2 id="again-title">{text(words.evening)}</h2>
        <ol>
          {day.episodes.map((episode, i) => {
            const outcome = outcomes[i];
            return (
              outcome && (
                <Event
                  key={episode.id}
                  episode={episode}
                  outcome={outcome}
                  wrong={wrongInTen(tallies, episode.id)}
                />
              )
            );
          })}
        </ol>
      </section>
      <Habits />
      <Count hasServer={tallies !== null} onCounted={setTallies} />
      <p className={styles.code}>
        <a href="https://github.com/zohad1/scam-simulator">{text(words.code)}</a>
      </p>
    </main>
  );
}

function Event({
  episode: { id, at, kind, title, signs, rule, source },
  outcome: { result, note, lost },
  wrong,
}: {
  episode: Episode;
  outcome: Outcome;
  wrong: number | null;
}) {
  const { language } = useSession();
  const text = useText();
  const isRight = result === 'safe' || result === 'kept';
  return (
    <li className={styles.event} data-right={isRight || undefined}>
      <time className={styles.stone}>{at}</time>
      <details open={!isRight}>
        <summary>
          <span className={styles.kind} data-kind={kind}>
            {text(words[kind])}
          </span>
          <strong>{text(title)}</strong>
          <span className={styles.result}>
            {text(results[result])}
            {lost > 0 && ` (${rupees(lost, language)})`}
          </span>
        </summary>
        <p>{text(note)}</p>
        <h3>{text(kind === 'scam' ? words.gaveAway : words.showedReal)}</h3>
        <ul>
          {signs.map(({ quote, why }) => (
            <li key={quote.en}>
              <q>
                <Said>{text(quote)}</Said>
              </q>{' '}
              {text(why)}
            </li>
          ))}
        </ul>
        <p className={styles.rule}>{text(rule)}</p>
        {wrong !== null && <p id={`${id}-count`}>{othersIn(wrong, language)}</p>}
        {source && (
          <p className={styles.source}>
            {text(source.text)} <a href={source.url}>{text(words.readMore)}</a>
          </p>
        )}
      </details>
    </li>
  );
}

const othersIn = (wrong: number, language: 'en' | 'ur') =>
  language === 'en'
    ? `${wrong} of 10 visitors got this one wrong.`
    : `10 میں سے ${wrong} لوگوں سے یہاں غلطی ہوئی۔`;
