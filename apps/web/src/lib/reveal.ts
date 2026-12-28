import { useEffect, useState } from 'react';

const PAUSE = 850;

/** Shows new things one after the other, like a phone would. */
export function useReveal(total: number, already: number) {
  const [shown, setShown] = useState(already);
  const visible = Math.min(Math.max(shown, already), total);
  const isDone = visible >= total;

  useEffect(() => {
    if (isDone) return;
    const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setShown(isCalm ? total : visible + 1), isCalm ? 0 : PAUSE);
    return () => clearTimeout(timer);
  }, [visible, total, isDone]);

  return { visible, isDone, skip: () => setShown(total) };
}
