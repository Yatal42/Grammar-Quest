import { useEffect, useState } from 'react'
import { BOSS_LIVES, buildBoss, buildPenalty, buildReview, buildSession, type Mode, type PlayItem } from './lib/game'
import { loadProfile, saveProfile, type FixCard, type Profile } from './lib/storage'
import { DAILY_GOAL, dueFixes, gainXp, gradeReview, markToday, matchesToday, mergeFixes, settleStreak, todayFor } from './lib/today'
import { countRound, newBadges, type Achievement } from './lib/achievements'
import { nextStep } from './lib/journey'
import { setSoundEnabled } from './lib/sound'
import Onboarding from './components/Onboarding'
import Home from './components/Home'
import Game, { type GameResult } from './components/Game'
import Results from './components/Results'
import Dictionary from './components/Dictionary'
import Lessons from './components/Lessons'
import Lesson from './components/Lesson'
import WordGame, { type WordResult } from './components/WordGame'
import Penalty, { type PenaltyResult } from './components/Penalty'
import { TOPICS, type Grade } from './data/topics'
import Achievements from './components/Achievements'

type Screen =
  | { name: 'home' }
  | { name: 'dictionary' }
  | { name: 'lessons' }
  | { name: 'lesson'; topicId: string; from: 'home' | 'lessons' }
  | { name: 'game'; mode: Mode; topicId?: string; grade?: Grade; items: PlayItem[] }
  | { name: 'results'; mode: Mode; topicId?: string; grade?: Grade; result: GameResult; prev: Profile; todayDone?: boolean }
  | { name: 'achievements' }
  | { name: 'words'; round: number }
  | { name: 'penalty'; items: PlayItem[]; round: number }

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(() => loadProfile())
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [toast, setToast] = useState<Achievement[]>([])

  const storeProfile = (next: Profile | null) => {
    saveProfile(next)
    setProfile(next)
  }

  useEffect(() => {
    setSoundEnabled(profile?.sound ?? true)
  }, [profile])

  useEffect(() => {
    if (!profile || profile.today?.date === todayFor(profile).date) return
    const next = settleStreak({ ...profile, today: todayFor(profile) })
    saveProfile(next)
    setProfile(next)
  }, [profile])

  useEffect(() => {
    if (!profile) return
    const fresh = newBadges(profile)
    if (!fresh.length) return
    const next = { ...profile, badges: [...(profile.badges ?? []), ...fresh.map((a) => a.id)] }
    saveProfile(next)
    setProfile(next)
    setToast(fresh)
  }, [profile])

  useEffect(() => {
    if (!toast.length) return
    const id = setTimeout(() => setToast([]), 4000)
    return () => clearTimeout(id)
  }, [toast])

  if (!profile) return <Onboarding onDone={storeProfile} />

  const start = (mode: Mode, topicId?: string, grade?: Grade) => {
    if (mode === 'review') {
      const items = buildReview(dueFixes(profile))
      if (items.length) setScreen({ name: 'game', mode, items })
      return
    }
    if (mode === 'boss') {
      if (!grade) return
      const built = buildBoss(grade, profile.recent)
      setProfile({ ...profile, recent: built.recent })
      setScreen({ name: 'game', mode, grade, items: built.items })
      return
    }
    const built = buildSession(mode, profile.grade, topicId, profile.recent)
    setProfile({ ...profile, recent: built.recent })
    setScreen({ name: 'game', mode, topicId, items: built.items })
  }

  const openLesson = (topicId: string, from: 'home' | 'lessons') => {
    if (!profile.lessonsSeen?.includes(topicId)) {
      storeProfile({ ...profile, lessonsSeen: [...(profile.lessonsSeen ?? []), topicId] })
    }
    setScreen({ name: 'lesson', topicId, from })
  }

  const goNext = () => {
    const step = nextStep(profile)
    if (step.kind === 'lesson') openLesson(step.topic.id, 'home')
    else if (step.kind === 'topic') start('topic', step.topic.id)
    else if (step.kind === 'boss') start('boss', undefined, step.grade)
    else start('mix')
  }

  const startPenalty = (round = 0) => {
    const built = buildPenalty(profile.grade, profile.recent)
    setProfile({ ...profile, recent: built.recent })
    setScreen({ name: 'penalty', items: built.items, round })
  }

  const finishPenalty = (result: PenaltyResult) => {
    setProfile((current) => {
      if (!current) return current
      const next: Profile = {
        ...countRound(gainXp(current, result.score)),
        bestStreak: Math.max(current.bestStreak, result.bestStreak),
        penaltyLeague: (current.penaltyLeague ?? 1) + (result.won ? 1 : 0),
      }
      saveProfile(next)
      return next
    })
  }

  const rememberMiss = (item: PlayItem) => {
    const card: FixCard = { sig: item.sig, topicId: item.topic.id, question: item.question }
    setProfile((current) => {
      if (!current) return current
      const next = { ...current, fixes: mergeFixes(current.fixes, [card]) }
      saveProfile(next)
      return next
    })
  }

  const finish = (mode: Mode, topicId: string | undefined, grade: Grade | undefined, items: PlayItem[], result: GameResult) => {
    const todayDone =
      (mode === 'blitz' && matchesToday(profile, 'blitz')) ||
      (mode === 'topic' && !!topicId && matchesToday(profile, 'topic', topicId))
    const cards: FixCard[] = result.mistakes.map((miss) => ({
      sig: miss.item.sig,
      topicId: miss.item.topic.id,
      question: miss.item.question,
    }))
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
        fixes: mode === 'review' ? current.fixes : mergeFixes(current.fixes, [...cards].reverse()),
      }
      if (mode === 'review') {
        const missed = new Set(result.mistakes.map((m) => m.item.sig))
        const graded = gradeReview(current.fixes, items.map((item) => ({ sig: item.sig, ok: !missed.has(item.sig) })))
        next.fixes = graded.fixes
        next.stats = { ...next.stats, mastered: (next.stats?.mastered ?? 0) + graded.mastered }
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
      // Results shows the goal celebration, so Home shouldn't repeat it.
      if (next.daily && next.daily.xp >= DAILY_GOAL) next = { ...next, daily: { ...next.daily, celebrated: true } }
      saveProfile(next)
      return next
    })
    setScreen({ name: 'results', mode, topicId, grade, result, prev: profile, todayDone })
  }

  const finishWords = (result: WordResult) => {
    setProfile((current) => {
      if (!current) return current
      let next: Profile = {
        ...countRound(gainXp(current, result.score)),
        bestStreak: Math.max(current.bestStreak, result.bestStreak),
      }
      if (matchesToday(current, 'words')) next = markToday(next)
      saveProfile(next)
      return next
    })
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      {screen.name === 'home' && (
        <Home
          profile={profile}
          onStart={start}
          onDictionary={() => setScreen({ name: 'dictionary' })}
          onWords={() => setScreen({ name: 'words', round: 0 })}
          onPenalty={() => startPenalty()}
          onNext={goNext}
          onAchievements={() => setScreen({ name: 'achievements' })}
          onLearn={(topicId) => (topicId ? openLesson(topicId, 'home') : setScreen({ name: 'lessons' }))}
          onUpdate={storeProfile}
          onReset={() => storeProfile(null)}
        />
      )}
      {screen.name === 'achievements' && <Achievements profile={profile} onBack={() => setScreen({ name: 'home' })} />}
      {screen.name === 'dictionary' && (
        <Dictionary profile={profile} onUpdate={storeProfile} onBack={() => setScreen({ name: 'home' })} />
      )}
      {screen.name === 'lessons' && (
        <Lessons
          grade={profile.grade}
          onOpen={(topicId) => openLesson(topicId, 'lessons')}
          onBack={() => setScreen({ name: 'home' })}
        />
      )}
      {screen.name === 'lesson' &&
        (() => {
          const topic = TOPICS.find((t) => t.id === screen.topicId)
          if (!topic) return null
          return (
            <Lesson
              topic={topic}
              grade={profile.grade}
              avatar={profile.avatar}
              onMiss={rememberMiss}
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
              onBack={() => setScreen(screen.from === 'lessons' ? { name: 'lessons' } : { name: 'home' })}
              onOpen={(topicId) => openLesson(topicId, screen.from)}
            />
          )
        })()}
      {screen.name === 'game' && (
        <Game
          key={screen.items.map((i) => i.correct).join('|')}
          mode={screen.mode}
          items={screen.items}
          avatar={profile.avatar}
          onMiss={screen.mode === 'review' ? undefined : rememberMiss}
          lives={screen.mode === 'boss' ? BOSS_LIVES : undefined}
          onFinish={(r) => finish(screen.mode, screen.topicId, screen.grade, screen.items, r)}
          onQuit={() => setScreen({ name: 'home' })}
        />
      )}
      {screen.name === 'words' && (
        <WordGame
          key={screen.round}
          grade={profile.grade}
          avatar={profile.avatar}
          todayDone={profile.today?.kind === 'words' && !!profile.today.done}
          onFinish={finishWords}
          onAgain={() => setScreen({ name: 'words', round: screen.round + 1 })}
          onHome={() => setScreen({ name: 'home' })}
        />
      )}
      {screen.name === 'penalty' && (
        <Penalty
          key={screen.round}
          items={screen.items}
          avatar={profile.avatar}
          league={profile.penaltyLeague ?? 1}
          onMiss={rememberMiss}
          onFinish={finishPenalty}
          onAgain={() => startPenalty(screen.round + 1)}
          onHome={() => setScreen({ name: 'home' })}
        />
      )}
      {screen.name === 'results' && (
        <Results
          mode={screen.mode}
          result={screen.result}
          prev={screen.prev}
          profile={profile}
          todayDone={screen.todayDone}
          topicId={screen.topicId}
          grade={screen.grade}
          canReview={dueFixes(profile).length > 0}
          onAgain={() => start(screen.mode, screen.topicId, screen.grade)}
          onNext={goNext}
          onHome={() => setScreen({ name: 'home' })}
        />
      )}
      {toast.length > 0 && (
        <div className="animate-pop fixed inset-x-4 top-4 z-50 mx-auto max-w-sm rounded-3xl border border-amber-300/60 bg-indigo-950/95 p-4 shadow-2xl backdrop-blur-md">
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
  )
}
