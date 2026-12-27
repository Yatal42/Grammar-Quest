import type { Grade, Question } from '../data/topics'

export type RecentQuestions = {
  topics?: Record<string, string[]>
  global?: string[]
}

export type TodayKind = 'blitz' | 'topic' | 'words' | 'penalty'

export type TodayCard = {
  date: string
  kind: TodayKind
  topicId?: string
  done?: boolean
}

export type FixCard = {
  sig: string
  topicId: string
  question: Question
  /** Spaced review: box 0 = just missed; each right answer moves it up a box and further out. */
  box?: number
  due?: string
}

export type Stats = { rounds?: number; perfect?: number; mastered?: number }

/** What to practice: chosen topics (none = matched to the learner), how long, and whether answers are timed. */
export type Practice = { topics: string[]; size: number; relaxed?: boolean }

/** What a tap on a topic does on the home screen. */
export type TopicMode = 'penalty' | 'quiz' | 'read'

export type Profile = {
  name: string
  avatar: string
  grade: Grade
  xp: number
  stars: Record<string, number>
  blitzBest: number
  bestStreak: number
  sound: boolean
  learned?: string[]
  recent?: RecentQuestions
  today?: TodayCard
  playedDays?: string[]
  fixes?: FixCard[]
  daily?: { date: string; xp: number; celebrated?: boolean; chest?: string }
  streak?: { count: number; last: string; best: number }
  freezes?: number
  frozenDays?: string[]
  lessonsSeen?: string[]
  penaltyLeague?: number
  /** The last practice setup, offered again next time. */
  practice?: Practice
  topicMode?: TopicMode
  /** Avatars worn at some point stay available, even if their rule isn't met. */
  ownedAvatars?: string[]
  bosses?: Grade[]
  stats?: Stats
  badges?: string[]
}

const KEY = 'grammar-quest-profile'

export function loadProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Profile) : null
  } catch {
    return null
  }
}

export function saveProfile(p: Profile | null) {
  if (p) localStorage.setItem(KEY, JSON.stringify(p))
  else localStorage.removeItem(KEY)
}
