import type { Grade } from '../data/topics'
import { pathFor } from './journey'
import type { FixCard, Profile, TodayCard, TodayKind } from './storage'

export function dayKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function rollToday(profile: Profile, date = dayKey()): TodayCard {
  const open = pathFor(profile).filter((topic) => (profile.stars[topic.id] ?? 0) < 3)
  const n = [...date].reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
  let kind: TodayKind = (['blitz', 'topic', 'penalty', 'words'] as const)[n % 4]
  if (kind === 'topic' && open.length === 0) kind = n % 2 ? 'penalty' : 'words'
  const topic = kind === 'topic' ? open[n % open.length] : undefined
  return { date, kind, topicId: topic?.id, done: false }
}

export function todayFor(profile: Profile): TodayCard {
  const date = dayKey()
  if (profile.today?.date === date) return profile.today
  return rollToday(profile, date)
}

/** Changing grade also redraws today's bonus, unless it is already done. */
export function withGrade(profile: Profile, grade: Grade): Profile {
  const next = { ...profile, grade }
  return todayFor(profile).done ? next : { ...next, today: rollToday(next) }
}

export function matchesToday(profile: Profile, kind: TodayKind, topicId?: string) {
  const today = profile.today
  if (!today || today.date !== dayKey() || today.done || today.kind !== kind) return false
  if (kind === 'topic' && today.topicId !== topicId) return false
  return true
}

export function markToday(profile: Profile): Profile {
  const today = profile.today
  if (!today || today.date !== dayKey() || today.done) return profile
  return countDay({ ...profile, today: { ...today, done: true } })
}

export const DAILY_GOAL = 300
export const MAX_FREEZES = 2
const FREEZE_EVERY = 7

export function shiftDay(key: string, days: number) {
  const [y, m, d] = key.split('-').map(Number)
  return dayKey(new Date(y, m - 1, d + days))
}

function daysBetween(from: string, to: string) {
  const [a, b] = [from, to].map((key) => {
    const [y, m, d] = key.split('-').map(Number)
    return Date.UTC(y, m - 1, d)
  })
  return Math.round((b - a) / 86400000)
}

/** Count today toward the streak: once a day, when the daily goal or the bonus quest is done. */
export function countDay(before: Profile, date = dayKey()): Profile {
  if (before.streak?.last === date) return before
  // The app may have stayed open for days, so spend freezes on the gap first.
  const profile = settleStreak(before, date)
  const streak = profile.streak
  const count = streak && streak.last === shiftDay(date, -1) ? streak.count + 1 : 1
  const earned = count % FREEZE_EVERY === 0 ? 1 : 0
  const playedDays = [date, ...(profile.playedDays ?? []).filter((day) => day !== date)].slice(0, 60)
  return {
    ...profile,
    playedDays,
    streak: { count, last: date, best: Math.max(streak?.best ?? 0, count) },
    freezes: Math.min(MAX_FREEZES, (profile.freezes ?? 0) + earned),
  }
}

/** Every XP gain goes through here: it feeds the daily goal and the streak. */
export function gainXp(profile: Profile, amount: number, date = dayKey()): Profile {
  const daily = profile.daily?.date === date ? profile.daily : { date, xp: 0 }
  let next: Profile = { ...profile, xp: profile.xp + amount, daily: { ...daily, xp: daily.xp + amount } }
  if (next.daily!.xp >= DAILY_GOAL) next = countDay(next, date)
  return next
}

/** On opening the app: spend freezes on missed days, or let the streak lapse. */
export function settleStreak(profile: Profile, date = dayKey()): Profile {
  const streak = profile.streak
  if (!streak || streak.count === 0) return profile
  const missed = daysBetween(streak.last, date) - 1
  if (missed <= 0) return profile
  const freezes = profile.freezes ?? 0
  if (missed <= freezes) {
    const frozen = Array.from({ length: missed }, (_, i) => shiftDay(streak.last, i + 1))
    return {
      ...profile,
      freezes: freezes - missed,
      frozenDays: [...frozen, ...(profile.frozenDays ?? [])].slice(0, 30),
      streak: { ...streak, last: shiftDay(date, -1) },
    }
  }
  return { ...profile, streak: { ...streak, count: 0 } }
}

export function streakNow(profile: Profile, date = dayKey()) {
  const streak = profile.streak
  if (!streak) return 0
  return streak.last === date || streak.last === shiftDay(date, -1) ? streak.count : 0
}

export function dailyXp(profile: Profile, date = dayKey()) {
  return profile.daily?.date === date ? profile.daily.xp : 0
}

export function weekDots(profile: Profile, now = new Date()) {
  const played = new Set(profile.playedDays ?? [])
  const frozen = new Set(profile.frozenDays ?? [])
  return [6, 5, 4, 3, 2, 1, 0].map((ago) => {
    const date = new Date(now)
    date.setDate(date.getDate() - ago)
    const key = dayKey(date)
    return { key, today: ago === 0, played: played.has(key), frozen: frozen.has(key), label: 'אבגדהוש'[date.getDay()] }
  })
}

export const REVIEW_CAP = 60
export const REVIEW_ROUND = 8
/** Days until the next review after a right answer from each box. Past the last box the card is mastered. */
export const REVIEW_GAPS = [1, 2, 4, 7, 14]

/** New misses go to the front, back in box 0 and due now. */
export function mergeFixes(existing: FixCard[] | undefined, incoming: FixCard[], date = dayKey()): FixCard[] {
  const out: FixCard[] = []
  for (const card of [...incoming.map((c) => ({ ...c, box: 0, due: date })), ...(existing ?? [])]) {
    if (!card.sig || out.some((item) => item.sig === card.sig)) continue
    out.push(card)
    if (out.length === REVIEW_CAP) break
  }
  return out
}

export function dueFixes(profile: Profile, date = dayKey()) {
  return (profile.fixes ?? []).filter((card) => (card.due ?? '') <= date)
}

/** Grade a review round: right answers move up a box (or leave as mastered), misses drop to box 0 for tomorrow. */
export function gradeReview(cards: FixCard[] | undefined, answers: { sig: string; ok: boolean }[], date = dayKey()) {
  let mastered = 0
  const bySig = new Map(answers.map((a) => [a.sig, a.ok]))
  const out: FixCard[] = []
  for (const card of cards ?? []) {
    const ok = bySig.get(card.sig)
    if (ok === undefined) {
      out.push(card)
    } else if (ok) {
      const box = (card.box ?? 0) + 1
      if (box > REVIEW_GAPS.length) mastered++
      else out.push({ ...card, box, due: shiftDay(date, REVIEW_GAPS[box - 1]) })
    } else {
      out.push({ ...card, box: 0, due: shiftDay(date, 1) })
    }
  }
  return { fixes: out, mastered }
}
export type ChestReward = { kind: 'xp'; amount: number } | { kind: 'freeze' }

const CHEST_XP = [50, 50, 100, 100, 100, 150, 150, 250]

/** The daily chest opens once the goal is met: bonus XP, or sometimes a streak freeze. */
export function openChest(profile: Profile, roll = Math.random()): { profile: Profile; reward: ChestReward } | null {
  const daily = profile.daily
  if (!daily || daily.date !== dayKey() || daily.xp < DAILY_GOAL || daily.chest) return null
  if ((profile.freezes ?? 0) < MAX_FREEZES && roll < 0.2) {
    return {
      profile: { ...profile, freezes: (profile.freezes ?? 0) + 1, daily: { ...daily, chest: 'freeze' } },
      reward: { kind: 'freeze' },
    }
  }
  const amount = CHEST_XP[Math.floor(roll * CHEST_XP.length) % CHEST_XP.length]
  return { profile: { ...profile, xp: profile.xp + amount, daily: { ...daily, chest: `xp:${amount}` } }, reward: { kind: 'xp', amount } }
}
