import type { Grade } from '../topics'

export type PassageQuestion = { q: string; correct: string; wrong: string[]; e: string }

export type Passage = {
  id: string
  kind: 'read' | 'listen'
  grade: Grade
  title: string
  he: string
  emoji: string
  /** Paragraphs of a text, or the lines of a recording ("Dana: Hi!" when more than one person speaks). */
  lines: string[]
  questions: PassageQuestion[]
}

/** Text with one paragraph or spoken line per row, and questions written as "question|correct|wrong|wrong|wrong|explanation". */
export function passage(
  kind: Passage['kind'],
  grade: Grade,
  slug: string,
  title: string,
  he: string,
  emoji: string,
  text: string,
  questions: string,
): Passage {
  const rows = (s: string) => s.trim().split('\n').map((line) => line.trim()).filter(Boolean)
  return {
    id: `${kind}-${grade}-${slug}`,
    kind,
    grade,
    title,
    he,
    emoji,
    lines: rows(text),
    questions: rows(questions).map((row) => {
      const parts = row.split('|').map((part) => part.trim())
      if (parts.length !== 6 || new Set(parts.slice(1, 5)).size !== 4) throw new Error(`passage question: ${row}`)
      const [q, correct, a, b, c, e] = parts
      return { q, correct, wrong: [a, b, c], e }
    }),
  }
}
