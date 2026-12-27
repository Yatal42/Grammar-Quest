import { useEffect, useMemo, useRef, useState } from 'react'
import type { Word } from '../data/vocabulary'
import { shuffle } from '../lib/game'
import { sfx } from '../lib/sound'
import type { ListWord, Profile, WordList } from '../lib/storage'
import { addWords, changeList, fillersFor, hasWord, markKnown, newList, parseWords, removeWord, suggest, withList, withoutList } from '../lib/wordLists'
import { Practice, SpeakButton } from './Dictionary'
import Icon from './Icon'
import Creature from './Creature'

type Props = { profile: Profile; onUpdate: (p: Profile) => void; onBack: () => void }

type View = 'words' | 'quiz'

const FIELD =
  'min-h-11 w-full rounded-2xl border border-tile-edge bg-tile px-4 py-2 text-ink placeholder:text-ink-soft focus:border-sun-edge focus:outline-none'

const wordsLabel = (n: number) => (n === 1 ? 'מילה אחת' : `${n} מילים`)

/** The learner's own word lists: build them, then study with cards or a quiz. */
export default function MyLists({ profile, onUpdate, onBack }: Props) {
  const [listId, setListId] = useState<string | null>(null)
  const [view, setView] = useState<View>('words')
  const [round, setRound] = useState(0)
  const [name, setName] = useState('')
  const fillers = useMemo(() => fillersFor(profile.grade), [profile.grade])
  const lists = profile.lists ?? []
  const list = lists.find((l) => l.id === listId)

  const change = (edit: (l: WordList) => WordList) => list && onUpdate(changeList(profile, list.id, edit))

  const open = (id: string) => {
    sfx.click()
    setListId(id)
    setView('words')
  }

  const study = (next: View) => {
    setRound((n) => n + 1)
    setView(next)
  }

  const back = () => {
    if (list && view !== 'words') setView('words')
    else if (list) setListId(null)
    else onBack()
  }

  const create = () => {
    if (!name.trim()) return
    const made = newList(name)
    onUpdate(withList(profile, made))
    setName('')
    open(made.id)
  }

  return (
    <div className="animate-pop space-y-6">
      <header className="card flex flex-wrap items-center gap-3 p-4">
        <button onClick={back} className="btn-ghost px-4 py-2">
          <Icon name="back" /> חזרה
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-extrabold break-words">{list ? list.name : 'הרשימות שלי'}</h1>
          {list && (
            <p className="text-sm text-ink-soft">
              {wordsLabel(list.words.length)} · ידעתי {list.words.filter((w) => w.known).length}
            </p>
          )}
        </div>
      </header>

      {!list ? (
        <>
          <form
            className="card flex gap-2 p-4"
            onSubmit={(e) => {
              e.preventDefault()
              create()
            }}
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              placeholder="שם לרשימה, למשל: מבחן יחידה 3"
              aria-label="שם לרשימה חדשה"
              className={FIELD}
            />
            <button disabled={!name.trim()} className="btn-primary shrink-0">
              יצירה
            </button>
          </form>
          {lists.length === 0 ? (
            <p className="text-center text-ink-soft">עוד אין רשימות. נותנים שם, מוסיפים מילים ומתחילים ללמוד.</p>
          ) : (
            <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lists.map((l) => {
                const known = l.words.filter((w) => w.known).length
                return (
                  <button
                    key={l.id}
                    onClick={() => open(l.id)}
                    className="card cursor-pointer p-4 text-right transition hover:-translate-y-0.5 hover:bg-tile-edge"
                  >
                    <div className="text-lg font-bold break-words">{l.name}</div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-tile">
                      <div
                        className="h-full rounded-full bg-go"
                        style={{ width: `${l.words.length ? (known / l.words.length) * 100 : 0}%` }}
                      />
                    </div>
                    <div className="mt-1 text-sm text-ink-soft">
                      {wordsLabel(l.words.length)} · ידעתי {known}
                    </div>
                  </button>
                )
              })}
            </section>
          )}
        </>
      ) : view === 'quiz' ? (
        <Practice
          key={round}
          category={{ id: list.id, title: list.name, he: list.name, emoji: '', words: list.words }}
          fillers={fillers}
          onCorrect={(word) => change((l) => markKnown(l, word, true))}
          onAgain={() => study('quiz')}
          onDone={() => setView('words')}
        />
      ) : (
        <>
        {list.words.length > 0 && (
          <>
            <Flashcards
              // A new deck when words are added, edited or removed, but not when one is marked.
              key={`${list.id}-${round}-${list.words.map((w) => `${w.en}=${w.he}`).join('|')}`}
              words={list.words}
              onAnswer={(word, known) => change((l) => markKnown(l, word, known))}
              onAgain={() => study('words')}
            />
            <button onClick={() => study('quiz')} className="btn-ghost mx-auto block w-full max-w-xl text-lg">
              מבחן על הרשימה
            </button>
          </>
        )}
        <ListEditor
          key={list.id}
          list={list}
          onChange={change}
          onDelete={() => {
            if (!window.confirm(`למחוק את הרשימה "${list.name}"? אי אפשר לשחזר אותה.`)) return
            onUpdate(withoutList(profile, list.id))
            setListId(null)
          }}
        />
        </>
      )}
    </div>
  )
}

type EditorProps = {
  list: WordList
  onChange: (edit: (l: WordList) => WordList) => void
  onDelete: () => void
}

function ListEditor({ list, onChange, onDelete }: EditorProps) {
  const [en, setEn] = useState('')
  const [he, setHe] = useState('')
  const [editing, setEditing] = useState<ListWord | null>(null)
  const [pasting, setPasting] = useState(false)
  const [note, setNote] = useState('')
  const enRef = useRef<HTMLInputElement>(null)
  const ideas = useMemo(() => (editing ? [] : suggest(en)), [en, editing])

  const clear = () => {
    setEn('')
    setHe('')
    setEditing(null)
    enRef.current?.focus()
  }

  const add = (word: Word) => {
    if (hasWord(list, word)) {
      setNote('המילה הזו כבר ברשימה.')
      return
    }
    onChange((l) => addWords(l, [word]))
    setNote('')
    clear()
  }

  const save = () => {
    const word = { en: en.trim(), he: he.trim() }
    if (!word.en || !word.he) return
    if (!editing) return add(word)
    if (hasWord(removeWord(list, editing), word)) {
      setNote('המילה הזו כבר ברשימה.')
      return
    }
    // The example belongs to the English word, so it goes when that word changes.
    const next = word.en === editing.en ? { ...editing, ...word } : word
    onChange((l) => ({ ...l, words: l.words.map((w) => (w.en === editing.en && w.he === editing.he ? next : w)) }))
    setNote('')
    clear()
  }

  const rename = () => {
    const name = window.prompt('שם חדש לרשימה', list.name)?.trim().slice(0, 40)
    if (name) onChange((l) => ({ ...l, name }))
  }

  return (
    <div className="space-y-5">
      <section className="card space-y-3 p-4">
        <h2 className="text-lg font-bold">{editing ? 'עריכת מילה' : 'הוספת מילה'}</h2>
        <form
          className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
          onSubmit={(e) => {
            e.preventDefault()
            save()
          }}
        >
          <input
            ref={enRef}
            dir="ltr"
            lang="en"
            autoCapitalize="none"
            autoComplete="off"
            maxLength={100}
            value={en}
            onChange={(e) => setEn(e.target.value)}
            placeholder="English"
            aria-label="המילה באנגלית"
            className={FIELD}
          />
          <input
            autoComplete="off"
            maxLength={100}
            value={he}
            onChange={(e) => setHe(e.target.value)}
            placeholder="הפירוש בעברית"
            aria-label="הפירוש בעברית"
            className={FIELD}
          />
          <button disabled={!en.trim() || !he.trim()} className="btn-primary">
            {editing ? 'שמירה' : 'הוספה'}
          </button>
        </form>
        {ideas.length > 0 && (
          <div>
            <p className="mb-2 text-sm text-ink-soft">מהמילון, בלחיצה אחת:</p>
            <div className="flex flex-wrap gap-2">
              {ideas.map((w) => (
                <button
                  key={`${w.en}\n${w.he}`}
                  type="button"
                  onClick={() => add({ en: w.en, he: w.he, example: w.example })}
                  className="min-h-11 cursor-pointer rounded-full bg-tile px-4 text-sm font-bold hover:bg-tile-edge"
                >
                  <bdi>{w.en}</bdi> · <span className="text-ink">{w.he}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {editing ? (
          <button onClick={clear} className="btn-ghost">
            ביטול
          </button>
        ) : (
          <button onClick={() => setPasting((v) => !v)} aria-expanded={pasting} className="btn-ghost">
            הדבקת רשימה שלמה
          </button>
        )}
        {pasting && !editing && (
          <PasteWords
            onAdd={(words) => {
              const merged = addWords(list, words)
              onChange(() => merged)
              return merged.words.length - list.words.length
            }}
            onNote={setNote}
          />
        )}
        <p role="status" className="text-sm font-bold text-ink empty:hidden">
          {note}
        </p>
      </section>

      {list.words.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {list.words.map((w) => (
            <li key={`${w.en}\n${w.he}`} className={`card flex min-w-0 items-center gap-2 p-3 ${w.known ? 'ring-2 ring-go' : ''}`}>
              <SpeakButton text={w.en} className="h-11 w-11 text-xl" />
              <div className="min-w-0 flex-1">
                <div dir="ltr" className="text-right text-lg font-extrabold break-words">
                  {w.en}
                </div>
                <div className="font-semibold break-words text-ink">{w.he}</div>
              </div>
              <button
                onClick={() => {
                  setEditing(w)
                  setEn(w.en)
                  setHe(w.he)
                  setNote('')
                  enRef.current?.focus()
                }}
                aria-label={`עריכת ${w.en}`}
                className="h-11 w-11 shrink-0 cursor-pointer rounded-full hover:bg-tile-edge"
              >
                <Icon name="pencil" />
              </button>
              <button
                onClick={() => {
                  onChange((l) => removeWord(l, w))
                  if (editing === w) clear()
                }}
                aria-label={`הסרת ${w.en}`}
                className="h-11 w-11 shrink-0 cursor-pointer rounded-full text-ink-soft hover:bg-tile-edge"
              >
                <Icon name="close" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="flex gap-3">
        <button onClick={rename} className="btn-ghost flex-1">
          שינוי שם
        </button>
        <button onClick={onDelete} className="btn-ghost flex-1 text-bad">
          מחיקת הרשימה
        </button>
      </div>
    </div>
  )
}

function PasteWords({ onAdd, onNote }: { onAdd: (words: Word[]) => number; onNote: (note: string) => void }) {
  const [text, setText] = useState('')

  const submit = () => {
    const { words, failed } = parseWords(text)
    const added = onAdd(words)
    const skipped = words.length - added
    // Lines that couldn't be read stay in the box to be fixed.
    setText(failed.join('\n'))
    onNote(
      [
        `נוספו: ${added}`,
        skipped > 0 && `כבר ברשימה: ${skipped}`,
        failed.length > 0 && `לא הובנו ונשארו בתיבה: ${failed.length} (צריך אנגלית ועברית בכל שורה)`,
      ]
        .filter(Boolean)
        .join(' · '),
    )
  }

  return (
    <div className="space-y-2">
      <p className="text-sm text-ink-soft">מילה בכל שורה, אנגלית ועברית. אפשר להדביק גם ייצוא טקסט מקוויזלט.</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={6}
        dir="ltr"
        aria-label="רשימת מילים להדבקה"
        placeholder={'dog - כלב\nice cream - גלידה'}
        className={FIELD}
      />
      <button onClick={submit} disabled={!text.trim()} className="btn-primary w-full">
        הוספת כל המילים
      </button>
    </div>
  )
}

type CardsProps = {
  words: ListWord[]
  onAnswer: (word: Word, known: boolean) => void
  onAgain: () => void
}

/** How far a card has to be dragged to count as an answer. */
const SWIPE = 80
const FLY_MS = 180

/** Swipe right for a word you know, left for one you don't. Missed cards go to the back until every one is known. */
function Flashcards({ words, onAnswer, onAgain }: CardsProps) {
  // Words not known yet come first.
  const [pile, setPile] = useState(() => [...shuffle(words.filter((w) => !w.known)), ...shuffle(words.filter((w) => w.known))])
  const [total] = useState(pile.length)
  const [missed, setMissed] = useState(() => new Set<ListWord>())
  const [flipped, setFlipped] = useState(false)
  const [hebrewFirst, setHebrewFirst] = useState(false)
  const [drag, setDrag] = useState(0)
  const [flying, setFlying] = useState<'right' | 'left' | null>(null)
  const from = useRef<number | null>(null)
  const swiped = useRef(false)
  const timer = useRef(0)
  const card = pile[0]

  useEffect(() => () => clearTimeout(timer.current), [])

  const answer = (known: boolean) => {
    if (flying) return
    setFlying(known ? 'right' : 'left')
    timer.current = window.setTimeout(() => {
      if (known) sfx.correct()
      else setMissed((m) => new Set(m).add(card))
      // A word missed in this round isn't known yet, even once it comes back right.
      onAnswer(card, known && !missed.has(card))
      if (known && pile.length === 1) sfx.win()
      setPile(known ? pile.slice(1) : [...pile.slice(1), card])
      setFlipped(false)
      setDrag(0)
      setFlying(null)
    }, FLY_MS)
  }

  const release = () => {
    if (from.current === null) return
    from.current = null
    if (Math.abs(drag) >= SWIPE) answer(drag > 0)
    else setDrag(0)
  }

  if (!card) {
    return (
      <div className="animate-pop card mx-auto max-w-xl space-y-3 p-6 text-center">
        <Creature body="cloud" color={2} size={96} className="mx-auto" />
        <h2 className="text-2xl font-extrabold">עברתם על כל הכרטיסיות!</h2>
        <p className="text-ink-soft">
          {total - missed.size} מתוך {total} כבר בפעם הראשונה
        </p>
        <button onClick={onAgain} className="btn-primary w-full">
          שוב!
        </button>
      </div>
    )
  }

  const english = hebrewFirst === flipped
  const x = flying === 'right' ? 500 : flying === 'left' ? -500 : drag
  const lean = flying ?? (drag > 25 ? 'right' : drag < -25 ? 'left' : null)

  return (
    <section aria-label="כרטיסיות" className="mx-auto max-w-xl space-y-3">
      <div className="flex items-center justify-between gap-3">
        <span className="font-bold tabular-nums">נשארו {pile.length}</span>
        <button
          onClick={() => {
            setHebrewFirst((v) => !v)
            setFlipped(false)
          }}
          className="btn-ghost px-4 py-2 text-sm"
        >
          <Icon name="swap" /> {hebrewFirst ? 'מעברית לאנגלית' : 'מאנגלית לעברית'}
        </button>
      </div>
      <div className="overflow-x-clip">
        <div
          key={`${card.en}\n${card.he}\n${pile.length}\n${missed.size}`}
          className="relative touch-pan-y select-none"
          style={{
            transform: `translateX(${x}px) rotate(${x / 25}deg)`,
            transition: from.current === null ? `transform ${FLY_MS}ms ease-out` : 'none',
          }}
          onPointerDown={(e) => {
            if (flying || (e.pointerType === 'mouse' && e.button !== 0)) return
            from.current = e.clientX
            swiped.current = false
          }}
          onPointerMove={(e) => {
            if (from.current === null) return
            const moved = e.clientX - from.current
            if (!swiped.current && Math.abs(moved) < 8) return
            if (!swiped.current) {
              swiped.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
            }
            setDrag(moved)
          }}
          onPointerUp={release}
          onPointerCancel={() => {
            from.current = null
            setDrag(0)
          }}
        >
          <button
            onClick={() => {
              // The end of a swipe is not a tap.
              if (swiped.current) swiped.current = false
              else setFlipped((v) => !v)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') answer(true)
              else if (e.key === 'ArrowLeft') answer(false)
            }}
            className={`card flex min-h-60 w-full cursor-pointer flex-col items-center justify-center gap-3 p-6 pb-16 text-center ${lean === 'right' ? 'ring-4 ring-go' : lean === 'left' ? 'ring-4 ring-bad-line' : ''}`}
          >
            <span
              dir={english ? 'ltr' : 'rtl'}
              className={`max-w-full text-4xl font-extrabold break-words ${english ? '' : 'text-ink'}`}
            >
              {english ? card.en : card.he}
            </span>
            {flipped && card.example && (
              <span dir="ltr" className="text-ink-soft italic">
                {card.example}
              </span>
            )}
            <span className="text-sm text-ink-soft">
              {lean === 'right' ? 'מכירים' : lean === 'left' ? 'עוד לא' : flipped ? '' : 'לחיצה הופכת · מחליקים ימינה או שמאלה'}
            </span>
          </button>
          {english && <SpeakButton text={card.en} className="absolute bottom-3 left-1/2 h-11 w-11 -translate-x-1/2 text-xl" />}
        </div>
      </div>
      {/* Laid out left to right, so each button sits on the side its swipe goes to. */}
      <div dir="ltr" className="grid grid-cols-2 gap-3">
        <button dir="rtl" onClick={() => answer(false)} className="btn min-h-14 bg-bad-soft text-lg">
          <Icon name="close" /> עוד לא
        </button>
        <button dir="rtl" onClick={() => answer(true)} className="btn min-h-14 bg-good-soft text-lg">
          <Icon name="check" /> מכירים
        </button>
      </div>
    </section>
  )
}
