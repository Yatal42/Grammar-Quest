import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GRADE_LABELS, TOPICS, type Grade, type Topic } from '../data/topics'
import { LESSONS, type LessonTable } from '../data/lessons'
import { buildWarmup, type PlayItem } from '../lib/game'
import Game, { type GameResult } from './Game'
import Icon from './Icon'
import TopicCreature from './TopicCreature'
import type { IconName } from './Icon'

type Props = {
  topic: Topic
  grade: Grade
  avatar: string
  /** Straight to the page, without the warmup questions. */
  read?: boolean
  onPractice: () => void
  onPenalty: () => void
  onBack: () => void
  onOpen: (topicId: string) => void
  onScore?: (result: GameResult) => void
}

const LATIN = /((?:['’][A-Za-z]|[A-Za-z])[A-Za-z0-9'’\-/.…!?,:=+() ]*[A-Za-z0-9'’!?…])/g
const HEBREW = /[\u0590-\u05FF]/

export function Rich({ text, className = 'font-semibold text-ink' }: { text: string; className?: string }) {
  return (
    <>
      {text.split(LATIN).map((p, i) =>
        i % 2 ? (
          <span key={i} dir="ltr" className={className}>
            {p}
          </span>
        ) : (
          p
        ),
      )}
    </>
  )
}

function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = 0.9
  speechSynthesis.speak(u)
}

function SpeakButton({ text }: { text: string }) {
  return (
    <button
      onClick={() => speak(text)}
      title="השמעה"
      className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-tile-edge bg-white text-lg hover:bg-tile"
    >
      <Icon name="sound" />
    </button>
  )
}

function English({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div dir="ltr" className={`flex items-center gap-2 text-left ${className}`}>
      <span className="font-semibold">{text}</span>
      <SpeakButton text={text} />
    </div>
  )
}

function Section({ icon, title, children, className = '' }: { icon: IconName; title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`card p-5 sm:p-6 ${className}`}>
      <h2 className="mb-4 text-xl font-extrabold">
        <Icon name={icon} /> {title}
      </h2>
      {children}
    </section>
  )
}

function chipClass(part: string) {
  if (part === '?') return 'bg-tile text-ink'
  if (/not|n't/.test(part)) return 'bg-bad-soft text-bad border-bad-line'
  if (/^(נושא|אדם|דבר|מקום|מבצע)$/.test(part)) return 'bg-tile text-ink border-tile-edge'
  if (/^(V|פועל|תואר|שם עצם)/.test(part)) return 'bg-good-soft text-good border-go'
  if (!/[A-Za-z]/.test(part)) return 'bg-tile text-ink border-tile-edge'
  return 'bg-sun-soft text-ink border-sun-edge'
}

const LEGEND = [
  { label: 'נושא', cls: chipClass('נושא') },
  { label: 'מילת עזר', cls: chipClass('am') },
  { label: 'פועל', cls: chipClass('V1') },
  { label: 'שלילה', cls: chipClass('not') },
]

function Table({ table }: { table: LessonTable }) {
  return (
    <div className="space-y-2">
      {table.title && <h3 className="font-bold text-ink">{table.title}</h3>}
      <div className="overflow-x-auto rounded-2xl border border-tile-edge">
        <table className="w-full text-right text-sm sm:text-base">
          <thead className="bg-tile">
            <tr>
              {table.head.map((h, i) => (
                <th key={i} className="px-3 py-2 font-bold">
                  <Rich text={h} className="text-ink" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={r} className="border-t border-tile-edge odd:bg-tile">
                {row.map((cell, c) => (
                  <td key={c} className={`px-3 py-2 ${c === 0 ? 'font-semibold' : ''}`}>
                    {HEBREW.test(cell) ? <Rich text={cell} className="" /> : <span dir="ltr">{cell}</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function Lesson({ topic, grade, avatar, read, onPractice, onPenalty, onBack, onOpen, onScore }: Props) {
  const lesson = LESSONS[topic.id]
  const visible = TOPICS.filter((t) => t.grade <= Math.max(grade, topic.grade))
  const idx = visible.findIndex((t) => t.id === topic.id)
  const prev = visible[idx - 1]
  const next = visible[idx + 1]
  const [phase, setPhase] = useState<'play' | 'read'>(read ? 'read' : 'play')
  const [round] = useState<PlayItem[]>(() => buildWarmup(topic))
  const [misses, setMisses] = useState<PlayItem[]>([])
  const seenTopic = useRef(topic.id)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    if (seenTopic.current !== topic.id) {
      seenTopic.current = topic.id
      setMisses([])
      setPhase('read')
    }
    return () => {
      if ('speechSynthesis' in window) speechSynthesis.cancel()
    }
  }, [topic.id, topic])

  if (phase === 'play' && round.length > 0) {
    return (
      <Game
        key={topic.id}
        mode="topic"
        items={round}
        avatar={avatar}
        finishLabel="אל החוק"
        onQuit={onBack}
        onFinish={(result) => {
          setMisses(result.mistakes.map((miss) => miss.item))
          onScore?.(result)
          setPhase('read')
          window.scrollTo({ top: 0 })
        }}
      />
    )
  }

  return (
    <div key={topic.id} className="animate-pop mx-auto max-w-3xl space-y-5">
      <button onClick={onBack} className="btn-ghost text-sm">
        <Icon name="back" /> חזרה
      </button>

      {misses.length > 0 ? (
        <div className="card !bg-sun-soft p-5">
          <h2 className="mb-3 text-xl font-extrabold">החוק שמתחבר למה שפספסת</h2>
          <ul className="space-y-3">
            {misses.map((miss) => (
              <li key={miss.sig}>
                <p dir="ltr" className="text-left font-bold text-good">
                  {miss.correct}
                </p>
                <p className="mt-1 text-ink">{miss.question.e}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        !read && <p className="text-center font-bold text-good">שלוש נכונות! אפשר לקרוא את החוק, או ישר לשחק.</p>
      )}

      <header className="card p-6">
        <div className="flex items-center gap-4">
          <TopicCreature topic={topic} size={76} />
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl font-extrabold" dir="ltr" style={{ textAlign: 'right' }}>
              {topic.title}
            </h1>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-ink-soft">
              <span>{topic.he}</span>
              <span className="rounded-full bg-tile px-2 py-0.5 text-xs">כיתה {GRADE_LABELS[topic.grade]}</span>
            </div>
          </div>
        </div>
        <div className="mt-5">
          <h2 className="mb-2 text-lg font-extrabold">מה זה?</h2>
          <p className="text-lg leading-relaxed text-ink">
            <Rich text={lesson?.what ?? topic.tip} />
          </p>
        </div>
      </header>

      {!lesson && (
        <div className="card p-5 text-ink-soft">הדף המלא לנושא הזה בדרך. בינתיים, הטיפ למעלה מסכם את העיקר!</div>
      )}

      {lesson && (
        <>
          <Section icon="target" title="מתי משתמשים?">
            <div className="grid gap-3 sm:grid-cols-2">
              {lesson.uses.map((u, i) => (
                <div key={i} className="rounded-2xl bg-tile p-4">
                  <div className="font-bold text-ink">
                    <Rich text={u.use} className="text-ink" />
                  </div>
                  <English text={u.en} className="mt-2 text-lg" />
                  <div className="mt-1 text-sm text-ink-soft">{u.he}</div>
                </div>
              ))}
            </div>
          </Section>

          <Section icon="build" title="איך בונים?">
            <div className="space-y-4">
              {lesson.build.map((f, i) => (
                <div key={i} className="rounded-2xl bg-tile p-4">
                  <div className="mb-2 text-sm font-bold text-ink-soft">
                    <Rich text={f.label} />
                  </div>
                  <div dir="ltr" className="flex flex-wrap items-center gap-1.5">
                    {f.parts.map((p, j) => (
                      <span key={j} className="contents">
                        {j > 0 && <span className="text-ink-soft">+</span>}
                        <span className={`rounded-xl border px-3 py-1 font-bold ${chipClass(p)}`}>{p}</span>
                      </span>
                    ))}
                  </div>
                  <English text={f.ex} className="mt-3 text-ink" />
                </div>
              ))}
              <div className="flex flex-wrap gap-2 text-xs">
                {LEGEND.map((l) => (
                  <span key={l.label} className={`rounded-lg border px-2 py-0.5 ${l.cls}`}>
                    {l.label}
                  </span>
                ))}
              </div>
              {lesson.tables?.map((t, i) => <Table key={i} table={t} />)}
            </div>
          </Section>

          {lesson.signals && (
            <Section icon="bulb" title={lesson.signalsTitle ?? 'מילים מסמנות'}>
              <div dir="ltr" className="flex flex-wrap gap-2">
                {lesson.signals.map((s) => (
                  <span key={s} className="rounded-full bg-tile px-3 py-1 font-semibold text-ink">
                    {s}
                  </span>
                ))}
              </div>
            </Section>
          )}

          {lesson.spelling && (
            <Section icon="pencil" title="כללי כתיב">
              <ul className="space-y-3">
                {lesson.spelling.map((s, i) => (
                  <li key={i} className="rounded-2xl bg-tile p-3">
                    <div className="font-semibold">
                      <Rich text={s.rule} />
                    </div>
                    <div dir="ltr" className="mt-1 text-left text-good">
                      {s.ex}
                    </div>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section icon="alert" title="טעויות נפוצות" className={misses.length ? 'ring-2 ring-sun-edge' : ''}>
            <div className="space-y-3">
              {lesson.mistakes.map((m, i) => (
                <div key={i} className="rounded-2xl bg-tile p-4">
                  <div dir="ltr" className="flex items-center gap-2 text-left text-bad">
                    <Icon name="close" />
                    <span className="line-through decoration-bad-line">{m.bad}</span>
                  </div>
                  <div dir="ltr" className="mt-1 flex items-center gap-2 text-left font-semibold text-good">
                    <Icon name="check" />
                    <span>{m.good}</span>
                    <SpeakButton text={m.good} />
                  </div>
                  <div className="mt-2 text-sm text-ink-soft">
                    <Rich text={m.why} />
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <div className="card !bg-sun-soft p-5 text-lg text-ink">
            <div className="mb-1 font-extrabold text-ink">לזכור!</div>
            <Rich text={lesson.remember} />
          </div>
        </>
      )}

      <div className="flex gap-3">
        {prev && (
          <button onClick={() => onOpen(prev.id)} className="btn-ghost min-w-0 flex-1 text-sm">
            {prev.he}
          </button>
        )}
        {next && (
          <button onClick={() => onOpen(next.id)} className="btn-ghost min-w-0 flex-1 text-sm">
            {next.he}
          </button>
        )}
      </div>

      <div className="sticky bottom-0 -mx-4 flex gap-3 border-t border-tile-edge bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <button onClick={onPenalty} className="btn-ghost min-h-12 flex-1 text-lg">
          <Icon name="goal" /> פנדלים
        </button>
        <button onClick={onPractice} className="btn-primary min-h-12 flex-1 text-lg">
          לתרגל
        </button>
      </div>
    </div>
  )
}
