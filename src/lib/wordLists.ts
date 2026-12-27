import { VOCABULARY, wordLevel, type Word } from '../data/vocabulary'
import { topGrade, type Scope } from '../data/topics'
import type { PlayItem } from './game'
import type { ListWord, Profile, WordList } from './storage'
import { BASE_OF, SMALL_WORDS, splitContraction } from '../data/small-words'

const HEBREW = /[\u0590-\u05FF]/

const same = (a: Word, b: Word) => a.en.toLowerCase() === b.en.toLowerCase() && a.he === b.he

export const hasWord = (list: WordList, word: Word) => list.words.some((w) => same(w, word))

export function newList(name: string, words: ListWord[] = []): WordList {
  return { id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`, name: name.trim(), words }
}

export const withList = (p: Profile, list: WordList): Profile => ({
  ...p,
  lists: [list, ...(p.lists ?? [])],
  lastList: list.id,
})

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
export const fillersFor = (scope: Scope): Word[] =>
  DICTIONARY.filter((word) => {
    const level = wordLevel(word)
    return typeof level === 'number' && level <= topGrade(scope)
  })

const DEFAULT_LIST = 'המילים שלי'

export const addTo = (p: Profile, id: string, word: Word): Profile => ({
  ...changeList(p, id, (l) => addWords(l, [word])),
  lastList: id,
})

/** Saves to the list used last; the first word ever saved starts a list of its own. */
export function saveWord(p: Profile, word: Word): { profile: Profile; name: string } {
  const list = p.lists?.find((l) => l.id === p.lastList) ?? p.lists?.[0]
  if (list) return { profile: addTo(p, list.id, word), name: list.name }
  return { profile: withList(p, newList(DEFAULT_LIST, [word])), name: DEFAULT_LIST }
}

const BY_EN = new Map<string, Word[]>()
for (const word of DICTIONARY) {
  const key = word.en.toLowerCase()
  const senses = BY_EN.get(key) ?? []
  if (!senses.some((w) => w.he === word.he)) BY_EN.set(key, [...senses, word])
}

/** Words nobody needs a card for. */
const COMMON = new Set(
  'a an the i you he she it we they me him her us them my your his its our their is are am was were be been do does did have has had will would can could and or but not to of in on at for with from by as if so than that this these those there here yes no'.split(' '),
)

/** The dictionary form of a word as it appears in a sentence: tries, stopped, making. */
function baseForms(token: string): string[] {
  const forms = [token]
  const add = (suffix: RegExp, ...ends: string[]) => {
    if (suffix.test(token)) forms.push(...ends.map((end) => token.replace(suffix, end)))
  }
  add(/ies$/, 'y')
  add(/ied$/, 'y')
  add(/es$/, '')
  add(/s$/, '')
  add(/ed$/, '', 'e')
  add(/ing$/, '', 'e')
  add(/er$/, '', 'e')
  add(/est$/, '', 'e')
  add(/([bdglmnprt])\1(ed|ing|er|est)$/, '$1')
  return forms
}

/** The word a vocabulary question asks about, or the dictionary words found in a sentence. */
export function wordsIn(item: PlayItem): Word[] {
  const { question } = item
  if (question.t === 'c' && item.topic.id.startsWith('words-')) {
    const asked = question.q.replace(/\s*=\s*___$/, '')
    const [en, he] = HEBREW.test(asked) ? [item.correct, asked] : [asked, item.correct]
    return [BY_EN.get(en.toLowerCase())?.find((w) => w.he === he) ?? { en, he }].map(plain)
  }
  const text = question.t === 'c' ? question.q : question.a
  const found = new Map<string, Word>()
  for (const token of text.toLowerCase().match(/[a-z]+(?:['’][a-z]+)?/g) ?? []) {
    if (COMMON.has(token) || token.length < 3) continue
    const senses = baseForms(token).map((form) => BY_EN.get(form)).find(Boolean)
    // A word can mean more than one thing; the learner picks the one that fits.
    for (const word of senses?.slice(0, 2) ?? []) found.set(`${word.en}\n${word.he}`, plain(word))
  }
  // Alphabetical, so the order says nothing about how to arrange the sentence.
  return [...found.values()].sort((a, b) => a.en.localeCompare(b.en))
}

/** What a word in a running text can mean, whatever form it is in there. */
export function lookUp(token: string): Word[] {
  const found = splitContraction(token.toLowerCase().replace('’', "'")).flatMap((word) => {
    const small = SMALL_WORDS.get(word)
    if (small) return [{ en: word, he: small }]
    const irregular = (BASE_OF.get(word) ?? []).flatMap((base) => meanings([base]).slice(0, 2))
    return [...irregular, ...meanings(irregular.length ? [word] : baseForms(word)).slice(0, irregular.length ? 1 : 3)]
  })
  return [...new Map(found.map((word) => [`${word.en}\n${word.he}`, word])).values()].slice(0, 4)
}

function meanings(forms: string[]): Word[] {
  const [form] = forms
  const small = SMALL_WORDS.get(form)
  if (small) return [{ en: form, he: small }]
  return (forms.map((f) => BY_EN.get(f) ?? BY_EN.get(`to ${f}`)).find(Boolean) ?? []).map(plain)
}

const plain = ({ en, he, example }: Word): Word => (example ? { en, he, example } : { en, he })
