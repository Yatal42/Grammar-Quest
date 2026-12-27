import { GENERATORS } from '../data/generators'
import { buildQuestion, canBuild } from '../data/generators/builder'
import { schoolQuestions } from '../data/generators/packs'
import { TOPICS, findTopic, materialFor, type Grade, type Question, type Topic } from '../data/topics'
import type { Profile, RecentQuestions } from './storage'

export const RECENT_CAP = 80
export const BLITZ_COUNT = 40

export type Signed = {
  sig: string
  topic: Topic
  question: Question
}

const cache = new Map<string, Signed[]>()

export function questionSig(topicId: string, question: Question) {
  if (question.t === 'c') return `${topicId}\nc\n${question.q}\n${question.o[0]}`
  return `${topicId}\no\n${question.a}`
}

function usableBank(question: Question) {
  if (!/^[\u0590-\u05FF]/.test(question.e)) return false
  if (question.t === 'c') {
    if (question.o.length !== 4 || new Set(question.o).size !== 4) return false
    return question.o[0].split(' / ').length === question.q.split('___').length - 1
  }
  const tokens = question.a.split(' ')
  return tokens.length >= 3 && new Set(tokens).size === tokens.length
}

export function poolFor(topic: Topic): Signed[] {
  const hit = cache.get(topic.id)
  if (hit) return hit
  const make = GENERATORS[topic.id]
  if (!make) throw new Error(`missing generator ${topic.id}`)
  const bank = topic.questions.filter(usableBank).slice(0, 4)
  const seen = new Set<string>()
  const out: Signed[] = []
  for (const question of [...bank, ...make()]) {
    const sig = questionSig(topic.id, question)
    if (seen.has(sig)) continue
    seen.add(sig)
    out.push({ sig, topic, question })
  }
  cache.set(topic.id, out)
  return out
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function pickFresh(pool: Signed[], recent: string[], count: number): Signed[] {
  const seen = new Set(recent)
  const used = new Set<string>()
  const picked: Signed[] = []
  for (const item of shuffle(pool)) {
    if (picked.length >= count) break
    if (seen.has(item.sig) || used.has(item.sig)) continue
    picked.push(item)
    used.add(item.sig)
  }
  if (picked.length < count) {
    const bySig = new Map(pool.map((item) => [item.sig, item]))
    for (const sig of recent) {
      if (picked.length >= count) break
      if (used.has(sig)) continue
      const item = bySig.get(sig)
      if (!item) continue
      picked.push(item)
      used.add(sig)
    }
  }
  if (picked.length < count) {
    for (const item of pool) {
      if (picked.length >= count) break
      if (used.has(item.sig)) continue
      picked.push(item)
      used.add(item.sig)
    }
  }
  return shuffle(picked)
}

export function remember(prev: string[] | undefined, sigs: string[], cap = RECENT_CAP) {
  const next = [...(prev ?? [])]
  for (const sig of sigs) {
    const at = next.indexOf(sig)
    if (at >= 0) next.splice(at, 1)
    next.push(sig)
  }
  return next.length > cap ? next.slice(next.length - cap) : next
}

function weighted<T>(items: T[], weight: (item: T) => number): T {
  let roll = Math.random() * items.reduce((sum, item) => sum + weight(item), 0)
  for (const item of items) {
    roll -= weight(item)
    if (roll <= 0) return item
  }
  return items[items.length - 1]
}

/** New questions first, spread over the topic's different rules (one explanation = one rule). */
function pickVaried(pool: Signed[], history: string[], count: number, pinned: Signed[] = []): Signed[] {
  const out = pinned.slice(0, count)
  const uses = new Map<string, number>()
  const use = (item: Signed) => uses.set(item.question.e, (uses.get(item.question.e) ?? 0) + 1)
  out.forEach(use)
  const seen = new Set([...history, ...out.map((item) => item.sig)])
  let fresh = pool.filter((item) => !seen.has(item.sig))
  while (out.length < count && fresh.length) {
    const least = Math.min(...fresh.map((item) => uses.get(item.question.e) ?? 0))
    const options = fresh.filter((item) => (uses.get(item.question.e) ?? 0) === least)
    const item = options[Math.floor(Math.random() * options.length)]
    out.push(item)
    use(item)
    fresh = fresh.filter((other) => other !== item)
  }
  if (out.length < count) {
    const taken = new Set(out.map((item) => item.sig))
    const age = new Map(history.map((sig, i) => [sig, i]))
    const old = pool.filter((item) => !taken.has(item.sig)).sort((a, b) => (age.get(a.sig) ?? 0) - (age.get(b.sig) ?? 0))
    out.push(...old.slice(0, count - out.length))
  }
  return out
}

/** New random sentences, with words at the learner's level. */
function freshSentences(topic: Topic, grade: Grade, count: number): Signed[] {
  const out = new Map<string, Signed>()
  for (let i = 0; i < count * 4 && out.size < count; i++) {
    const question = buildQuestion(topic.id, grade)
    if (!question) break
    const sig = questionSig(topic.id, question)
    out.set(sig, { sig, topic, question })
  }
  return [...out.values()]
}

type Learner = Pick<Profile, 'grade' | 'stars' | 'fixes' | 'recent' | 'lessonsSeen'>

/** How much a topic should show up when nobody chose topics: this grade's material and weak spots first. */
function need(topic: Topic, learner: Learner, current: Set<string>) {
  const stars = learner.stars[topic.id]
  const met = stars !== undefined || learner.lessonsSeen?.includes(topic.id)
  let weight = current.has(topic.id) ? (met ? 4 : 1.5) : topic.grade === learner.grade - 1 ? 0.75 : 0.4
  if (met && (stars ?? 0) < 2) weight *= 1.5
  if (stars === 3) weight *= 0.6
  if (learner.fixes?.some((card) => card.topicId === topic.id)) weight *= 2
  return weight
}

/**
 * Pick a round. With chosen topics every one gets an equal share; without, topics are drawn by need.
 * Mistakes waiting for review come back first, up to a third of the round.
 */
export function planRound(
  learner: Learner,
  topicIds: string[],
  count: number,
  choiceOnly = false,
): { picked: Signed[]; recent: RecentQuestions } {
  const chosen = topicIds.flatMap((id) => findTopic(id) ?? [])
  const topics = chosen.length ? chosen : TOPICS.filter((topic) => topic.grade <= learner.grade)
  const pools = shuffle(topics).map((topic) => ({
    topic,
    pool: poolFor(topic).filter((item) => !choiceOnly || item.question.t === 'c'),
    share: 0,
  }))
  const current = new Set(materialFor(learner.grade).map((topic) => topic.id))
  for (let i = 0; i < count; i++) {
    const open = pools.filter((entry) => entry.share < entry.pool.length)
    if (!open.length) break
    const least = Math.min(...open.map((entry) => entry.share))
    const next = chosen.length
      ? open.find((entry) => entry.share === least)!
      : weighted(open, (entry) => need(entry.topic, learner, current) / (1 + 2 * entry.share))
    next.share++
  }

  // The cards hold the questions themselves, since a random sentence isn't in any pool.
  const missed = (learner.fixes ?? []).filter((card) => !choiceOnly || card.question.t === 'c')
  let slots = Math.floor(count / 3)
  const recents = { ...(learner.recent?.topics ?? {}) }
  const picked: Signed[] = []
  for (const { topic, pool, share } of pools) {
    if (!share) continue
    const history = recents[topic.id] ?? []
    const pinned = shuffle(missed.filter((card) => card.topicId === topic.id))
      .slice(0, Math.min(slots, share))
      .map((card) => ({ sig: card.sig, topic, question: card.question }))
    slots -= pinned.length
    const left = share - pinned.length
    const built = canBuild(topic.id) ? freshSentences(topic, learner.grade, Math.ceil(left / 2)) : []
    // Half the words come from the schools' test lists, so the bigger pool doesn't bury them.
    const school = pool.slice(0, schoolQuestions(topic.id))
    const start = school.length ? pickVaried(school, history, pinned.length + Math.ceil(left / 2), pinned) : pinned
    const items = pickVaried(pool, history, share - built.length, start)
    picked.push(...items, ...built)
    // Forget early enough that part of the pool is always new again.
    recents[topic.id] = remember(history, items.map((item) => item.sig), Math.min(RECENT_CAP, Math.floor(pool.length * 0.6)))
  }
  return { picked: shuffle(picked), recent: { ...learner.recent, topics: recents } }
}

/** After a mistake: another question on the same rule, or the same one again if the rule has no other. */
export function sameRule(missed: Signed, grade: Grade, taken: Set<string>): Signed {
  const { topic } = missed
  const built = buildQuestion(topic.id, grade, missed.question.e)
  if (built) return { sig: questionSig(topic.id, built), topic, question: built }
  const pool = poolFor(topic).filter((item) => item.question.t === 'c')
  const others = pool.filter((item) => item.question.e === missed.question.e && !taken.has(item.sig))
  return others.length ? others[Math.floor(Math.random() * others.length)] : missed
}
