import { TOPICS } from '../data/topics'
import { levelFor } from './game'
import { PASS_STARS } from './journey'
import type { IconName } from '../components/Icon'
import type { Profile } from './storage'

export type Achievement = {
  id: string
  icon: IconName
  title: string
  desc: string
  target: number
  value: (p: Profile) => number
}

const starsAtLeast = (p: Profile, n: number) => TOPICS.filter((t) => (p.stars[t.id] ?? 0) >= n).length

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-round', icon: 'play', title: 'צעד ראשון', desc: 'לסיים סיבוב ראשון', target: 1, value: (p) => p.stats?.rounds ?? 0 },
  { id: 'rounds-25', icon: 'run', title: 'מתאמן קבוע', desc: 'לסיים 25 סיבובים', target: 25, value: (p) => p.stats?.rounds ?? 0 },
  { id: 'perfect-1', icon: 'check', title: 'סיבוב מושלם', desc: 'סיבוב בלי אף טעות', target: 1, value: (p) => p.stats?.perfect ?? 0 },
  { id: 'perfect-10', icon: 'crown', title: 'מכונת שלמות', desc: '10 סיבובים מושלמים', target: 10, value: (p) => p.stats?.perfect ?? 0 },
  { id: 'topics-5', icon: 'map', title: 'חוקר', desc: `5 נושאים עם ${PASS_STARS}+ כוכבים`, target: 5, value: (p) => starsAtLeast(p, PASS_STARS) },
  { id: 'topics-15', icon: 'target', title: 'נווט', desc: `15 נושאים עם ${PASS_STARS}+ כוכבים`, target: 15, value: (p) => starsAtLeast(p, PASS_STARS) },
  { id: 'gold-5', icon: 'star', title: 'אוסף זהב', desc: '5 נושאים עם 3 כוכבים', target: 5, value: (p) => starsAtLeast(p, 3) },
  { id: 'streak-3', icon: 'flame', title: 'נדלקנו', desc: 'רצף של 3 ימים', target: 3, value: (p) => p.streak?.best ?? 0 },
  { id: 'streak-7', icon: 'calendar', title: 'שבוע שלם', desc: 'רצף של 7 ימים', target: 7, value: (p) => p.streak?.best ?? 0 },
  { id: 'streak-30', icon: 'shield', title: 'בלתי ניתן לעצירה', desc: 'רצף של 30 ימים', target: 30, value: (p) => p.streak?.best ?? 0 },
  { id: 'level-5', icon: 'medal', title: 'אלוף הדקדוק', desc: 'להגיע לרמה 5', target: 5, value: (p) => levelFor(p.xp).level },
  { id: 'blitz-3000', icon: 'bolt', title: 'ברק', desc: '3,000 נקודות בבליץ', target: 3000, value: (p) => p.blitzBest },
  { id: 'boss-1', icon: 'heart', title: 'קוטל בוסים', desc: 'לנצח בוס של כיתה', target: 1, value: (p) => p.bosses?.length ?? 0 },
  { id: 'words-50', icon: 'book', title: 'אספן מילים', desc: 'לסמן 50 מילים כנלמדו במילון', target: 50, value: (p) => p.learned?.length ?? 0 },
  { id: 'league-2', icon: 'goal', title: 'עולים ליגה', desc: 'לעלות לליגה 2 בפנדלים', target: 2, value: (p) => p.penaltyLeague ?? 1 },
  { id: 'league-5', icon: 'ball', title: 'כוכב פנדלים', desc: 'להגיע לליגה 5 בפנדלים', target: 5, value: (p) => p.penaltyLeague ?? 1 },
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
