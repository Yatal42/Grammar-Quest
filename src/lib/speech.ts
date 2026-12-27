/** Reads a script aloud with the device's own English voices, one sentence at a time. */

export type Line = { speaker?: string; text: string }

/** "Dana: Hi!" → who speaks and what is said. Only a single capitalised word counts as a speaker. */
export function parseLine(line: string): Line {
  const match = /^([A-Z][a-z]+): (.+)$/.exec(line)
  return match ? { speaker: match[1], text: match[2] } : { text: line }
}

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window

const WOMEN = new Set(['Dana', 'Mom', 'Doctor', 'Maya', 'Clerk', 'Noa', 'Manager', 'Lia', 'Shir', 'Ronit', 'Interviewer', 'Tamar'])

/**
 * Natural voices on Mac, iPhone, Android, Chrome and Windows, best first. Macs also ship joke voices, so pick by name.
 * A Mac set to Hebrew shows the names in Hebrew.
 */
const FEMALE_VOICES = ['samantha', 'סמנתה', 'google us english', 'jenny', 'aria', 'zira', 'karen', 'קארן', 'moira', 'מוירה', 'tessa', 'טסה', 'martha', 'catherine', 'sonia', 'libby', 'uk english female']
const MALE_VOICES = ['daniel', 'דניאל', 'aaron', 'alex', 'arthur', 'gordon', 'rishi', 'רישי', 'guy', 'david', 'mark', 'ryan', 'uk english male']

const pick = (voices: SpeechSynthesisVoice[], names: string[]) =>
  names.flatMap((name) => voices.filter((v) => new RegExp(`(^|[^\\p{L}])${name}($|[^\\p{L}])`, 'iu').test(v.name)).slice(0, 1))

const english = () => speechSynthesis.getVoices().filter((v) => /^en\b/i.test(v.lang.replace('_', '-')))

/** Voices often load a moment after the page does. */
if (canSpeak()) speechSynthesis.getVoices()

type Style = { voice?: SpeechSynthesisVoice; pitch: number }

function castVoices(lines: Line[]): Map<string | undefined, Style> {
  const voices = english()
  const fallback = pick(voices, FEMALE_VOICES)[0] ?? voices.find((v) => v.default) ?? voices[0]
  const cast = new Map<string | undefined, Style>()
  const taken = { women: 0, men: 0 }
  for (const { speaker } of lines) {
    if (cast.has(speaker)) continue
    const woman = !speaker || WOMEN.has(speaker)
    const nth = woman ? taken.women++ : taken.men++
    const fit = pick(voices, woman ? FEMALE_VOICES : MALE_VOICES)
    // With no voice left, a different pitch still tells the speakers apart.
    const pitch = fit[nth] ? 1 : fit.length ? 1 - 0.2 * nth : woman ? 1.15 : 0.75 - 0.15 * nth
    cast.set(speaker, { voice: fit[nth] ?? fit[0] ?? fallback, pitch: Math.max(0.5, pitch) })
  }
  return cast
}

/** Chrome cuts long utterances off, so each sentence is spoken on its own. */
const sentences = (text: string) => text.match(/[^.!?]+(?:[.!?]+["']?|$)/g)?.map((s) => s.trim()).filter(Boolean) ?? [text]

type Options = { from?: number; rate: number; onLine: (index: number) => void; onEnd: () => void; onFail: () => void }

/** Plays from a line to the end. Returns a function that stops it. */
export function playLines(lines: Line[], { from = 0, rate, onLine, onEnd, onFail }: Options): () => void {
  const synth = window.speechSynthesis
  const cast = castVoices(lines)
  const queue = lines.flatMap((line, index) => (index < from ? [] : sentences(line.text).map((text) => ({ text, index, speaker: line.speaker }))))
  let live = true
  let at = 0
  // Held here because some browsers drop an utterance nobody refers to, and its end event with it.
  let current: SpeechSynthesisUtterance | null = null
  let watchdog = 0
  let silent = 0

  const stop = () => {
    live = false
    current = null
    clearTimeout(watchdog)
    synth.cancel()
  }
  const fail = () => {
    if (!live) return
    stop()
    onFail()
  }
  const next = () => {
    if (!live) return
    const item = queue[at++]
    if (!item) {
      live = false
      onEnd()
      return
    }
    onLine(item.index)
    const style = cast.get(item.speaker)
    const u = new SpeechSynthesisUtterance(item.text)
    current = u
    u.lang = style?.voice?.lang ?? 'en-US'
    if (style?.voice) u.voice = style.voice
    u.pitch = style?.pitch ?? 1
    u.rate = rate
    u.onstart = () => clearTimeout(watchdog)
    const asked = performance.now()
    u.onend = () => {
      if (current !== u) return
      // Some browsers report the end at once without making a sound.
      silent = performance.now() - asked < 100 ? silent + 1 : 0
      if (silent >= 2) fail()
      else next()
    }
    u.onerror = () => current === u && fail()
    clearTimeout(watchdog)
    watchdog = window.setTimeout(fail, 5000)
    synth.speak(u)
  }

  synth.cancel()
  next()
  return stop
}
