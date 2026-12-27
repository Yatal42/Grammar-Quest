import { topGrade, type Scope } from '../topics'
import { listening } from './listening'
import type { Passage } from './passage'
import { reading } from './reading'

export type { Passage, PassageQuestion } from './passage'

export const PASSAGES: Passage[] = [...reading, ...listening]

/** The grade's own passages first, then easier ones from the grades below, nearest first. */
export function passagesFor(kind: Passage['kind'], scope: Scope): Passage[] {
  const list = PASSAGES.filter((p) => p.kind === kind && p.grade <= topGrade(scope))
  // A grade starts from its own texts; all grades go from easy to hard.
  return list.sort((a, b) => (scope === 'all' ? a.grade - b.grade : b.grade - a.grade))
}
