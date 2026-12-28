import { Fragment } from 'react';

/** Keeps addresses in one piece and from left to right, also inside Urdu. */
export default function Said({ children }: { children: string }) {
  return children.split(/([a-z0-9-]+\.example\S*)/).map((part, i) =>
    part.includes('.example') ? (
      <bdi key={i} dir="ltr" style={{ display: 'inline-block' }}>
        {part}
      </bdi>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
