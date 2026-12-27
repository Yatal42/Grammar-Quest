import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import confetti from 'canvas-confetti'
import { kicksFor, pointsFor, retryLater, type PlayItem } from '../lib/game'
import {
  CORNERS,
  DIVE_KEYS,
  DIVE_MS,
  FIRE_EVERY,
  GOAL,
  KEEPER_REST,
  ME_COLOR,
  SHOT_BONUS,
  SPOT,
  WIN_BONUS,
  clamp01,
  clampShot,
  clockFor,
  difficulty,
  goalsNeeded,
  keeperDive,
  keeperPose,
  keeperWalk,
  lerp,
  segDist,
  type Pt,
} from '../lib/penalty'
import { findTopic } from '../data/topics'
import { sfx } from '../lib/sound'
import type { Profile } from '../lib/storage'
import type { Scope } from '../data/topics'
import RoundProgress from './RoundProgress'
import SaveButton from './SaveButton'
import { useSaver } from '../lib/saveWords'
import { wordsIn } from '../lib/wordLists'
import GradePicker, { GradeAgain } from './GradePicker'
import Icon from './Icon'
import TopicCreature from './TopicCreature'
import Creature from './Creature'
import { BODIES, lookOf } from '../data/mysteries'

export type PenaltyResult = {
  score: number
  correct: number
  answered: number
  bestStreak: number
  goals: number
  /** Enough goals to move up a league. */
  won: boolean
  answers: { topicId: string; ok: boolean }[]
}

type Props = {
  items: PlayItem[]
  size: number
  relaxed?: boolean
  avatar: string
  league: number
  onFinish: (result: PenaltyResult) => void
  onAgain: () => void
  onNext: () => void
  onHome: () => void
  onQuit: (score: number) => void
  /** Starts a new match in another grade; gets the points not yet saved. */
  onGrade: (grade: Scope, score: number) => void
  prev: Profile
  profile: Profile
}

type Phase = 'ask' | 'aim' | 'flight' | 'result' | 'done'
type Shot = {
  target: Pt
  start: number
  runup: number
  flight: number
  hand: Pt | null
  handAt: number
  reach: number
  /** Where the keeper stood on the line when the ball was kicked. */
  from: number
  kicked: boolean
  outcome: 'goal' | 'save' | null
}

function buzz(pattern: number | number[]) {
  navigator.vibrate?.(pattern)
}

const KICKER_REST: Pt = { x: 168, y: 240 }
const KICKER_HIT: Pt = { x: 188, y: 236 }

function handAt(shot: Shot | null, t: number): Pt {
  if (!shot) return KEEPER_REST
  const rest = { x: shot.from, y: KEEPER_REST.y }
  if (!shot.hand || t < shot.handAt) return rest
  const k = clamp01((t - shot.handAt) / DIVE_MS)
  const e = 1 - (1 - k) * (1 - k)
  return { x: lerp(rest.x, shot.hand.x, e), y: lerp(rest.y, shot.hand.y, e) }
}

function ballAt(shot: Shot | null, t: number) {
  const rest = { x: SPOT.x, y: SPOT.y, r: 9, sx: SPOT.x, sy: SPOT.y + 8, spin: 0, ripple: 0 }
  if (!shot) return rest
  const kickAt = shot.start + shot.runup
  if (t < kickAt) return rest
  const p = clamp01((t - kickAt) / shot.flight)
  const e = 1 - (1 - p) * (1 - p)
  const x = lerp(SPOT.x, shot.target.x, e)
  const y = lerp(SPOT.y, shot.target.y, e) - 70 * e * (1 - e)
  const flying = { x, y, r: lerp(9, 5, e), sx: x, sy: lerp(SPOT.y + 8, GOAL.bottom + 1, e), spin: p * 720, ripple: 0 }
  if (p < 1 || !shot.outcome) return flying
  const q = clamp01((t - kickAt - shot.flight) / 520)
  if (shot.outcome === 'goal') {
    return { ...flying, y: shot.target.y + 5 * q, r: 5 - q, sy: GOAL.bottom - 8 * q, ripple: q }
  }
  const dir = shot.target.x >= 200 ? 1 : -1
  const bx = shot.target.x + dir * 95 * q
  const by = shot.target.y - 30 * q + 110 * q * q
  return { x: bx, y: by, r: 5 + 3 * q, sx: bx, sy: lerp(GOAL.bottom + 1, GOAL.bottom + 60, q), spin: 720 + q * 540, ripple: 0 }
}

export default function Penalty({ items: dealt, size, relaxed, avatar, league: startLeague, onFinish, onAgain, onNext, onHome, onQuit, onGrade, prev, profile }: Props) {
  const [league] = useState(startLeague)
  const [items, setItems] = useState(dealt)
  const total = kicksFor(dealt, size)
  const [answers, setAnswers] = useState<PenaltyResult['answers']>([])
  const [idx, setIdx] = useState(0)
  const [phase, setPhase] = useState<Phase>('ask')
  const [picked, setPicked] = useState<string | null>(null)
  const [kicks, setKicks] = useState<boolean[]>([])
  const [score, setScore] = useState(0)
  const [gained, setGained] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [now, setNow] = useState(() => performance.now())
  const [askAt, setAskAt] = useState(() => performance.now())
  const [focus, setFocus] = useState(1)
  const shot = useRef<Shot | null>(null)
  const aimAt = useRef(0)
  const reported = useRef(false)
  const pausedRef = useRef(false)

  const shiftClocks = (away: number) => {
    setAskAt((at) => at + away)
    aimAt.current += away
    const s = shot.current
    if (s && !s.outcome) {
      s.start += away
      if (s.hand) s.handAt += away
    }
  }

  const item = items[idx]
  const { paused } = useSaver()
  pausedRef.current = paused
  const words = useMemo(() => (item ? wordsIn(item) : []), [item])
  const d = difficulty(league, (idx / total) * 10)
  const clock = relaxed ? Infinity : clockFor(d)
  const ok = !!item && picked === item.correct
  const goals = kicks.filter(Boolean).length
  const need = goalsNeeded(total)
  const won = goals >= need
  // Every third right answer in a row charges a fire shot.
  const fire = ok && streak > 0 && streak % FIRE_EVERY === 0
  const charge = fire ? FIRE_EVERY : streak % FIRE_EVERY
  const walkSpeed = (1.3 + d * 1.5) * focus

  // Declared before the frame loop, so the clocks are moved before the next frame reads them.
  useEffect(() => {
    if (!paused) return
    const from = performance.now()
    return () => shiftClocks(performance.now() - from)
  }, [paused])

  useEffect(() => {
    if (phase === 'done' || paused) return
    let id = 0
    const frame = (t: number) => {
      setNow(t)
      id = requestAnimationFrame(frame)
    }
    id = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(id)
  }, [phase, paused])

  // Pause the clocks while the phone is on another app.
  useEffect(() => {
    let hiddenAt = document.hidden ? performance.now() : 0
    const onVisibility = () => {
      if (document.hidden) {
        hiddenAt = performance.now()
        return
      }
      if (!hiddenAt) return
      const away = performance.now() - hiddenAt
      hiddenAt = 0
      // With the word sheet open the clocks already stand still.
      if (!pausedRef.current) shiftClocks(away)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const startAim = useCallback((t: number) => {
    aimAt.current = t
    sfx.whistle()
    setPhase('aim')
  }, [])

  const answer = useCallback(
    (value: string) => {
      if (!item || picked !== null || phase !== 'ask') return
      const t = performance.now()
      // A tap meant for "next" can land just as the match moves on by itself.
      if (idx > 0 && t - askAt < 300) return
      const secs = (t - askAt) / 1000
      setPicked(value)
      setAnswers((all) => [...all, { topicId: item.topic.id, ok: value === item.correct }])
      if (value === item.correct) {
        const f = relaxed || secs < 9 ? 0.55 : secs < 18 ? 0.8 : 1
        const points = pointsFor(streak) + (secs < 9 ? 50 : 0)
        sfx.correct()
        setFocus(f)
        setScore((s) => s + points)
        setGained(points)
        setCorrect((c) => c + 1)
        setStreak((s) => s + 1)
        setBestStreak((b) => Math.max(b, streak + 1))
      } else {
        sfx.wrong()
        setStreak(0)
        setGained(0)
        setItems((all) => retryLater(all, idx, total - 1, profile.grade))
      }
      startAim(t)
    },
    [item, idx, total, picked, phase, askAt, streak, startAim, relaxed, profile.grade],
  )

  const shoot = useCallback(
    (p: Pt) => {
      if (phase !== 'aim') return
      const t = performance.now()
      const target = clampShot(p)
      const from = keeperWalk((t - aimAt.current) / 1000, walkSpeed)
      shot.current = {
        target,
        start: t,
        runup: 260,
        flight: 560,
        hand: keeperDive(from, target, d, { fire, ready: !ok }),
        handAt: t + 260,
        reach: 13,
        from,
        kicked: false,
        outcome: null,
      }
      setPhase('flight')
    },
    [phase, walkSpeed, d, fire, ok],
  )

  useEffect(() => {
    if (phase === 'ask' && picked === null && item && (now - askAt) / 1000 >= clock) answer('')
  }, [phase, picked, item, now, askAt, clock, answer])

  useEffect(() => {
    const s = shot.current
    if (phase !== 'flight' || !s) return
    const kickAt = s.start + s.runup
    if (!s.kicked && now >= kickAt) {
      s.kicked = true
      sfx.kick()
      buzz(25)
    }
    if (s.outcome || now < kickAt + s.flight) return
    const pose = keeperPose(handAt(s, kickAt + s.flight), s.from)
    const blocked = segDist(s.target, pose.feet, pose.top) < s.reach
    s.outcome = blocked ? 'save' : 'goal'
    setKicks((current) => [...current, !blocked])
    if (!blocked) {
      setScore((v) => v + SHOT_BONUS)
      setGained((v) => v + SHOT_BONUS)
      sfx.cheer()
      buzz([40, 40, 90])
      confetti({
        particleCount: fire ? 130 : 60,
        spread: fire ? 100 : 70,
        origin: { y: 0.25 },
        scalar: 0.8,
        ...(fire && { colors: ['#f97316', '#fbbf24', '#ef4444'] }),
      })
    } else {
      sfx.groan()
    }
    setPhase('result')
  }, [phase, now, fire])

  const next = useCallback(() => {
    if (phase !== 'result') return
    const played = idx + 1
    if (played >= total) {
      setPhase('done')
      return
    }
    shot.current = null
    setIdx(played)
    setPicked(null)
    setGained(0)
    setFocus(1)
    setAskAt(performance.now())
    setPhase('ask')
  }, [phase, idx, total])

  useEffect(() => {
    if (phase !== 'result' || !ok || paused) return
    const id = setTimeout(next, 1900)
    return () => clearTimeout(id)
  }, [phase, ok, next, paused])

  useEffect(() => {
    if (phase !== 'done' || reported.current) return
    reported.current = true
    onFinish({
      score: score + (won ? WIN_BONUS : 0),
      correct,
      answered: kicks.length,
      bestStreak,
      goals,
      won,
      answers,
    })
    if (won) {
      sfx.win()
      confetti({ particleCount: 160, spread: 100, origin: { y: 0.6 } })
    }
  }, [phase, onFinish, score, won, correct, kicks.length, bestStreak, goals, answers])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (paused) return
      if (phase === 'ask' && item) {
        const n = Number(e.key)
        if (n >= 1 && n <= item.options.length) answer(item.options[n - 1])
      } else if (phase === 'aim' && e.key in DIVE_KEYS) {
        e.preventDefault()
        shoot(DIVE_KEYS[e.key])
      } else if (phase === 'result' && e.key === 'Enter') {
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, item, answer, shoot, next, paused])

  const onScene = (e: ReactPointerEvent<SVGSVGElement>) => {
    const svg = e.currentTarget
    const m = svg.getScreenCTM()
    if (!m) return
    const pt = svg.createSVGPoint()
    pt.x = e.clientX
    pt.y = e.clientY
    const p = pt.matrixTransform(m.inverse())
    // A tap on the grass is not a shot; the goal itself is the target.
    if (p.y < 165) shoot({ x: p.x, y: p.y })
  }

  if (phase === 'done') {
    return (
      <div className="animate-pop mx-auto max-w-xl">
        <div className="card space-y-5 p-6 text-center sm:p-8">
          <div className={`text-6xl ${won ? 'animate-bounce' : ''}`}>{avatar}</div>
          <h1 className="text-3xl font-extrabold">
            {goals} שערים מתוך {kicks.length}
          </h1>
          {won ? (
            <p className="rounded-2xl bg-sun-soft p-3 text-lg font-bold text-ink">כל הכבוד! עלית לליגה {league + 1}</p>
          ) : (
            <p className="text-ink-soft">
              עם {need} שערים עולים לליגה {league + 1}
            </p>
          )}
          <div className="text-5xl font-extrabold text-ink" dir="ltr">
            +{(score + (won ? WIN_BONUS : 0)).toLocaleString()} XP
          </div>
          <p className="text-ink">
            {correct} תשובות נכונות מתוך {kicks.length}
          </p>
          <TopicReport answers={answers} />
          <RoundProgress prev={prev} profile={profile} />
          <button onClick={onAgain} autoFocus className="btn-primary w-full py-5 text-2xl">
            <Icon name="again" /> עוד משחק
          </button>
          <GradeAgain grade={profile.grade} onPick={(g) => onGrade(g, 0)} />
          <div className="grid grid-cols-2 gap-3">
            <button onClick={onNext} className="btn-ghost !px-2">
              לנושא הבא
            </button>
            <button onClick={onHome} className="btn-ghost !px-2">
              נושא אחר
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!item || item.question.t !== 'c') return null

  const look = lookOf(item.topic)
  const s = shot.current
  const kickAt = s ? s.start + s.runup : Infinity
  const ball = ballAt(s, now)
  const walking = phase === 'aim' ? keeperWalk((now - aimAt.current) / 1000, walkSpeed) : 200
  const pose = s ? keeperPose(handAt(s, now), s.from) : keeperPose({ x: walking, y: KEEPER_REST.y }, walking)
  const runK = s ? clamp01((now - s.start) / s.runup) : 0
  const kicker = { x: lerp(KICKER_REST.x, KICKER_HIT.x, runK), y: lerp(KICKER_REST.y, KICKER_HIT.y, runK) }
  const swing = now >= kickAt ? -70 * (1 - clamp01((now - kickAt) / 380)) : 0
  const outcome = s?.outcome
  const good = outcome === 'goal'
  const cheering = phase === 'result' && good
  const left = Math.max(0, clock - (now - askAt) / 1000)
  const ending = idx + 1 >= total

  const tip =
    phase === 'ask' && idx < 2
      ? 'קודם עונים על השאלה, ואז בוחרים לאן לבעוט'
      : phase === 'aim'
        ? fire
          ? 'בעיטת אש! הקישו בשער לאן לבעוט'
          : 'הקישו בשער לאן לבעוט, רחוק מהטעות!'
        : null

  const bigText = !outcome
    ? null
    : good
      ? { en: 'GOAL!', he: fire ? 'בעיטת אש!' : 'בעיטה מושלמת' }
      : { en: 'SAVED', he: ok ? 'הטעות הגיעה. כוונו רחוק ממנה!' : 'אחרי תשובה לא נכונה היא מהירה יותר' }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-2 sm:gap-3">
      <div className="flex items-center gap-2 sm:gap-3">
        <button onClick={() => onQuit(score)} className="btn-ghost min-h-11 min-w-11 px-3" title="יציאה">
          <Icon name="close" />
        </button>
        <div dir="ltr" className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-white px-3 py-1.5">
          <Icon name="goal" className="text-2xl" />
          <span className="text-2xl font-extrabold tabular-nums" aria-label={`${goals} שערים`}>
            {goals}
          </span>
        </div>
        <div className="rounded-xl bg-sun-soft px-2 py-1 text-center text-xs leading-tight font-bold text-ink">
          ליגה
          <div className="text-base">{league}</div>
        </div>
        <GradePicker grade={profile.grade} onPick={(g) => onGrade(g, score)} />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-ink-soft">
        <span>
          בעיטה {idx + 1}/{total}
        </span>
        <Dots kicks={kicks} total={total} />
        <span>{won ? 'עולים ליגה!' : `${need} שערים = עולים ליגה`}</span>
      </div>

      <div
        className="relative mx-auto w-full overflow-hidden rounded-2xl"
        style={{ maxWidth: 'min(100%, calc(50dvh * 1.44))' }}
      >
        <svg
          viewBox="30 8 340 236"
          className={`block w-full touch-none select-none ${phase === 'aim' ? 'cursor-crosshair' : ''} ${cheering ? 'crowd-cheer' : ''}`}
          onPointerDown={onScene}
        >
          <defs>
            <pattern id="pk-net" width="6" height="6" patternUnits="userSpaceOnUse">
              <path d="M0 0 L6 6 M6 0 L0 6" stroke="white" strokeOpacity="0.7" strokeWidth="0.6" />
            </pattern>
            <clipPath id="pk-ball">
              <circle r="10" />
            </clipPath>
          </defs>

          <rect x="0" y="0" width="400" height="60" fill="#BFE9FF" />
          <g>
            {BODIES.map((body, i) => (
              <g key={body} className="crowd-row">
                <g transform={`translate(${46 + i * 46} 24)`}>
                  <Creature body={body} color={i} size={32} />
                </g>
              </g>
            ))}
          </g>
          <path d="M0 60V48q12-9 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0V60z" fill="#3E9E6B" />

          {[60, 72, 86, 102, 120, 140, 164, 192, 224].map((y, i, arr) => (
            <rect
              key={y}
              x="0"
              y={y}
              width="400"
              height={(arr[i + 1] ?? 250) - y}
              fill={i % 2 ? '#5DBB7D' : '#67C587'}
            />
          ))}
          <g stroke="white" strokeOpacity="0.75" strokeWidth="1.2" fill="none">
            <line x1="0" y1="140" x2="400" y2="140" />
            <polyline points="62,140 48,166 352,166 338,140" />
            <polyline points="14,140 -20,206 420,206 386,140" />
          </g>
          <ellipse cx={SPOT.x} cy={SPOT.y + 8} rx="3" ry="1.4" fill="white" opacity="0.85" />

          <rect x="104" y="52" width="192" height="76" fill="url(#pk-net)" />
          <polygon points="90,62 104,52 104,128 90,140" fill="url(#pk-net)" />
          <polygon points="310,62 296,52 296,128 310,140" fill="url(#pk-net)" />
          <line x1="104" y1="128" x2="296" y2="128" stroke="white" strokeOpacity="0.35" />
          {ball.ripple > 0 && (
            <ellipse
              cx={s?.target.x}
              cy={s?.target.y}
              rx={6 + ball.ripple * 26}
              ry={4 + ball.ripple * 16}
              fill="none"
              stroke="white"
              strokeWidth={2.5 * (1 - ball.ripple)}
              opacity={1 - ball.ripple}
            />
          )}

          <ellipse cx={ball.sx} cy={ball.sy} rx={ball.r * 0.95} ry={ball.r * 0.35} fill="black" opacity="0.3" />

          <g transform={`translate(${pose.feet.x} ${pose.feet.y}) rotate(${pose.angle})`}>
            <g transform="translate(-26 -50)">
              <Creature body={look.body} color={look.color} size={52} />
            </g>
          </g>
          <rect x={GOAL.left - 2} y={GOAL.top - 2} width="4" height={GOAL.bottom - GOAL.top + 2} fill="white" />
          <rect x={GOAL.right - 2} y={GOAL.top - 2} width="4" height={GOAL.bottom - GOAL.top + 2} fill="white" />
          <rect x={GOAL.left - 2} y={GOAL.top - 2} width={GOAL.right - GOAL.left + 4} height="4" fill="white" />

          {phase === 'aim' && (
            <g className="animate-pulse">
              {CORNERS.map((c) => (
                <g key={`${c.x}-${c.y}`} transform={`translate(${c.x} ${c.y})`}>
                  <circle r="11" fill="#ffffff" fillOpacity="0.35" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 3" />
                  <circle r="2.5" fill="#ffffff" />
                </g>
              ))}
            </g>
          )}

          <g transform={`translate(${kicker.x} ${kicker.y}) scale(1.45)`}>
            <line x1="-3" y1="-14" x2="-4" y2="0" stroke="#f1c27d" strokeWidth="3.6" strokeLinecap="round" />
            <g transform={`rotate(${swing} 3 -14)`}>
              <line x1="3" y1="-14" x2="5" y2="0" stroke="#f1c27d" strokeWidth="3.6" strokeLinecap="round" />
              <ellipse cx="6" cy="0.5" rx="3.6" ry="2" fill="#111827" />
            </g>
            <rect x="-7" y="-19" width="14" height="7" rx="2" fill="#1f2937" />
            <rect x="-8" y="-34" width="16" height="17" rx="5" fill={ME_COLOR} />
            <text y="-40" textAnchor="middle" dominantBaseline="central" fontSize="15">
              {avatar}
            </text>
          </g>

          {fire && (
            <g>
              {[5, 4, 3, 2, 1, 0].map((i) => {
                const b = ballAt(s, now - i * 28)
                return (
                  <circle
                    key={i}
                    cx={b.x}
                    cy={b.y}
                    r={b.r * (1.7 - i * 0.2) + Math.sin(now / 45 + i) * 0.8}
                    fill={i % 2 ? '#fbbf24' : '#f97316'}
                    opacity={0.6 - i * 0.08}
                  />
                )
              })}
            </g>
          )}
          <g transform={`translate(${ball.x} ${ball.y}) scale(${ball.r / 10}) rotate(${ball.spin})`}>
            <circle r="10" fill="white" stroke="#111827" strokeWidth="0.9" />
            <g clipPath="url(#pk-ball)" fill="#111827">
              <polygon points="0,-4 3.8,-1.2 2.4,3.2 -2.4,3.2 -3.8,-1.2" />
              <circle cx="0" cy="-10" r="3.2" />
              <circle cx="9.5" cy="-3" r="3.2" />
              <circle cx="6" cy="8.5" r="3.2" />
              <circle cx="-6" cy="8.5" r="3.2" />
              <circle cx="-9.5" cy="-3" r="3.2" />
            </g>
          </g>
        </svg>

        {bigText && (
          <div className="pointer-events-none absolute inset-x-0 top-[38%] text-center">
            <div
              dir="ltr"
              className={`animate-goal text-5xl font-black tracking-tight [paint-order:stroke] [-webkit-text-stroke:10px_#fff] sm:text-6xl ${good ? 'text-ink' : 'text-bad'}`}
            >
              {bigText.en}
            </div>
            <div className="animate-pop mx-auto mt-1 w-fit rounded-full bg-white px-3 py-0.5 text-sm font-bold">{bigText.he}</div>
          </div>
        )}
        {tip && (
          <div className="pointer-events-none absolute inset-x-2 bottom-2 text-center">
            <span className={`inline-block rounded-2xl px-3 py-1.5 font-bold ${phase === 'ask' ? 'bg-white text-sm text-ink' : 'bg-sun text-base text-ink'}`}>
              {tip}
            </span>
          </div>
        )}
      </div>

      <div className="card p-4 sm:p-5">
        {phase === 'ask' && !relaxed && (
          <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-tile">
            <div
              className={`h-full rounded-full ${left <= 5 ? 'bg-bad-line' : 'bg-go'}`}
              style={{ width: `${(left / clock) * 100}%` }}
            />
          </div>
        )}
        <div className="mb-2 flex items-center gap-2 text-sm text-ink-soft">
          <span
            className={`rounded-full px-2 py-1 whitespace-nowrap ${fire ? 'bg-sun-soft' : 'bg-tile'}`}
            title="3 נכונות ברצף = אש"
          >
            {Array.from({ length: FIRE_EVERY }, (_, i) => (
              <Icon key={i} name="flame" className={i < charge ? 'text-bad-line' : 'text-tile-edge'} />
            ))}
          </span>
          {phase === 'ask' && (
            <span className="min-w-0 flex-1 leading-tight">
              {charge === FIRE_EVERY - 1 ? 'נכונה עכשיו = בעיטת אש!' : 'נכונה = הטעות בשער איטית'}
            </span>
          )}
          {phase === 'ask' && <SaveButton words={words} />}
          {gained > 0 && (
            <span dir="ltr" className="animate-pop mr-auto font-extrabold text-good">
              +{gained}
            </span>
          )}
        </div>

        <p dir="ltr" className="text-left text-xl leading-relaxed font-medium sm:text-3xl">
          {item.question.q.split('___').map((part, i, parts) => (
            <span key={i}>
              {part}
              {i < parts.length - 1 &&
                (picked !== null ? (
                  <span className="mx-1 rounded-lg bg-good-soft px-2 font-bold text-good">
                    {item.correct.split(' / ')[i] ?? item.correct}
                  </span>
                ) : (
                  <span className="mx-1 inline-block w-16 border-b-4 border-sun-edge align-baseline" />
                ))}
            </span>
          ))}
        </p>

        {phase === 'result' && <SaveButton words={words} className="mt-2" />}

        {phase === 'ask' && (
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:gap-3" dir="ltr">
            {item.options.map((option, i) => (
              <button
                key={option}
                onClick={() => answer(option)}
                className="tile-story flex min-h-13 items-center gap-2 px-3 py-2.5 text-left text-base break-words sm:text-xl"
              >
                {/* The number is a keyboard shortcut; on a phone its room goes to long words. */}
                <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-sm sm:flex">{i + 1}</span>
                <span className="min-w-0 break-words">{option}</span>
              </button>
            ))}
          </div>
        )}

        {picked !== null && !ok && (
          <div className="animate-pop mt-3 rounded-2xl bg-tile p-3 text-ink">
            <div>
              {picked === '' ? (
                <span className="font-bold text-bad">נגמר הזמן</span>
              ) : (
                <>
                  הבחירה שלך:{' '}
                  <span dir="ltr" className="font-bold text-bad">
                    {picked}
                  </span>
                </>
              )}
              <span className="mx-2 text-ink-soft">·</span>
              התשובה הנכונה:{' '}
              <span dir="ltr" className="font-bold text-good">
                {item.correct}
              </span>
            </div>
            <div className="mt-1 text-ink-soft">{item.question.e}</div>
          </div>
        )}
      </div>

      {phase === 'result' && (
        <div className="sticky bottom-0 -mx-4 border-t border-tile-edge bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button autoFocus onClick={next} className="btn-primary min-h-12 w-full text-lg">
            {ending ? 'לתוצאה' : 'לבעיטה הבאה'}
          </button>
        </div>
      )}
    </div>
  )
}

/** How each topic went, weakest first, so the learner knows what to go over. */
function TopicReport({ answers }: { answers: PenaltyResult['answers'] }) {
  const rows = [...new Set(answers.map((a) => a.topicId))]
    .flatMap((id) => {
      const topic = findTopic(id)
      const mine = answers.filter((a) => a.topicId === id)
      return topic ? [{ topic, ok: mine.filter((a) => a.ok).length, all: mine.length }] : []
    })
    .sort((a, b) => a.ok / a.all - b.ok / b.all)
    .slice(0, 5)
  return (
    <ul className="space-y-1.5 rounded-2xl bg-tile p-3 text-right text-sm">
      {rows.map(({ topic, ok, all }) => (
        <li key={topic.id} className="flex items-center gap-2">
          <TopicCreature topic={topic} size={26} />
          <span className="min-w-0 flex-1 truncate">{topic.he}</span>
          <span className={`font-bold tabular-nums ${ok / all >= 0.7 ? 'text-good' : 'text-ink'}`}>
            {ok} מתוך {all} {ok / all >= 0.7 ? '' : '· כדאי לחזור'}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Every kick of the game, filled in as it goes; long games show the latest ten. */
function Dots({ kicks, total }: { kicks: boolean[]; total: number }) {
  const shown = Math.min(10, total)
  const from = Math.max(0, Math.min(total - shown, kicks.length - shown + 1))
  return (
    <span className="flex gap-1">
      {Array.from({ length: shown }, (_, i) => {
        const scored = kicks[from + i]
        return (
          <span
            key={i}
            className={`h-3 w-3 rounded-full ${scored === undefined ? 'bg-white' : scored ? 'bg-go' : 'bg-bad-line'}`}
          />
        )
      })}
    </span>
  )
}
