// Lightweight Web Audio API sound effects inspired by classic Solitaire.
// Gracefully handles browser autoplay restrictions without prompts or errors.

let sharedAudioCtx = null
let noiseBufferCache = null
let gestureBound = false

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!sharedAudioCtx) {
    try {
      sharedAudioCtx = new Ctx()
    } catch {
      return null
    }
  }
  return sharedAudioCtx
}

function getNoiseBuffer(ctx) {
  if (noiseBufferCache && noiseBufferCache.sampleRate === ctx.sampleRate) {
    return noiseBufferCache
  }
  const length = Math.floor(ctx.sampleRate * 0.12)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1
  }
  noiseBufferCache = buffer
  return buffer
}

export function bindAudioUnlockOnFirstGesture() {
  if (typeof window === 'undefined' || gestureBound) return
  gestureBound = true

  const unlock = () => {
    const ctx = getAudioContext()
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
    }
    window.removeEventListener('pointerdown', unlock, true)
    window.removeEventListener('keydown', unlock, true)
  }

  window.addEventListener('pointerdown', unlock, { passive: true, capture: true })
  window.addEventListener('keydown', unlock, { passive: true, capture: true })
}

function scheduleCardSnap(ctx, startTime, { freq = 1550, gainPeak = 0.08, duration = 0.045, thump = true } = {}) {
  try {
    const noise = ctx.createBufferSource()
    noise.buffer = getNoiseBuffer(ctx)

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(freq, startTime)
    filter.frequency.exponentialRampToValueAtTime(freq * 1.45, startTime + duration)
    filter.Q.setValueAtTime(1.6, startTime)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, startTime)
    gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.006)
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

    noise.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    noise.start(startTime)
    noise.stop(startTime + duration + 0.01)

    if (thump) {
      const osc = ctx.createOscillator()
      const thumpGain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(170, startTime)
      osc.frequency.exponentialRampToValueAtTime(68, startTime + 0.032)

      thumpGain.gain.setValueAtTime(0.0001, startTime)
      thumpGain.gain.linearRampToValueAtTime(gainPeak * 0.55, startTime + 0.004)
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.035)

      osc.connect(thumpGain)
      thumpGain.connect(ctx.destination)
      osc.start(startTime)
      osc.stop(startTime + 0.04)
    }
  } catch {
    // Ignore audio errors gracefully
  }
}

export function playCardFlipSound(isOpening = true) {
  const ctx = getAudioContext()
  if (!ctx) return

  const trigger = () => {
    if (ctx.state !== 'running') return
    const now = ctx.currentTime
    scheduleCardSnap(ctx, now, {
      freq: isOpening ? 1650 : 1380,
      gainPeak: 0.095,
      duration: 0.052,
      thump: true,
    })
  }

  if (ctx.state === 'suspended') {
    ctx.resume().then(trigger).catch(() => {})
  } else {
    trigger()
  }
}

export function playCardShuffleSound() {
  const ctx = getAudioContext()
  if (!ctx || ctx.state !== 'running') return

  const now = ctx.currentTime
  const taps = [0, 0.048, 0.094, 0.145, 0.192, 0.242, 0.295]
  taps.forEach((offset, idx) => {
    scheduleCardSnap(ctx, now + offset, {
      freq: 1180 + (idx % 3) * 260,
      gainPeak: 0.055,
      duration: 0.036,
      thump: idx % 2 === 0,
    })
  })
}
