import { useCallback, useEffect, useState } from 'react'
import { BOSS_LIVES, buildBoss, buildPenalty, buildSession, starsFor, type Mode, type PlayItem } from './lib/game'
import { loadProfile, saveProfile, type Practice, type Profile, type TopicMode } from './lib/storage'
import { DAILY_GOAL, dayKey, gainXp, markToday, matchesToday, settleStreak, todayFor, withGrade } from './lib/today'
import { countRound, newBadges, type Achievement } from './lib/achievements'
import { nextStep, nextTopic, topicsIn } from './lib/journey'
import { setSoundEnabled } from './lib/sound'
import Onboarding from './components/Onboarding'
import Home from './components/Home'
import Game, { type GameResult } from './components/Game'
import Results from './components/Results'
import Dictionary from './components/Dictionary'
import MyLists from './components/MyLists'
import { SaveWords } from './lib/saveWords'
import Lesson from './components/Lesson'
import WordGame, { type WordResult } from './components/WordGame'
import Penalty, { type PenaltyResult } from './components/Penalty'
import { TOPICS, topGrade, type Grade, type Scope } from './data/topics'
import PracticeSetup, { DEFAULT_PRACTICE } from './components/PracticeSetup'
import Achievements from './components/Achievements'
import Case from './components/Case'
import Album from './components/Album'
import { buildCase, type CaseResult, type Hunt } from './lib/case'
import Passages, { type PassageResult } from './components/Passages'

type Screen =
  | { name: 'home' }
  | { name: 'dictionary' }
  | { name: 'lists' }
  | { name: 'lesson'; topicId: string; read?: boolean }
  | { name: 'game'; mode: Mode; topicId?: string; grade?: Grade; practice?: Practice; items: PlayItem[] }
  | { name: 'setup' }
  | { name: 'case'; topicId: string; hunts: Hunt[]; round: number }
  | { name: 'album' }
  | { name: 'results'; mode: Mode; topicId?: string; grade?: Grade; practice?: Practice; result: GameResult; prev: Profile }
  | { name: 'achievements' }
  | { name: 'passages'; kind: 'read' | 'listen' }
  | { name: 'words'; round: number; prev: Profile }
  | { name: 'penalty'; practice: Practice; items: PlayItem[]; round: number; prev: Profile }

/** Right or wrong, this many answers on a topic are enough to earn its stars in penalties. */
const TOPIC_KICKS = 10

/** End screens celebrate the daily goal themselves, so Home shouldn't repeat it. */
function goalSeen(p: Profile): Profile {
  return p.daily && p.daily.xp >= DAILY_GOAL ? { ...p, daily: { ...p.daily, celebrated: true } } : p
}

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(() => loadProfile())
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [toast, setToast] = useState<Achievement[]>([])

  const storeProfile = (next: Profile | null) => {
    saveProfile(next)
    setProfile(next)
  }

  const editProfile = useCallback((change: (p: Profile) => Profile) => {
    setProfile((current) => {
      if (!current) return current
      const next = change(current)
      saveProfile(next)
      return next
    })
  }, [])

  useEffect(() => {
    setSoundEnabled(profile?.sound ?? true)
  }, [profile])

  // Roll the day over on load, and when a tab left open since yesterday comes back.
  useEffect(() => {
    const refresh = () =>
      setProfile((current) => {
        if (!current || current.today?.date === dayKey()) return current
        const next = settleStreak({ ...current, today: todayFor(current) })
        saveProfile(next)
        return next
      })
    refresh()
    document.addEventListener('visibilitychange', refresh)
    return () => document.removeEventListener('visibilitychange', refresh)
  }, [profile])

  useEffect(() => {
    const fresh = profile ? newBadges(profile) : []
    if (!fresh.length) return
    setProfile((current) => {
      if (!current) return current
      const next = { ...current, badges: [...new Set([...(current.badges ?? []), ...fresh.map((a) => a.id)])] }
      saveProfile(next)
      return next
    })
    setToast(fresh)
  }, [profile])

  useEffect(() => {
    if (!toast.length) return
    const id = setTimeout(() => setToast([]), 4000)
    return () => clearTimeout(id)
  }, [toast])

  if (!profile) return <Onboarding onDone={storeProfile} />

  const start = (mode: Mode, topicId?: string, grade?: Grade, practice?: Practice, base = profile) => {
    if (mode === 'boss') {
      if (!grade) return
      const built = buildBoss(grade, profile.recent)
      setProfile({ ...profile, recent: built.recent })
      setScreen({ name: 'game', mode, grade, items: built.items })
      return
    }
    const built = buildSession(mode, base, topicId ? [topicId] : practice?.topics, practice?.size)
    setProfile({ ...base, recent: built.recent })
    setScreen({ name: 'game', mode, topicId, practice, items: built.items })
  }

  /** A new topic opens with a short warmup; looking up a rule goes straight to the page. */
  const openLesson = (topicId: string, read = false) => {
    if (!profile.lessonsSeen?.includes(topicId)) {
      storeProfile({ ...profile, lessonsSeen: [...(profile.lessonsSeen ?? []), topicId] })
    }
    setScreen({ name: 'lesson', topicId, read })
  }

  const goNext = () => {
    const step = nextStep(profile)
    if (step.kind === 'lesson') openLesson(step.topic.id)
    else if (step.kind === 'topic') start('topic', step.topic.id)
    else if (step.kind === 'boss') start('boss', undefined, step.grade)
    else start('mix')
  }

  const startPenalty = (practice: Practice, round = 0, base = profile) => {
    const built = buildPenalty(base, practice)
    setProfile({ ...base, recent: built.recent })
    setScreen({ name: 'penalty', practice, items: built.items, round, prev: base })
  }

  /** Penalties on one topic, with the length and clock used last time. */
  const penaltyOn = (topicId: string) =>
    startPenalty({ ...(profile.practice ?? DEFAULT_PRACTICE), topics: [topicId] })

  const startPractice = (practice: Practice, game: 'penalty' | 'quiz') => {
    storeProfile({ ...profile, practice })
    if (game === 'penalty') startPenalty(practice)
    else {
      const only = practice.topics.length === 1 ? TOPICS.find((t) => t.id === practice.topics[0]) : undefined
      start(only ? 'topic' : 'mix', only?.id, undefined, practice)
    }
  }

  const startCase = (topicId: string, round = 0) => {
    const topic = TOPICS.find((t) => t.id === topicId)
    if (!topic) return
    const built = buildCase(profile, topic)
    setProfile({ ...profile, recent: built.recent })
    setScreen({ name: 'case', topicId, hunts: built.hunts, round })
  }

  const nextCase = (round: number) => {
    const topic = nextTopic(profile)
    if (topic) startCase(topic.id, round)
    else setScreen({ name: 'album' })
  }

  const finishCase = (topicId: string, result: CaseResult) => {
    editProfile((current) => {
      const next: Profile = {
        ...countRound(gainXp(current, result.score), result.firstTry === result.caught),
        bestStreak: Math.max(current.bestStreak, result.bestStreak),
        stars: { ...current.stars, [topicId]: Math.max(current.stars[topicId] ?? 0, result.stars) },
      }
      return matchesToday(current, 'topic', topicId) ? markToday(next) : next
    })
  }

  const openTopic = (topicId: string, mode: TopicMode) => {
    const grammar = TOPICS.some((t) => t.id === topicId)
    if (mode === 'case') return grammar ? startCase(topicId) : startWords()
    if (mode === 'penalty') penaltyOn(topicId)
    else if (mode === 'read') {
      if (grammar) openLesson(topicId, true)
      else setScreen({ name: 'dictionary' })
    } else if (grammar) start('topic', topicId)
    else start('mix', undefined, undefined, { topics: [topicId], size: DEFAULT_PRACTICE.size })
  }

  const startWords = (round = 0, base = profile) => setScreen({ name: 'words', round, prev: base })

  /** The grade is one for the whole app. Points earned in a round that restarts are kept. */
  const changeGrade = (grade: Scope, score = 0) => {
    const next = withGrade(score > 0 ? gainXp(profile, score) : profile, grade)
    storeProfile(next)
    return next
  }

  /** The same kind of round in another grade: chosen topics stay only if that grade has them. */
  const roundInGrade = (round: { mode: Mode; topicId?: string; practice?: Practice }, grade: Scope, score = 0) => {
    const base = changeGrade(grade, score)
    if (round.mode === 'blitz') return start('blitz', undefined, undefined, undefined, base)
    const topics = topicsIn(grade, round.topicId ? [round.topicId] : (round.practice?.topics ?? []))
    const practice = { ...(round.practice ?? DEFAULT_PRACTICE), topics }
    const only = topics.length === 1 ? TOPICS.find((t) => t.id === topics[0])?.id : undefined
    start(only ? 'topic' : 'mix', only, undefined, practice, base)
  }

  /** Leaving mid-round keeps the points already earned. */
  const quit = (score: number) => {
    if (score > 0) storeProfile(gainXp(profile, score))
    setScreen({ name: 'home' })
  }

  const finishPenalty = (result: PenaltyResult) => {
    setProfile((current) => {
      if (!current) return current
      const perfect = result.answered > 0 && result.correct === result.answered
      let next: Profile = {
        ...countRound(gainXp(current, result.score), perfect),
        bestStreak: Math.max(current.bestStreak, result.bestStreak),
        penaltyLeague: (current.penaltyLeague ?? 1) + (result.won ? 1 : 0),
      }
      // Enough kicks on one grammar topic count like a practice round on it.
      const stars = { ...current.stars }
      for (const topic of TOPICS) {
        const mine = result.answers.filter((a) => a.topicId === topic.id)
        if (mine.length < TOPIC_KICKS) continue
        stars[topic.id] = Math.max(stars[topic.id] ?? 0, starsFor(mine.filter((a) => a.ok).length, mine.length))
        if (matchesToday(current, 'topic', topic.id)) next = markToday(next)
      }
      next.stars = stars
      if (matchesToday(current, 'penalty')) next = markToday(next)
      next = goalSeen(next)
      saveProfile(next)
      return next
    })
  }

  const finish = (mode: Mode, topicId: string | undefined, grade: Grade | undefined, practice: Practice | undefined, result: GameResult) => {
    setProfile((current) => {
      if (!current) return current
      const perfect = mode !== 'blitz' && result.total > 0 && result.mistakes.length === 0
      let next: Profile = {
        ...countRound(gainXp(current, result.score), perfect),
        bestStreak: Math.max(current.bestStreak, result.bestStreak),
        blitzBest: mode === 'blitz' ? Math.max(current.blitzBest, result.score) : current.blitzBest,
        stars:
          mode === 'topic' && topicId
            ? { ...current.stars, [topicId]: Math.max(current.stars[topicId] ?? 0, result.stars) }
            : current.stars,
      }
      if (mode === 'boss' && grade && result.mistakes.length < BOSS_LIVES && !current.bosses?.includes(grade)) {
        next.bosses = [...(current.bosses ?? []), grade]
      }
      if (
        (mode === 'blitz' && matchesToday(current, 'blitz')) ||
        (mode === 'topic' && topicId && matchesToday(current, 'topic', topicId))
      ) {
        next = markToday(next)
      }
      next = goalSeen(next)
      saveProfile(next)
      return next
    })
    setScreen({ name: 'results', mode, topicId, grade, practice, result, prev: profile })
  }

  const finishWords = (result: WordResult) => {
    setProfile((current) => {
      if (!current) return current
      let next: Profile = {
        ...countRound(gainXp(current, result.score)),
        bestStreak: Math.max(current.bestStreak, result.bestStreak),
      }
      if (matchesToday(current, 'words')) next = markToday(next)
      next = goalSeen(next)
      saveProfile(next)
      return next
    })
  }

  const finishPassage = ({ id, score, correct, total, bestStreak }: PassageResult) => {
    editProfile((current) =>
      goalSeen({
        ...countRound(gainXp(current, score), correct === total),
        bestStreak: Math.max(current.bestStreak, bestStreak),
        reads: { ...current.reads, [id]: Math.max(current.reads?.[id] ?? 0, starsFor(correct, total)) },
      }),
    )
  }

  return (
    <SaveWords profile={profile} onEdit={editProfile}>
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      {screen.name === 'home' && (
        <Home
          profile={profile}
          onStart={start}
          onDictionary={() => setScreen({ name: 'dictionary' })}
          onLists={() => setScreen({ name: 'lists' })}
          onWords={() => startWords()}
          onPassages={(kind) => setScreen({ name: 'passages', kind })}
          onQuickPenalty={() => startPenalty({ ...(profile.practice ?? DEFAULT_PRACTICE), topics: [] })}
          onSetup={() => setScreen({ name: 'setup' })}
          onAchievements={() => setScreen({ name: 'achievements' })}
          onTopic={openTopic}
          onAlbum={() => setScreen({ name: 'album' })}
          onUpdate={storeProfile}
          onReset={() => storeProfile(null)}
        />
      )}
      {screen.name === 'case' &&
        (() => {
          const topic = TOPICS.find((t) => t.id === screen.topicId)
          if (!topic) return null
          return (
            <Case
              key={`${screen.topicId}:${screen.round}`}
              topic={topic}
              hunts={screen.hunts}
              profile={profile}
              onFinish={(result) => finishCase(topic.id, result)}
              onQuit={quit}
              onSound={() => editProfile((p) => ({ ...p, sound: !p.sound }))}
              onRule={() => openLesson(topic.id, true)}
              onAlbum={() => setScreen({ name: 'album' })}
              onNext={() => nextCase(screen.round + 1)}
              onAgain={() => startCase(topic.id, screen.round + 1)}
              onHome={() => setScreen({ name: 'home' })}
            />
          )
        })()}
      {screen.name === 'album' && (
        <Album profile={profile} onGrade={changeGrade} onOpen={(topicId) => startCase(topicId)} onBack={() => setScreen({ name: 'home' })} />
      )}
      {screen.name === 'setup' && (
        <PracticeSetup onGrade={changeGrade} profile={profile} onStart={startPractice} onBack={() => setScreen({ name: 'home' })} />
      )}
      {screen.name === 'achievements' && <Achievements profile={profile} onBack={() => setScreen({ name: 'home' })} />}
      {screen.name === 'dictionary' && (
        <Dictionary onGrade={changeGrade} profile={profile} onUpdate={storeProfile} onBack={() => setScreen({ name: 'home' })} />
      )}
      {screen.name === 'passages' && (
        <Passages
          key={screen.kind}
          kind={screen.kind}
          profile={profile}
          onFinish={finishPassage}
          onLeave={(id, score) => editProfile((p) => ({ ...gainXp(p, score), reads: { ...p.reads, [id]: p.reads?.[id] ?? 0 } }))}
          onGrade={changeGrade}
          onHome={() => setScreen({ name: 'home' })}
        />
      )}
      {screen.name === 'lists' && (
        <MyLists profile={profile} onUpdate={storeProfile} onBack={() => setScreen({ name: 'home' })} />
      )}
      {screen.name === 'lesson' &&
        (() => {
          const topic = TOPICS.find((t) => t.id === screen.topicId)
          if (!topic) return null
          return (
            <Lesson
              topic={topic}
              grade={topGrade(profile.grade)}
              avatar={profile.avatar}
              read={screen.read}
              onScore={(result) => {
                setProfile((current) => {
                  if (!current) return current
                  const next = {
                    ...gainXp(current, result.score),
                    bestStreak: Math.max(current.bestStreak, result.bestStreak),
                  }
                  saveProfile(next)
                  return next
                })
              }}
              onPractice={() => start('topic', topic.id)}
              onPenalty={() => penaltyOn(topic.id)}
              onBack={() => setScreen({ name: 'home' })}
              onOpen={(topicId) => openLesson(topicId, true)}
            />
          )
        })()}
      {screen.name === 'game' && (
        <Game
          key={screen.items.map((i) => i.correct).join('|')}
          mode={screen.mode}
          items={screen.items}
          avatar={profile.avatar}
          lives={screen.mode === 'boss' ? BOSS_LIVES : undefined}
          grade={profile.grade}
          onGrade={screen.mode === 'boss' ? undefined : (g, score) => roundInGrade(screen, g, score)}
          onFinish={(r) => finish(screen.mode, screen.topicId, screen.grade, screen.practice, r)}
          onQuit={quit}
        />
      )}
      {screen.name === 'words' && (
        <WordGame
          key={screen.round}
          grade={profile.grade}
          avatar={profile.avatar}
          prev={screen.prev}
          profile={profile}
          onQuit={quit}
          onNext={goNext}
          onFinish={finishWords}
          onAgain={() => startWords(screen.round + 1)}
          onGrade={(g, score) => startWords(screen.round + 1, changeGrade(g, score))}
          onHome={() => setScreen({ name: 'home' })}
        />
      )}
      {screen.name === 'penalty' && (
        <Penalty
          key={screen.round}
          items={screen.items}
          size={screen.practice.size}
          relaxed={screen.practice.relaxed}
          avatar={profile.avatar}
          league={profile.penaltyLeague ?? 1}
          prev={screen.prev}
          profile={profile}
          onQuit={quit}
          onNext={goNext}
          onFinish={finishPenalty}
          onAgain={() => startPenalty(screen.practice, screen.round + 1)}
          onGrade={(g, score) =>
            startPenalty({ ...screen.practice, topics: topicsIn(g, screen.practice.topics) }, screen.round + 1, changeGrade(g, score))
          }
          onHome={() => setScreen({ name: 'home' })}
        />
      )}
      {screen.name === 'results' && (
        <Results
          mode={screen.mode}
          result={screen.result}
          prev={screen.prev}
          profile={profile}
          grade={screen.grade}
          onGrade={screen.mode === 'boss' ? undefined : (g) => roundInGrade(screen, g)}
          onAgain={() => start(screen.mode, screen.topicId, screen.grade, screen.practice)}
          onNext={goNext}
          onHome={() => setScreen({ name: 'home' })}
        />
      )}
      {toast.length > 0 && (
        <div className="animate-pop pointer-events-none fixed inset-x-4 top-4 z-50 mx-auto max-w-sm rounded-3xl border border-amber-300/60 bg-indigo-950/95 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{toast[0].emoji}</span>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-amber-300">🏅 הישג חדש!</div>
              <div className="text-lg font-extrabold">{toast[0].title}</div>
              <div className="text-sm text-white/70">
                {toast[0].desc}
                {toast.length > 1 && ` · ועוד ${toast.length - 1}`}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </SaveWords>
  )
}
