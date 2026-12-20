import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { BOSS_LIVES, levelFor, titleFor, type Mode } from '../lib/game'
import { GRADE_LABELS, type Grade } from '../data/topics'
import type { Profile } from '../lib/storage'
import { sfx } from '../lib/sound'
import type { GameResult } from './Game'
import Stars from './Stars'
import { DAILY_GOAL, dailyXp, streakNow } from '../lib/today'
import { PASS_STARS, newlyUnlocked } from '../lib/journey'

type Props = {
  mode: Mode
  result: GameResult
  prev: Profile
  profile: Profile
  onAgain: () => void
  onNext: () => void
  onHome: () => void
  topicId?: string
  grade?: Grade
  canReview?: boolean
  todayDone?: boolean
}

export default function Results({ mode, result, prev, profile, onAgain, onNext, onHome, todayDone, grade, canReview }: Props) {
  const boss = mode === 'boss'
  const bossWon = boss && result.mistakes.length < BOSS_LIVES
  const unlocked = newlyUnlocked(prev, profile)
  const xpToday = dailyXp(profile)
  const goalJustDone = xpToday >= DAILY_GOAL && xpToday - result.score < DAILY_GOAL
  const retry = (mode === 'topic' && result.stars < PASS_STARS) || (boss && !bossWon)
  const levelUp = levelFor(profile.xp).level > levelFor(prev.xp).level
  const newBlitzRecord = mode === 'blitz' && result.score > prev.blitzBest && result.score > 0
  const great = bossWon || result.stars >= 2 || levelUp || newBlitzRecord || goalJustDone || unlocked.length > 0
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
    : mode === 'review'
      ? result.mistakes.length === 0
        ? 'כל הטעויות תוקנו! 🧹'
        : 'חזרה טובה! 🔁'
      : result.stars === 3 ? 'מושלם! 🏆' : result.stars === 2 ? 'עבודה מצוינת! 🌟' : result.stars === 1 ? 'יפה מאוד! 👍' : 'ממשיכים להתאמן! 💪'

  return (
    <div className="animate-pop mx-auto max-w-2xl space-y-5">
      <div className="card p-8 text-center">
        <div className="animate-float text-7xl">{profile.avatar}</div>
        <h1 className="mt-3 text-3xl font-extrabold">{mode === 'blitz' ? 'נגמר הזמן! ⏱' : headline}</h1>
        {mode !== 'blitz' && !boss && mode !== 'review' && <Stars value={result.stars} className="mt-3 justify-center text-4xl" />}

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Box label="נקודות" value={result.score.toLocaleString()} />
          <Box label="נכונות" value={`${result.correct}/${result.total}`} sub={`${pct}%`} />
          <Box label="רצף שיא" value={`🔥 ${result.bestStreak}`} />
        </div>

        <div className="mt-5 space-y-2">
          {newBlitzRecord && (
            <div className="rounded-2xl bg-amber-400/20 p-3 font-bold text-amber-200">⚡ שיא בליץ חדש!</div>
          )}
          {levelUp && (
            <div className="rounded-2xl bg-emerald-400/20 p-3 font-bold text-emerald-200">
              🎖️ עלית לרמה {levelFor(profile.xp).level} - {titleFor(levelFor(profile.xp).level)}!
            </div>
          )}
          <div className="text-white/70" dir="ltr">
            +{result.score.toLocaleString()} XP
          </div>
          {boss && (
            <div className={`rounded-2xl p-3 font-bold ${bossWon ? 'bg-amber-400/20 text-amber-100' : 'bg-white/10 text-white/80'}`}>
              {bossWon ? '👑 הכתר של הכיתה שלך! הוא מחכה במסלול' : `אפשר עד ${BOSS_LIVES - 1} טעויות. חוזרים לנושאים החלשים ומנסים שוב`}
            </div>
          )}
          {goalJustDone && (
            <div className="rounded-2xl bg-amber-300/15 p-3 font-bold text-amber-100">🎁 תיבת אוצר מחכה לך במסך הבית!</div>
          )}
          {todayDone && <div className="rounded-2xl bg-amber-300/15 p-3 font-bold text-amber-100">🎁 משימת הבונוס הושלמה!</div>}
          {unlocked.map((a) => (
            <div key={a} className="animate-pop rounded-2xl bg-fuchsia-400/20 p-3 font-bold text-fuchsia-100">
              <span className="text-3xl">{a}</span> דמות חדשה נפתחה! בוחרים אותה בלחיצה על הדמות במסך הבית
            </div>
          ))}
          <div className={`rounded-2xl p-3 text-right ${xpToday >= DAILY_GOAL ? 'bg-emerald-400/20' : 'bg-white/10'}`}>
            <div className="flex justify-between text-sm font-bold">
              <span>{goalJustDone ? `🎉 היעד היומי הושג! 🔥 ${streakNow(profile)}` : xpToday >= DAILY_GOAL ? `✅ היעד היומי · 🔥 ${streakNow(profile)}` : '🎯 היעד של היום'}</span>
              <span className="tabular-nums">{Math.min(xpToday, DAILY_GOAL)}/{DAILY_GOAL}</span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/15">
              <div
                className={`h-full rounded-full ${xpToday >= DAILY_GOAL ? 'bg-emerald-400' : 'bg-gradient-to-l from-amber-300 to-orange-500'}`}
                style={{ width: `${Math.min(100, (xpToday / DAILY_GOAL) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {retry ? (
            <>
              <button onClick={onAgain} autoFocus className="btn-primary w-full py-4 text-xl">
                {boss ? '🐉 עוד ניסיון מול הבוס' : `🔁 עוד ניסיון ל-${PASS_STARS} כוכבים`}
              </button>
              {!boss && (
                <button onClick={onNext} className="btn-ghost w-full">
                  ממשיכים במסלול ←
                </button>
              )}
            </>
          ) : (
            <>
              <button onClick={onNext} autoFocus className="btn-primary w-full py-4 text-xl">
                ממשיכים ←
              </button>
              {(mode === 'review' ? canReview : !boss) && (
                <button onClick={onAgain} className="btn-ghost w-full">
                  {mode === 'review' ? '🔁 עוד חזרה' : '🔁 עוד סיבוב'}
                </button>
              )}
            </>
          )}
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
