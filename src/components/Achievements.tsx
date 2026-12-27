import { useEffect } from 'react'
import { ACHIEVEMENTS } from '../lib/achievements'
import type { Profile } from '../lib/storage'
import Icon from './Icon'

type Props = {
  profile: Profile
  onBack: () => void
}

export default function Achievements({ profile, onBack }: Props) {
  const done = ACHIEVEMENTS.filter((a) => a.value(profile) >= a.target).length

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <div className="animate-pop space-y-5">
      <button onClick={onBack} className="btn-ghost py-2 text-sm">
        <Icon name="back" /> חזרה
      </button>

      <header className="card flex items-center gap-4 p-5">
        <Icon name="medal" className="text-6xl text-sun-edge" />
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold">הישגים</h1>
          <p className="mt-1 text-ink-soft">
            פתחת {done} מתוך {ACHIEVEMENTS.length}
          </p>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-tile">
            <div
              className="h-full rounded-full bg-go"
              style={{ width: `${(done / ACHIEVEMENTS.length) * 100}%` }}
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {ACHIEVEMENTS.map((a) => {
          const value = Math.min(a.value(profile), a.target)
          const got = value >= a.target
          return (
            <div key={a.id} className={`card p-4 text-center ${got ? 'bg-sun-soft ring-2 ring-sun-edge' : ''}`}>
              <Icon name={a.icon} className={`text-4xl ${got ? '' : 'text-tile-edge'}`} />
              <div className="mt-2 font-extrabold">{a.title}</div>
              <div className="text-sm text-ink-soft">{a.desc}</div>
              {got ? (
                <div className="mt-2 text-sm font-bold text-ink"><Icon name="check" /> הושג</div>
              ) : (
                <>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-tile">
                    <div className="h-full rounded-full bg-go" style={{ width: `${(value / a.target) * 100}%` }} />
                  </div>
                  <div className="mt-1 text-xs text-ink-soft tabular-nums">
                    {value.toLocaleString()}/{a.target.toLocaleString()}
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
