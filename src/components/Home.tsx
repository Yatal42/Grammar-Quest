import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import { CURRICULUM_NOTE, GRADE_LABELS, GRADES, TOPICS, type Grade } from '../data/topics'
import { BLITZ_SECONDS, BOSS_LIVES, BOSS_SIZE, levelFor, titleFor, type Mode } from '../lib/game'
import { WORD_SECONDS } from '../lib/vocabRound'
import type { Profile } from '../lib/storage'
import { DAILY_GOAL, MAX_FREEZES, dailyXp, dueFixes, openChest, streakNow, todayFor, weekDots } from '../lib/today'
import { ACHIEVEMENTS, earned } from '../lib/achievements'
import { AVATAR_RULES, PASS_STARS, bossBeaten, bossReady, isUnlocked, nextStep, pathFor, ruleLabel } from '../lib/journey'
import { sfx } from '../lib/sound'
import Stars from './Stars'

type Props = {
  profile: Profile
  onStart: (mode: Mode, topicId?: string, grade?: Grade) => void
  onAchievements: () => void
  onDictionary: () => void
  onWords: () => void
  onPenalty: (topicId?: string) => void
  onNext: () => void
  onLearn: (topicId?: string) => void
  onUpdate: (p: Profile) => void
  onReset: () => void
}

export default function Home({ profile, onStart, onAchievements, onDictionary, onWords, onPenalty, onNext, onLearn, onUpdate, onReset }: Props) {
  const [chestOpen, setChestOpen] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const [showAvatars, setShowAvatars] = useState(false)
  const { level, progress, toNext } = levelFor(profile.xp)
  const grades = GRADES.filter((g) => showAll || g <= profile.grade)
  const totalStars = Object.values(profile.stars).reduce((a, b) => a + b, 0)
  const streak = streakNow(profile)
  const xpToday = dailyXp(profile)
  const goalDone = xpToday >= DAILY_GOAL
  const step = nextStep(profile)
  const current = step.kind === 'lesson' || step.kind === 'topic' ? step.topic : undefined
  const path = pathFor(profile)
  const passed = path.filter((t) => (profile.stars[t.id] ?? 0) >= PASS_STARS).length
  const today = todayFor(profile)
  const todayTopic = today.kind === 'topic' ? TOPICS.find((topic) => topic.id === today.topicId) : undefined
  const due = dueFixes(profile).length
  const queued = profile.fixes?.length ?? 0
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
    else if (today.kind === 'penalty') onPenalty()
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
    <div className="animate-pop space-y-5">
      <header className="card p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => setShowAvatars((v) => !v)}
            title="אוסף הדמויות"
            className="animate-float cursor-pointer text-6xl"
          >
            {profile.avatar}
          </button>
          <div className="min-w-48 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-3">
              <h1 className="text-2xl font-extrabold">היי {profile.name}!</h1>
              <span className="text-amber-300">
                רמה {level} · {titleFor(level)}
              </span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-l from-amber-300 to-orange-500 transition-all"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-white/60">
              {profile.xp.toLocaleString()} XP · עוד {toNext.toLocaleString()} לרמה הבאה
            </p>
          </div>
          <div className="flex gap-2 text-center">
            <Stat label="ימים ברצף" value={`🔥 ${streak}`} hot={streak > 0} />
            <Stat label="מגני רצף" value={`🧊 ${profile.freezes ?? 0}/${MAX_FREEZES}`} />
            <Stat label="כוכבים" value={`⭐ ${totalStars}`} />
            <button onClick={onAchievements} className="cursor-pointer rounded-2xl transition hover:-translate-y-0.5">
              <Stat label="הישגים" value={`🏅 ${badges}/${ACHIEVEMENTS.length}`} />
            </button>
          </div>
        </div>

        {showAvatars && (
          <div className="animate-pop mt-4 border-t border-white/10 pt-4">
            <p className="mb-2 text-sm font-bold text-white/80">האוסף שלך · בחרו דמות</p>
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
        )}
      </header>

      <button
        onClick={onNext}
        className="card w-full cursor-pointer bg-gradient-to-l from-amber-400/35 to-orange-500/30 p-5 text-right ring-2 ring-amber-300/50 transition hover:-translate-y-1 sm:p-6"
      >
        <div className="flex items-center gap-4">
          <span className="text-5xl sm:text-6xl">{nextEmoji}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold text-amber-200">{nextLabel}</span>
            <span className="block text-2xl font-extrabold sm:text-3xl">{nextTitle}</span>
            {nextSub && (
              <span className="block text-sm text-white/60" dir={step.kind === 'boss' ? 'rtl' : 'ltr'} style={{ textAlign: 'right' }}>
                {nextSub}
              </span>
            )}
          </span>
          <span className="rounded-2xl bg-gradient-to-l from-amber-400 to-orange-500 px-5 py-3 text-lg font-extrabold text-indigo-950 shadow-lg shadow-orange-500/30">
            המשך ←
          </span>
        </div>
      </button>

      <section className="grid gap-3 sm:grid-cols-2">
        <div className={`card p-4 ${goalDone ? 'bg-emerald-500/20' : ''}`}>
          <div className="flex items-center justify-between">
            <span className="font-extrabold">{goalDone ? '🎉 היעד היומי הושג!' : '🎯 היעד של היום'}</span>
            <span className="text-sm font-bold tabular-nums text-white/80">
              {Math.min(xpToday, DAILY_GOAL)}/{DAILY_GOAL} XP
            </span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/15">
            <div
              className={`h-full rounded-full transition-all ${goalDone ? 'bg-emerald-400' : 'bg-gradient-to-l from-amber-300 to-orange-500'}`}
              style={{ width: `${Math.min(100, (xpToday / DAILY_GOAL) * 100)}%` }}
            />
          </div>
          {goalDone && !chest && (
            <button onClick={crackChest} className="btn-primary animate-float mt-3 w-full text-lg">
              🎁 לפתוח את תיבת האוצר
            </button>
          )}
          {chest && (
            <div className={`mt-3 rounded-2xl bg-amber-300/15 p-3 text-center font-bold text-amber-100 ${chestOpen ? 'animate-pop' : ''}`}>
              {chest === 'freeze' ? '🧊 בתיבה היה מגן רצף!' : `💰 בתיבה היו ${chest.slice(3)} XP בונוס!`}
            </div>
          )}
          <p className="mt-2 text-sm text-white/70">
            {goalDone
              ? `הרצף שלך: ${streak} ${streak === 1 ? 'יום' : 'ימים'}. נתראה מחר!`
              : `עוד ${DAILY_GOAL - xpToday} XP מכל משחק: ${streak > 0 ? 'הרצף ממשיך' : 'מתחילים רצף'} ונפתחת תיבת אוצר 🎁`}
          </p>
          <div className="mt-3 flex justify-between gap-1">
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
        </div>

        <button
          onClick={openToday}
          className="card cursor-pointer p-4 text-right transition hover:-translate-y-1 hover:bg-white/15"
        >
          <div className="flex items-center gap-3">
            <span className="text-4xl">{todayEmoji}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-amber-200">
                {today.done ? '✅ משימת הבונוס הושלמה' : '🎁 משימת בונוס להיום'}
              </span>
              <span className="block text-xl font-extrabold">{todayTitle}</span>
            </span>
          </div>
          <p className="mt-2 text-sm text-white/70">
            {today.done ? 'מחר מחכה משימה חדשה' : 'מסיימים אותה, והיום נספר לרצף גם בלי להגיע ליעד'}
          </p>
        </button>
      </section>

      {queued > 0 && (
        <button
          disabled={!due}
          onClick={() => onStart('review')}
          className="card flex w-full cursor-pointer items-center gap-3 p-4 text-right transition enabled:hover:-translate-y-1 enabled:hover:bg-white/15 disabled:cursor-default"
        >
          <span className="text-4xl">{due ? '🔁' : '😴'}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-extrabold">
              {due ? `חזרה על טעויות · ${due} מחכות` : 'אין טעויות לחזרה היום'}
            </span>
            <span className="block text-sm text-white/65">
              {due
                ? 'כל טעות חוזרת אחרי יום, יומיים, 4 ימים... עד שהיא נתפסת לגמרי'
                : `${queued} טעויות בתור. הן יחזרו בימים הקרובים`}
            </span>
          </span>
          {due > 0 && <span className="rounded-full bg-amber-300 px-3 py-1 font-extrabold text-indigo-950">{due}</span>}
        </button>
      )}

      <section>
        <h2 className="mb-2 text-lg font-bold">🎮 משחקים</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <GameCard emoji="⚡" title={`בליץ ${BLITZ_SECONDS} שנ'`} sub={`שיא: ${profile.blitzBest.toLocaleString()}`} tone="from-amber-500/30 to-rose-500/30" onClick={() => onStart('blitz')} />
          <GameCard emoji="🏃" title="משחק מילים" sub={`ריצה של ${WORD_SECONDS} שניות`} tone="from-sky-500/30 to-amber-400/25" onClick={onWords} />
          <GameCard emoji="⚽" title="פנדלים" sub={`ליגה ${profile.penaltyLeague ?? 1} · מהיר או לפי נושא`} tone="from-green-500/35 to-emerald-700/30" onClick={() => onPenalty()} />
          <GameCard emoji="🎲" title="אתגר מעורבב" sub={`עד כיתה ${GRADE_LABELS[profile.grade]}`} tone="from-indigo-400/30 to-violet-500/30" onClick={() => onStart('mix')} />
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-lg font-bold">📚 ללמוד</h2>
        <div className="grid grid-cols-2 gap-3">
          <GameCard emoji="📚" title="ספר החוקים" sub="כל חוקי הדקדוק" tone="from-violet-500/30 to-fuchsia-500/30" onClick={() => onLearn()} />
          <GameCard emoji="📖" title="מילון מילים" sub="אוצר מילים לפי נושאים" tone="from-emerald-500/30 to-sky-500/30" onClick={onDictionary} />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold">🗺️ המסלול שלך</h2>
            <p className="text-sm text-white/60">
              {passed} מתוך {path.length} נושאים עם {PASS_STARS}+ כוכבים
            </p>
          </div>
          <button onClick={() => setShowAll((v) => !v)} className="btn-ghost py-2 text-sm">
            {showAll ? 'רק עד הכיתה שלי' : 'הצג את כל הכיתות'}
          </button>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/15">
          <div className="h-full rounded-full bg-emerald-400 transition-all" style={{ width: `${path.length ? (passed / path.length) * 100 : 0}%` }} />
        </div>
        {grades.map((g) => {
          const topics = TOPICS.filter((t) => t.grade === g)
          return (
            <div key={g}>
              <h3 className="mb-2 text-sm font-semibold text-white/60">
                כיתה {GRADE_LABELS[g]} · {topics.filter((t) => (profile.stars[t.id] ?? 0) >= PASS_STARS).length}/{topics.length}{' '}
                {bossBeaten(profile, g) && <span title="ניצחת את הבוס">👑</span>}
              </h3>
              {topics.length === 0 ? (
                <p className="text-sm text-white/50">עדיין אין נושאים בכיתה הזו</p>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {topics.map((t) => {
                    const here = t.id === current?.id
                    const done = (profile.stars[t.id] ?? 0) >= PASS_STARS
                    return (
                      <div
                        key={t.id}
                        className={`card relative transition hover:-translate-y-1 hover:bg-white/15 ${here ? 'ring-2 ring-amber-300' : done ? 'bg-emerald-500/10' : ''}`}
                      >
                        {here && (
                          <span className="absolute -top-2.5 right-3 rounded-full bg-amber-300 px-2 py-0.5 text-xs font-extrabold text-indigo-950">
                            אתם כאן
                          </span>
                        )}
                        <button onClick={() => onStart('topic', t.id)} className="w-full cursor-pointer p-4 pt-12 text-right">
                          <div className="text-3xl">
                            {t.emoji}
                            {done && <span className="mr-1 text-lg">✅</span>}
                          </div>
                          <div className="mt-1 font-bold break-words" dir="ltr" style={{ textAlign: 'right' }}>
                            {t.title}
                          </div>
                          <div className="text-sm text-white/60">{t.he}</div>
                          <Stars value={profile.stars[t.id] ?? 0} className="mt-2 text-lg" />
                        </button>
                        <div className="absolute top-2 left-2 flex gap-1">
                          <button
                            onClick={() => onPenalty(t.id)}
                            title="פנדלים על הנושא"
                            aria-label={`פנדלים על ${t.he}`}
                            className="flex min-h-11 min-w-11 items-center justify-center rounded-full bg-emerald-500/30 text-lg hover:bg-emerald-500/50"
                          >
                            ⚽
                          </button>
                          <button
                            onClick={() => onLearn(t.id)}
                            className="flex min-h-11 items-center rounded-full bg-white/10 px-3 text-sm text-white/80 hover:bg-white/25"
                          >
                            📖 למדו
                          </button>
                        </div>
                      </div>
                    )
                  })}
                  <BossCard
                    grade={g}
                    ready={bossReady(profile, g)}
                    beaten={bossBeaten(profile, g)}
                    starred={topics.filter((t) => (profile.stars[t.id] ?? 0) >= 1).length}
                    total={topics.length}
                    onFight={() => onStart('boss', undefined, g)}
                  />
                </div>
              )}
            </div>
          )
        })}
      </section>

      <footer className="flex flex-wrap items-center justify-center gap-3 pt-4 text-sm">
        <select
          value={profile.grade}
          onChange={(e) => {
            const grade = GRADES.find((g) => String(g) === e.target.value)
            if (grade) onUpdate({ ...profile, grade })
          }}
          className="btn-ghost py-2"
        >
          {GRADES.map((g) => (
            <option key={g} value={g} className="text-black">
              כיתה {GRADE_LABELS[g]}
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
      </footer>
      <p className="text-center text-xs text-white/40">{CURRICULUM_NOTE}</p>
    </div>
  )
}

function Stat({ label, value, hot }: { label: string; value: string; hot?: boolean }) {
  return (
    <div className={`rounded-2xl px-3 py-2 ${hot ? 'bg-orange-500/30' : 'bg-white/10'}`}>
      <div className="text-lg font-bold whitespace-nowrap">{value}</div>
      <div className="text-xs text-white/60">{label}</div>
    </div>
  )
}

function GameCard({ emoji, title, sub, tone, onClick }: { emoji: string; title: string; sub: string; tone: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`card cursor-pointer bg-gradient-to-br p-4 text-right transition hover:-translate-y-1 ${tone}`}
    >
      <div className="text-3xl">{emoji}</div>
      <div className="mt-1 text-lg font-extrabold">{title}</div>
      <div className="text-sm text-white/70">{sub}</div>
    </button>
  )
}

function BossCard(props: { grade: Grade; ready: boolean; beaten: boolean; starred: number; total: number; onFight: () => void }) {
  const { ready, beaten, starred, total, onFight } = props
  return (
    <button
      disabled={!ready}
      onClick={onFight}
      className={`card flex cursor-pointer flex-col items-start p-4 text-right transition enabled:hover:-translate-y-1 disabled:cursor-default ${beaten ? 'bg-amber-400/20 ring-2 ring-amber-300/70' : ready ? 'bg-gradient-to-br from-rose-500/40 to-purple-700/40 ring-2 ring-rose-400/70' : 'bg-black/20'}`}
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
