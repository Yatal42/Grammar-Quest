import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Word } from '../data/vocabulary'
import Icon from '../components/Icon'
import SaveSheet from '../components/SaveSheet'
import type { Profile } from './storage'
import { hasWord, saveWord } from './wordLists'

type Saver = {
  isSaved: (word: Word) => boolean
  /** One tap: straight into the list used last. */
  save: (word: Word) => void
  /** Opens the sheet: one word shows its lists, several show each word. */
  open: (words: Word[]) => void
  /** True while the sheet is open, so games hold their clocks. */
  paused: boolean
}

const Context = createContext<Saver | null>(null)

export function useSaver(): Saver {
  const saver = useContext(Context)
  if (!saver) throw new Error('SaveWords is missing')
  return saver
}

type Props = { profile: Profile; onEdit: (change: (p: Profile) => Profile) => void; children: ReactNode }

export function SaveWords({ profile, onEdit, children }: Props) {
  const [sheet, setSheet] = useState<Word[] | null>(null)
  const [saved, setSaved] = useState<{ word: Word; list: string } | null>(null)

  const save = useCallback(
    (word: Word) => {
      const made = saveWord(profile, word)
      onEdit((p) => saveWord(p, word).profile)
      setSaved({ word, list: made.name })
    },
    [profile, onEdit],
  )
  const open = useCallback((words: Word[]) => {
    setSaved(null)
    setSheet(words)
  }, [])

  useEffect(() => {
    if (!saved) return
    const id = setTimeout(() => setSaved(null), 3500)
    return () => clearTimeout(id)
  }, [saved])

  const saver = useMemo(
    () => ({
      isSaved: (word: Word) => (profile.lists ?? []).some((l) => hasWord(l, word)),
      save,
      open,
      paused: sheet !== null,
    }),
    [profile.lists, save, open, sheet],
  )

  return (
    <Context.Provider value={saver}>
      {children}
      {sheet && <SaveSheet words={sheet} profile={profile} onEdit={onEdit} onClose={() => setSheet(null)} />}
      {/* Doesn't name the word: that could give away the answer to the open question. */}
      {saved && !sheet && (
        <div role="status" className="animate-pop fixed inset-x-4 top-3 z-40 mx-auto flex max-w-sm items-center gap-3 rounded-2xl bg-ink py-2 pr-4 pl-2 text-white shadow-2xl">
          <span className="min-w-0 flex-1 truncate font-bold"><Icon name="check" /> נשמר: {saved.list}</span>
          <button onClick={() => open([saved.word])} className="btn-ghost shrink-0 px-3 py-1 text-sm">
            שינוי
          </button>
        </div>
      )}
    </Context.Provider>
  )
}
