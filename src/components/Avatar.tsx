import type { ReactNode, SVGProps } from 'react'

const INK = '#1B2257'
const SUN = '#F6C445'

const dot = (x: number, y: number, r: number, fill: string) => <circle cx={x} cy={y} r={r} fill={fill} />
const legs = (d: string, color = INK) => (
  <path d={d} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
)
const line = (d: string, width = 4.5, color = INK) => (
  <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
)
const eyes = (left: number, right: number, y: number, r = 10) => (
  <>
    {dot(left, y, r, '#fff')}
    {dot(right, y, r, '#fff')}
    {dot(left + 2, y + 1, r / 2, INK)}
    {dot(right + 2, y + 1, r / 2, INK)}
  </>
)
/** The yellow scarf marks the learner's side; the escaped mistakes never wear one. */
const scarf = (left: number, right: number, y: number) => {
  const mid = (left + right) / 2
  return (
    <path
      d={`M${left} ${y}Q${mid} ${y + 14} ${right} ${y}v9Q${mid + 12} ${y + 20} ${mid + 8} ${y + 17}l9 17-17-3-3-14Q${mid - 14} ${y + 16} ${left} ${y + 9}z`}
      fill={SUN}
      stroke={SUN}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  )
}

/** Keyed by the value saved in the profile. */
const AVATARS: Record<string, ReactNode> = {
  '🦉': (
    <>
      {legs('M56 116v14H46M84 116v14h10', '#E08A2B')}
      <path d="M26 14l24 12h40l24-12c-2 14 4 28 4 48 0 38-20 60-48 60S22 100 22 62c0-20 6-34 4-48z" fill="#8A5A3C" />
      <path d="M22 64c-14 16-12 38 2 48 10-10 12-30-2-48zM118 64c14 16 12 38-2 48-10-10-12-30 2-48z" fill="#6B432B" />
      <path d="M44 88h52c0 20-10 30-26 30S44 108 44 88z" fill="#E9C9A3" />
      {dot(50, 52, 22, '#F6E3CB')}
      {dot(90, 52, 22, '#F6E3CB')}
      {eyes(51, 87, 52, 13)}
      <path d="M62 62h16l-8 15z" fill="#F29B38" />
      {scarf(27, 113, 82)}
    </>
  ),
  '🦊': (
    <>
      <path d="M92 116c34 6 50-20 38-50-4 14-14 18-26 26z" fill="#F07A3A" />
      <path d="M136 84c2-6-2-14-6-18-3 9-8 13-14 17 6 5 14 5 20 1z" fill="#fff" />
      {legs('M56 114v16H44M84 114v16h12')}
      <path d="M44 74h52l6 46H38z" fill="#F07A3A" />
      <path d="M20 8l30 18h40l30-18c4 20 2 36-4 48L70 92 24 56c-6-12-8-28-4-48z" fill="#F07A3A" stroke="#F07A3A" strokeWidth="4" strokeLinejoin="round" />
      <path d="M28 20l16 12-14 12zM112 20L96 32l14 12z" fill={INK} />
      <path d="M22 56c18-2 34 4 48 18 14-14 30-20 48-18L70 92z" fill="#fff" />
      {eyes(50, 86, 50, 9)}
      {dot(70, 86, 7, INK)}
      {scarf(42, 98, 94)}
    </>
  ),
  '🐼': (
    <>
      {legs('M54 116v14H42M86 116v14h12')}
      <path d="M36 78h68c10 30-4 44-34 44S26 108 36 78z" fill={INK} />
      {dot(30, 22, 15, INK)}
      {dot(110, 22, 15, INK)}
      <path d="M18 54c0-60 104-60 104 0 0 48-104 48-104 0z" fill="#fff" stroke={INK} strokeWidth="5" />
      <path d="M34 60c-2-16 10-26 20-20 8 6 4 26-8 28-6 1-11-2-12-8zM106 60c2-16-10-26-20-20-8 6-4 26 8 28 6 1 11-2 12-8z" fill={INK} />
      {eyes(47, 91, 53, 7)}
      <path d="M62 64h16l-8 8z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {line('M60 77c4 4 8 3 10-2 2 5 6 6 10 2')}
      {scarf(36, 104, 88)}
    </>
  ),
  '🐸': (
    <>
      {legs('M36 104l-18 14 8 12H12M104 104l18 14-8 12h14')}
      <path d="M10 74c0-26 26-36 60-36s60 10 60 36c0 34-26 50-60 50S10 108 10 74z" fill="#4DB46A" />
      {dot(40, 32, 21, '#4DB46A')}
      {dot(100, 32, 21, '#4DB46A')}
      {eyes(40, 98, 31, 14)}
      <path d="M36 98h68c-4 16-16 24-34 24s-30-8-34-24z" fill="#CDEBB0" />
      {line('M34 66c18 16 54 16 72 0')}
      {line('M64 54h.1M76 54h.1', 5)}
      {scarf(20, 120, 88)}
    </>
  ),
  '🐯': (
    <>
      {line('M100 108c30 6 34-14 26-28', 10, '#F2A03D')}
      {legs('M54 116v14H42M86 116v14h12')}
      <path d="M40 74h60l6 46H34z" fill="#F2A03D" />
      {dot(32, 24, 15, '#F2A03D')}
      {dot(108, 24, 15, '#F2A03D')}
      {dot(32, 24, 7, INK)}
      {dot(108, 24, 7, INK)}
      <path d="M18 54c0-56 104-56 104 0 0 46-104 46-104 0z" fill="#F2A03D" />
      <path d="M44 70c0-12 14-14 26-8 12-6 26-4 26 8 0 22-52 22-52 0z" fill="#fff" />
      {line('M70 14v16M56 16l3 12M84 16l-3 12M20 48l12 4M20 62l12-1M120 48l-12 4M120 62l-12-1', 6)}
      {eyes(50, 86, 47, 10)}
      <path d="M62 62h16l-8 8z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {line('M60 77c4 4 8 3 10-3 2 6 6 7 10 3')}
      {scarf(38, 102, 90)}
    </>
  ),
  '🐧': (
    <>
      {legs('M56 118v12H42M84 118v12h14', '#F29B38')}
      <path d="M32 70L8 98l14 4 14-10zM108 70l24 28-14 4-14-10z" fill="#25306F" stroke="#25306F" strokeWidth="5" strokeLinejoin="round" />
      <path d="M28 58c0-64 84-64 84 0v30c0 48-84 48-84 0z" fill="#25306F" />
      <path d="M70 40c-10-14-32-8-32 12 0 12 4 14 4 24 0 26 6 42 28 42s28-16 28-42c0-10 4-12 4-24 0-20-22-26-32-12z" fill="#fff" />
      {dot(54, 50, 6, INK)}
      {dot(86, 50, 6, INK)}
      <path d="M56 60c8-6 20-6 28 0l-14 13z" fill="#F29B38" stroke="#F29B38" strokeWidth="3" strokeLinejoin="round" />
      {scarf(29, 111, 80)}
    </>
  ),
  '🦄': (
    <>
      {line('M102 106c26 4 30-12 22-26', 11, '#F28DB2')}
      {legs('M54 114v16H42M86 114v16h12')}
      <path d="M44 76h52l8 44H36z" fill="#CFC4FF" />
      <path d="M58 24L72-8l12 32z" fill={SUN} stroke={SUN} strokeWidth="4" strokeLinejoin="round" />
      {line('M66 12l12 5', 3.5, '#D99A1E')}
      <path d="M32 12l18 12-14 14zM108 12L90 24l14 14z" fill="#CFC4FF" stroke="#CFC4FF" strokeWidth="5" strokeLinejoin="round" />
      <path d="M34 48c0-36 72-36 72 0l-8 32c-6 18-50 18-56 0z" fill="#CFC4FF" />
      <path d="M76 16c-18-6-44 2-46 26-8 6-12 18-6 28 4-6 14-6 16-18 14 0 14-14 24-16 8-2 14-10 12-20z" fill="#F28DB2" />
      <path d="M42 78c4-12 52-12 56 0-2 18-54 18-56 0z" fill="#fff" />
      {eyes(56, 88, 54, 9)}
      {line('M60 78h.1M80 78h.1M62 85c5 3 11 3 16 0')}
      {scarf(42, 98, 95)}
    </>
  ),
  '🦈': (
    <>
      {legs('M56 118v12H44M84 118v12h12')}
      <path d="M36 66L6 90l28 8zM104 66l30 24-28 8z" fill="#5C93B8" stroke="#5C93B8" strokeWidth="5" strokeLinejoin="round" />
      <path d="M70 2c30 14 44 42 40 78-2 28-16 42-40 42S32 108 30 80C26 44 40 16 70 2z" fill="#6FA8CC" />
      <path d="M42 66h56c2 32-6 54-28 54S40 98 42 66z" fill="#fff" />
      <path d="M40 62c18-8 42-8 60 0 0 16-12 24-30 24S40 78 40 62z" fill={INK} />
      <path d="M43 61l6 9 6-11 7 10 8-11 8 11 7-10 6 11 6-9c-18-7-36-7-54 0z" fill="#fff" />
      {eyes(52, 86, 42, 9)}
      {line('M42 30l12 5M98 30l-12 5', 5)}
      {scarf(32, 108, 92)}
    </>
  ),
  '🦁': (
    <>
      {line('M100 110c26 6 32-8 28-20', 7, '#DE8F3F')}
      {dot(128, 86, 9, '#B4622D')}
      {legs('M54 116v14H42M86 116v14h12')}
      <path d="M42 80h56l6 40H36z" fill="#DE8F3F" />
      <path d="M70 0c10 0 14 6 20 8 8 0 14 2 18 10 8 4 12 10 12 18 6 6 8 14 4 22 0 10-4 16-12 20-4 8-10 12-20 12-6 6-14 8-22 6-8 2-16 0-22-6-10 0-16-4-20-12-8-4-12-10-12-20-4-8-2-16 4-22 0-8 4-14 12-18 4-8 10-10 18-10 6-2 10-8 20-8z" fill="#B4622D" />
      <path d="M34 50c0-40 72-40 72 0 0 38-72 38-72 0z" fill="#F3BE55" />
      {eyes(54, 84, 45, 9)}
      <path d="M61 57h18l-9 9z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {line('M59 72c4 4 9 3 11-3 2 6 7 7 11 3')}
      {scarf(38, 102, 92)}
    </>
  ),
  '🐙': (
    <>
      {line('M34 88c-4 18-10 24-24 22M50 94c0 20-4 30-20 34M70 96v32M90 94c0 20 4 30 20 34M106 88c4 18 10 24 24 22', 13, '#E0607E')}
      <path d="M20 54C20-10 120-10 120 54c0 26-8 46-50 46S20 80 20 54z" fill="#E0607E" />
      {dot(42, 22, 5, '#F2A3B5')}
      {dot(56, 13, 4, '#F2A3B5')}
      {dot(100, 28, 5, '#F2A3B5')}
      {eyes(50, 86, 48, 12)}
      <path d="M58 68h24c0 12-24 12-24 0z" fill={INK} />
      {scarf(27, 113, 82)}
    </>
  ),
  '🐲': (
    <>
      <path d="M36 72C16 50 4 58 2 78c10-4 14 2 16 10 8-6 14-2 18 6zM104 72c20-22 32-14 34 6-10-4-14 2-16 10-8-6-14-2-18 6z" fill="#F2A03D" />
      {legs('M54 116v14H42M86 116v14h12')}
      <path d="M40 74h60l8 46H32z" fill="#2F9E83" />
      <path d="M52 96h36l4 24H48z" fill="#CDEBB0" />
      <path d="M42 26C30 20 26 10 30-2c8 8 20 8 26 20zM98 26c12-6 16-16 12-28-8 8-20 8-26 20z" fill="#F6E3CB" />
      <path d="M58 14L70-4l12 18z" fill="#F2A03D" stroke="#F2A03D" strokeWidth="4" strokeLinejoin="round" />
      <path d="M32 44c0-42 76-42 76 0 0 8 10 12 10 24 0 26-96 26-96 0 0-12 10-16 10-24z" fill="#2F9E83" />
      {eyes(52, 86, 40, 11)}
      {line('M56 62h.1M84 62h.1', 7)}
      {line('M36 72c18 10 50 10 68 0')}
      <path d="M44 75l5 9 6-7zM96 75l-5 9-6-7z" fill="#fff" />
      {scarf(38, 102, 90)}
    </>
  ),
  '🤖': (
    <>
      {legs('M54 114v16H42M86 114v16h12M36 92L16 100v10M104 92l20 8v10')}
      {line('M70 18V4', 5)}
      {dot(70, 2, 7, '#EC6A4C')}
      <path d="M12 42h12v22H12zM116 42h12v22h-12z" fill="#5B6AA8" stroke="#5B6AA8" strokeWidth="4" strokeLinejoin="round" />
      <path d="M36 82h68v36H36z" fill="#8A9AD6" stroke="#8A9AD6" strokeWidth="6" strokeLinejoin="round" />
      <path d="M26 20h88v62H26z" fill="#A9B7EA" stroke="#A9B7EA" strokeWidth="8" strokeLinejoin="round" />
      <path d="M36 32h68v26H36z" fill={INK} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <path d="M46 38h14v14H46zM80 38h14v14H80z" fill="#7FE0C3" />
      {line('M52 72h36M61 68v8M70 68v8M79 68v8', 4)}
      {scarf(34, 106, 86)}
    </>
  ),
  '🦖': (
    <>
      <path d="M52 66C48 96 36 108 4 104c10 18 40 26 66 16z" fill="#6DA544" />
      {legs('M62 112v18H50M90 112v18h12')}
      <path d="M46 40h46c4 16 12 28 12 48 0 22-10 34-30 34-26 0-36-22-28-82z" fill="#6DA544" />
      <path d="M44 34C44 8 56 2 78 2h32c18 0 24 8 24 22v10c0 6-4 8-10 8H92l-2 6h34c0 12-8 16-20 16H70C52 64 44 56 44 34z" fill="#6DA544" />
      <path d="M92 42h36l-4 7-5-6-5 6-5-6-5 6-5-6z" fill="#fff" />
      {dot(80, 20, 11, '#fff')}
      {dot(83, 21, 5.5, INK)}
      {line('M122 15h.1', 6)}
      {line('M96 88l16 2-2 8', 6, '#4B7D2C')}
      <path d="M46 18l-14 4 10 10-14 8 14 8-12 12 16 4z" fill="#F2A03D" />
      {scarf(46, 100, 66)}
    </>
  ),
  '👾': (
    <>
      {legs('M42 104l-10 26H20M98 104l10 26h12M70 112v18')}
      {line('M44 28L32 6M96 28l12-22', 6, '#7A5BC7')}
      {dot(31, 4, 7, '#7FE0C3')}
      {dot(109, 4, 7, '#7FE0C3')}
      <path d="M40 24h60v14h16v16h14v36h-16v18H26V90H10V54h14V38h16z" fill="#7A5BC7" stroke="#7A5BC7" strokeWidth="5" strokeLinejoin="round" />
      {dot(70, 44, 13, '#fff')}
      {dot(71, 45, 6.5, INK)}
      {eyes(40, 98, 60, 9)}
      <path d="M52 72h36v10H52z" fill={INK} />
      <path d="M58 72h8v5h-8zM74 72h8v5h-8z" fill="#fff" />
      {scarf(26, 114, 88)}
    </>
  ),
}

/** The learner's character, sized by the text around it. */
export default function Avatar({ id, className = '', ...rest }: { id: string } & Omit<SVGProps<SVGSVGElement>, 'id'>) {
  return (
    <svg aria-hidden="true" viewBox="0 -10 140 146" width="1.15em" height="1.2em" className={`inline-block shrink-0 overflow-visible align-[-0.2em] ${className}`} {...rest}>
      {AVATARS[id] ?? AVATARS['🦉']}
    </svg>
  )
}
