import { useEffect, useMemo, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { passagesFor, type Passage } from '../data/passages'
import { GRADE_LABELS, type Scope } from '../data/topics'
import type { Word } from '../data/vocabulary'
import { pointsFor, shuffle, starsFor } from '../lib/game'
import { sfx } from '../lib/sound'
import { canSpeak, parseLine, playLines } from '../lib/speech'
import type { Profile } from '../lib/storage'
import { useSaver } from '../lib/saveWords'
import { lookUp } from '../lib/wordLists'
import GradePicker from './GradePicker'
import { Rich } from './Lesson'
import RoundProgress from './RoundProgress'
import SaveButton from './SaveButton'
import Stars from './Stars'
import Icon from './Icon'
import Letter from './Letter'
import type { IconName } from './Icon'

export type PassageResult = { id: string; score: number; correct: number; total: number; bestStreak: number }

type Props = {
  kind: Passage['kind']
  profile: Profile
  onFinish: (result: PassageResult) => void
  /** Left before the last question: the points already earned are kept. */
  onLeave: (id: string, score: number) => void
  onGrade: (grade: Scope) => void
  onHome: () => void
}

const HEAD: Record<Passage['kind'], { icon: IconName; title: string; hint: string }> = {
  read: { icon: 'page', title: 'קריאה', hint: 'קוראים קטע קצר ועונים על שאלות.' },
  listen: { icon: 'headphones', title: 'האזנה', hint: 'מקשיבים להקלטה ועונים על שאלות. הטקסט מופיע בסוף.' },
}

/** The questions don't change, so a second try is worth less. */
const REPEAT_POINTS = 20

export default function Passages({ kind, profile, onFinish, onLeave, onGrade, onHome }: Props) {
  const [open, setOpen] = useState<{ passage: Passage; round: number; prev: Profile } | null>(null)
  const list = passagesFor(kind, profile.grade)
  const start = (passage: Passage) => {
    setOpen((now) => ({ passage, round: (now?.round ?? 0) + 1, prev: profile }))
    window.scrollTo(0, 0)
  }

  if (open) {
    const next = list.find((p) => p.id !== open.passage.id && !(p.id in (profile.reads ?? {})))
    return (
      <Play
        key={open.round}
        passage={open.passage}
        prev={open.prev}
        profile={profile}
        onFinish={onFinish}
        onAgain={() => start(open.passage)}
        onNext={next && (() => start(next))}
        onBack={(score) => {
          if (score > 0) onLeave(open.passage.id, score)
          setOpen(null)
        }}
      />
    )
  }

  const head = HEAD[kind]
  return (
    <div className="animate-pop mx-auto max-w-3xl space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={onHome} className="btn-ghost px-3 py-2" title="למסך הבית">
          <Icon name="back" />
        </button>
        <h1 className="min-w-0 flex-1 text-2xl font-extrabold">
          <Icon name={head.icon} /> {head.title}
        </h1>
        <GradePicker grade={profile.grade} onPick={onGrade} />
      </div>
      <p className="text-ink-soft">{head.hint}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {list.map((p, i) => (
          <button
            key={p.id}
            onClick={() => start(p)}
            className={`card flex min-h-16 cursor-pointer items-center gap-3 p-3 text-right transition hover:-translate-y-0.5 hover:bg-tile-edge ${p.id in (profile.reads ?? {}) ? 'bg-good-soft' : ''}`}
          >
            <Letter text={p.title} at={i} />
            <span className="min-w-0 flex-1">
              <span dir="ltr" className="block text-right leading-tight font-bold">
                {p.title}
              </span>
              <span className="block text-sm text-ink-soft">
                {p.he} · כיתה {GRADE_LABELS[p.grade]}
              </span>
            </span>
            {p.id in (profile.reads ?? {}) && <Stars value={profile.reads![p.id]} className="text-xs" />}
          </button>
        ))}
      </div>
    </div>
  )
}

type PlayProps = {
  passage: Passage
  prev: Profile
  profile: Profile
  onFinish: (result: PassageResult) => void
  onAgain: () => void
  onNext?: () => void
  onBack: (unsavedScore: number) => void
}

function Play({ passage, prev, profile, onFinish, onAgain, onNext, onBack }: PlayProps) {
  const { questions } = passage
  const options = useMemo(() => questions.map((q) => shuffle([q.correct, ...q.wrong])), [questions])
  const [picked, setPicked] = useState<Record<number, string>>({})
  const [run, setRun] = useState({ score: 0, streak: 0, best: 0 })
  const [noSound, setNoSound] = useState(() => !canSpeak())
  const end = useRef<HTMLDivElement>(null)
  const repeat = passage.id in (prev.reads ?? {})
  const listen = passage.kind === 'listen'
  const answered = Object.keys(picked).length
  const done = answered === questions.length
  const correct = questions.filter((q, i) => picked[i] === q.correct).length
  const stars = starsFor(correct, questions.length)

  useEffect(() => {
    if (done) end.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [done])

  const answer = (index: number, option: string) => {
    if (index in picked) return
    const ok = option === questions[index].correct
    const streak = ok ? run.streak + 1 : 0
    const next = {
      score: run.score + (ok ? (repeat ? REPEAT_POINTS : pointsFor(run.streak)) : 0),
      streak,
      best: Math.max(run.best, streak),
    }
    if (ok) sfx.correct()
    else sfx.wrong()
    setRun(next)
    setPicked({ ...picked, [index]: option })
    if (answered + 1 < questions.length) return
    const right = correct + (ok ? 1 : 0)
    onFinish({ id: passage.id, score: next.score, correct: right, total: questions.length, bestStreak: next.best })
    if (starsFor(right, questions.length) >= 2) {
      sfx.win()
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } })
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={() => onBack(done ? 0 : run.score)} className="btn-ghost px-3 py-2" title="לרשימת הקטעים">
          <Icon name="close" />
        </button>
        <h1 dir="ltr" className="min-w-0 flex-1 text-center text-xl font-extrabold sm:text-2xl">
          {passage.title}
        </h1>
        <div className="min-w-10 text-center font-bold tabular-nums">
          {answered}/{questions.length}
        </div>
      </div>

      {listen && !noSound && <Player passage={passage} onFail={() => setNoSound(true)} />}
      {listen && noSound && (
        <p role="status" className="rounded-2xl bg-sun-soft p-3 font-bold text-ink">
          אין במכשיר הזה הקראה באנגלית, אז אפשר לקרוא את הטקסט במקום.
        </p>
      )}
      {(!listen || noSound || done) && <Text passage={passage} />}

      <ol className="space-y-3">
        {questions.map((question, index) => {
          const choice = picked[index]
          return (
            <li key={question.q} className="card space-y-3 p-4">
              <h2 dir="ltr" className="text-left text-lg font-bold">
                {index + 1}. {question.q}
              </h2>
              <div dir="ltr" className="grid gap-2 sm:grid-cols-2">
                {options[index].map((option) => {
                  const right = option === question.correct
                  const style = !choice
                    ? 'tile-story'
                    : right
                      ? 'bg-good-soft rounded-xl'
                      : option === choice
                        ? 'bg-bad-soft rounded-xl'
                        : 'bg-tile rounded-xl opacity-60'
                  return (
                    <button
                      key={option}
                      disabled={!!choice}
                      onClick={() => answer(index, option)}
                      className={`min-h-12 px-4 py-2 text-left font-semibold ${style}`}
                    >
                      {choice && right && <Icon name="check" className="mr-2" />} 
                      {choice === option && !right && <Icon name="close" className="mr-2" />} 
                      {option}
                    </button>
                  )
                })}
              </div>
              {choice && (
                <p role="status" className="text-ink">
                  <Icon name="bulb" /> <Rich text={question.e} />
                </p>
              )}
            </li>
          )
        })}
      </ol>

      {done && (
        <div ref={end} className="card animate-pop scroll-mt-4 space-y-4 p-6 text-center">
          <Stars value={stars} className="justify-center text-4xl" />
          <h2 className="text-2xl font-extrabold">
            {correct} מתוך {questions.length} תשובות נכונות
          </h2>
          <p className="text-ink">
            <span dir="ltr">+{run.score.toLocaleString()} XP</span>
            {repeat && ' · בקטע שכבר פתרתם מקבלים פחות נקודות'}
          </p>
          <RoundProgress prev={prev} profile={profile} />
          {onNext && (
            <button onClick={onNext} className="btn-primary w-full text-lg">
              לקטע הבא
            </button>
          )}
          <button onClick={onAgain} className="btn-ghost w-full">
            <Icon name="again" /> שוב אותו קטע
          </button>
          <button onClick={() => onBack(0)} className="min-h-11 w-full cursor-pointer text-sm text-ink-soft hover:text-ink">
            לכל הקטעים
          </button>
        </div>
      )}
    </div>
  )
}

/** The text itself. A tap on a word shows what it means. */
function Text({ passage }: { passage: Passage }) {
  const [asked, setAsked] = useState<{ token: string; words: Word[] } | null>(null)
  const { paused } = useSaver()

  // Any tap elsewhere puts the translation away, so it never covers a button.
  useEffect(() => {
    if (!asked || paused) return
    const away = (e: MouseEvent) => {
      if (!(e.target instanceof Element && e.target.closest('[data-gloss]'))) setAsked(null)
    }
    document.addEventListener('click', away)
    return () => document.removeEventListener('click', away)
  }, [asked, paused])

  return (
    <>
      <div className="card p-4 sm:p-6">
        <p className="mb-3 text-sm text-ink-soft">לחיצה על מילה מראה את התרגום שלה</p>
        <div dir="ltr" className="space-y-3 text-left text-lg leading-relaxed">
          {passage.lines.map((line, i) => {
            const { speaker, text } = passage.kind === 'listen' ? parseLine(line) : { speaker: undefined, text: line }
            return (
              <p key={i}>
                {speaker && <b className="text-ink">{speaker}: </b>}
                {text.split(/([A-Za-zé]+(?:['’][A-Za-z]+)?)/).map((part, j) =>
                  j % 2 ? (
                    <span
                      key={j}
                      data-gloss
                      onClick={() => setAsked({ token: part, words: lookUp(part) })}
                      className="cursor-pointer rounded hover:bg-tile-edge"
                    >
                      {part}
                    </span>
                  ) : (
                    part
                  ),
                )}
              </p>
            )
          })}
        </div>
      </div>
      {asked && (
        <div data-gloss role="status" className="fixed inset-x-4 bottom-4 z-30 mx-auto flex max-w-lg items-center gap-3 rounded-2xl border border-tile-edge bg-white p-3 shadow-lg">
          <div className="min-w-0 flex-1">
            {asked.words.length ? (
              asked.words.map((word) => (
                <div key={`${word.en}\n${word.he}`}>
                  <bdi className="font-extrabold">{word.en}</bdi> · <span className="text-ink">{word.he}</span>
                </div>
              ))
            ) : (
              <>
                <bdi className="font-extrabold">{asked.token}</bdi> · {/^[A-Z]/.test(asked.token) ? 'כנראה שם' : 'לא נמצאה במילון'}
              </>
            )}
          </div>
          <SaveButton words={asked.words} />
          <button onClick={() => setAsked(null)} className="min-h-11 min-w-11 cursor-pointer text-ink-soft hover:text-ink" title="סגירה">
            <Icon name="close" />
          </button>
        </div>
      )}
    </>
  )
}

function Player({ passage, onFail }: { passage: Passage; onFail: () => void }) {
  const lines = useMemo(() => passage.lines.map(parseLine), [passage])
  const [at, setAt] = useState<number | null>(null)
  const [slow, setSlow] = useState(false)
  const stop = useRef<(() => void) | null>(null)

  useEffect(() => () => stop.current?.(), [])

  const normal = passage.grade <= 7 ? 0.8 : passage.grade <= 9 ? 0.9 : 1
  const play = (from: number, slowly = slow) => {
    stop.current?.()
    stop.current = playLines(lines, {
      from,
      rate: normal * (slowly ? 0.75 : 1),
      onLine: setAt,
      onEnd: () => setAt(null),
      onFail: () => {
        setAt(null)
        onFail()
      },
    })
  }
  const halt = () => {
    stop.current?.()
    setAt(null)
  }

  return (
    <div className="card sticky top-2 z-20 space-y-3 bg-white p-4">
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => (at === null ? play(0) : halt())} className="btn-primary flex-1 px-3 whitespace-nowrap">
          <Icon name={at === null ? 'play' : 'stop'} /> {at === null ? 'להשמיע' : 'לעצור'}
        </button>
        <button disabled={at === null} onClick={() => play(Math.max(0, (at ?? 0) - 1))} className="btn-ghost px-3 whitespace-nowrap">
          אחורה
        </button>
        <button
          aria-pressed={slow}
          onClick={() => {
            setSlow(!slow)
            if (at !== null) play(at, !slow)
          }}
          className={`btn px-3 whitespace-nowrap ${slow ? 'border-2 border-ink bg-ink text-white' : 'border-2 border-tile-edge bg-white hover:bg-tile'}`}
        >
          לאט
        </button>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-tile">
        <div className="h-full rounded-full bg-go transition-all" style={{ width: `${at === null ? 0 : ((at + 1) / lines.length) * 100}%` }} />
      </div>
    </div>
  )
}
