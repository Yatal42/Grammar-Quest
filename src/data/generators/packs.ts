import { GRADES, type Grade, type Question } from '../topics'
import { VOCABULARY, wordLevel, type Word } from '../vocabulary'
import { school6, school9 } from '../vocab/school'
import { pickWrong } from '../vocab/similar'
import { shuffle } from '../../lib/game'
import { choice } from './make'

/** Every word both ways: read the English, and find the English for the Hebrew. */
function words(all: Word[]): Question[] {
  // Mixed once, since neighbors in the lists share a theme and are often near-synonyms.
  const mixed = shuffle(all)
  return all.flatMap((word, i) => {
    const wrong = pickWrong(word, [...mixed.slice(i), ...mixed.slice(0, i)])
    const e = `${word.he} = ${word.en}.`
    return [
      choice(`${word.en} = ___`, word.he, wrong.map((o) => o.he), e),
      choice(`${word.he} = ___`, word.en, wrong.map((o) => o.en), e),
    ]
  })
}

const SCHOOL: Partial<Record<Grade, Word[]>> = { 6: school6.words, 9: school9.words }

/** How many questions at the start of a word pool come from the schools' own test lists. */
export const schoolQuestions = (topicId: string): number =>
  2 * (SCHOOL[Number(topicId.replace('words-', '')) as Grade]?.length ?? 0)

/** The schools' list first where we have one, then the dictionary words at that level. */
function wordsOf(grade: Grade): Word[] {
  const school = SCHOOL[grade]
  const source = [...(school ?? []), ...VOCABULARY.flatMap((c) => c.words)]
  const seen = new Set<string>()
  return source.filter((word) => {
    const key = word.en.toLowerCase()
    if (wordLevel(word) !== grade || seen.has(key)) return false
    // Notes in parentheses and slashes would give the answer away or read as two blanks.
    if (!school?.includes(word) && / \/ |\(/.test(word.en + word.he)) return false
    seen.add(key)
    return true
  })
}

export const packs: Record<string, () => Question[]> = {
  ...Object.fromEntries(GRADES.map((grade) => [`words-${grade}`, () => words(wordsOf(grade))])),
}
