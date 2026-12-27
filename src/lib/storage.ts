import type { Grade, Scope } from '../data/topics'
import type { Word } from '../data/vocabulary'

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

export type Stats = { rounds?: number; perfect?: number }

/** What to practice: chosen topics (none = matched to the learner), how long, and whether answers are timed. */
export type Practice = { topics: string[]; size: number; relaxed?: boolean }

/** What a tap on a topic does on the home screen. */
export type TopicMode = 'case' | 'penalty' | 'quiz' | 'read'

export type ListWord = Word & { known?: boolean }

/** A word list the learner made. */
export type WordList = { id: string; name: string; words: ListWord[] }

export type Profile = {
  name: string
  avatar: string
  grade: Scope
  xp: number
  stars: Record<string, number>
  blitzBest: number
  bestStreak: number
  sound: boolean
  learned?: string[]
  lists?: WordList[]
  /** Where one-tap saving puts words. */
  lastList?: string
  recent?: RecentQuestions
  today?: TodayCard
  playedDays?: string[]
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
  /** Best stars on each reading or listening passage. */
  reads?: Record<string, number>
  stats?: Stats
  badges?: string[]
}

const KEY = 'grammar-quest-profile'

export function loadProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    // Mistakes used to be saved here for later review; drop what older versions left.
    const { fixes: _dropped, ...profile } = JSON.parse(raw) as Profile & { fixes?: unknown }
    return profile
  } catch {
    return null
  }
}

export function saveProfile(p: Profile | null) {
  if (p) localStorage.setItem(KEY, JSON.stringify(p))
  else localStorage.removeItem(KEY)
}
