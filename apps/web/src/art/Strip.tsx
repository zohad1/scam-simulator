import { useId } from 'react';

/** A painted border: scallops, a chain of diamonds, and dots. */
export default function Strip({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} width="100%" height="46" aria-hidden="true">
      <defs>
        <pattern id={id} width="48" height="46" patternUnits="userSpaceOnUse">
          <rect width="48" height="46" fill="var(--blue)" />
          <path d="M0 0h48a24 15 0 0 1-48 0z" fill="var(--yellow)" />
          <path d="M8 0h32a16 9 0 0 1-32 0z" fill="var(--green)" />
          <circle cx="24" cy="3" r="3" fill="var(--cream)" />
          <path d="M24 17l13 10-13 10-13-10z" fill="var(--pink)" />
          <path d="M24 21.5l7 5.5-7 5.5-7-5.5z" fill="var(--cream)" />
          <path d="M0 20l7 7-7 7zM48 20l-7 7 7 7z" fill="var(--sky)" />
          <rect y="40" width="48" height="6" fill="var(--cream)" />
          <path d="M0 46l6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6z" fill="var(--red)" />
        </pattern>
      </defs>
      <rect width="100%" height="46" fill={`url(#${id})`} />
    </svg>
  );
}
