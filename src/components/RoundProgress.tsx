import { levelFor, titleFor } from '../lib/game'
import { newlyUnlocked } from '../lib/journey'
import type { Profile } from '../lib/storage'
import { DAILY_GOAL, dailyXp, streakNow } from '../lib/today'

/** What a finished round moved forward. Shared by every game's end screen. */
export default function RoundProgress({ prev, profile }: { prev: Profile; profile: Profile }) {
  const { level } = levelFor(profile.xp)
  const levelUp = level > levelFor(prev.xp).level
  const unlocked = newlyUnlocked(prev, profile)
  const xpToday = dailyXp(profile)
  const goalMet = xpToday >= DAILY_GOAL
  const goalJustMet = goalMet && dailyXp(prev) < DAILY_GOAL
  const questJustDone = !!profile.today?.done && !prev.today?.done
  const streak = streakNow(profile)

  return (
    <div className="space-y-2 text-center">
      {levelUp && (
        <div className="rounded-2xl bg-emerald-400/20 p-3 font-bold text-emerald-200">
          🎖️ עלית לרמה {level} - {titleFor(level)}!
        </div>
      )}
      {questJustDone && (
        <div className="rounded-2xl bg-amber-300/15 p-3 font-bold text-amber-100">✅ משימת הבונוס הושלמה!</div>
      )}
      {unlocked.map((avatar) => (
        <div key={avatar} className="animate-pop rounded-2xl bg-fuchsia-400/20 p-3 font-bold text-fuchsia-100">
          <span className="text-3xl">{avatar}</span> דמות חדשה נפתחה! בוחרים אותה בלחיצה על הדמות במסך הבית
        </div>
      ))}
      {goalJustMet && (
        <div className="rounded-2xl bg-amber-300/15 p-3 font-bold text-amber-100">🎁 תיבת אוצר מחכה לך במסך הבית!</div>
      )}
      <div className={`rounded-2xl p-3 text-right ${goalMet ? 'bg-emerald-400/20' : 'bg-white/10'}`}>
        <div className="flex justify-between text-sm font-bold">
          <span>
            {goalJustMet ? '🎉 היעד היומי הושג!' : goalMet ? '✅ היעד היומי' : '🎯 היעד של היום'}
            {streak > 0 && ` · 🔥 ${streak}`}
          </span>
          <span className="tabular-nums">
            {Math.min(xpToday, DAILY_GOAL)}/{DAILY_GOAL}
          </span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/15">
          <div
            className={`h-full rounded-full transition-all duration-700 ${goalMet ? 'bg-emerald-400' : 'bg-gradient-to-l from-amber-300 to-orange-500'}`}
            style={{ width: `${Math.min(100, (xpToday / DAILY_GOAL) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  )
}
