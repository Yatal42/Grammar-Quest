import { VOCABULARY, wordLevel, type Word } from '../data/vocabulary'
import type { Grade } from '../data/topics'
import type { ListWord, Profile, WordList } from './storage'

const HEBREW = /[\u0590-\u05FF]/

const same = (a: Word, b: Word) => a.en.toLowerCase() === b.en.toLowerCase() && a.he === b.he

export const hasWord = (list: WordList, word: Word) => list.words.some((w) => same(w, word))

export function newList(name: string, words: ListWord[] = []): WordList {
  return { id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`, name: name.trim(), words }
}

export const withList = (p: Profile, list: WordList): Profile => ({ ...p, lists: [list, ...(p.lists ?? [])] })

export const withoutList = (p: Profile, id: string): Profile => ({
  ...p,
  lists: (p.lists ?? []).filter((l) => l.id !== id),
})

export const changeList = (p: Profile, id: string, change: (list: WordList) => WordList): Profile => ({
  ...p,
  lists: (p.lists ?? []).map((l) => (l.id === id ? change(l) : l)),
})

/** Words already in the list are skipped. */
export function addWords(list: WordList, words: Word[]): WordList {
  return words.reduce((l, w) => (hasWord(l, w) ? l : { ...l, words: [...l.words, w] }), list)
}

export const removeWord = (list: WordList, word: Word): WordList => ({
  ...list,
  words: list.words.filter((w) => !same(w, word)),
})

export const markKnown = (list: WordList, word: Word, known: boolean): WordList => ({
  ...list,
  words: list.words.map((w) => (same(w, word) ? { ...w, known } : w)),
})

/** Most specific first, so "well-known - ידוע" and "to give up, לוותר" both split in the right place. */
const SEPARATORS = [/\t+/, /\s+[-–—=:|]\s+/, /\s*[;=:|]\s*/, /\s*,\s*/, /\s*[-–—]\s*(?=[\u0590-\u05FF])/]

function parseLine(line: string): Word | null {
  for (const separator of SEPARATORS) {
    const at = separator.exec(line)
    if (!at) continue
    const pair = asPair(line.slice(0, at.index), line.slice(at.index + at[0].length))
    if (pair) return pair
  }
  // No separator at all: "dog כלב" or "כלב dog".
  const gap = /([^\u0590-\u05FF\s])\s+(?=[\u0590-\u05FF])|([\u0590-\u05FF])\s+(?=[A-Za-z])/.exec(line)
  return gap ? asPair(line.slice(0, gap.index + 1), line.slice(gap.index + 1)) : null
}

/** One side has to be Hebrew and the other not, in either order. */
function asPair(a: string, b: string): Word | null {
  const [x, y] = [a.trim(), b.trim()]
  if (!x || !y || HEBREW.test(x) === HEBREW.test(y)) return null
  return HEBREW.test(x) ? { en: y, he: x } : { en: x, he: y }
}

/** Reads a pasted list, one word per line, such as Quizlet's text export. */
export function parseWords(text: string): { words: Word[]; failed: string[] } {
  const words: Word[] = []
  const failed: string[] = []
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue
    const word = parseLine(line.trim())
    if (word) words.push(word)
    else failed.push(line)
  }
  return { words, failed }
}

const DICTIONARY: Word[] = VOCABULARY.flatMap((c) => c.words)

/** Dictionary words that match what is being typed, exact ones first. */
export function suggest(typed: string, limit = 4): Word[] {
  const q = typed.trim().toLowerCase()
  if (q.length < 2) return []
  const out: Word[] = []
  for (const fits of [(en: string) => en === q, (en: string) => en.startsWith(q)]) {
    for (const word of DICTIONARY) {
      if (out.length === limit) return out
      if (fits(word.en.toLowerCase()) && !out.some((w) => same(w, word))) out.push(word)
    }
  }
  return out
}

/** Wrong answers for lists too short to supply their own. */
export const fillersFor = (grade: Grade): Word[] =>
  DICTIONARY.filter((word) => {
    const level = wordLevel(word)
    return typeof level === 'number' && level <= grade
  })
