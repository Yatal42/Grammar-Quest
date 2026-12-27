import type { VocabCategory } from '../base'
import { more6 } from './grade6'
import { more7 } from './grade7'
import { more8 } from './grade8'
import { more9 } from './grade9'
import { more10 } from './grade10'
import { more11 } from './grade11'
import { more12 } from './grade12'
import { topicsA } from './topics-a'
import { topicsB } from './topics-b'
import { topicsC } from './topics-c'

export const more: VocabCategory[] = [...more6, ...more7, ...more8, ...more9, ...more10, ...more11, ...more12, ...topicsA, ...topicsB, ...topicsC]
