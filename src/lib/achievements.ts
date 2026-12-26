import { TOPICS } from '../data/topics'
import { levelFor } from './game'
import { PASS_STARS } from './journey'
import type { Profile } from './storage'

export type Achievement = {
  id: string
  emoji: string
  title: string
  desc: string
  target: number
  value: (p: Profile) => number
}

const starsAtLeast = (p: Profile, n: number) => TOPICS.filter((t) => (p.stars[t.id] ?? 0) >= n).length

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-round', emoji: '🎮', title: 'צעד ראשון', desc: 'לסיים סיבוב ראשון', target: 1, value: (p) => p.stats?.rounds ?? 0 },
  { id: 'rounds-25', emoji: '🏃', title: 'מתאמן קבוע', desc: 'לסיים 25 סיבובים', target: 25, value: (p) => p.stats?.rounds ?? 0 },
  { id: 'perfect-1', emoji: '💯', title: 'סיבוב מושלם', desc: 'סיבוב בלי אף טעות', target: 1, value: (p) => p.stats?.perfect ?? 0 },
  { id: 'perfect-10', emoji: '🏆', title: 'מכונת שלמות', desc: '10 סיבובים מושלמים', target: 10, value: (p) => p.stats?.perfect ?? 0 },
  { id: 'topics-5', emoji: '🗺️', title: 'חוקר', desc: `5 נושאים עם ${PASS_STARS}+ כוכבים`, target: 5, value: (p) => starsAtLeast(p, PASS_STARS) },
  { id: 'topics-15', emoji: '🧭', title: 'נווט', desc: `15 נושאים עם ${PASS_STARS}+ כוכבים`, target: 15, value: (p) => starsAtLeast(p, PASS_STARS) },
  { id: 'gold-5', emoji: '🌟', title: 'אוסף זהב', desc: '5 נושאים עם 3 כוכבים', target: 5, value: (p) => starsAtLeast(p, 3) },
  { id: 'streak-3', emoji: '🔥', title: 'נדלקנו', desc: 'רצף של 3 ימים', target: 3, value: (p) => p.streak?.best ?? 0 },
  { id: 'streak-7', emoji: '📅', title: 'שבוע שלם', desc: 'רצף של 7 ימים', target: 7, value: (p) => p.streak?.best ?? 0 },
  { id: 'streak-30', emoji: '🌋', title: 'בלתי ניתן לעצירה', desc: 'רצף של 30 ימים', target: 30, value: (p) => p.streak?.best ?? 0 },
  { id: 'level-5', emoji: '🎖️', title: 'אלוף הדקדוק', desc: 'להגיע לרמה 5', target: 5, value: (p) => levelFor(p.xp).level },
  { id: 'fixer-10', emoji: '🧹', title: 'מתקן מקצועי', desc: '10 טעויות שתוקנו עד הסוף בחזרות', target: 10, value: (p) => p.stats?.mastered ?? 0 },
  { id: 'blitz-3000', emoji: '⚡', title: 'ברק', desc: '3,000 נקודות בבליץ', target: 3000, value: (p) => p.blitzBest },
  { id: 'boss-1', emoji: '🐉', title: 'קוטל בוסים', desc: 'לנצח בוס של כיתה', target: 1, value: (p) => p.bosses?.length ?? 0 },
  { id: 'words-50', emoji: '📖', title: 'אספן מילים', desc: 'לסמן 50 מילים כנלמדו במילון', target: 50, value: (p) => p.learned?.length ?? 0 },
  { id: 'league-2', emoji: '🥅', title: 'ניצחון ראשון', desc: 'לנצח משחק פנדלים', target: 2, value: (p) => p.penaltyLeague ?? 1 },
  { id: 'league-5', emoji: '⚽', title: 'כוכב פנדלים', desc: 'להגיע לליגה 5 בפנדלים', target: 5, value: (p) => p.penaltyLeague ?? 1 },
]

export function earned(p: Profile) {
  return ACHIEVEMENTS.filter((a) => a.value(p) >= a.target).map((a) => a.id)
}

/** Badges earned but not yet recorded on the profile. */
export function newBadges(p: Profile) {
  const have = new Set(p.badges ?? [])
  return ACHIEVEMENTS.filter((a) => a.value(p) >= a.target && !have.has(a.id))
}

export function countRound(p: Profile, perfect = false): Profile {
  const stats = p.stats ?? {}
  return { ...p, stats: { ...stats, rounds: (stats.rounds ?? 0) + 1, perfect: (stats.perfect ?? 0) + (perfect ? 1 : 0) } }
}
