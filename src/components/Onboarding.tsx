import { useState } from 'react'
import { GRADE_LABELS, GRADES, type Grade } from '../data/topics'
import type { Profile } from '../lib/storage'
import { STARTER_AVATARS } from '../lib/journey'
import Avatar from './Avatar'
import Creature from './Creature'

export default function Onboarding({ onDone }: { onDone: (p: Profile) => void }) {
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState(STARTER_AVATARS[0])
  const [grade, setGrade] = useState<Grade>(7)

  const submit = () =>
    onDone({ name: name.trim(), avatar, grade, xp: 0, stars: {}, blitzBest: 0, bestStreak: 0, sound: true })

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center p-4">
      <div className="card flex max-h-[calc(100dvh-2rem)] w-full flex-col p-4 sm:p-8">
        <div className="min-h-0 space-y-4 overflow-y-auto overscroll-contain">
          <div className="text-center">
            <div className="flex items-end justify-center gap-3">
              <Creature body="arrow" color={0} size={64} />
              <Creature body="mouth" color={1} size={84} />
              <Creature body="eye" color={2} size={64} />
            </div>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl" dir="ltr">
              Grammar Quest
            </h1>
            <p className="mt-2 text-ink-soft">הטעויות ברחו מספר הדקדוק. בואו לתפוס אותן.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink">איך קוראים לך?</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && name.trim() && submit()}
              maxLength={16}
              placeholder="השם שלך"
              className="mt-2 min-h-11 w-full rounded-2xl border border-tile-edge bg-tile px-4 py-3 text-lg outline-none placeholder:text-ink-soft focus:border-sun-edge"
            />
          </div>

          <div>
            <p className="text-sm font-medium text-ink">בחרו דמות <span className="text-ink-soft">(עוד דמויות נפתחות כשמתקדמים)</span></p>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {STARTER_AVATARS.map((option) => (
                <button
                  key={option}
                  onClick={() => setAvatar(option)}
                  className={`min-h-14 cursor-pointer rounded-xl p-2 text-5xl ${option === avatar ? 'bg-sun-soft ring-2 ring-sun-edge ring-inset' : 'bg-tile hover:bg-tile-edge'}`}
                >
                  <Avatar id={option} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-ink">באיזו כיתה את/ה?</p>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {GRADES.map((g) => (
                <button
                  key={g}
                  onClick={() => setGrade(g)}
                  className={`btn !px-2 ${g === grade ? 'bg-ink text-white' : 'bg-tile hover:bg-tile-edge'}`}
                >
                  {GRADE_LABELS[g]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button disabled={!name.trim()} onClick={submit} className="btn-primary mt-4 min-h-12 w-full shrink-0 text-lg">
          יאללה, מתחילים!
        </button>
      </div>
    </div>
  )
}
