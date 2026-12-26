let ctx: AudioContext | null = null
let enabled = true

export function setSoundEnabled(v: boolean) {
  enabled = v
}

/** Phones suspend audio when the app goes to the background, so wake it before every sound. */
function audio() {
  ctx ??= new AudioContext()
  if (ctx.state !== 'running') void ctx.resume().catch(() => {})
  return ctx
}

function tone(freq: number, start: number, duration: number, type: OscillatorType = 'sine', gain = 0.15) {
  if (!enabled) return
  const ctx = audio()
  const t0 = ctx.currentTime + start
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  g.gain.setValueAtTime(gain, t0)
  g.gain.exponentialRampToValueAtTime(0.001, t0 + duration)
  osc.connect(g).connect(ctx.destination)
  osc.start(t0)
  osc.stop(t0 + duration)
}

function noise(start: number, duration: number, freq: number, gain: number, q = 0.8) {
  if (!enabled) return
  const c = audio()
  const length = Math.floor(c.sampleRate * duration)
  const buffer = c.createBuffer(1, length, c.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1
  const src = c.createBufferSource()
  src.buffer = buffer
  const filter = c.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = freq
  filter.Q.value = q
  const g = c.createGain()
  const t0 = c.currentTime + start
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + duration * 0.2)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration)
  src.connect(filter).connect(g).connect(c.destination)
  src.start(t0)
  src.stop(t0 + duration)
}

export const sfx = {
  correct() {
    tone(660, 0, 0.12, 'triangle')
    tone(990, 0.1, 0.18, 'triangle')
  },
  wrong() {
    tone(220, 0, 0.25, 'sawtooth', 0.08)
  },
  click() {
    tone(500, 0, 0.05, 'square', 0.04)
  },
  win() {
    ;[523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.25, 'triangle'))
  },
  kick() {
    tone(95, 0, 0.14, 'sine', 0.4)
    noise(0, 0.07, 1600, 0.3, 1.2)
  },
  whistle() {
    tone(2200, 0, 0.1, 'square', 0.035)
    tone(2450, 0.1, 0.1, 'square', 0.035)
    tone(2200, 0.2, 0.22, 'square', 0.035)
  },
  cheer() {
    noise(0, 1.6, 1100, 0.35, 0.5)
    noise(0.15, 1.3, 650, 0.25, 0.7)
    ;[523, 659, 784].forEach((f, i) => tone(f, 0.1 + i * 0.09, 0.2, 'triangle', 0.1))
  },
  groan() {
    noise(0, 0.9, 380, 0.22, 0.9)
    ;[260, 220, 180].forEach((f, i) => tone(f, i * 0.14, 0.2, 'sawtooth', 0.04))
  },
}
