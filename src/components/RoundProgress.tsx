import { levelFor, titleFor } from '../lib/game'
import { newlyUnlocked } from '../lib/journey'
import type { Profile } from '../lib/storage'
import { DAILY_GOAL, dailyXp, streakNow } from '../lib/today'
import Avatar from './Avatar'
import Icon from './Icon'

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
        <div className="rounded-2xl bg-good-soft p-3 font-bold text-good">
          <Icon name="medal" /> עלית לרמה {level} - {titleFor(level)}!
        </div>
      )}
      {questJustDone && (
        <div className="rounded-2xl bg-sun-soft p-3 font-bold text-ink"><Icon name="check" /> משימת הבונוס הושלמה!</div>
      )}
      {unlocked.map((avatar) => (
        <div key={avatar} className="animate-pop rounded-2xl bg-tile p-3 font-bold text-ink">
          <Avatar id={avatar} className="ml-2 text-5xl" /> דמות חדשה נפתחה! בוחרים אותה בלחיצה על הדמות במסך הבית
        </div>
      ))}
      {goalJustMet && (
        <div className="rounded-2xl bg-sun-soft p-3 font-bold text-ink"><Icon name="gift" /> תיבת אוצר מחכה לך במסך הבית!</div>
      )}
      <div className={`rounded-2xl p-3 text-right ${goalMet ? 'bg-good-soft' : 'bg-tile'}`}>
        <div className="flex justify-between text-sm font-bold">
          <span>
            {goalJustMet ? 'היעד היומי הושג!' : goalMet ? 'היעד היומי' : 'היעד של היום'}
            {streak > 0 && (
              <span className="mr-2">
                <Icon name="flame" className="text-bad-line" /> {streak}
              </span>
            )}
          </span>
          <span className="tabular-nums">
            {Math.min(xpToday, DAILY_GOAL)}/{DAILY_GOAL}
          </span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white">
          <div
            className={`h-full rounded-full transition-all duration-700 bg-go`}
            style={{ width: `${Math.min(100, (xpToday / DAILY_GOAL) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  )
}
