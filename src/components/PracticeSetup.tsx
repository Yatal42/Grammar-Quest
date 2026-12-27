import { useEffect, useState } from 'react'
import { GRADE_LABELS, findTopic, materialFor, type Scope } from '../data/topics'
import type { Practice, Profile } from '../lib/storage'
import { topicsIn } from '../lib/journey'
import GradePicker from './GradePicker'
import Stars from './Stars'

export const DEFAULT_PRACTICE: Practice = { topics: [], size: 10 }

const SIZES = [10, 20, 30]

type Props = {
  profile: Profile
  onStart: (practice: Practice, game: 'penalty' | 'quiz') => void
  onBack: () => void
  onGrade: (grade: Scope) => void
}

/** One tap plays right away; or tap a topic, then play. */
export default function PracticeSetup({ profile, onStart, onBack, onGrade }: Props) {
  const [practice, setPractice] = useState<Practice>(() => {
    const saved = profile.practice ?? DEFAULT_PRACTICE
    return { ...saved, topics: topicsIn(profile.grade, saved.topics) }
  })
  const { grade } = profile
  const { topics, size, relaxed } = practice
  const names = topics.flatMap((id) => findTopic(id)?.he ?? [])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  const toggle = (id: string) =>
    setPractice((p) => ({ ...p, topics: p.topics.includes(id) ? p.topics.filter((t) => t !== id) : [...p.topics, id] }))

  const pill = (on: boolean) =>
    `min-h-11 shrink-0 cursor-pointer rounded-xl px-3 font-bold ${on ? 'bg-amber-300 text-indigo-950' : 'bg-white/10 hover:bg-white/20'}`

  return (
    <div className="animate-pop mx-auto max-w-3xl space-y-4">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="btn-ghost py-2 text-sm">
          → חזרה
        </button>
        <h1 className="flex-1 text-2xl font-extrabold">⚽ פנדלים</h1>
        <GradePicker
          grade={grade}
          onPick={(g) => {
            onGrade(g)
            setPractice((p) => ({ ...p, topics: topicsIn(g, p.topics) }))
          }}
        />
      </div>

      <button
        onClick={() => onStart({ ...practice, topics: [] }, 'penalty')}
        className="card flex w-full cursor-pointer items-center gap-4 bg-gradient-to-l from-green-500/45 to-emerald-700/40 p-5 text-right transition hover:-translate-y-0.5"
      >
        <span className="text-5xl">⚡</span>
        <span>
          <span className="block text-2xl font-extrabold">משחק מהיר</span>
          <span className="block text-sm text-white/75">שאלות שמתאימות בדיוק לך</span>
        </span>
      </button>

      <div className="flex flex-wrap items-center gap-1.5">
        {SIZES.map((n) => (
          <button key={n} aria-pressed={size === n} onClick={() => setPractice((p) => ({ ...p, size: n }))} className={pill(size === n)}>
            {n}
          </button>
        ))}
        <span className="text-sm text-white/70">בעיטות</span>
        <button onClick={() => setPractice((p) => ({ ...p, relaxed: !p.relaxed }))} className={`mr-auto ${pill(false)}`}>
          {relaxed ? '🌿 בלי שעון' : '⏱ עם שעון'}
        </button>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">🎯 או בוחרים נושא</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {materialFor(grade).map((topic) => {
            const on = topics.includes(topic.id)
            return (
              <button
                key={topic.id}
                aria-pressed={on}
                onClick={() => toggle(topic.id)}
                className={`flex min-h-16 cursor-pointer items-center gap-2 rounded-2xl border-2 p-2.5 text-right transition ${on ? 'border-amber-300 bg-amber-300/25' : 'border-white/10 bg-white/5 hover:bg-white/15'}`}
              >
                <span className="text-2xl">{on ? '✅' : topic.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span dir="ltr" className="block text-right text-sm leading-tight font-bold break-words">
                    {topic.title}
                  </span>
                  <span className="block text-xs leading-tight text-white/60">
                    {topic.he}
                    {grade !== 'all' && topic.grade < grade && ' · חזרה'}
                    {grade === 'all' && ` · כיתה ${GRADE_LABELS[topic.grade]}`}
                  </span>
                  {topic.id in profile.stars && <Stars value={profile.stars[topic.id]} className="text-xs" />}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {topics.length > 0 && (
        <div className="sticky bottom-0 -mx-4 border-t border-white/15 bg-indigo-950/95 px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md">
          <div className="mb-1 flex items-center gap-2 text-sm text-white/75">
            <span className="min-w-0 flex-1 truncate">{names.join(' + ')}</span>
            <button onClick={() => setPractice((p) => ({ ...p, topics: [] }))} className="min-h-9 cursor-pointer px-2 underline">
              ניקוי
            </button>
          </div>
          <div className="flex gap-3">
            <button onClick={() => onStart(practice, 'penalty')} className="btn-primary min-h-14 flex-[2] text-xl">
              ⚽ משחקים!
            </button>
            <button onClick={() => onStart(practice, 'quiz')} className="btn-ghost min-h-14 flex-1">
              📝 תרגול
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
