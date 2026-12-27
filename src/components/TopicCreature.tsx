import { lookOf } from '../data/mysteries'
import type { Topic } from '../data/topics'
import Creature from './Creature'

export default function TopicCreature({ topic, size, className }: { topic: Topic; size: number; className?: string }) {
  const { body, color } = lookOf(topic)
  return <Creature body={body} color={color} size={size} className={`shrink-0 ${className ?? ''}`} />
}
