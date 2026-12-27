import type { Question } from '../topics'
import { grade10, grade11 } from './grade10'
import { grade6 } from './grade6'
import { grade7 } from './grade7'
import { grade8 } from './grade8'
import { grade9 } from './grade9'
import { extraRules } from './extra-rules'
import { foundations } from './foundations'
import { highSchool } from './high-school'
import { packs } from './packs'
import { statives } from './stative'
import { toBeTopics } from './to-be'

const base: Record<string, () => Question[]> = {
  ...foundations,
  ...highSchool,
  ...toBeTopics,
  ...statives,
  ...packs,
  ...grade6,
  ...grade7,
  ...grade8,
  ...grade9,
  ...grade10,
  ...grade11,
}

export const GENERATORS: Record<string, () => Question[]> = {
  ...base,
  ...Object.fromEntries(Object.entries(extraRules).map(([id, extra]) => [id, () => [...base[id](), ...extra()]])),
}
