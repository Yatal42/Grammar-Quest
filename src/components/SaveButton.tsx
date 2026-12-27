import type { Word } from '../data/vocabulary'
import { useSaver } from '../lib/saveWords'

/** + saves in one tap; once saved, ✓ opens the lists to move or remove the word. */
export default function SaveButton({ words, className = '' }: { words: Word[]; className?: string }) {
  const { isSaved, save, open } = useSaver()
  if (words.length === 0) return null
  const one = words.length === 1 ? words[0] : null
  const saved = !!one && isSaved(one)
  return (
    <button
      type="button"
      onClick={() => (one && !saved ? save(one) : open(words))}
      className={`min-h-11 shrink-0 cursor-pointer rounded-full px-3 text-sm font-bold whitespace-nowrap ${saved ? 'bg-emerald-500/40 hover:bg-emerald-500/50' : 'bg-white/10 text-white hover:bg-white/20'} ${className}`}
    >
      {saved ? '✓ ברשימה' : '+ לרשימה'}
    </button>
  )
}
