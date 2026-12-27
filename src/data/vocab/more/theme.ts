import type { VocabCategory, VocabLevel } from '../base'

/** A category at one level, written as "english=hebrew" pairs separated by | or new lines. */
export function theme(id: string, title: string, he: string, emoji: string, level: VocabLevel, text: string): VocabCategory {
  const words = text
    .split(/[|\n]/)
    .map((pair) => pair.trim())
    .filter(Boolean)
    .map((pair) => {
      const [en, meaning] = pair.split('=').map((part) => part.trim())
      return { en, he: meaning, level }
    })
  return { id, title, he, emoji, words }
}
