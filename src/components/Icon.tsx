const LINES = {
  back: 'M5 12h14M13 6l6 6-6 6',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M4 13l5 5L20 7',
  down: 'M6 9l6 6 6-6',
  up: 'M6 15l6-6 6 6',
  again: 'M20 12a8 8 0 1 1-2.4-5.7M20 3v5h-5',
  swap: 'M4 8h15l-4-4M20 16H5l4 4',
  search: 'M16.5 16.5L21 21M4 10.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0z',
  target: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0z',
  clock: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM12 7v5l3 2',
  bulb: 'M9 17h6M10 21h4M9 17c0-3-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5-3 8',
  sound: 'M4 9.5v5h4l5 4v-13l-5 4zM17 9c1.5 2 1.5 4 0 6M19.5 6c3 4 3 8 0 12',
  mute: 'M4 9.5v5h4l5 4v-13l-5 4zM17 10l4 4M21 10l-4 4',
  ball: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0zM12 8l4 3-1.5 4.5h-5L8 11zM12 8V3.5M16 11l4.5-1M14.5 15.5l2.5 4M9.5 15.5L7 19.5M8 11l-4.5-1',
  goal: 'M3 19V5h18v14M3 10h18M8 5v11M16 5v11M3 16h18',
  run: 'M14 5h.1M7 11l4-3 4 2 1 3 3 1M12 9l-2 5 4 3v4M9 16l-2 3H3',
  sliders: 'M4 7h8M18 7h2M4 17h2M12 17h8M12 7a3 3 0 1 0 6 0a3 3 0 1 0-6 0zM6 17a3 3 0 1 0 6 0a3 3 0 1 0-6 0z',
  page: 'M6 3h9l4 4v14H6zM9.5 10h6M9.5 14h6M9.5 17.5h3',
  headphones: 'M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z',
  book: 'M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',
  cards: 'M8 4h12v13H8zM8 7H4v13h12v-3',
  pencil: 'M4 20l1-5L16 4l4 4L9 19z',
  build: 'M4 14h7v6H4zM13 14h7v6h-7zM8.5 6h7v6h-7z',
  alert: 'M12 4l9 16H3zM12 10v4M12 17h.1',
  gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C8 7 6 3 9 3c2 0 3 4 3 4s1-4 3-4c3 0 1 4-3 4',
  lock: 'M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  calendar: 'M4 6h16v14H4zM4 11h16M8 3v4M16 3v4',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
} as const

const SOLIDS = {
  flame: 'M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 2-2 2-5 1-9z',
  star: 'M12 2.5l2.9 6 6.600.9-4.800 4.600 1.200 6.5L12 17.300l-5.9 3.200 1.200-6.5L2.5 9.400l6.600-.9z',
  heart: 'M12 20.5C2 13.5 3 5 8 5c2 0 3.300 1.200 4 2.5C12.700 6.200 14 5 16 5c5 0 6 8.5-4 15.5z',
  bolt: 'M13 2L4 14h7l-1 8 10-13h-7z',
  shield: 'M12 2l8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5z',
  medal: 'M6 2h5l1 3 1-3h5l-3.5 6.5a6.5 6.5 0 1 1-5 0zM12 11.5l1.1 2.2 2.4.3-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.3z',
  crown: 'M3 7l5 4 4-7 4 7 5-4-2 12H5z',
  play: 'M7 4l13 8-13 8z',
  stop: 'M6 6h12v12H6z',
} as const

export type IconName = keyof typeof LINES | keyof typeof SOLIDS

/** Drawn icons, sized by the text around them. */
export default function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const solid = name in SOLIDS
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="1.2em"
      height="1.2em"
      className={`inline-block shrink-0 align-[-0.22em] ${className}`}
      fill={solid ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={solid ? 1.5 : 2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path fillRule="evenodd" d={solid ? SOLIDS[name as keyof typeof SOLIDS] : LINES[name as keyof typeof LINES]} />
    </svg>
  )
}
