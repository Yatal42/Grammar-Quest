export type Pt = { x: number; y: number }

export type Rival = { emoji: string; name: string; color: string }

export const RIVALS: Rival[] = [
  { emoji: '🐸', name: 'הצפרדעים', color: '#22c55e' },
  { emoji: '🦊', name: 'השועלים', color: '#ef4444' },
  { emoji: '🐼', name: 'הפנדות', color: '#e5e7eb' },
  { emoji: '🦈', name: 'הכרישים', color: '#38bdf8' },
  { emoji: '🐯', name: 'הנמרים', color: '#f43f5e' },
  { emoji: '🦁', name: 'האריות', color: '#a855f7' },
  { emoji: '🐲', name: 'הדרקונים', color: '#10b981' },
  { emoji: '🤖', name: 'הרובוטים', color: '#94a3b8' },
]

export const ME_COLOR = '#fbbf24'
export const SPOT: Pt = { x: 200, y: 214 }
export const GOAL = { left: 90, right: 310, top: 62, bottom: 140 }
export const KEEPER_REST: Pt = { x: 200, y: 90 }
export const KEEPER_LEN = 50
export const DIVE_MS = 240
export const SHOT_BONUS = 50
export const WIN_BONUS = 300
export const FIRE_EVERY = 3

const KEEPER_BASE: Pt = { x: 200, y: 140 }

export const KEEPER_GUESSES: Pt[] = [
  { x: 135, y: 96 },
  { x: 265, y: 96 },
  { x: 200, y: 86 },
  { x: 145, y: 126 },
  { x: 255, y: 126 },
]

export const DIVE_KEYS: Record<string, Pt> = {
  ArrowLeft: { x: 130, y: 104 },
  ArrowRight: { x: 270, y: 104 },
  ArrowUp: { x: 200, y: 70 },
  ArrowDown: { x: 200, y: 132 },
}

export function rivalFor(league: number, avatar: string): Rival {
  let i = (Math.max(1, league) - 1) % RIVALS.length
  if (RIVALS[i].emoji === avatar) i = (i + 1) % RIVALS.length
  return RIVALS[i]
}

export function difficulty(league: number, kick: number) {
  return Math.min(1, (Math.max(1, league) - 1) * 0.18 + kick * 0.025)
}

export function clockFor(d: number) {
  return Math.round(22 - d * 8)
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const rand = (min: number, max: number) => min + Math.random() * (max - min)

export function crosshair(seconds: number, speed: number): Pt {
  const s = seconds * speed
  return { x: 200 + 98 * Math.sin(s * 1.7), y: 100 + 32 * Math.sin(s * 2.6 + 1) }
}

export function keeperPose(hand: Pt) {
  const dx = hand.x - KEEPER_BASE.x
  const dy = hand.y - KEEPER_BASE.y
  const len = Math.hypot(dx, dy) || 1
  const shift = Math.max(0, len - KEEPER_LEN)
  const feet = {
    x: KEEPER_BASE.x + (dx / len) * shift,
    y: Math.max(112, KEEPER_BASE.y + (dy / len) * shift),
  }
  const hx = hand.x - feet.x
  const hy = hand.y - feet.y
  const hl = Math.hypot(hx, hy) || 1
  const top = { x: feet.x + (hx / hl) * KEEPER_LEN, y: feet.y + (hy / hl) * KEEPER_LEN }
  return { feet, top, angle: (Math.atan2(hx, -hy) * 180) / Math.PI }
}

export function segDist(p: Pt, a: Pt, b: Pt) {
  const vx = b.x - a.x
  const vy = b.y - a.y
  const t = clamp01(((p.x - a.x) * vx + (p.y - a.y) * vy) / (vx * vx + vy * vy || 1))
  return Math.hypot(p.x - (a.x + vx * t), p.y - (a.y + vy * t))
}

export function clampToGoal(p: Pt): Pt {
  return { x: Math.min(330, Math.max(70, p.x)), y: Math.min(146, Math.max(56, p.y)) }
}

const CROWD_COLORS = ['#fbbf24', '#f472b6', '#60a5fa', '#f87171', '#a78bfa', '#34d399', '#fde68a', '#e5e7eb']

export const CROWD = [0, 1, 2, 3].map((row) => {
  const y = 18 + row * 10
  const seats: { x: number; y: number; fill: string }[] = []
  for (let x = 4 + (row % 2) * 4; x < 400; x += 8) {
    seats.push({ x, y, fill: CROWD_COLORS[(x * 7 + row * 13) % CROWD_COLORS.length] })
  }
  return seats
})
