import { useEffect } from 'react'
import { GRADES, GRADE_LABELS, TOPICS, type Scope } from '../data/topics'
import { mysteryOf } from '../data/mysteries'
import type { Profile } from '../lib/storage'
import Creature, { TINTS } from './Creature'
import GradePicker from './GradePicker'
import Stars from './Stars'

/** One creature per grammar topic. A star in the topic, from any game, catches it. */
export default function Album({ profile, onGrade, onOpen, onBack }: { profile: Profile; onGrade: (grade: Scope) => void; onOpen: (topicId: string) => void; onBack: () => void }) {
  const grades = profile.grade === 'all' ? GRADES : [profile.grade]
  const shown = TOPICS.filter((t) => grades.includes(t.grade))
  const isCaught = (id: string) => (profile.stars[id] ?? 0) >= 1

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <div className="space-y-4 rounded-3xl bg-white p-4 text-ink sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <button onClick={onBack} className="min-h-11 cursor-pointer rounded-xl border-2 border-tile-edge px-4 font-bold">
          חזרה
        </button>
        <GradePicker grade={profile.grade} onPick={onGrade} className="border-tile-edge!" />
      </div>
      <header>
        <h1 className="font-story text-3xl">אלבום הטעויות</h1>
        <p className="mt-1 text-ink-soft">
          נתפסו {shown.filter((t) => isCaught(t.id)).length} מתוך {shown.length}. כוכב אחד בנושא, מכל משחק, תופס את הטעות שלו.
        </p>
      </header>
      {grades.map((grade) => (
        <section key={grade} className="space-y-3">
          {grades.length > 1 && <h2 className="font-story pt-2 text-xl">כיתה {GRADE_LABELS[grade]}</h2>}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {TOPICS.filter((t) => t.grade === grade).map((topic) => {
              const m = mysteryOf(topic)
              const got = isCaught(topic.id)
              return (
                <button
                  key={topic.id}
                  onClick={() => onOpen(topic.id)}
                  className="flex cursor-pointer flex-col items-center gap-1 rounded-2xl px-2 pt-4 pb-3 text-center active:translate-y-0.5"
                  style={{ background: got ? TINTS[m.color] : '#F0F2FB' }}
                >
                  <Creature body={m.body} color={m.color} size={84} hidden={!got} />
                  <span dir="ltr" className="mt-1 text-sm leading-tight font-bold">
                    {topic.title}
                  </span>
                  {got ? (
                    <>
                      <span dir="ltr" className="text-sm leading-tight">
                        <s className="block text-ink-soft">{m.wrong}</s>
                        {m.right}
                      </span>
                      <Stars value={profile.stars[topic.id] ?? 0} className="text-xs" />
                    </>
                  ) : (
                    <span className="text-sm text-ink-soft">עוד מסתתרת</span>
                  )}
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
