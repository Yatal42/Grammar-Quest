import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { BOSS_LIVES, levelFor, type Mode } from '../lib/game'
import { GRADE_LABELS, type Grade, type Scope } from '../data/topics'
import type { Profile } from '../lib/storage'
import { sfx } from '../lib/sound'
import type { GameResult } from './Game'
import Stars from './Stars'
import SaveButton from './SaveButton'
import { wordsIn } from '../lib/wordLists'
import { GradeAgain } from './GradePicker'
import RoundProgress from './RoundProgress'
import { DAILY_GOAL, dailyXp } from '../lib/today'
import { PASS_STARS, newlyUnlocked } from '../lib/journey'

type Props = {
  mode: Mode
  result: GameResult
  prev: Profile
  profile: Profile
  onAgain: () => void
  onNext: () => void
  onHome: () => void
  grade?: Grade
  /** Another round in another grade. */
  onGrade?: (grade: Scope) => void
}

export default function Results({ mode, result, prev, profile, onAgain, onNext, onHome, grade, onGrade }: Props) {
  const boss = mode === 'boss'
  const bossWon = boss && result.mistakes.length < BOSS_LIVES
  const unlocked = newlyUnlocked(prev, profile)
  const goalJustDone = dailyXp(profile) >= DAILY_GOAL && dailyXp(prev) < DAILY_GOAL
  const retry = (mode === 'topic' && result.stars < PASS_STARS) || (boss && !bossWon)
  const levelUp = levelFor(profile.xp).level > levelFor(prev.xp).level
  const newBlitzRecord = mode === 'blitz' && result.score > prev.blitzBest && result.score > 0
  const great = bossWon || (!boss && result.stars >= 2) || levelUp || newBlitzRecord || goalJustDone || unlocked.length > 0
  const pct = result.total ? Math.round((result.correct / result.total) * 100) : 0

  useEffect(() => {
    if (!great) return
    sfx.win()
    const end = Date.now() + 1200
    const frame = () => {
      confetti({ particleCount: 6, angle: 60, spread: 70, origin: { x: 0 } })
      confetti({ particleCount: 6, angle: 120, spread: 70, origin: { x: 1 } })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }, [great])

  const headline = boss
    ? bossWon
      ? `ניצחת את הבוס של כיתה ${grade ? GRADE_LABELS[grade] : ''}! 🐉👑`
      : 'הבוס ניצח הפעם 🐉'
    : result.stars === 3 ? 'מושלם! 🏆' : result.stars === 2 ? 'עבודה מצוינת! 🌟' : result.stars === 1 ? 'יפה מאוד! 👍' : 'ממשיכים להתאמן! 💪'

  return (
    <div className="animate-pop mx-auto max-w-2xl space-y-5">
      <div className="card p-8 text-center">
        <div className="animate-float text-7xl">{profile.avatar}</div>
        <h1 className="mt-3 text-3xl font-extrabold">{mode === 'blitz' ? 'נגמר הזמן! ⏱' : headline}</h1>
        {mode !== 'blitz' && !boss && <Stars value={result.stars} className="mt-3 justify-center text-4xl" />}

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Box label="נקודות" value={result.score.toLocaleString()} />
          <Box label="נכונות" value={`${result.correct}/${result.total}`} sub={`${pct}%`} />
          <Box label="רצף שיא" value={`🔥 ${result.bestStreak}`} />
        </div>

        <div className="mt-5 space-y-2">
          {newBlitzRecord && (
            <div className="rounded-2xl bg-amber-400/20 p-3 font-bold text-amber-200">⚡ שיא בליץ חדש!</div>
          )}
          <div className="text-white/70" dir="ltr">
            +{result.score.toLocaleString()} XP
          </div>
          {boss && (
            <div className={`rounded-2xl p-3 font-bold ${bossWon ? 'bg-amber-400/20 text-amber-100' : 'bg-white/10 text-white/80'}`}>
              {bossWon ? '👑 הכתר של הכיתה שלך! הוא מחכה במסך הבית' : `אפשר עד ${BOSS_LIVES - 1} טעויות. חוזרים לנושאים החלשים ומנסים שוב`}
            </div>
          )}
          <RoundProgress prev={prev} profile={profile} />
        </div>

        <div className="mt-6 space-y-3">
          {retry ? (
            <>
              <button onClick={onAgain} autoFocus className="btn-primary w-full py-4 text-xl">
                {boss ? '🐉 עוד ניסיון מול הבוס' : `🔁 עוד ניסיון ל-${PASS_STARS} כוכבים`}
              </button>
              {!boss && (
                <button onClick={onNext} className="btn-ghost w-full">
                  לנושא הבא ←
                </button>
              )}
            </>
          ) : (
            <>
              <button onClick={onNext} autoFocus className="btn-primary w-full py-4 text-xl">
                ממשיכים ←
              </button>
              {!boss && (
                <button onClick={onAgain} className="btn-ghost w-full">
                  🔁 עוד סיבוב
                </button>
              )}
            </>
          )}
          {onGrade && <GradeAgain grade={profile.grade} onPick={onGrade} />}
          <button onClick={onHome} className="w-full py-2 text-sm text-white/60 hover:text-white">
            🏠 למסך הבית
          </button>
        </div>
      </div>

      {result.mistakes.length > 0 && (
        <div className="card p-6">
          <h2 className="mb-4 text-xl font-bold">📚 בואו נלמד מהטעויות</h2>
          <ul className="space-y-3">
            {result.mistakes.map(({ item, given }, i) => (
              <li key={i} className="rounded-2xl bg-black/20 p-4">
                {item.question.t === 'c' && (
                  <p dir="ltr" className="text-left text-lg">
                    {item.question.q}
                  </p>
                )}
                <p dir="ltr" className="mt-1 text-left">
                  <span className="text-rose-300 line-through">{given}</span>
                  <span className="mx-2 text-white/40">→</span>
                  <span className="font-bold text-emerald-300">{item.correct}</span>
                </p>
                <p className="mt-2 text-sm text-white/70">{item.question.e}</p>
                <SaveButton words={wordsIn(item)} className="mt-2" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function Box({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl bg-white/10 p-3">
      <div className="text-2xl font-extrabold">{value}</div>
      <div className="text-xs text-white/60">
        {label}
        {sub && ` · ${sub}`}
      </div>
    </div>
  )
}
