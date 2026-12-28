/** The size of the drawing. The phone covers the middle. */
const WIDTH = 460;
const HEIGHT = 860;

/** Points along a rounded rectangle, evenly spaced. */
function along(inset: number, radius: number, count: number): [number, number][] {
  const w = WIDTH - 2 * inset;
  const h = HEIGHT - 2 * inset;
  const arc = (Math.PI * radius) / 2;
  const sides = [
    w - 2 * radius,
    arc,
    h - 2 * radius,
    arc,
    w - 2 * radius,
    arc,
    h - 2 * radius,
    arc,
  ];
  const total = sides.reduce((sum, side) => sum + side, 0);
  // The start of each straight side, its direction, and the centre of the corner after it.
  const corners = [
    { x: inset + radius, y: inset, dx: 1, dy: 0, cx: WIDTH - inset - radius, cy: inset + radius },
    {
      x: WIDTH - inset,
      y: inset + radius,
      dx: 0,
      dy: 1,
      cx: WIDTH - inset - radius,
      cy: HEIGHT - inset - radius,
    },
    {
      x: WIDTH - inset - radius,
      y: HEIGHT - inset,
      dx: -1,
      dy: 0,
      cx: inset + radius,
      cy: HEIGHT - inset - radius,
    },
    { x: inset, y: HEIGHT - inset - radius, dx: 0, dy: -1, cx: inset + radius, cy: inset + radius },
  ];
  return Array.from({ length: count }, (_, i) => {
    let left = (total * i) / count;
    for (const [side, { x, y, dx, dy, cx, cy }] of corners.entries()) {
      const straight = sides[side * 2] ?? 0;
      if (left < straight) return [x + dx * left, y + dy * left];
      left -= straight;
      if (left < arc) {
        const angle = left / radius + (side - 1) * (Math.PI / 2);
        return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];
      }
      left -= arc;
    }
    return [WIDTH / 2, inset];
  });
}

const RINGS = [
  { inset: 34, radius: 80, count: 62, size: 25, color: 'var(--blue)' },
  { inset: 36, radius: 78, count: 62, size: 18, color: 'var(--sky)' },
  { inset: 46, radius: 70, count: 58, size: 19, color: 'var(--yellow)' },
  { inset: 48, radius: 68, count: 58, size: 12, color: 'var(--pink)' },
];

/** Rows of petals around the phone. */
export default function Frame({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {RINGS.map(({ inset, radius, count, size, color }) => (
        <g key={color} fill={color}>
          {along(inset, radius, count).map(([x, y]) => (
            <circle key={`${x},${y}`} cx={x} cy={y} r={size} />
          ))}
        </g>
      ))}
      <rect x="52" y="52" width={WIDTH - 104} height={HEIGHT - 104} rx="60" fill="var(--green)" />
      <g fill="var(--cream)">
        {along(58, 56, 110).map(([x, y]) => (
          <circle key={`${x},${y}`} cx={x} cy={y} r="2.6" />
        ))}
      </g>
    </svg>
  );
}
