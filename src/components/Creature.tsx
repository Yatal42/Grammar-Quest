import type { BodyId } from '../data/mysteries'

type Shape = { body: string; limbs: string; white: string; dark: string; under?: string; over?: string; line?: string }

const SHAPES: Record<BodyId, Shape> = {
  arrow: {
    body: 'M8 58L58 14v24h66v46H58v24z',
    limbs: 'M74 84v36h16M106 84v36h16',
    white: 'M61 56a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM87 56a11 11 0 1 0 22 0a11 11 0 1 0 -22 0z',
    dark: 'M63 57a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM89 57a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z',
    line: 'M72 74h22',
  },
  mouth: {
    body: 'M16 64a54 54 0 1 0 108 0a54 54 0 1 0 -108 0z',
    limbs: 'M50 112v18H38M90 112v18h12',
    white: 'M40 40a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM76 40a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM38 66h16v13H38zM86 66h16v13H86z',
    dark: 'M50 42a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM80 42a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z',
    under: 'M26 66h88c0 28-20 42-44 42S26 94 26 66z',
    line: 'M118 20h.1M128 34h.1M14 22h.1',
  },
  eye: {
    body: 'M40 40c0-36 60-36 60 0v62c0 18-60 18-60 0z',
    limbs: 'M56 112v18H44M84 112v18h12M92 68l28 32',
    white: 'M44 48a26 26 0 1 0 52 0a26 26 0 1 0 -52 0z',
    dark: 'M64 50a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z',
    line: 'M44 48a26 26 0 1 0 52 0a26 26 0 1 0-52 0M58 92c6 6 18 6 24 0',
  },
  dash: {
    body: 'M26 44L100 18l16 52-74 26z',
    limbs: 'M50 92L30 118H18M66 88l4 34h14M90 80l24 22 10-8M104 72l24 6',
    white: 'M55 56a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM81 47a11 11 0 1 0 22 0a11 11 0 1 0 -22 0z',
    dark: 'M25 40l74-26 4 12-74 26zM65 57a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM91 48a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z',
    line: 'M72 78l18-6',
  },
  cloud: {
    body: 'M8 122c0-48 28-66 62-66s62 18 62 66z',
    limbs: 'M0 0',
    white: 'M85 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z',
    dark: 'M40 64L92 14l20 54c-20-14-50-14-72-4z',
    line: 'M36 88c6 7 16 7 22 0M80 88c6 7 16 7 22 0M62 106h14',
  },
  box: {
    body: 'M34 30c0-22 72-22 72 0v82H34z',
    limbs: 'M34 58L14 82h14M106 58l20 24h-14M54 112v18H42M86 112v18h12',
    white: 'M45 40a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM73 40a11 11 0 1 0 22 0a11 11 0 1 0 -22 0z',
    dark: 'M56 38a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM84 38a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM26 72h88v42H26z',
    over: 'M65 72h10v42H65zM70 72c-22-4-20-20-6-16 6 2 6 16 6 16s0-14 6-16c14-4 16 12-6 16z',
    line: 'M62 60h16',
  },
  chef: {
    body: 'M42 46h56l14 72H28z',
    limbs: 'M50 118v14H38M90 118v14h12',
    white: 'M42 48V34C24 32 28 8 48 12c6-14 38-14 44 0 20-4 24 20 6 22v14zM46 66a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM74 66a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z',
    dark: 'M53.5 67a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0zM77.5 67a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0zM44 92c10-12 20-8 26-1 6-7 16-11 26 1-10 8-20 8-26 2-6 6-16 6-26-2z',
    line: 'M42 48V34C24 32 28 8 48 12c6-14 38-14 44 0 20-4 24 20 6 22v14z',
  },
}

export const HUES = ['#FF6B4A', '#FF6FA3', '#2FBF8F', '#FF8F2E', '#9D8CFF', '#22B8CF', '#F2B705']
export const TINTS = ['#FFD9CF', '#FFD6E4', '#CDF3E4', '#FFE0C2', '#E3DDFF', '#C9F1F7', '#FFEDB3']

export default function Creature({ body, color, size, hidden = false, className = '' }: { body: BodyId; color: number; size: number; hidden?: boolean; className?: string }) {
  const s = SHAPES[body]
  const fill = hidden ? '#B7C0E2' : HUES[color]
  const ink = hidden ? '#B7C0E2' : '#1B2257'
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 140 140" className={`block overflow-visible ${className}`}>
      <path d={s.limbs} fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d={s.body} fill={fill} stroke={fill} strokeWidth="6" strokeLinejoin="round" />
      {s.under && <path d={s.under} fill={ink} />}
      <path d={s.white} fill="#fff" />
      <path d={s.dark} fill={ink} />
      {s.over && <path d={s.over} fill="#fff" />}
      {s.line && <path d={s.line} fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}
