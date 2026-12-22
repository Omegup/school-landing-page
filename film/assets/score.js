const rate = 24000
const tau = 2 * Math.PI
const { sin, exp } = Math

// A two-second bar at 120 BPM. Each voicing has a separate bass part.
const changes = [
  [38, [50, 57, 61, 64, 66]],
  [37, [52, 57, 61, 64, 71]],
  [35, [50, 54, 57, 61, 66]],
  [31, [50, 55, 59, 62, 69]],
  [30, [50, 57, 62, 64, 69]],
  [28, [52, 55, 59, 62, 66]],
  [31, [50, 55, 59, 66, 69]],
  [33, [52, 57, 62, 64, 69]],
]
// Pairs of eighth-note positions and MIDI pitches. The opening phrase returns on the 16/20.
const melody = [
  [
    [0, 69],
    [1.5, 74],
    [3, 78],
    [5, 76],
    [6, 74],
  ],
  [
    [1, 73],
    [2, 76],
    [4.5, 71],
    [6, 69],
  ],
  [
    [0.5, 66],
    [2, 69],
    [3.5, 74],
    [5, 73],
    [6, 71],
  ],
  [
    [0, 67],
    [1.5, 71],
    [3, 74],
    [6, 69],
  ],
  [
    [0, 74],
    [1.5, 76],
    [3, 78],
    [6, 81],
  ],
  [
    [1, 79],
    [2, 76],
    [4, 74],
    [5.5, 71],
  ],
  [
    [0, 69],
    [1, 71],
    [2.5, 74],
    [4, 78],
    [6, 76],
  ],
  [
    [0, 74],
    [3, 73],
    [4.5, 69],
    [7, 64],
  ],
]

const keys = (p, t) =>
  (sin(p + 0.68 * exp(-6 * t) * sin(2 * p)) +
    0.34 * sin(1.002 * p) +
    0.16 * exp(-4 * t) * sin(2.005 * p)) *
  exp(-1.9 * t)
const mallet = (p, t) =>
  (sin(p) + 0.27 * sin(2.004 * p) * exp(-5 * t) + 0.22 * sin(4.01 * p) * exp(-19 * t)) *
  exp(-4.2 * t)
const bass = (p, t) =>
  (sin(p) + 0.38 * sin(2 * p) + 0.19 * sin(3 * p) * exp(-6 * t)) * exp(-1.65 * t)
const pad = (p, t) => (sin(p * 0.996) + sin(p * 1.004) + 0.3 * sin(p * 2.001)) * exp(-0.55 * t)

function soundtrack(
  wipes,
  {
    seconds,
    taps,
    typing,
    alerts = [],
    pauses = [12, 13, 16, 23, 35, 37, 38],
    scoreAt = 48.74,
    paidAt = 71.33,
  },
) {
  const logoAt = seconds - 5
  const bars = (logoAt - 1) / 2
  const chorus = Math.floor(scoreAt / 2)
  const stereo = new Float32Array(2 * seconds * rate)
  let seed = 6931
  const noise = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 2147483648 - 1
  }
  function play(at, duration, volume, pan, signal, attack = 0.002) {
    const start = Math.round(at * rate)
    const length = Math.min(Math.round(duration * rate), seconds * rate - start)
    const left = volume * Math.sqrt(1 - pan),
      right = volume * Math.sqrt(1 + pan)
    const release = Math.min(0.115, duration * 0.25)
    for (let i = 0; i < length; i++) {
      const t = i / rate
      const envelope = Math.min(1, t / attack, (length - i - 1) / (release * rate))
      const v = signal(t) * envelope
      stereo[2 * (start + i)] += left * v
      stereo[2 * (start + i) + 1] += right * v
    }
  }
  function note(at, n, duration, volume, pan, voice) {
    const speed = tau * 440 * 2 ** ((n - 69) / 12)
    play(
      at,
      duration,
      volume,
      pan,
      (t) => voice(speed * t, t),
      voice === pad ? 0.18 : voice === keys ? 0.009 : 0.003,
    )
  }
  function chord(at, notes, length, gain) {
    notes.forEach((n, i) => note(at + i * 0.009, n, length, gain, 0.16 * (i - 2), keys))
  }
  function kick(at, level) {
    play(
      at,
      0.4,
      level,
      0,
      (t) =>
        sin(tau * (51 * t + 2.75 * (1 - exp(-34 * t)))) * exp(-13 * t) +
        0.13 * noise() * exp(-320 * t),
      0.001,
    )
  }
  function brush(at, length, level, pan, snap) {
    let low = 0,
      high = 0
    play(
      at,
      length,
      level,
      pan,
      (t) => {
        const v = noise()
        low += 0.23 * (v - low)
        high += (snap ? 0.62 : 0.95) * (v - high)
        return (snap ? low + 0.38 * (high - low) : high - low) * exp((-5 * t) / length)
      },
      0.0006,
    )
  }
  function clap(at) {
    for (const d of [0, 0.009, 0.024]) brush(at + d, 0.068, 0.106, d * 16 - 0.17, true)
    brush(at + 0.025, 0.22, 0.083, 0.05, true)
    play(at, 0.095, 0.047, 0, (t) => sin(tau * 196 * t) * exp(-41 * t))
  }

  for (let bar = 0; bar < bars; bar++) {
    const at = 2 * bar
    const step = bar === bars - 1 ? 7 : bar % 8
    const [root, notes] = changes[step]
    const pause = bar < 3 || pauses.includes(bar)
    const lift = (bar >= 16 && bar < chorus + 5) || bar >= bars - 6
    const refrain = bar < 4 || (bar >= chorus && bar < chorus + 4) || bar >= bars - 5
    chord(at, notes, pause ? 1.97 : 1.21, 0.056)
    if (!pause && step !== 7) chord(at + 1.253, notes.slice(1), 0.55, 0.034)
    if (step === 7) chord(at + 1, [52, 57, 61, 64, 69], 0.92, 0.046)
    if (lift || bar < 3)
      notes.slice(0, 3).forEach((n, i) => note(at, n, 2.15, 0.018, i * 0.61 - 0.6, pad))
    if (refrain) {
      for (const [tick, pitch] of melody[step])
        note(at + tick * 0.25, pitch, 0.86, 0.105, tick % 2 ? 0.18 : -0.14, mallet)
    } else if (!pause) {
      const picks = lift ? [1, 2.5, 4, 5.5, 7] : [1, 4.5, 7]
      picks.forEach((tick, i) => {
        const pitch = notes[[2, 4, 3, 2, 1][i]]
        note(
          at + tick * 0.25 + 0.014,
          pitch + (pitch < 62 ? 12 : 0),
          0.51,
          0.064,
          i % 2 ? 0.32 : -0.32,
          mallet,
        )
      })
    }
    note(at + 0.025, root, pause ? 1.69 : 0.66, pause ? 0.075 : 0.146, 0, bass)
    if (pause) continue
    note(at + 0.767, root + 12, 0.24, 0.068, 0, bass)
    note(at + 1.022, root, 0.65, 0.127, 0, bass)
    if (bar % 2 === 0) note(at + 1.755, root + 12, 0.21, 0.07, 0, bass)
    kick(at, 0.32)
    kick(at + 1, 0.28)
    if (bar % 4 === 3) kick(at + 1.74, 0.16)
    clap(at + 0.51)
    clap(at + 1.51)
    for (let k = 0; k < 8; k++) {
      const upbeat = k % 2 === 1
      brush(
        at + 0.25 * k + (upbeat ? 0.012 : 0),
        k === 7 ? 0.2 : 0.115,
        upbeat ? 0.039 : 0.016,
        upbeat ? -0.32 : 0.26,
        false,
      )
      if (lift && upbeat) brush(at + 0.25 * k + 0.134, 0.056, 0.013, 0.41, false)
    }
  }

  // Three quarters fill in; then the result, payment and final logo each get a short answer.
  for (const [at, pitches] of [
    [32.71, [69, 74, 78]],
    [scoreAt, [74, 78, 81]],
    [paidAt, [71, 74]],
  ]) {
    pitches.forEach((n, i) => note(at + i * (at < 33 ? 0.48 : 0.156), n, 0.82, 0.08, 0.12, mallet))
  }
  // Same two notes every time a ForFellow notification reaches the family.
  for (const at of alerts) {
    note(at, 74, 0.49, 0.174, -0.04, mallet)
    note(at + 0.145, 81, 0.88, 0.152, 0.08, mallet)
    note(at + 0.152, 93, 0.38, 0.032, 0.12, mallet)
  }
  chord(logoAt - 1, [52, 57, 61, 64, 69], 0.88, 0.063)
  note(logoAt - 1, 33, 0.86, 0.108, 0, bass)
  const ending = [50, 57, 62, 66, 69]
  chord(logoAt, ending, 3.4, 0.076)
  ending.forEach((n, i) => note(logoAt, n, 4.87, 0.022, 0.23 * (i - 2), pad))
  note(logoAt, 38, 2.6, 0.131, 0, bass)
  for (const [at, n] of [
    [0.08, 66],
    [0.31, 69],
    [0.56, 74],
    [1.76, 76],
    [2.01, 74],
  ])
    note(logoAt + at, n, 1.6, 0.119, 0, mallet)

  for (const at of [...wipes, logoAt - 0.22]) {
    let smooth = 0
    play(at - 0.27, 0.55, 0.096, 0.14, (t) => {
      const u = sin((Math.PI * t) / 0.55)
      smooth += (0.04 + 0.16 * u) * (noise() - smooth)
      return smooth * u ** 4
    })
  }
  for (const at of Object.values(taps)) {
    brush(at, 0.052, 0.103, 0.03, true)
    play(at, 0.091, 0.075, 0.03, (t) => sin(tau * (1080 * t - 4700 * t * t)) * exp(-58 * t), 0.0004)
  }
  for (const at of Object.values(typing).flat()) {
    brush(at, 0.052, 0.063, -0.14, true)
    const hz = 560 + noise() * 100
    play(at, 0.045, 0.033, -0.14, (t) => sin(tau * hz * t) * exp(-102 * t))
  }

  // Very short room reflections and a quieter dotted-eighth return between channels.
  for (const [delay, gain] of [
    [0.027, 0.086],
    [0.043, 0.063],
    [0.375, 0.082],
  ]) {
    const offset = Math.round(delay * rate) * 2
    for (let i = offset; i < stereo.length; i++) stereo[i] += gain * stereo[(i - offset) ^ 1]
  }
  let power = 0
  for (const v of stereo) power += v * v
  const gain = 0.161 / Math.sqrt(power / stereo.length)
  for (let i = 0; i < stereo.length; i++) {
    const fade = Math.min(1, (stereo.length - 1 - i) / (2 * rate * 0.9))
    stereo[i] = 0.81 * Math.tanh(gain * stereo[i]) * fade
  }
  return stereo.buffer
}

self.onmessage = ({ data }) => {
  const pcm = soundtrack(data.wipes, data)
  self.postMessage({ pcm, rate }, [pcm])
}
