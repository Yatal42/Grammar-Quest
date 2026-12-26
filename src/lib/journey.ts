import { LESSONS } from '../data/lessons'
import { GRADES, TOPICS, type Grade, type Topic } from '../data/topics'
import { levelFor } from './game'
import type { Profile } from './storage'

/** A topic counts as passed at 2 stars. */
export const PASS_STARS = 2

export function pathFor(profile: Profile): Topic[] {
  return GRADES.filter((g) => g <= profile.grade).flatMap((g) => TOPICS.filter((t) => t.grade === g))
}

/** The topic "Continue" leads to: the first one on the path not yet passed, else the weakest one. */
export function nextTopic(profile: Profile): Topic | undefined {
  const path = pathFor(profile)
  const stars = (t: Topic) => profile.stars[t.id] ?? 0
  const open = path.find((t) => stars(t) < PASS_STARS)
  if (open) return open
  const weakest = [...path].sort((a, b) => stars(a) - stars(b))[0]
  return weakest && stars(weakest) < 3 ? weakest : undefined
}

export type NextStep =
  | { kind: 'lesson'; topic: Topic }
  | { kind: 'topic'; topic: Topic }
  | { kind: 'boss'; grade: Grade }
  | { kind: 'mix' }

/** The boss opens once every topic in the grade has at least one star. */
export function bossReady(profile: Profile, grade: Grade) {
  const topics = TOPICS.filter((t) => t.grade === grade)
  return topics.length > 0 && topics.every((t) => (profile.stars[t.id] ?? 0) >= 1)
}

export function bossBeaten(profile: Profile, grade: Grade) {
  return profile.bosses?.includes(grade) ?? false
}

function topicStep(profile: Profile, topic: Topic): NextStep {
  const seen = profile.lessonsSeen?.includes(topic.id)
  const played = topic.id in profile.stars
  if (!seen && !played && LESSONS[topic.id]) return { kind: 'lesson', topic }
  return { kind: 'topic', topic }
}

/** Walk the grades in order: pass each topic, then beat the grade's boss, then move on. */
export function nextStep(profile: Profile): NextStep {
  for (const grade of GRADES.filter((g) => g <= profile.grade)) {
    const open = TOPICS.find((t) => t.grade === grade && (profile.stars[t.id] ?? 0) < PASS_STARS)
    if (open) return topicStep(profile, open)
    if (bossReady(profile, grade) && !bossBeaten(profile, grade)) return { kind: 'boss', grade }
  }
  const topic = nextTopic(profile)
  return topic ? topicStep(profile, topic) : { kind: 'mix' }
}

export type AvatarRule = { avatar: string; level?: number; streak?: number; league?: number }

export const AVATAR_RULES: AvatarRule[] = [
  { avatar: '🦉' },
  { avatar: '🦊' },
  { avatar: '🐼' },
  { avatar: '🐸' },
  { avatar: '🐯', level: 2 },
  { avatar: '🐧', level: 3 },
  { avatar: '🦄', streak: 3 },
  { avatar: '🦈', league: 3 },
  { avatar: '🦁', level: 4 },
  { avatar: '🐙', level: 5 },
  { avatar: '🐲', streak: 7 },
  { avatar: '🤖', level: 6 },
  { avatar: '🦖', league: 6 },
  { avatar: '👾', level: 8 },
]

export const STARTER_AVATARS = AVATAR_RULES.filter((r) => !r.level && !r.streak && !r.league).map((r) => r.avatar)

export function isUnlocked(rule: AvatarRule, profile: Profile) {
  if (rule.avatar === profile.avatar || profile.ownedAvatars?.includes(rule.avatar)) return true
  if (rule.level && levelFor(profile.xp).level < rule.level) return false
  if (rule.streak && (profile.streak?.best ?? 0) < rule.streak) return false
  if (rule.league && (profile.penaltyLeague ?? 1) < rule.league) return false
  return true
}

export function unlockedAvatars(profile: Profile) {
  return AVATAR_RULES.filter((r) => isUnlocked(r, profile)).map((r) => r.avatar)
}

export function newlyUnlocked(prev: Profile, next: Profile) {
  const before = new Set(unlockedAvatars(prev))
  return unlockedAvatars(next).filter((a) => !before.has(a))
}

export function ruleLabel(rule: AvatarRule) {
  if (rule.level) return `רמה ${rule.level}`
  if (rule.streak) return `רצף ${rule.streak} ימים`
  if (rule.league) return `ליגה ${rule.league} ⚽`
  return ''
}
