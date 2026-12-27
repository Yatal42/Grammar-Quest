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
import Avatar from './Avatar'
import Boss from './Boss'
import Creature from './Creature'
import Scene from './Scene'
import { mysteryOf, type BodyId } from '../data/mysteries'
import Icon from './Icon'
import TopicCreature from './TopicCreature'
import type { IconName } from './Icon'
import { TINTS } from './Creature'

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
  const [todayIcon, todayTitle]: [IconName, string] =
    today.kind === 'blitz'
      ? ['bolt', `בליץ ${BLITZ_SECONDS} שניות`]
      : today.kind === 'words'
        ? ['run', 'משחק מילים']
        : today.kind === 'penalty'
          ? ['goal', `פנדלים, ליגה ${profile.penaltyLeague ?? 1}`]
          : ['target', todayTopic?.he ?? 'נושא לחיזוק']

  return (
    <div className="animate-pop space-y-4">
      <header className="card p-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowProfile((v) => !v)}
            aria-expanded={showProfile}
            title="הפרופיל שלי"
            className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-right sm:gap-3"
          >
            <span className="text-5xl"><Avatar id={profile.avatar} /></span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-lg font-extrabold sm:text-xl">היי {profile.name}!</span>
              <span className="block text-sm text-ink">
                רמה {level} <Icon name={showProfile ? 'up' : 'down'} className="text-ink-soft" />
              </span>
            </span>
            <span className={`rounded-2xl px-2 py-2 font-bold whitespace-nowrap sm:px-3 ${streak > 0 ? 'bg-sun-soft' : 'bg-tile'}`} title="ימים ברצף">
              <Icon name="flame" className="text-bad-line" /> {streak}
            </span>
          </button>
          <GradePicker grade={profile.grade} onPick={(grade) => onUpdate(withGrade(profile, grade))} />
        </div>

        <div className="mt-3 flex items-center gap-3 text-sm font-bold">
          <span className="whitespace-nowrap">{goalDone ? 'היעד הושג!' : 'היעד היומי'}</span>
          <span className="h-3 flex-1 overflow-hidden rounded-full bg-tile">
            <span
              className={`block h-full rounded-full transition-all bg-go`}
              style={{ width: `${Math.min(100, (xpToday / DAILY_GOAL) * 100)}%` }}
            />
          </span>
          <span className="tabular-nums text-ink">
            {Math.min(xpToday, DAILY_GOAL)}/{DAILY_GOAL}
          </span>
        </div>
        {goalDone && !chest && (
          <button onClick={crackChest} className="btn mt-3 w-full bg-good-soft text-lg">
            <Icon name="gift" /> לפתוח את תיבת האוצר
          </button>
        )}
        {chest && chestOpen && (
          <div className="animate-pop mt-3 rounded-2xl bg-sun-soft p-3 text-center font-bold text-ink">
            {chest === 'freeze' ? 'בתיבה היה מגן רצף!' : `בתיבה היו ${chest.slice(3)} XP בונוס!`}
          </div>
        )}

        {showProfile && (
          <div className="animate-pop mt-4 space-y-4 border-t border-tile-edge pt-4">
            <div className="flex justify-between gap-1">
              {weekDots(profile).map((dot) => (
                <div key={dot.key} className="flex flex-col items-center gap-1">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-sm ${dot.played ? 'bg-sun' : 'bg-tile'} ${dot.today ? 'ring-2 ring-sun-edge' : ''}`}
                  >
                    {dot.played ? <Icon name="flame" /> : dot.frozen ? <Icon name="shield" className="text-ink-soft" /> : null}
                  </span>
                  <span className="text-[11px] text-ink-soft">{dot.label}</span>
                </div>
              ))}
            </div>
            <div>
              <div className="h-3 overflow-hidden rounded-full bg-tile">
                <div className="h-full rounded-full bg-go" style={{ width: `${Math.round(progress * 100)}%` }} />
              </div>
              <p className="mt-1 text-xs text-ink-soft">
                {titleFor(level)}. {profile.xp.toLocaleString()} XP, עוד {toNext.toLocaleString()} לרמה הבאה
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <Stat label="כוכבים" icon="star" value={totalStars} />
              <Stat label="מגני רצף" icon="shield" value={`${profile.freezes ?? 0}/${MAX_FREEZES}`} />
              <button onClick={onAchievements} className="cursor-pointer rounded-2xl ring-1 ring-tile-edge hover:bg-tile-edge">
                <Stat label="הישגים" icon="medal" value={`${badges}/${ACHIEVEMENTS.length}`} />
              </button>
            </div>
            <div>
              <p className="mb-2 text-sm font-bold text-ink">בחרו דמות</p>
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
                    className={`relative flex min-h-16 cursor-pointer flex-col items-center justify-center rounded-2xl p-1 transition disabled:cursor-default ${rule.avatar === profile.avatar ? 'bg-sun-soft ring-2 ring-sun-edge' : open ? 'bg-tile hover:bg-tile-edge' : 'bg-tile'}`}
                  >
                    <Avatar id={rule.avatar} className={`text-5xl ${open ? '' : 'opacity-25 grayscale'}`} />
                    {!open && <span className="text-[10px] leading-tight text-ink-soft"><Icon name="lock" /> {ruleLabel(rule)}</span>}
                  </button>
                )
              })}
            </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <button onClick={() => onUpdate({ ...profile, sound: !profile.sound })} className="btn-ghost py-2">
                <Icon name={profile.sound ? 'sound' : 'mute'} /> {profile.sound ? 'צלילים פועלים' : 'צלילים כבויים'}
              </button>
              <button
                onClick={() => confirm('למחוק את כל ההתקדמות ורשימות המילים ולהתחיל מחדש?') && onReset()}
                className="btn-ghost py-2 text-ink-soft"
              >
                איפוס
              </button>
            </div>
            <p className="text-xs text-ink-soft">{CURRICULUM_NOTE}</p>
          </div>
        )}
      </header>

      {caseTopic && <NextCase topic={caseTopic} onOpen={() => onTopic(caseTopic.id, 'case')} onAlbum={onAlbum} />}

      {!today.done && (
        <button onClick={openToday} className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-2xl bg-white px-4 py-2 text-right text-sm hover:bg-tile">
          <span className="font-bold text-ink"><Icon name="gift" /> בונוס להיום:</span>
          <span className="min-w-0 flex-1 truncate font-bold">
            <Icon name={todayIcon} /> {todayTitle}
          </span>
          <Icon name="back" className="-scale-x-100" />
        </button>
      )}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <PlayCard title="פנדלים" body="mouth" color={2} onClick={onQuickPenalty} />
        <PlayCard title="ריצת מילים" body="dash" color={3} onClick={onWords} />
        <PlayCard title="בליץ" body="eye" color={5} onClick={() => onStart('blitz')} />
        <PlayCard title="תרגול בהתאמה" body="chef" color={4} onClick={onSetup} />
      </div>
      <nav aria-label="ספרייה" className="grid grid-cols-4 rounded-2xl bg-white">
        {(
          [
            ['קריאה', () => onPassages('read')],
            ['האזנה', () => onPassages('listen')],
            ['מילון', onDictionary],
            ['רשימות', onLists],
          ] as const
        ).map(([label, open]) => (
          <button key={label} onClick={open} className="min-h-12 cursor-pointer rounded-2xl font-bold hover:bg-tile">
            {label}
          </button>
        ))}
      </nav>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">בוחרים נושא</h2>
        <div role="group" aria-label="מה עושים בנושא" className="grid grid-cols-4 gap-1 rounded-xl bg-white p-1">
          {TOPIC_MODES.map((option) => (
            <button
              key={option.mode}
              aria-pressed={mode === option.mode}
              onClick={() => onUpdate({ ...profile, topicMode: option.mode })}
              className={`min-h-11 cursor-pointer rounded-xl font-bold transition ${mode === option.mode ? 'bg-ink text-white' : 'text-ink hover:bg-tile'}`}
            >
              {option.label}
            </button>
          ))}
        </div>
        {materialGroups(profile.grade).map(({ grade, topics }) => {
          const own = TOPICS.filter((t) => t.grade === grade)
          return (
            <div key={grade} className="space-y-2">
              {profile.grade === 'all' && <h3 className="pt-2 font-bold text-ink">כיתה {GRADE_LABELS[grade]}</h3>}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {topics.map((t) => (
                <button
                  key={t.id}
                  onClick={() => onTopic(t.id, mode)}
                  className={`card flex min-h-16 cursor-pointer items-center gap-2 p-3 text-right transition hover:-translate-y-0.5 hover:bg-tile-edge ${t.id === current?.id ? 'ring-2 ring-sun-edge' : (profile.stars[t.id] ?? 0) >= PASS_STARS ? 'bg-good-soft' : ''}`}
                >
                  <TopicCreature topic={t} size={36} />
                  <span className="min-w-0 flex-1">
                    <span dir="ltr" className="block text-right text-sm leading-tight font-bold break-words">
                      {t.title}
                    </span>
                    <span className="block text-xs leading-tight text-ink-soft">
                      {t.he}
                      {t.grade < grade && ' (חזרה)'}
                      {t.id === current?.id && <span className="block font-bold text-ink">הבא בתור</span>}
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

function Stat({ label, icon, value }: { label: string; icon: IconName; value: string | number }) {
  return (
    <div className="rounded-2xl bg-tile px-3 py-2">
      <div className="text-lg font-bold whitespace-nowrap">
        <Icon name={icon} /> {value}
      </div>
      <div className="text-xs text-ink-soft">{label}</div>
    </div>
  )
}

function PlayCard({ title, body, color, onClick }: { title: string; body: BodyId; color: number; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="relative h-24 cursor-pointer overflow-hidden rounded-2xl p-3 text-right transition hover:brightness-97 active:translate-y-0.5"
      style={{ background: TINTS[color] }}
    >
      <span className="relative block max-w-[55%] font-story text-lg leading-tight">{title}</span>
      <Creature body={body} color={color} size={88} className="absolute -bottom-4 left-1" />
    </button>
  )
}

function BossCard(props: { grade: Grade; ready: boolean; beaten: boolean; starred: number; total: number; onFight: () => void }) {
  const { ready, beaten, starred, total, onFight } = props
  return (
    <button
      disabled={!ready}
      onClick={onFight}
      className={`card flex cursor-pointer flex-col items-start p-3 text-right transition enabled:hover:-translate-y-1 disabled:cursor-default ${beaten ? 'bg-sun-soft ring-2 ring-sun-edge' : ready ? 'ring-2 ring-bad-line' : 'bg-tile'}`}
    >
      {beaten ? <Icon name="crown" className="text-3xl text-sun-edge" /> : <Boss size={40} hidden={!ready} />}
      <div className="mt-1 font-extrabold">{beaten ? 'הבוס נוצח!' : 'הבוס של הכיתה'}</div>
      <div className="text-sm text-ink-soft">
        {beaten
          ? 'אפשר להילחם שוב בשביל XP'
          : ready
            ? `${BOSS_SIZE} שאלות, ${BOSS_LIVES} חיים`
            : `כוכב בכל נושא חדש: ${starred}/${total}`}
      </div>
    </button>
  )
}
