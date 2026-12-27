import { TINTS } from './Creature'

/** The first letter of an English title, on one of the story's pale colours. */
export default function Letter({ text, at }: { text: string; at: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-story text-2xl"
      style={{ background: TINTS[at % TINTS.length] }}
    >
      {text.replace(/^(The|A|An) /, '')[0]}
    </span>
  )
}
