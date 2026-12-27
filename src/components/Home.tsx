import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import { CURRICULUM_NOTE, GRADE_LABELS, GRADES, TOPICS, materialFor, type Grade } from '../data/topics'
import { BLITZ_SECONDS, BOSS_LIVES, BOSS_SIZE, levelFor, titleFor, type Mode } from '../lib/game'
import type { Profile, TopicMode } from '../lib/storage'
import { DAILY_GOAL, MAX_FREEZES, dailyXp, dueFixes, openChest, streakNow, todayFor, weekDots } from '../lib/today'
import { ACHIEVEMENTS, earned } from '../lib/achievements'
import { AVATAR_RULES, PASS_STARS, bossBeaten, bossReady, isUnlocked, nextStep, ruleLabel } from '../lib/journey'
import { sfx } from '../lib/sound'
import Stars from './Stars'
import { DEFAULT_PRACTICE } from './PracticeSetup'

type Props = {
  profile: Profile
  onStart: (mode: Mode, topicId?: string, grade?: Grade) => void
  onAchievements: () => void
  onDictionary: () => void
  onWords: () => void
  onQuickPenalty: () => void
  onSetup: () => void
  onNext: () => void
  onTopic: (topicId: string, mode: TopicMode) => void
  onUpdate: (p: Profile) => void
  onReset: () => void
}

const TOPIC_MODES: { mode: TopicMode; label: string }[] = [
  { mode: 'penalty', label: '⚽ פנדלים' },
  { mode: 'quiz', label: '📝 תרגול' },
  { mode: 'read', label: '📖 הסבר' },
]

/** Three goals, one tap each: continue, play, or pick a topic. Everything else sits behind the profile. */
export default function Home({ profile, onStart, onAchievements, onDictionary, onWords, onQuickPenalty, onSetup, onNext, onTopic, onUpdate, onReset }: Props) {
  const [chestOpen, setChestOpen] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [viewGrade, setViewGrade] = useState<Grade>(profile.grade)
  const mode = profile.topicMode ?? 'penalty'
  const { size, relaxed } = profile.practice ?? DEFAULT_PRACTICE
  const { level, progress, toNext } = levelFor(profile.xp)
  const totalStars = Object.values(profile.stars).reduce((a, b) => a + b, 0)
  const streak = streakNow(profile)
  const xpToday = dailyXp(profile)
  const goalDone = xpToday >= DAILY_GOAL
  const step = nextStep(profile)
  const current = step.kind === 'lesson' || step.kind === 'topic' ? step.topic : undefined
  const today = todayFor(profile)
  const gradeTopics = TOPICS.filter((t) => t.grade === viewGrade)
  const todayTopic = today.kind === 'topic' ? TOPICS.find((topic) => topic.id === today.topicId) : undefined
  const due = dueFixes(profile).length
  const badges = earned(profile).length
  const chest = profile.daily?.date === todayFor(profile).date ? profile.daily?.chest : undefined

  const crackChest = () => {
    const opened = openChest(profile)
    if (!opened) return
    sfx.win()
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.45 } })
    setChestOpen(true)
    onUpdate(opened.profile)
  }

  useEffect(() => {
    if (!goalDone || profile.daily?.celebrated) return
    sfx.win()
    confetti({ particleCount: 120, spread: 90, origin: { y: 0.35 } })
    onUpdate({ ...profile, daily: { ...profile.daily!, celebrated: true } })
  }, [goalDone, profile, onUpdate])

  const openToday = () => {
    if (today.kind === 'words') onWords()
    else if (today.kind === 'penalty') onQuickPenalty()
    else if (today.kind === 'topic' && todayTopic) onStart('topic', todayTopic.id)
    else onStart('blitz')
  }
  const [todayEmoji, todayTitle] =
    today.kind === 'blitz'
      ? ['⚡', `בליץ ${BLITZ_SECONDS} שניות`]
      : today.kind === 'words'
        ? ['🏃', 'משחק מילים']
        : today.kind === 'penalty'
          ? ['⚽', `פנדלים · ליגה ${profile.penaltyLeague ?? 1}`]
          : [todayTopic?.emoji ?? '🎯', todayTopic?.he ?? 'נושא לחיזוק']

  const nextLabel =
    step.kind === 'lesson'
      ? 'נושא חדש! מתחילים בשיעור קצר'
      : step.kind === 'topic'
        ? 'ממשיכים לתרגל'
        : step.kind === 'boss'
          ? 'כל הנושאים עברו. הגיע הזמן לבוס!'
          : 'סיימת את כל המסלול! אתגר מעורבב'
  const nextEmoji = step.kind === 'mix' ? '🎲' : step.kind === 'boss' ? '🐉' : step.topic.emoji
  const nextTitle = step.kind === 'mix' ? 'אתגר מעורבב' : step.kind === 'boss' ? `הבוס של כיתה ${GRADE_LABELS[step.grade]}` : step.topic.he
  const nextSub = step.kind === 'boss' ? `${BOSS_SIZE} שאלות · ${BOSS_LIVES} חיים` : step.kind === 'mix' ? '' : step.topic.title

  return (
    <div className="animate-pop space-y-4">
      <header className={`card p-4 ${goalDone ? 'bg-emerald-500/20' : ''}`}>
        <button
          onClick={() => setShowProfile((v) => !v)}
          aria-expanded={showProfile}
          title="הפרופיל שלי"
          className="flex w-full cursor-pointer items-center gap-3 text-right"
        >
          <span className="text-5xl">{profile.avatar}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-xl font-extrabold">היי {profile.name}!</span>
            <span className="block text-sm text-amber-300">
              רמה {level} · {titleFor(level)}
            </span>
          </span>
          <span className={`rounded-2xl px-3 py-2 font-bold whitespace-nowrap ${streak > 0 ? 'bg-orange-500/30' : 'bg-white/10'}`} title="ימים ברצף">
            🔥 {streak}
          </span>
          <span className="text-white/60">{showProfile ? '▲' : '▼'}</span>
        </button>

        <div className="mt-3 flex items-center gap-3 text-sm font-bold">
          <span className="whitespace-nowrap">{goalDone ? '🎉 היעד הושג' : '🎯 היעד היומי'}</span>
          <span className="h-3 flex-1 overflow-hidden rounded-full bg-white/15">
            <span
              className={`block h-full rounded-full transition-all ${goalDone ? 'bg-emerald-400' : 'bg-gradient-to-l from-amber-300 to-orange-500'}`}
              style={{ width: `${Math.min(100, (xpToday / DAILY_GOAL) * 100)}%` }}
            />
          </span>
          <span className="tabular-nums text-white/80">
            {Math.min(xpToday, DAILY_GOAL)}/{DAILY_GOAL}
          </span>
        </div>
        {goalDone && !chest && (
          <button onClick={crackChest} className="btn-primary mt-3 w-full text-lg">
            🎁 לפתוח את תיבת האוצר
          </button>
        )}
        {chest && chestOpen && (
          <div className="animate-pop mt-3 rounded-2xl bg-amber-300/15 p-3 text-center font-bold text-amber-100">
            {chest === 'freeze' ? '🧊 בתיבה היה מגן רצף!' : `💰 בתיבה היו ${chest.slice(3)} XP בונוס!`}
          </div>
        )}

        {showProfile && (
          <div className="animate-pop mt-4 space-y-4 border-t border-white/10 pt-4">
            <div className="flex justify-between gap-1">
              {weekDots(profile).map((dot) => (
                <div key={dot.key} className="flex flex-col items-center gap-1">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-sm ${dot.played ? 'bg-orange-500' : dot.frozen ? 'bg-sky-400/60' : 'bg-white/10'} ${dot.today ? 'ring-2 ring-amber-300' : ''}`}
                  >
                    {dot.played ? '🔥' : dot.frozen ? '🧊' : ''}
                  </span>
                  <span className="text-[11px] text-white/50">{dot.label}</span>
                </div>
              ))}
            </div>
            <div>
              <div className="h-3 overflow-hidden rounded-full bg-white/15">
                <div className="h-full rounded-full bg-gradient-to-l from-amber-300 to-orange-500" style={{ width: `${Math.round(progress * 100)}%` }} />
              </div>
              <p className="mt-1 text-xs text-white/60">
                {profile.xp.toLocaleString()} XP · עוד {toNext.toLocaleString()} לרמה הבאה
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <Stat label="כוכבים" value={`⭐ ${totalStars}`} />
              <Stat label="מגני רצף" value={`🧊 ${profile.freezes ?? 0}/${MAX_FREEZES}`} />
              <button onClick={onAchievements} className="cursor-pointer rounded-2xl ring-1 ring-white/25 hover:bg-white/10">
                <Stat label="הישגים ←" value={`🏅 ${badges}/${ACHIEVEMENTS.length}`} />
              </button>
            </div>
            <div>
              <p className="mb-2 text-sm font-bold text-white/80">בחרו דמות</p>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-7">
              {AVATAR_RULES.map((rule) => {
                const open = isUnlocked(rule, profile)
                return (
                  <button
                    key={rule.avatar}
                    disabled={!open}
                    onClick={() =>
                      onUpdate({
                        ...profile,
                        avatar: rule.avatar,
                        ownedAvatars: [...new Set([...(profile.ownedAvatars ?? []), profile.avatar])],
                      })
                    }
                    className={`relative flex min-h-16 cursor-pointer flex-col items-center justify-center rounded-2xl p-1 transition disabled:cursor-default ${rule.avatar === profile.avatar ? 'bg-amber-400/30 ring-2 ring-amber-400' : open ? 'bg-white/10 hover:bg-white/20' : 'bg-black/20'}`}
                  >
                    <span className={`text-3xl ${open ? '' : 'opacity-25 grayscale'}`}>{rule.avatar}</span>
                    {!open && <span className="text-[10px] leading-tight text-white/60">🔒 {ruleLabel(rule)}</span>}
                  </button>
                )
              })}
            </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <select
                aria-label="הכיתה שלי"
                value={profile.grade}
                onChange={(e) => {
                  const grade = GRADES.find((g) => String(g) === e.target.value)
                  if (!grade) return
                  onUpdate({ ...profile, grade })
                  setViewGrade(grade)
                }}
                className="btn-ghost py-2"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g} className="text-black">
                    אני בכיתה {GRADE_LABELS[g]}
                  </option>
                ))}
              </select>
              <button onClick={() => onUpdate({ ...profile, sound: !profile.sound })} className="btn-ghost py-2">
                {profile.sound ? '🔊 צלילים' : '🔇 צלילים'}
              </button>
              <button
                onClick={() => confirm('למחוק את כל ההתקדמות ולהתחיל מחדש?') && onReset()}
                className="btn-ghost py-2 text-white/60"
              >
                איפוס
              </button>
            </div>
            <p className="text-xs text-white/40">{CURRICULUM_NOTE}</p>
          </div>
        )}
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
      <button
        onClick={onNext}
        className="card w-full cursor-pointer bg-gradient-to-l from-amber-400/35 to-orange-500/30 p-5 text-right ring-2 ring-amber-300/50 transition hover:-translate-y-1"
      >
        <div className="flex items-center gap-4">
          <span className="text-5xl">{nextEmoji}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold text-amber-200">{nextLabel}</span>
            <span className="block text-2xl font-extrabold">{nextTitle}</span>
            {nextSub && (
              <span className="block text-sm text-white/60" dir={step.kind === 'boss' ? 'rtl' : 'ltr'} style={{ textAlign: 'right' }}>
                {nextSub}
              </span>
            )}
          </span>
          <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-l from-amber-400 to-orange-500 text-2xl font-extrabold text-indigo-950">
            ←
          </span>
        </div>
      </button>

        <div className="card relative bg-gradient-to-l from-green-500/45 to-emerald-700/40 ring-2 ring-emerald-300/40 transition hover:-translate-y-1">
          <button onClick={onQuickPenalty} className="flex h-full w-full cursor-pointer items-center gap-4 p-5 pl-20 text-right">
            <span className="text-5xl">⚽</span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-emerald-200">משחקים עכשיו · ליגה {profile.penaltyLeague ?? 1}</span>
              <span className="block text-2xl font-extrabold">פנדלים</span>
              <span className="block text-sm text-white/70">
                {size} בעיטות · {relaxed ? 'בלי שעון' : 'עם שעון'}
              </span>
            </span>
          </button>
          <button
            onClick={onSetup}
            title="אורך, שעון וכמה נושאים"
            aria-label="הגדרות פנדלים: אורך, שעון וכמה נושאים"
            className="absolute top-1/2 left-4 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/20 text-xl hover:bg-black/40"
          >
            ⚙️
          </button>
        </div>
      </div>

      {!today.done && (
        <button onClick={openToday} className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 text-right text-sm hover:bg-white/15">
          <span className="font-bold text-amber-200">🎁 בונוס להיום:</span>
          <span className="min-w-0 flex-1 truncate font-bold">
            {todayEmoji} {todayTitle}
          </span>
          <span aria-hidden>←</span>
        </button>
      )}

      <div className={`grid gap-2 ${due > 0 ? 'grid-cols-4' : 'grid-cols-3'}`}>
        {due > 0 && <SmallCard emoji="🔁" title={`${due} טעויות`} onClick={() => onStart('review')} />}
        <SmallCard emoji="🏃" title="מילים" onClick={onWords} />
        <SmallCard emoji="⚡" title="בליץ" onClick={() => onStart('blitz')} />
        <SmallCard emoji="📖" title="מילון" onClick={onDictionary} />
      </div>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold">🎯 בוחרים נושא</h2>
          <select
            aria-label="נושאים של כיתה"
            value={viewGrade}
            onChange={(e) => setViewGrade(GRADES.find((g) => String(g) === e.target.value) ?? viewGrade)}
            className="btn-ghost py-2 text-sm"
          >
            {GRADES.map((g) => (
              <option key={g} value={g} className="text-black">
                כיתה {GRADE_LABELS[g]}
              </option>
            ))}
          </select>
        </div>
        <div role="group" aria-label="מה עושים בנושא" className="grid grid-cols-3 gap-1 rounded-2xl bg-black/20 p-1">
          {TOPIC_MODES.map((option) => (
            <button
              key={option.mode}
              aria-pressed={mode === option.mode}
              onClick={() => onUpdate({ ...profile, topicMode: option.mode })}
              className={`min-h-11 cursor-pointer rounded-xl font-bold transition ${mode === option.mode ? 'bg-amber-300 text-indigo-950' : 'text-white/80 hover:bg-white/10'}`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {materialFor(viewGrade).map((t) => (
            <button
              key={t.id}
              onClick={() => onTopic(t.id, mode)}
              className={`card flex min-h-16 cursor-pointer items-center gap-2 p-3 text-right transition hover:-translate-y-0.5 hover:bg-white/20 ${t.id === current?.id ? 'ring-2 ring-amber-300' : (profile.stars[t.id] ?? 0) >= PASS_STARS ? 'bg-emerald-500/15' : ''}`}
            >
              <span className="text-2xl">{t.emoji}</span>
              <span className="min-w-0 flex-1">
                <span dir="ltr" className="block text-right text-sm leading-tight font-bold break-words">
                  {t.title}
                </span>
                <span className="block text-xs leading-tight text-white/60">
                  {t.he}
                  {t.grade < viewGrade && ' · חזרה'}
                </span>
                {t.id in profile.stars && <Stars value={profile.stars[t.id]} className="text-xs" />}
              </span>
            </button>
          ))}
          {viewGrade <= profile.grade && gradeTopics.length > 0 && (
            <BossCard
              grade={viewGrade}
              ready={bossReady(profile, viewGrade)}
              beaten={bossBeaten(profile, viewGrade)}
              starred={gradeTopics.filter((t) => (profile.stars[t.id] ?? 0) >= 1).length}
              total={gradeTopics.length}
              onFight={() => onStart('boss', undefined, viewGrade)}
            />
          )}
        </div>
      </section>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/10 px-3 py-2">
      <div className="text-lg font-bold whitespace-nowrap">{value}</div>
      <div className="text-xs text-white/60">{label}</div>
    </div>
  )
}

function SmallCard({ emoji, title, onClick }: { emoji: string; title: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="card flex min-h-16 cursor-pointer flex-col items-center justify-center gap-0.5 p-2 transition hover:-translate-y-0.5 hover:bg-white/20 sm:flex-row sm:gap-2">
      <span className="text-2xl">{emoji}</span>
      <span className="text-sm font-bold">{title}</span>
    </button>
  )
}

function BossCard(props: { grade: Grade; ready: boolean; beaten: boolean; starred: number; total: number; onFight: () => void }) {
  const { ready, beaten, starred, total, onFight } = props
  return (
    <button
      disabled={!ready}
      onClick={onFight}
      className={`card flex cursor-pointer flex-col items-start p-3 text-right transition enabled:hover:-translate-y-1 disabled:cursor-default ${beaten ? 'bg-amber-400/20 ring-2 ring-amber-300/70' : ready ? 'bg-gradient-to-br from-rose-500/40 to-purple-700/40 ring-2 ring-rose-400/70' : 'bg-black/20'}`}
    >
      <div className={`text-3xl ${ready || beaten ? '' : 'opacity-40 grayscale'}`}>{beaten ? '👑' : '🐉'}</div>
      <div className="mt-1 font-extrabold">{beaten ? 'הבוס נוצח!' : 'הבוס של הכיתה'}</div>
      <div className="text-sm text-white/65">
        {beaten
          ? 'אפשר להילחם שוב בשביל XP'
          : ready
            ? `${BOSS_SIZE} שאלות · ${BOSS_LIVES} חיים`
            : `🔒 כוכב בכל נושא · ${starred}/${total}`}
      </div>
    </button>
  )
}
