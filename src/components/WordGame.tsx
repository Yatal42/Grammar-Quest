import { useEffect, useMemo, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import type { Scope } from '../data/topics'
import { pointsFor } from '../lib/game'
import { sfx } from '../lib/sound'
import type { Profile } from '../lib/storage'
import RoundProgress from './RoundProgress'
import SaveButton from './SaveButton'
import { useSaver } from '../lib/saveWords'
import GradePicker, { GradeAgain } from './GradePicker'
import { WORD_SECONDS, drawPrompt, wordsForGrade, type VocabPrompt } from '../lib/vocabRound'
import Avatar from './Avatar'
import Icon from './Icon'
import Scene from './Scene'

export type WordResult = {
  score: number
  correct: number
  answered: number
  bestStreak: number
}

type Props = {
  grade: Scope
  avatar: string
  onFinish: (result: WordResult) => void
  onAgain: () => void
  onNext: () => void
  onHome: () => void
  onQuit: (score: number) => void
  /** Starts a new run in another grade; gets the points not yet saved. */
  onGrade: (grade: Scope, score: number) => void
  prev: Profile
  profile: Profile
}

function speak(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  const synth = window.speechSynthesis
  synth.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 0.95
  const voices = synth.getVoices()
  const voice = voices.find((item) => item.lang === 'en-US') ?? voices.find((item) => item.lang.startsWith('en'))
  if (voice) utterance.voice = voice
  synth.speak(utterance)
}

function beatFor(ok: boolean, streak: number) {
  if (!ok) return 900
  return Math.max(240, 480 - Math.min(streak, 8) * 30)
}

export default function WordGame({ grade, avatar, onFinish, onAgain, onNext, onHome, onQuit, onGrade, prev, profile }: Props) {
  const { paused } = useSaver()
  const pool = useMemo(() => wordsForGrade(grade), [grade])
  const used = useRef(new Set<string>())
  const [prompt, setPrompt] = useState<VocabPrompt | null>(() => drawPrompt(pool, used.current, grade))
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [answeredCount, setAnsweredCount] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [gained, setGained] = useState(0)
  const [timeLeft, setTimeLeft] = useState(WORD_SECONDS)
  const [phase, setPhase] = useState<'play' | 'done'>(prompt ? 'play' : 'done')
  const reported = useRef(false)
  const timeRef = useRef(WORD_SECONDS)
  const resultRef = useRef<WordResult>({ score: 0, correct: 0, answered: 0, bestStreak: 0 })

  useEffect(() => {
    resultRef.current = { score, correct, answered: answeredCount, bestStreak }
  }, [score, correct, answeredCount, bestStreak])

  useEffect(() => {
    timeRef.current = timeLeft
  }, [timeLeft])

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    }
  }, [])

  useEffect(() => {
    if (phase !== 'play' || paused) return
    const id = setInterval(() => {
      setTimeLeft((current) => {
        const next = current <= 1 ? 0 : current - 1
        timeRef.current = next
        if (next === 0) clearInterval(id)
        return next
      })
    }, 1000)
    return () => clearInterval(id)
  }, [phase, paused])

  useEffect(() => {
    if (phase === 'play' && timeLeft === 0 && !picked) setPhase('done')
  }, [phase, timeLeft, picked])

  useEffect(() => {
    if (!picked || phase !== 'play' || !prompt || paused) return
    const ok = picked === prompt.he
    const id = setTimeout(() => {
      if (timeRef.current <= 0) {
        setPhase('done')
        return
      }
      const next = drawPrompt(pool, used.current, grade)
      if (!next) {
        setPhase('done')
        return
      }
      setPrompt(next)
      setPicked(null)
      setGained(0)
    }, beatFor(ok, streak))
    return () => clearTimeout(id)
  }, [picked, phase, prompt, pool, streak, grade, paused])

  useEffect(() => {
    if (phase !== 'done' || reported.current) return
    reported.current = true
    const result = resultRef.current
    onFinish(result)
    if (result.correct > 0) {
      sfx.win()
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } })
    }
  }, [phase, onFinish])

  const answer = (value: string) => {
    if (!prompt || picked || phase !== 'play') return
    const ok = value === prompt.he
    const points = ok ? pointsFor(streak) : 0
    const nextStreak = ok ? streak + 1 : 0
    if (ok) {
      sfx.correct()
      setScore((current) => current + points)
      setCorrect((current) => current + 1)
      setStreak(nextStreak)
      setBestStreak((current) => Math.max(current, nextStreak))
      setGained(points)
      if (nextStreak >= 4) confetti({ particleCount: 14, spread: 46, origin: { y: 0.42 }, scalar: 0.7 })
    } else {
      sfx.wrong()
      setStreak(0)
    }
    setAnsweredCount((current) => current + 1)
    setPicked(value)
  }

  if (phase === 'done') {
    return (
      <div className="animate-pop mx-auto max-w-xl">
        <div className="card space-y-5 p-6 text-center sm:p-8">
          <div className={`text-7xl ${correct > 0 ? 'animate-bounce' : 'animate-float'}`}><Avatar id={avatar} /></div>
          <h1 className="text-3xl font-extrabold">{correct > 0 ? 'איזו ריצה!' : 'הריצה מחכה לעוד סיבוב'}</h1>
          <div className="text-5xl font-extrabold text-ink">{score.toLocaleString()}</div>
          <p className="text-lg text-ink">
            נאספו {correct} כוכבים, ו-<bdi>{score.toLocaleString()} XP</bdi> נוספו לך
          </p>
          <RoundProgress prev={prev} profile={profile} />
          <button onClick={onAgain} autoFocus className="btn-primary w-full py-5 text-2xl">
            <Icon name="again" /> עוד סיבוב
          </button>
          <GradeAgain grade={grade} onPick={(g) => onGrade(g, 0)} />
          <button onClick={onNext} className="btn-ghost w-full">
            לנושא הבא
          </button>
          <button onClick={onHome} className="min-h-11 w-full text-sm text-ink-soft hover:text-ink">
            למסך הבית
          </button>
        </div>
      </div>
    )
  }

  if (!prompt) return null

  const ok = picked === prompt.he
  const hot = streak >= 3
  const gems = Math.min(correct, 8)
  const runner = picked && !ok ? '' : ok ? 'animate-hop' : hot ? 'animate-bounce' : 'animate-float'

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={() => onQuit(score)} className="btn-ghost px-3 py-2" title="יציאה">
          <Icon name="close" />
        </button>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-white">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${timeLeft <= 10 ? 'bg-bad-line' : 'bg-go'}`}
            style={{ width: `${(timeLeft / WORD_SECONDS) * 100}%` }}
          />
        </div>
        <div className="min-w-14 text-center font-bold tabular-nums">{timeLeft}</div>
        <div className={`min-w-12 text-center font-extrabold ${hot ? 'scale-110 text-ink' : 'text-ink-soft'}`}>
          <Icon name="flame" className={hot ? 'text-bad-line' : 'text-tile-edge'} /> {streak}
        </div>
        <GradePicker grade={grade} onPick={(g) => onGrade(g, score)} />
        <div className="hidden max-w-24 flex-wrap items-center justify-end gap-0.5 sm:flex">
          {Array.from({ length: gems }, (_, i) => (
            <Icon key={i} name="star" className="animate-pop text-sm text-sun" />
          ))}
          {correct > gems && <span className="text-xs font-bold text-ink">+{correct - gems}</span>}
        </div>
      </div>

      <div className="card relative overflow-hidden px-4 py-3 sm:px-6 sm:py-5">
        <Scene place="garden" low className="-mx-4 -mt-3 h-32 sm:-mx-6 sm:-mt-5 sm:h-44">
          <div className={`absolute inset-x-0 bottom-1 text-center text-6xl sm:text-7xl ${runner}`}><Avatar id={avatar} /></div>
          {picked && ok && (
            <div className="animate-pop absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-xl font-extrabold text-good">+{gained}</div>
          )}
        </Scene>

        <div className="relative mt-2 text-center">
          <div className="mt-1 flex items-center justify-center gap-3">
            <div dir="ltr" className={`font-extrabold ${hot ? 'text-5xl sm:text-6xl' : 'text-4xl sm:text-5xl'}`}>
              {prompt.en}
            </div>
            <button
              onClick={() => speak(prompt.en)}
              title="השמעה"
              className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-tile text-xl transition hover:bg-tile-edge active:scale-90"
            >
              <Icon name="sound" />
            </button>
          </div>
          <p className="mt-1 text-sm text-ink-soft">מה המשמעות?</p>
          <SaveButton words={[{ en: prompt.en, he: prompt.he }]} className="mt-1" />
        </div>

        {picked && !ok && (
          <p className="animate-pop mt-3 text-center text-lg font-bold text-ink">
            אופס, ממשיכים לרוץ. המשמעות: {prompt.he}
          </p>
        )}

        <div
          key={`${prompt.en}\n${prompt.he}`}
          className="relative mt-4 grid grid-cols-2 gap-3"
          style={{ ['--lane' as string]: hot ? '0.22s' : '0.42s' }}
        >
          {prompt.options.map((option, index) => {
            const isCorrect = option === prompt.he
            const isPicked = picked === option
            const style = !picked
              ? 'tile-story'
              : isCorrect
                ? 'bg-good-soft border-2 border-go rounded-xl'
                : isPicked
                  ? 'bg-bad-soft border-2 border-bad-line rounded-xl'
                  : 'bg-tile border-2 border-tile-edge rounded-xl opacity-60'
            return (
              <button
                key={option}
                disabled={!!picked}
                onClick={() => answer(option)}
                style={{ animationDelay: `${index * (hot ? 25 : 55)}ms` }}
                className={`animate-lane min-h-20 px-3 py-3 text-xl leading-tight font-extrabold sm:min-h-24 sm:text-2xl ${style}`}
              >
                {option}
              </button>
            )
          })}
        </div>

        <div className="mt-3 text-center text-sm text-ink-soft">
          <span className="text-ink">{score.toLocaleString()}</span> נקודות בריצה
        </div>
      </div>
    </div>
  )
}
