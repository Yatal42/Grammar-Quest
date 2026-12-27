import Creature from './Creature'

export default function Boss({ size, hidden, className }: { size: number; hidden?: boolean; className?: string }) {
  return <Creature body="mouth" color={4} size={size} hidden={hidden} className={className} />
}
