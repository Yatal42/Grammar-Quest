import type { Grade } from '../topics'
import { listening } from './listening'
import type { Passage } from './passage'
import { reading } from './reading'

export type { Passage, PassageQuestion } from './passage'

export const PASSAGES: Passage[] = [...reading, ...listening]

/** The grade's own passages first, then easier ones from the grades below, nearest first. */
export function passagesFor(kind: Passage['kind'], grade: Grade): Passage[] {
  return PASSAGES.filter((p) => p.kind === kind && p.grade <= grade).sort((a, b) => b.grade - a.grade)
}
