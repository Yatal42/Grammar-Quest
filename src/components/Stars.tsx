import Icon from './Icon'

export default function Stars({ value, className = '' }: { value: number; className?: string }) {
  return (
    <span role="img" aria-label={`${value} מתוך 3 כוכבים`} className={`flex gap-0.5 ${className}`}>
      {[1, 2, 3].map((i) => (
        <Icon key={i} name="star" className={i <= value ? 'text-sun' : 'text-tile-edge'} />
      ))}
    </span>
  )
}
