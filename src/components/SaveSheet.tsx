import { useEffect, useRef, useState } from 'react'
import type { Word } from '../data/vocabulary'
import type { Profile } from '../lib/storage'
import { addTo, hasWord, newList, removeWord, changeList, saveWord, withList } from '../lib/wordLists'
import Icon from './Icon'

type Props = {
  words: Word[]
  profile: Profile
  onEdit: (change: (p: Profile) => Profile) => void
  onClose: () => void
}

export default function SaveSheet({ words, profile, onEdit, onClose }: Props) {
  const [picked, setPicked] = useState<Word | null>(words.length === 1 ? words[0] : null)
  const [name, setName] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const lists = profile.lists ?? []

  useEffect(() => {
    const el = dialog.current
    if (el && !el.open) el.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-label="שמירה לרשימה"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="mx-auto mt-auto mb-0 max-h-[80dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-tile-edge bg-white p-0 text-ink backdrop:bg-black/60 sm:mb-auto sm:rounded-3xl"
    >
      <div className="space-y-3 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center gap-3">
          <h2 className="min-w-0 flex-1 text-lg font-extrabold">{picked ? 'לאיזו רשימה?' : 'איזו מילה לשמור?'}</h2>
          {picked && words.length > 1 && (
            <button onClick={() => setPicked(null)} className="btn-ghost px-4 py-1">
              <Icon name="back" /> למילים
            </button>
          )}
          <button onClick={onClose} className="btn-primary px-4 py-1">
            סיום
          </button>
        </div>

        {picked ? (
          <>
            {lists.map((list) => {
              const inside = hasWord(list, picked)
              return (
                <button
                  key={list.id}
                  aria-pressed={inside}
                  onClick={() =>
                    onEdit((p) => (inside ? changeList(p, list.id, (l) => removeWord(l, picked)) : addTo(p, list.id, picked)))
                  }
                  className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-2 text-right font-bold ${inside ? 'bg-good-soft' : 'bg-tile hover:bg-tile-edge'}`}
                >
                  <span className="min-w-0 flex-1 break-words">{list.name}</span>
                  <span>{inside ? <Icon name="check" /> : '+'}</span>
                </button>
              )
            })}
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                if (!name.trim()) return
                const list = newList(name, [picked])
                onEdit((p) => withList(p, list))
                setName('')
              }}
            >
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
                placeholder="רשימה חדשה"
                aria-label="שם לרשימה חדשה"
                className="min-h-11 w-0 flex-1 rounded-2xl border border-tile-edge bg-tile px-4 placeholder:text-ink-soft focus:border-sun-edge focus:outline-none"
              />
              <button disabled={!name.trim()} className="btn-ghost px-4 py-1">
                יצירה
              </button>
            </form>
          </>
        ) : (
          <ul className="space-y-2">
            {words.map((word) => {
              const inside = lists.filter((l) => hasWord(l, word))
              return (
                <li key={`${word.en}\n${word.he}`}>
                  <button
                    onClick={() => (inside.length ? setPicked(word) : onEdit((p) => saveWord(p, word).profile))}
                    className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-2 text-right ${inside.length ? 'bg-good-soft' : 'bg-tile hover:bg-tile-edge'}`}
                  >
                    <span className="min-w-0 flex-1">
                      <bdi className="font-extrabold">{word.en}</bdi>: <span className="text-ink">{word.he}</span>
                      {inside.length > 0 && (
                        <span className="block text-sm text-ink-soft">{inside.map((l) => l.name).join(', ')} (לחיצה לשינוי)</span>
                      )}
                    </span>
                    <span>{inside.length ? <Icon name="check" /> : '+'}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </dialog>
  )
}
