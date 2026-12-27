import Icon from './Icon'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import confetti from 'canvas-confetti'
import type { Topic } from '../data/topics'
import { LINES, mysteryOf } from '../data/mysteries'
import { KIND_LABEL, caseResult, comeBack, fill, type CaseResult, type Hunt } from '../lib/case'
import { pointsFor } from '../lib/game'
import type { Profile } from '../lib/storage'
import { sfx } from '../lib/sound'
import Creature, { HUES, TINTS } from './Creature'
import Scene from './Scene'
import Stars from './Stars'

type Props = {
  topic: Topic
  hunts: Hunt[]
  profile: Profile
  onFinish: (result: CaseResult) => void
  onQuit: (score: number) => void
  onSound: () => void
  onRule: () => void
  onAlbum: () => void
  onNext: () => void
  onAgain: () => void
  onHome: () => void
}

type Phase = 'intro' | 'ask' | 'won' | 'lost' | 'fork' | 'end'

const WON_MS = 1900
const FORK_AFTER = [2, 5]
const BACK_POINTS = 50

/** A topic as a mystery: seven of its mistakes hide, and right answers catch them. */
export default function Case({ topic, hunts, profile, onFinish, onQuit, onSound, onRule, onAlbum, onNext, onAgain, onHome }: Props) {
  const mystery = mysteryOf(topic)
  const total = hunts.length
  const [queue, setQueue] = useState(hunts)
  const [at, setAt] = useState(0)
  const [phase, setPhase] = useState<Phase>('intro')
  const [caught, setCaught] = useState(0)
  const [missed, setMissed] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [best, setBest] = useState(0)
  const [built, setBuilt] = useState<number[]>([])
  const [nudge, setNudge] = useState('')
  const [slips, setSlips] = useState(0)
  const [result, setResult] = useState<CaseResult | null>(null)
  const page = useRef<HTMLDivElement>(null)

  const hunt = queue[at]
  const said = LINES[hunt.body]
  const right = fill(hunt.parts, hunt.right)
  const goal = hunt.kind === 'order' ? right.split(' ') : [...hunt.right.join('')]

  const advance = () => {
    const next = at + 1
    if (next >= queue.length) {
      const done = caseResult(score, caught, missed, best)
      setResult(done)
      setPhase('end')
      sfx.win()
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.35 }, colors: HUES })
      onFinish(done)
      return
    }
    setAt(next)
    setBuilt([])
    setNudge('')
    setSlips(0)
    const choice = queue[next + 1]
    const forks = phase === 'won' && FORK_AFTER.includes(next) && choice && !choice.again && !queue[next].again && choice.kind !== queue[next].kind
    setPhase(forks ? 'fork' : 'ask')
  }

  useEffect(() => {
    page.current?.scrollTo({ top: 0 })
    if (phase !== 'won') return
    const id = setTimeout(advance, WON_MS)
    return () => clearTimeout(id)
  }, [phase, at])

  useEffect(() => {
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = before
    }
  }, [])

  const settle = (ok: boolean) => {
    if (phase !== 'ask') return
    if (ok) {
      sfx.correct()
      setCaught(caught + 1)
      setScore(score + (hunt.again ? BACK_POINTS : pointsFor(streak)))
      setStreak(streak + 1)
      setBest(Math.max(best, streak + 1))
      setPhase('won')
      return
    }
    sfx.wrong()
    if (!hunt.again) setMissed(missed + 1)
    setStreak(0)
    setQueue([...queue, comeBack(hunt, profile, queue.map((item) => item.source.sig))])
    setPhase('lost')
  }

  const tap = (index: number) => {
    if (phase !== 'ask' || built.includes(index)) return
    if (hunt.intruder && hunt.tiles[index] === hunt.intruder) return settle(false)
    sfx.click()
    const next = [...built, index]
    setBuilt(next)
    setNudge('')
    if (next.length < goal.length) return
    const glue = hunt.kind === 'order' ? ' ' : ''
    const made = next.map((i) => hunt.tiles[i]).join(glue)
    if (made === goal.join(glue)) return settle(true)
    setSlips(slips + 1)
    if (hunt.kind === 'letters') {
      setBuilt([])
      setNudge(`כמעט! ${made} זו לא המילה.`)
    } else {
      setNudge('כל המילים כאן, רק הסדר עוד לא.')
    }
  }

  const swap = () => {
    const next = [...queue]
    ;[next[at], next[at + 1]] = [next[at + 1], next[at]]
    setQueue(next)
  }

  const soFar = built.map((i) => hunt.tiles[i])
  const onTrack = soFar.every((tile, i) => tile === goal[i])
  const hint = slips >= 2 && onTrack ? hunt.tiles.findIndex((tile, i) => !built.includes(i) && tile === goal[soFar.length]) : -1

  const speech = phase === 'won' ? said.got : phase === 'lost' ? said.bye : said.hi[at % said.hi.length]
  const showsCreature = phase === 'ask' || phase === 'won' || phase === 'lost'

  return (
    <div ref={page} className="fixed inset-0 z-30 flex flex-col overflow-y-auto overscroll-contain bg-white text-ink">
      <Scene place={mystery.place} festive className={`shrink-0 ${phase === 'end' ? 'h-[clamp(190px,32dvh,340px)]' : 'h-[clamp(200px,calc(50dvh-70px),420px)]'}`}>
        <header className="relative z-10 mx-auto flex max-w-2xl items-center justify-between px-3 pt-[max(0.5rem,env(safe-area-inset-top))]">
          <button onClick={() => (phase === 'end' ? onHome() : onQuit(score))} aria-label="יציאה" className="flex h-11 w-11 cursor-pointer items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
              <path d="M4 4l16 16M20 4L4 20" />
            </svg>
          </button>
          <div className="rounded-full bg-white px-4 py-1 font-bold">{phase === 'intro' ? topic.he : `נתפסו ${caught} מתוך ${total}`}</div>
          <button onClick={onSound} aria-label="צלילים" aria-pressed={profile.sound} className="flex h-11 w-11 cursor-pointer items-center justify-center">
            <svg width="26" height="24" viewBox="0 0 26 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              <path d="M2 9h5l6-6v18l-6-6H2z" fill="currentColor" />
              <path d={profile.sound ? 'M17 8c3 2 3 6 0 8M20 4c6 4 6 12 0 16' : 'M17 9l6 6M23 9l-6 6'} />
            </svg>
          </button>
        </header>

        {showsCreature && (
          <div className="absolute inset-x-0 bottom-3 z-10 mx-auto flex max-w-md items-end justify-start gap-3 px-6">
            <div key={`${hunt.key}:${phase}`} className={phase === 'won' ? 'animate-caught' : phase === 'lost' ? 'animate-flee' : 'animate-peek'}>
              <Creature body={hunt.body} color={hunt.color} size={132} />
            </div>
            <p className="mb-16 min-w-0 flex-1 rounded-xl bg-white px-4 py-2 leading-snug font-bold">{speech}</p>
          </div>
        )}
        {phase === 'intro' && (
          <div className="animate-peek absolute inset-x-0 bottom-3 z-10 flex justify-center">
            <Creature body={mystery.body} color={mystery.color} size={150} />
          </div>
        )}
        {phase === 'end' && (
          <div className="absolute inset-x-0 bottom-3 z-10 flex items-end justify-center">
            {hunts.slice(1, 3).map((h) => (
              <Creature key={h.key} body={h.body} color={h.color} size={54} />
            ))}
            <Creature body={mystery.body} color={mystery.color} size={140} className="animate-caught" />
            {hunts.slice(3, 5).map((h) => (
              <Creature key={h.key} body={h.body} color={h.color} size={54} />
            ))}
          </div>
        )}
      </Scene>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        {phase === 'intro' && (
          <>
            <h1 className="font-story text-3xl leading-tight">{mystery.title}</h1>
            <p className="text-lg leading-relaxed">{mystery.intro}</p>
            <p className="leading-relaxed text-ink-soft">
              {total} טעויות של <bdi className="font-bold text-ink">{topic.title}</bdi> מסתתרות כאן.
            </p>
            <div className="mt-auto space-y-1">
              <button onClick={() => setPhase('ask')} className="btn-story">
                לצאת לחפש
              </button>
              <button onClick={onRule} className="min-h-11 w-full cursor-pointer font-bold text-ink-soft underline underline-offset-4">
                קודם לקרוא את הכלל
              </button>
            </div>
          </>
        )}

        {phase === 'ask' && (
          <>
            {(hunt.kind === 'pick' || hunt.kind === 'letters') && (
              <Sentence parts={hunt.parts}>
                {(i) =>
                  hunt.kind === 'pick' ? (
                    <Mark color={HUES[hunt.color]}>{hunt.open ? '\u2003?\u2003' : hunt.wrong[i]}</Mark>
                  ) : (
                    <Mark color={TINTS[hunt.color]}>{goal.map((_, k) => soFar[k] ?? '_').join(' ')}</Mark>
                  )
                }
              </Sentence>
            )}
            {hunt.kind === 'order' && (
              <div dir="ltr" aria-live="polite" className="min-h-20 rounded-xl border-[3px] border-dashed border-tile-edge px-3 py-2 text-2xl leading-snug font-bold">
                {soFar.join(' ')}
              </div>
            )}
            <div className="flex min-h-11 items-center justify-between gap-3 leading-snug text-ink-soft">
              <p role="status">
                {nudge || <Ask hunt={hunt} />}
              </p>
              {built.length > 0 && (
                <button
                  onClick={() => {
                    setBuilt(built.slice(0, -1))
                    setNudge('')
                  }}
                  className="min-h-11 shrink-0 cursor-pointer rounded-xl border-2 border-tile-edge px-3 font-bold text-ink"
                >
                  למחוק
                </button>
              )}
            </div>
            {hunt.kind === 'pick' && (
              <div dir="ltr" className={`grid gap-3 ${hunt.options.length === 4 ? 'grid-cols-2' : hunt.options.some((o) => o.length > 9) ? 'grid-cols-1' : 'grid-cols-3'}`}>
                {hunt.options.map((option) => (
                  <button key={option} onClick={() => settle(option === hunt.right.join(' / '))} className="tile-story min-h-14 px-2 py-2 text-lg leading-tight break-words">
                    {option}
                  </button>
                ))}
              </div>
            )}
            {(hunt.kind === 'letters' || hunt.kind === 'order') && (
              <div dir="ltr" className="flex flex-wrap justify-center gap-2.5">
                {hunt.tiles.map((tile, i) => (
                  <button
                    key={i}
                    disabled={built.includes(i)}
                    onClick={() => tap(i)}
                    className={`tile-story disabled:opacity-25 ${hunt.kind === 'letters' ? 'min-h-16 min-w-14 px-3 text-2xl' : 'min-h-13 px-4 text-lg'} ${i === hint ? 'outline-3 outline-sun-edge' : ''}`}
                  >
                    {tile}
                  </button>
                ))}
              </div>
            )}
            {hunt.kind === 'spot' && (
              <div dir="ltr" className="flex flex-col gap-3">
                {hunt.lines.map((line) => (
                  <button key={line.text} onClick={() => settle(line.bad)} className="tile-story min-h-16 px-4 py-2 text-left text-lg leading-snug">
                    {line.text}
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {(phase === 'won' || phase === 'lost') && (
          <>
            <Sentence parts={hunt.parts}>{(i) => <Mark color="#BDF0D3">{hunt.right[i]}</Mark>}</Sentence>
            {phase === 'lost' && !hunt.open && (
              <p dir="ltr" className="text-left text-lg text-ink-soft">
                <s>{hunt.wrong.join(' / ')}</s>
              </p>
            )}
            <p role="status" className="text-lg leading-relaxed">
              {phase === 'lost' && <strong className="block">ברחה, אבל היא עוד תחזור.</strong>}
              {hunt.why}
            </p>
            <button onClick={advance} className="btn-story mt-auto">
              להמשיך
            </button>
          </>
        )}

        {phase === 'fork' && (
          <>
            <h2 className="font-story text-2xl">שני עקבות. אחרי מי קודם?</h2>
            <div className="grid grid-cols-2 gap-3">
              {[at, at + 1].map((index) => {
                const option = queue[index]
                return (
                  <button
                    key={option.key}
                    onClick={() => {
                      sfx.click()
                      if (index !== at) swap()
                      setPhase('ask')
                    }}
                    className="flex cursor-pointer flex-col items-center gap-3 rounded-2xl px-3 py-5 font-bold active:translate-y-0.5"
                    style={{ background: TINTS[option.color] }}
                  >
                    <Creature body={option.body} color={option.color} size={96} />
                    <span className="leading-snug">{KIND_LABEL[option.kind]}</span>
                  </button>
                )
              })}
            </div>
          </>
        )}

        {phase === 'end' && result && (
          <>
            <h1 className="font-story text-3xl leading-tight">התעלומה נפתרה</h1>
            <div className="flex items-center gap-3 font-bold">
              <Stars value={result.stars} className="text-2xl" />
              <bdi className="whitespace-nowrap tabular-nums">+{result.score} XP</bdi>
              <span className="text-ink-soft">
                {result.firstTry}/{result.caught} בניסיון ראשון
              </span>
            </div>
            <section className="rounded-2xl p-4" style={{ background: TINTS[mystery.color] }}>
              <h2 className="font-bold">
                <bdi>
                  <s>{mystery.wrong}</s>
                </bdi>{' '}
                <Icon name="back" className="-scale-x-100" /> <bdi>{mystery.right}</bdi>
              </h2>
              <p className="mt-1 leading-relaxed">{topic.tip}</p>
            </section>
            <div className="mt-auto space-y-2">
              <button onClick={onNext} className="btn-story">
                לתעלומה הבאה
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={onAlbum} className="min-h-12 cursor-pointer rounded-xl border-2 border-tile-edge font-bold">
                  לאלבום
                </button>
                <button onClick={onAgain} className="min-h-12 cursor-pointer rounded-xl border-2 border-tile-edge font-bold">
                  עוד פעם
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

function Ask({ hunt }: { hunt: Hunt }) {
  if (hunt.kind === 'pick') return <>{hunt.again ? 'היא חזרה! ' : ''}{hunt.open ? 'מה מתאים כאן?' : 'מה צריך להיות במקום הטעות המסומנת?'}</>
  if (hunt.kind === 'spot') return <>טעות אחת מתחבאת כאן. באיזה משפט?</>
  if (hunt.kind === 'letters' && hunt.open) return <>מילה אחת ברחה מהמשפט. מרכיבים אותה מהאותיות.</>
  if (hunt.kind === 'letters')
    return (
      <>
        במקום <bdi className="font-bold text-ink">{hunt.wrong[0]}</bdi> צריכה להיות מילה אחרת. מרכיבים אותה.
      </>
    )
  return <>{hunt.intruder ? 'מסדרים משפט. מילה אחת מיותרת, ואותה משאירים בחוץ.' : 'המילים התפזרו. מסדרים אותן למשפט.'}</>
}

function Sentence({ parts, children }: { parts: string[]; children: (gap: number) => ReactNode }) {
  return (
    <p dir="ltr" className="text-left text-[1.6rem] leading-[1.45] font-bold">
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && children(i)}
        </span>
      ))}
    </p>
  )
}

function Mark({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span className="rounded-md box-decoration-clone px-2 py-0.5 font-extrabold" style={{ background: color }}>
      {children}
    </span>
  )
}
