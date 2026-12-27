import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import { CURRICULUM_NOTE, GRADE_LABELS, TOPICS, materialGroups, type Grade, type Topic } from '../data/topics'
import { BLITZ_SECONDS, BOSS_LIVES, BOSS_SIZE, levelFor, titleFor, type Mode } from '../lib/game'
import type { Profile, TopicMode } from '../lib/storage'
import { DAILY_GOAL, MAX_FREEZES, dailyXp, openChest, streakNow, todayFor, weekDots, withGrade } from '../lib/today'
import { ACHIEVEMENTS, earned } from '../lib/achievements'
import { AVATAR_RULES, PASS_STARS, bossBeaten, bossReady, isUnlocked, nextStep, nextTopic, pathFor, ruleLabel } from '../lib/journey'
import { sfx } from '../lib/sound'
import Stars from './Stars'
import GradePicker from './GradePicker'
import Creature from './Creature'
import Scene from './Scene'
import { mysteryOf } from '../data/mysteries'

type Props = {
  profile: Profile
  onStart: (mode: Mode, topicId?: string, grade?: Grade) => void
  onAchievements: () => void
  onDictionary: () => void
  onLists: () => void
  onWords: () => void
  onPassages: (kind: 'read' | 'listen') => void
  onQuickPenalty: () => void
  onSetup: () => void
  onTopic: (topicId: string, mode: TopicMode) => void
  onUpdate: (p: Profile) => void
  onAlbum: () => void
  onReset: () => void
}

const TOPIC_MODES: { mode: TopicMode; label: string }[] = [
  { mode: 'case', label: 'תעלומה' },
  { mode: 'penalty', label: 'פנדלים' },
  { mode: 'quiz', label: 'תרגול' },
  { mode: 'read', label: 'הסבר' },
]

/** Play right away, or pick a topic: one tap each. One grade choice decides everything shown here. */
export default function Home({ profile, onStart, onAchievements, onDictionary, onLists, onWords, onPassages, onQuickPenalty, onSetup, onTopic, onUpdate, onAlbum, onReset }: Props) {
  const [chestOpen, setChestOpen] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const mode = profile.topicMode ?? 'case'
  const { level, progress, toNext } = levelFor(profile.xp)
  const totalStars = Object.values(profile.stars).reduce((a, b) => a + b, 0)
  const streak = streakNow(profile)
  const xpToday = dailyXp(profile)
  const goalDone = xpToday >= DAILY_GOAL
  const step = nextStep(profile)
  const current = step.kind === 'lesson' || step.kind === 'topic' ? step.topic : undefined
  const today = todayFor(profile)
  const path = pathFor(profile)
  const caseTopic = current ?? nextTopic(profile) ?? path[new Date().getDate() % path.length]
  const todayTopic = today.kind === 'topic' ? TOPICS.find((topic) => topic.id === today.topicId) : undefined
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


  return (
    <div className="animate-pop space-y-4">
      <header className={`card p-4 ${goalDone ? 'bg-emerald-500/20' : ''}`}>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowProfile((v) => !v)}
            aria-expanded={showProfile}
            title="הפרופיל שלי"
            className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-right sm:gap-3"
          >
            <span className="text-4xl sm:text-5xl">{profile.avatar}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-lg font-extrabold sm:text-xl">היי {profile.name}!</span>
              <span className="block text-sm text-amber-300">
                רמה {level} · {titleFor(level)}
              </span>
            </span>
            <span className={`rounded-2xl px-2 py-2 font-bold whitespace-nowrap sm:px-3 ${streak > 0 ? 'bg-orange-500/30' : 'bg-white/10'}`} title="ימים ברצף">
              🔥 {streak}
            </span>
            <span className="text-white/60">{showProfile ? '▲' : '▼'}</span>
          </button>
          <GradePicker grade={profile.grade} onPick={(grade) => onUpdate(withGrade(profile, grade))} />
        </div>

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
              <button onClick={() => onUpdate({ ...profile, sound: !profile.sound })} className="btn-ghost py-2">
                {profile.sound ? '🔊 צלילים' : '🔇 צלילים'}
              </button>
              <button
                onClick={() => confirm('למחוק את כל ההתקדמות ורשימות המילים ולהתחיל מחדש?') && onReset()}
                className="btn-ghost py-2 text-white/60"
              >
                איפוס
              </button>
            </div>
            <p className="text-xs text-white/40">{CURRICULUM_NOTE}</p>
          </div>
        )}
      </header>

      {caseTopic && <NextCase topic={caseTopic} onOpen={() => onTopic(caseTopic.id, 'case')} onAlbum={onAlbum} />}

      {!today.done && (
        <button onClick={openToday} className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 text-right text-sm hover:bg-white/15">
          <span className="font-bold text-amber-200">🎁 בונוס להיום:</span>
          <span className="min-w-0 flex-1 truncate font-bold">
            {todayEmoji} {todayTitle}
          </span>
          <span aria-hidden>←</span>
        </button>
      )}

      <div className="grid grid-cols-4 gap-2">
        <SmallCard emoji="⚽" title="פנדלים" onClick={onQuickPenalty} />
        <SmallCard emoji="🏃" title="מילים" onClick={onWords} />
        <SmallCard emoji="⚡" title="בליץ" onClick={() => onStart('blitz')} />
        <SmallCard emoji="⚙️" title="בהתאמה" onClick={onSetup} />
        <SmallCard emoji="📰" title="קריאה" onClick={() => onPassages('read')} />
        <SmallCard emoji="🎧" title="האזנה" onClick={() => onPassages('listen')} />
        <SmallCard emoji="📖" title="מילון" onClick={onDictionary} />
        <SmallCard emoji="🗂️" title="רשימות" onClick={onLists} />
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">🎯 בוחרים נושא</h2>
        <div role="group" aria-label="מה עושים בנושא" className="grid grid-cols-4 gap-1 rounded-2xl bg-black/20 p-1">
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
        {materialGroups(profile.grade).map(({ grade, topics }) => {
          const own = TOPICS.filter((t) => t.grade === grade)
          return (
            <div key={grade} className="space-y-2">
              {profile.grade === 'all' && <h3 className="pt-2 font-bold text-amber-200">כיתה {GRADE_LABELS[grade]}</h3>}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {topics.map((t) => (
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
                      {t.grade < grade && ' · חזרה'}
                      {t.id === current?.id && <span className="font-bold text-amber-200"> · הבא בתור</span>}
                    </span>
                    {t.id in profile.stars && <Stars value={profile.stars[t.id]} className="text-xs" />}
                  </span>
                </button>
              ))}
              {own.length > 0 && (
                <BossCard
                  grade={grade}
                  ready={bossReady(profile, grade)}
                  beaten={bossBeaten(profile, grade)}
                  starred={own.filter((t) => (profile.stars[t.id] ?? 0) >= 1).length}
                  total={own.length}
                  onFight={() => onStart('boss', undefined, grade)}
                />
              )}
            </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}

function NextCase({ topic, onOpen, onAlbum }: { topic: Topic; onOpen: () => void; onAlbum: () => void }) {
  const mystery = mysteryOf(topic)
  return (
    <section className="overflow-hidden rounded-3xl bg-white text-ink">
      <Scene place={mystery.place} low className="h-36 sm:h-52">
        <Creature body={mystery.body} color={mystery.color} size={116} className="animate-peek absolute inset-x-0 bottom-1 mx-auto" />
      </Scene>
      <div className="space-y-2 p-4">
        <h2 className="font-story text-2xl leading-tight">{mystery.title}</h2>
        <p className="leading-snug text-ink-soft">
          הטעויות של <bdi className="font-bold text-ink">{topic.title}</bdi> ברחו מהספר.
        </p>
        <div className="flex gap-2 pt-1">
          <button onClick={onOpen} className="btn-story flex-1">
            לצאת לחפש
          </button>
          <button onClick={onAlbum} className="min-h-14 cursor-pointer rounded-xl border-2 border-tile-edge px-4 font-bold">
            האלבום
          </button>
        </div>
      </div>
    </section>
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
            : `🔒 כוכב בכל נושא חדש · ${starred}/${total}`}
      </div>
    </button>
  )
}
