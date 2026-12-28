import type { SVGProps } from 'react';

interface Ring {
  petals: number;
  /** How far the petals reach, and how wide they are. */
  reach: number;
  width: number;
  color: string;
  turn?: number;
}

const petal = (reach: number, width: number) =>
  `M0 0C${-width} ${-reach * 0.35} ${-width} ${-reach * 0.8} 0 ${-reach}C${width} ${-reach * 0.8} ${width} ${-reach * 0.35} 0 0Z`;

const RINGS: Ring[] = [
  { petals: 16, reach: 100, width: 21, color: 'var(--blue)' },
  { petals: 16, reach: 90, width: 13, color: 'var(--sky)' },
  { petals: 16, reach: 80, width: 19, color: 'var(--yellow)', turn: 0.5 },
  { petals: 8, reach: 70, width: 27, color: 'var(--pink)' },
  { petals: 8, reach: 58, width: 17, color: 'var(--cream)' },
  { petals: 8, reach: 44, width: 17, color: 'var(--green)', turn: 0.5 },
];

/** A painted flower, as on the sides of Pakistani trucks. */
export default function Rosette(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="-104 -104 208 208" aria-hidden="true" {...props}>
      {RINGS.map(({ petals, reach, width, color, turn = 0 }) => (
        <g key={reach} fill={color}>
          {Array.from({ length: petals }, (_, i) => (
            <path
              key={i}
              d={petal(reach, width)}
              transform={`rotate(${((i + turn) * 360) / petals})`}
            />
          ))}
        </g>
      ))}
      <circle r="19" fill="var(--red)" />
      <circle r="11" fill="var(--yellow)" />
      {Array.from({ length: 16 }, (_, i) => (
        <circle
          key={i}
          r="2.6"
          cy="-93"
          fill="var(--cream)"
          transform={`rotate(${(i * 360) / 16})`}
        />
      ))}
    </svg>
  );
}
