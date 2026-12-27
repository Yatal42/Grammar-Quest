import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { BLITZ_SECONDS, pointsFor, starsFor, type Mode, type PlayItem } from '../lib/game'
import type { Scope } from '../data/topics'
import { sfx } from '../lib/sound'
import { useSaver } from '../lib/saveWords'
import { wordsIn } from '../lib/wordLists'
import GradePicker from './GradePicker'
import SaveButton from './SaveButton'
import Avatar from './Avatar'
import Icon from './Icon'
import TopicCreature from './TopicCreature'
import Boss from './Boss'
import Scene from './Scene'

export type Mistake = { item: PlayItem; given: string }

export type GameResult = {
  score: number
  correct: number
  total: number
  bestStreak: number
  stars: number
  mistakes: Mistake[]
}

type Props = {
  mode: Mode
  items: PlayItem[]
  onFinish: (r: GameResult) => void
  /** Gets the points earned so far, so leaving early still counts them. */
  onQuit: (score: number) => void
  avatar?: string
  finishLabel?: string
  /** Boss rounds: the round ends when the lives run out. */
  lives?: number
  grade?: Scope
  /** Restarts the round in another grade; gets the points earned so far. */
  onGrade?: (grade: Scope, score: number) => void
}

const SPEED_WINDOW_MS = 15000
/** After a right answer the round moves on by itself; after a miss the learner reads and taps. */
const AUTO_NEXT_MS = 1700

export default function Game({ mode, items, onFinish, onQuit, avatar, finishLabel, lives: maxLives, grade, onGrade }: Props) {
  const blitz = mode === 'blitz'
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [answered, setAnswered] = useState<{ value: string; ok: boolean; points: number } | null>(null)
  const [mistakes, setMistakes] = useState<Mistake[]>([])
  const [timeLeft, setTimeLeft] = useState(BLITZ_SECONDS)
  const [done, setDone] = useState(false)
  const [showTip, setShowTip] = useState(false)
  const [lives, setLives] = useState(maxLives ?? 0)
  const outOfLives = !!maxLives && lives <= 0
  const startedAt = useRef(Date.now())
  const finished = useRef(false)

  const item = items[idx]
  const { paused } = useSaver()
  const words = useMemo(() => (item ? wordsIn(item) : []), [item])
  const answeredCount = idx + (answered ? 1 : 0)

  useEffect(() => {
    if (!done || finished.current) return
    finished.current = true
    const total = blitz ? answeredCount : items.length
    onFinish({ score, correct, total, bestStreak, stars: starsFor(correct, total), mistakes })
  }, [done, blitz, answeredCount, items.length, score, correct, bestStreak, mistakes, onFinish])

  useEffect(() => {
    if (!blitz || done || paused) return
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id)
          setDone(true)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [blitz, done, paused])

  const next = useCallback(() => {
    if (idx + 1 >= items.length || outOfLives) {
      setDone(true)
      return
    }
    setIdx((i) => i + 1)
    setAnswered(null)
    startedAt.current = Date.now()
  }, [idx, items.length, outOfLives])

  const answer = useCallback(
    (value: string) => {
      // A tap meant for "next" can land just as the round moves on by itself.
      if (answered || done || (idx > 0 && Date.now() - startedAt.current < 300)) return
      const ok = value === item.correct
      let points = 0
      if (ok) {
        const msLeft = blitz ? 0 : Math.max(0, SPEED_WINDOW_MS - (Date.now() - startedAt.current))
        points = pointsFor(streak, msLeft)
        setScore((s) => s + points)
        setCorrect((c) => c + 1)
        setStreak((s) => s + 1)
        setBestStreak((b) => Math.max(b, streak + 1))
        sfx.correct()
      } else {
        setStreak(0)
        if (maxLives) setLives((l) => l - 1)
        setMistakes((m) => [...m, { item, given: value }])
        sfx.wrong()
      }
      setAnswered({ value, ok, points })
    },
    [answered, done, idx, item, blitz, streak, maxLives],
  )

  useEffect(() => {
    if (paused || !answered || (!blitz && !answered.ok)) return
    const id = setTimeout(next, !blitz ? AUTO_NEXT_MS : answered.ok ? 650 : 1400)
    return () => clearTimeout(id)
  }, [blitz, answered, next, paused])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (paused) return
      if (answered && !blitz && e.key === 'Enter') next()
      if (!answered && item.question.t === 'c') {
        const n = Number(e.key)
        if (n >= 1 && n <= item.options.length) answer(item.options[n - 1])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answered, blitz, next, item, answer, paused])

  if (!item) return null

  const progress = blitz ? timeLeft / BLITZ_SECONDS : answeredCount / items.length
  const dock = !!answered && !blitz

  return (
    <div
      className={`mx-auto flex w-full max-w-3xl flex-col gap-3 sm:gap-5 ${dock ? 'h-[calc(100dvh-1.5rem)] -mb-6 sm:h-[calc(100dvh-2.5rem)] sm:-mb-10' : ''}`}
    >
      <div className={`shrink-0 ${maxLives ? 'space-y-3' : 'space-y-5'}`}>
      <div className="flex items-center gap-3">
        <button onClick={() => onQuit(score)} className="btn-ghost min-h-11 min-w-11 px-3" title="יציאה">
          <Icon name="close" />
        </button>
        <div className="relative h-7 flex-1">
          <div className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 overflow-hidden rounded-full bg-white">
            <div
              className={`h-full rounded-full transition-all duration-700 ${blitz && timeLeft <= 10 ? 'bg-bad-line' : 'bg-go'}`}
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          {avatar && (
            <span
              className="pointer-events-none absolute top-1/2 z-10 -translate-y-1/2 text-xl leading-none transition-all duration-700"
              style={{ insetInlineStart: `clamp(0px, calc(${progress * 100}% - 0.7rem), calc(100% - 1.35rem))` }}
            >
              <Avatar id={avatar} />
            </span>
          )}
        </div>
        <div className="min-w-16 text-center font-bold tabular-nums">
          {blitz ? timeLeft : `${Math.min(idx + 1, items.length)}/${items.length}`}
        </div>
        {grade && onGrade && <GradePicker grade={grade} onPick={(g) => onGrade(g, score)} />}
      </div>

      {!!maxLives && (
        <Scene place="class" low className="h-28 rounded-2xl [@media(max-height:740px)]:h-16">
          <div
            className="absolute inset-x-0 bottom-1 flex h-[88%] origin-bottom justify-center transition-transform duration-500"
            style={{ transform: `scale(${1 - 0.6 * (correct / items.length)})` }}
          >
            <Boss key={answered ? `a${idx}` : 'idle'} size={100} className={`h-full w-auto ${answered ? (answered.ok ? 'animate-caught' : 'animate-hop') : ''}`} />
          </div>
        </Scene>
      )}

      <div className="flex items-center justify-between text-lg">
        <div className="font-bold">
          <span className="text-ink">{score.toLocaleString()}</span> נק'
        </div>
        {!!maxLives && (
          <div className="text-xl tracking-wider" title="חיים">
            {Array.from({ length: maxLives }, (_, i) => (
              <Icon key={i} name="heart" className={i < lives ? 'text-bad-line' : 'text-tile-edge'} />
            ))}
          </div>
        )}
        <div className={`font-bold transition ${streak >= 3 ? 'scale-110 text-ink' : 'text-ink-soft'}`}>
          <Icon name="flame" className={streak >= 3 ? 'text-bad-line' : 'text-tile-edge'} /> {streak}
        </div>
      </div>
      </div>

      <div className={`space-y-3 sm:space-y-5 ${dock ? 'min-h-0 flex-1 overflow-y-auto overscroll-contain' : ''}`}>
      <div
        key={idx}
        className={`card relative p-4 sm:p-8 ${answered ? (answered.ok ? 'ring-4 ring-go ring-inset' : 'ring-4 ring-bad-line ring-inset') : 'animate-pop'}`}
      >
        <div className="mb-4 flex items-center gap-2 text-sm text-ink-soft">
          <TopicCreature topic={item.topic} size={32} />
          <span className="leading-tight">
            <bdi className="block font-bold text-ink">{item.topic.title}</bdi>
            {item.question.t === 'c' ? 'השלימו את המשפט' : 'סדרו את המילים למשפט נכון'}
          </span>
          {!blitz && (
            <button
              onClick={() => setShowTip((v) => !v)}
              className="mr-auto flex min-h-11 items-center rounded-full bg-tile px-3 text-ink hover:bg-tile-edge"
            >
              <Icon name="bulb" /> טיפ
            </button>
          )}
        </div>
        {showTip && !blitz && !answered && (
          <div className="animate-pop mb-5 rounded-2xl bg-sun-soft p-4 text-ink">{item.topic.tip}</div>
        )}

        {answered?.ok && (
          <div className="animate-pop absolute top-4 left-4 rounded-full bg-go px-3 py-1 font-extrabold text-ink">
            +{answered.points}
          </div>
        )}

        {item.question.t === 'c' ? (
          <ChoiceView item={item} answered={answered} onAnswer={answer} />
        ) : (
          <OrderView item={item} answered={answered} onAnswer={answer} auto={blitz} />
        )}
        <SaveButton words={words} className="mt-4" />
      </div>

      {dock && (
        <div className="animate-pop card p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <TopicCreature topic={item.topic} size={48} className={answered.ok ? 'animate-caught' : ''} />
            <div>
              <div className={`text-lg font-bold ${answered.ok ? 'text-good' : 'text-bad'}`}>
                {answered.ok ? pickPraise() : 'לא נורא, ככה לומדים!'}
              </div>
              {!answered.ok && (
                <div className="mt-1 text-ink">
                  הבחירה שלך:{' '}
                  <span dir="ltr" className="font-bold text-bad">
                    {answered.value}
                  </span>
                  <br />
                  התשובה הנכונה:{' '}
                  <span dir="ltr" className="font-bold text-good">
                    {item.correct}
                  </span>
                </div>
              )}
              <div className="mt-1 text-ink">{item.question.e}</div>
            </div>
          </div>
        </div>
      )}
      </div>

      {dock && (
        <div className="-mx-4 shrink-0 border-t border-tile-edge bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button autoFocus onClick={next} className="btn-primary min-h-12 w-full text-lg">
            {outOfLives ? 'נגמרו החיים. לתוצאות' : idx + 1 >= items.length ? (finishLabel ?? 'לתוצאות') : 'הבא'}
          </button>
        </div>
      )}
    </div>
  )
}

const PRAISES = ['מעולה!', 'אלופים!', 'בול!', 'וואו, יפה!', 'Perfect!', 'Awesome!', 'כל הכבוד!']
function pickPraise() {
  return PRAISES[Math.floor(Math.random() * PRAISES.length)]
}

const QUESTION_STARTERS = ['Do', 'Does', 'Did', 'Is', 'Are', 'Was', 'Were', 'Have', 'Has', 'Can', 'Will', 'Where', 'What', 'When', 'Why', 'How', 'Who']
function punctuation(sentence: string) {
  return QUESTION_STARTERS.includes(sentence.split(' ')[0]) ? '?' : '.'
}

type ViewProps = {
  item: PlayItem
  answered: { value: string; ok: boolean } | null
  onAnswer: (v: string) => void
}

function Sentence({ text, fill }: { text: string; fill?: string }) {
  const parts = text.split('___')
  const fills = fill?.split(' / ') ?? []
  return (
    <p dir="ltr" className="text-left text-2xl leading-relaxed font-medium sm:text-3xl">
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 &&
            (fill ? (
              <span className="mx-1 rounded-lg bg-good-soft px-2 font-bold text-good">{fills[i] ?? fill}</span>
            ) : (
              <span className="mx-1 inline-block w-20 border-b-4 border-sun-edge align-baseline" />
            ))}
        </span>
      ))}
    </p>
  )
}

function ChoiceView({ item, answered, onAnswer }: ViewProps) {
  if (item.question.t !== 'c') return null
  return (
    <div className="space-y-6">
      <Sentence text={item.question.q} fill={answered ? item.correct : undefined} />
      <div className={`grid gap-3 [@media(max-height:740px)]:gap-2 ${answered ? 'grid-cols-2' : 'sm:grid-cols-2'}`} dir="ltr">
        {item.options.map((o, i) => {
          const isCorrect = o === item.correct
          const isPicked = answered?.value === o
          const style = !answered
            ? 'tile-story'
            : isCorrect
              ? 'bg-good-soft border-2 border-go rounded-xl'
              : isPicked
                ? 'bg-bad-soft border-2 border-bad-line rounded-xl'
                : 'bg-tile border-2 border-tile-edge rounded-xl opacity-60'
          return (
            <button
              key={o}
              disabled={!!answered}
              onClick={() => onAnswer(o)}
              className={`flex min-h-11 items-center gap-3 px-4 text-left font-semibold ${answered ? 'py-2 text-base' : 'py-4 text-xl [@media(max-height:740px)]:py-2'} ${style}`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-sm">
                {i + 1}
              </span>
              {o}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function OrderView({ item, answered, onAnswer, auto }: ViewProps & { auto: boolean }) {
  const [picked, setPicked] = useState<number[]>([])
  const remaining = item.options.map((_, i) => i).filter((i) => !picked.includes(i))
  const built = picked.map((i) => item.options[i]).join(' ')
  const complete = picked.length === item.options.length

  useEffect(() => {
    if (auto && complete && !answered) onAnswer(built)
  }, [auto, complete, answered, built, onAnswer])

  const add = (i: number) => {
    if (answered) return
    sfx.click()
    setPicked((p) => [...p, i])
  }
  const remove = (i: number) => {
    if (answered) return
    setPicked((p) => p.filter((x) => x !== i))
  }

  return (
    <div className="space-y-5" dir="ltr">
      <div
        className={`flex min-h-20 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-3 ${answered ? (answered.ok ? 'border-go bg-good-soft' : 'border-bad-line bg-bad-soft') : 'border-tile-edge bg-tile'}`}
      >
        {picked.length === 0 && <span className="text-ink-soft">Tap the words in the right order…</span>}
        {picked.map((i) => (
          <button
            key={i}
            onClick={() => remove(i)}
            className="animate-pop min-h-11 min-w-11 cursor-pointer rounded-xl bg-ink px-3 py-2 text-lg font-bold text-white"
          >
            {item.options[i]}
          </button>
        ))}
        {complete && <span className="text-2xl font-bold">{punctuation(item.correct)}</span>}
      </div>

      {!answered && (
        <div className="flex min-h-14 flex-wrap gap-2">
          {remaining.map((i) => (
            <button
              key={i}
              onClick={() => add(i)}
              className="tile-story min-h-11 min-w-11 px-3 py-2 text-lg"
            >
              {item.options[i]}
            </button>
          ))}
        </div>
      )}

      {answered && !answered.ok && (
        <p className="text-lg">
          <Icon name="check" className="text-good" />{' '}
          <span className="font-bold text-good">
            {item.correct}
            {punctuation(item.correct)}
          </span>
        </p>
      )}

      {!answered && !auto && (
        <div className="flex gap-3">
          <button onClick={() => setPicked([])} disabled={!picked.length} className="btn-ghost">
            <Icon name="again" /> Reset
          </button>
          <button onClick={() => onAnswer(built)} disabled={!complete} className="btn-primary flex-1 text-lg">
            בדיקה
          </button>
        </div>
      )}
    </div>
  )
}
