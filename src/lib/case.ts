import type { ChoiceQuestion, Topic } from '../data/topics'
import { BODIES, mysteryOf, type BodyId } from '../data/mysteries'
import { planRound, poolFor, sameRule, type Signed } from './generate'
import { shuffle, starsFor } from './game'
import type { Profile, RecentQuestions } from './storage'

export const CASE_SIZE = 7

export type HuntKind = 'pick' | 'letters' | 'spot' | 'order'

/** One hidden mistake: a real question of the topic, and how it gets caught. */
export type Hunt = {
  key: string
  kind: HuntKind
  source: Signed
  body: BodyId
  color: number
  /** The sentence split at its gaps, with the right and the wrong fillings. */
  parts: string[]
  right: string[]
  wrong: string[]
  why: string
  options: string[]
  tiles: string[]
  /** The tile that lets the mistake back in. */
  intruder?: string
  lines: { text: string; bad: boolean }[]
  again?: boolean
  /** The other options are not mistakes in themselves, so none is shown as one. */
  open: boolean
}

export const KIND_LABEL: Record<HuntKind, string> = {
  pick: 'בוחרים את המילה הנכונה',
  letters: 'מרכיבים מילה מאותיות',
  spot: 'מוצאים את המשפט עם הטעות',
  order: 'מסדרים משפט',
}

const PLAN: HuntKind[] = ['pick', 'letters', 'spot', 'order', 'spot', 'letters', 'order']

/** Here a wrong option can still make a correct sentence that means something else, so it only counts as wrong next to the right one. */
const MEANING = new Set([
  'connectors', 'reported-speech', 'contrast', 'linking-words', 'time-clauses', 'sequencing', 'modals', 'future-forms', 'deduction',
  'modal-perfects', 'adverbs', 'tense-contrast', 'question-words', 'prepositions', 'if-more',
])

type Choice = Signed & { question: ChoiceQuestion }
const isChoice = (item: Signed): item is Choice => item.question.t === 'c'

export function fill(parts: string[], words: string[]) {
  return parts.map((part, i) => part + (words[i] ?? '')).join('')
}

/** The wrong option that looks most like a mistake a child really makes. */
function mistakeOf({ topic, question }: Choice) {
  const [right, ...rest] = question.o
  const regular = topic.id === 'past-simple' ? rest.find((o) => /ed$/.test(o) && !/ed$/.test(right)) : undefined
  return regular ?? rest[0]
}

const sorted = (word: string) => [...word].sort().join('')
const single = (item: Choice) => item.question.q.split('___').length === 2
const sentence = (item: Choice) => fill(item.question.q.split('___'), item.question.o[0].split(' / '))

function fits(kind: HuntKind, item: Choice) {
  if (kind === 'pick') return true
  if (!single(item)) return false
  const right = item.question.o[0]
  if (kind === 'letters') {
    return /^[a-z]{3,8}$/.test(right) && item.question.o.slice(1).every((o) => sorted(o) !== sorted(right))
  }
  const text = sentence(item)
  if (kind === 'spot') return !MEANING.has(item.topic.id) && text.length <= 62
  const words = text.split(' ')
  return words.length >= 4 && words.length <= 9 && /^[^.?!":]+[.?!]?$/.test(text)
}

function intruderFor(item: Choice) {
  const words = new Set(sentence(item).toLowerCase().replace(/[.?!]/g, '').split(' '))
  const start = item.question.q.startsWith('___')
  if (start || MEANING.has(item.topic.id)) return undefined
  return [mistakeOf(item), ...item.question.o.slice(1)].find((o) => /^[A-Za-z']+$/.test(o) && !words.has(o.toLowerCase()))
}

function mixed(tiles: string[]) {
  const original = tiles.join(' ')
  for (let i = 0; i < 8; i++) {
    const next = shuffle(tiles)
    if (next.join(' ') !== original) return next
  }
  return tiles
}

function toHunt(item: Choice, kind: HuntKind, at: number, spare: Choice[], again = false): Hunt {
  const { q, o, e } = item.question
  const parts = q.split('___')
  const right = o[0].split(' / ')
  const wrong = mistakeOf(item).split(' / ')
  const intruder = kind === 'order' ? intruderFor(item) : undefined
  const words = fill(parts, right).split(' ')
  const lead = BODIES.indexOf(mysteryOf(item.topic).body)
  const slot = (lead + at) % BODIES.length
  const open = MEANING.has(item.topic.id)
  return {
    key: `${at}:${item.sig}:${again}`,
    kind,
    source: item,
    body: BODIES[slot],
    color: slot,
    parts,
    right,
    wrong,
    why: e,
    options: shuffle(open ? o : o.filter((option) => option !== mistakeOf(item))),
    tiles: kind === 'letters' ? mixed([...o[0]]) : kind === 'order' ? mixed(intruder ? [...words, intruder] : words) : [],
    intruder,
    lines:
      kind === 'spot'
        ? shuffle([{ text: fill(parts, wrong), bad: true }, ...spare.map((other) => ({ text: sentence(other), bad: false }))])
        : [],
    again,
    open,
  }
}

/** Seven mistakes of one topic, in changing ways to catch them. */
export function buildCase(profile: Profile, topic: Topic): { hunts: Hunt[]; recent: RecentQuestions } {
  const planned = planRound(profile, [topic.id], CASE_SIZE, true)
  const left = planned.picked.filter(isChoice)
  const taken = new Set(left.map((item) => item.sig))
  const texts = new Set(left.map(sentence))
  const spares = shuffle(poolFor(topic).filter(isChoice)).filter((item) => {
    const text = sentence(item)
    if (taken.has(item.sig) || texts.has(text) || !fits('spot', item)) return false
    texts.add(text)
    return true
  })
  const hunts: Hunt[] = []
  PLAN.forEach((kind, at) => {
    if (!left.length) return
    let index = left.findIndex((item) => fits(kind, item))
    let use = kind
    if (index < 0 || (kind === 'spot' && spares.length < 2)) {
      index = 0
      use = (['spot', 'order', 'letters'] as const).find((other) => hunts.at(-1)?.kind !== other && (other !== 'spot' || spares.length >= 2) && fits(other, left[0])) ?? 'pick'
    }
    const [item] = left.splice(index, 1)
    hunts.push(toHunt(item, use, at, use === 'spot' ? spares.splice(0, 2) : []))
  })
  return { hunts, recent: planned.recent }
}

/** A mistake that got away comes back at the end with another question on the same rule. */
export function comeBack(hunt: Hunt, profile: Profile, taken: string[]): Hunt {
  const { topic } = hunt.source
  const next = sameRule(hunt.source, profile.grade === 'all' ? topic.grade : profile.grade, new Set(taken))
  const item = isChoice(next) ? next : (hunt.source as Choice)
  return { ...toHunt(item, 'pick', 0, [], true), key: `${hunt.key}:back:${item.sig}`, body: hunt.body, color: hunt.color }
}

export type CaseResult = { score: number; caught: number; firstTry: number; bestStreak: number; stars: number }

export function caseResult(score: number, caught: number, missed: number, bestStreak: number): CaseResult {
  const firstTry = caught - missed
  return { score, caught, firstTry, bestStreak, stars: starsFor(firstTry, caught) }
}
