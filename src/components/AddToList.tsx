import { useState } from 'react'
import type { Word } from '../data/vocabulary'
import type { Profile } from '../lib/storage'
import { addWords, changeList, hasWord, newList, removeWord, withList } from '../lib/wordLists'

type Props = { word: Word; profile: Profile; onUpdate: (p: Profile) => void }

/** Puts a dictionary word in the learner's own lists. */
export default function AddToList({ word, profile, onUpdate }: Props) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const lists = profile.lists ?? []
  const count = lists.filter((l) => hasWord(l, word)).length

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="min-h-11 cursor-pointer rounded-full bg-white/10 px-3 text-sm font-bold hover:bg-white/20"
      >
        {count > 0 ? `🗂️ ב-${count === 1 ? 'רשימה אחת' : `${count} רשימות`}` : '➕ לרשימה'}
      </button>
      {open && (
        <div className="mt-2 space-y-2">
          {lists.map((list) => {
            const inside = hasWord(list, word)
            return (
              <button
                key={list.id}
                type="button"
                aria-pressed={inside}
                onClick={() => onUpdate(changeList(profile, list.id, (l) => (inside ? removeWord(l, word) : addWords(l, [word]))))}
                className={`block min-h-11 w-full cursor-pointer rounded-xl px-3 py-2 text-right text-sm font-bold break-words ${inside ? 'bg-emerald-500/40' : 'bg-white/10 hover:bg-white/20'}`}
              >
                {inside ? '✓' : '+'} {list.name}
              </button>
            )
          })}
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              if (!name.trim()) return
              onUpdate(withList(profile, newList(name, [word])))
              setName('')
            }}
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              placeholder="רשימה חדשה"
              aria-label="שם לרשימה חדשה"
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-3 text-white placeholder:text-white/40 focus:border-amber-300 focus:outline-none"
            />
            <button disabled={!name.trim()} className="btn-ghost px-3 py-1">
              יצירה
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
