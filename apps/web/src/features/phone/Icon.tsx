const PATHS = {
  now: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4v5l3.5 2',
  messages: 'M4 5h16v11H9l-5 4z',
  wallet: 'M4 7h15v12H4zM4 7l11-3v3M15 13h4',
  people: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-5 3.5-7 8-7s8 2 8 7',
  battery: 'M3 8h15v8H3zM21 11v2M5.5 10.5h7v3h-7z',
  phone: 'M6 3l3 5-2 2c1 3 4 6 7 7l2-2 5 3c0 3-2 4-4 4C9 21 3 14 3 7c0-2 1-4 3-4z',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',
};

export function Icon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
