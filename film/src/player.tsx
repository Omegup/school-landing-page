import { useContext, useEffect, useRef, useState } from 'react'
import {
  LanguageContext,
  alerts,
  chapterAt,
  chapters,
  cuts,
  duration,
  languages,
  taps,
  timeLabel,
  useTranslate,
  wipes,
  type Go,
  type Language,
  type Step,
} from './tour'
import { Select } from './select'
import { Icon, useLabel } from './ui'

// A paused chapter jump lands on its usable frame, not in the middle of a wipe.
const poster: Record<Step, number> = {
  form: 3.35,
  family: 8.3,
  aps: 11.14,
  schedule: 17.12,
  roll: 21.1,
  attendance: 28.1,
  work: 35.94,
  posted: 39.3,
  message: 44.74,
  edit: 48.67,
  moved: 52.68,
  story: 60.6,
  marks: 65.67,
  published: 72.25,
  reports: 76.9,
  report: 81.42,
  invoice: 86.34,
  reminder: 90.16,
  payment: 93.8,
  assistant: 97.95,
  dashboard: 104.45,
  community: 108.5,
  closing: 114.3,
}
const startChapter = () => chapters.find((chapter) => chapter.id === location.hash.slice(1))?.key
export const embedded = parent !== window && new URLSearchParams(location.search).has('embed')

export function usePlayback(select: (lang: Language) => void) {
  const [reduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [time, seek] = useState(() =>
    reduced ? poster[startChapter() ?? 'form'] : cuts[startChapter() ?? 'form'],
  )
  const [requested, setPlaying] = useState(!reduced && !embedded)
  const [visible, setVisible] = useState(!embedded)
  const playing = requested && visible
  const [revision, resync] = useState(0)
  const position = useRef(time)
  const stopAt = useRef<number>()
  function display(t: number) {
    position.current = t
    seek(t)
  }
  const go: Go = (target, play = false, until) => {
    stopAt.current = until
    const destination = typeof target === 'number' ? target : play ? cuts[target] : poster[target]
    display(Math.min(duration, Math.max(0, destination)))
    resync((n) => n + 1)
    setPlaying(play)
  }
  function toggle() {
    if (!playing && position.current >= duration) go(0, true)
    else setPlaying((active) => !active)
  }
  function choose(step: Step, run = playing) {
    const chapter = chapters.find((c) => c.key === step)
    if (chapter) history.replaceState(null, '', '#' + chapter.id)
    go(step, run)
  }
  const chapter = chapterAt(time)
  function skip(dir: number) {
    const target = Math.max(0, Math.min(chapters.length - 1, chapter + dir))
    choose(chapters[target].key)
  }
  // Scrolling away must not undo a visitor's own pause or discard a draft.
  useEffect(() => {
    if (!embedded) return
    function receive({ source, origin, data }: MessageEvent<string>) {
      if (source !== parent || origin !== location.origin || typeof data !== 'string') return
      if (data === 'tour:show' || data === 'tour:hide') {
        setVisible(data === 'tour:show')
        return
      }
      const lang = languages.find((item) => data === 'tour:lang:' + item)
      if (lang) select(lang)
      const chapter = chapters.find((item) => data === 'tour:play:' + item.id)
      if (chapter) go(chapter.key, true)
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [select])
  useEffect(() => {
    if (!playing) return
    let id = 0
    const start = position.current
    const from = performance.now()
    function update(now: number) {
      const t = start + Math.max(0, (now - from) / 1000)
      if (stopAt.current !== undefined && t >= stopAt.current) {
        display(stopAt.current)
        stopAt.current = undefined
        setPlaying(false)
        return
      }
      if (t >= duration) {
        go(0, !embedded)
        if (embedded) parent.postMessage('tour:ended', location.origin)
        return
      }
      display(t)
      id = requestAnimationFrame(update)
    }
    id = requestAnimationFrame(update)
    return () => cancelAnimationFrame(id)
  }, [playing, revision])
  useEffect(() => {
    const hide = () => {
      if (document.hidden && !embedded) setPlaying(false)
    }
    const hash = () => go(startChapter() ?? 'form')
    document.addEventListener('visibilitychange', hide)
    window.addEventListener('hashchange', hash)
    return () => {
      document.removeEventListener('visibilitychange', hide)
      window.removeEventListener('hashchange', hash)
    }
  }, [])
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return
      if (
        e.target instanceof Element &&
        e.target.closest('input:not([type=range]),select,textarea,[contenteditable=true]')
      )
        return
      if (e.code === 'Space') {
        if (e.target instanceof HTMLButtonElement && !e.target.closest('.transport')) return
        toggle()
      } else if (e.code === 'ArrowLeft') skip(-1)
      else if (e.code === 'ArrowRight') skip(1)
      else if (e.code === 'Home') go(0, playing)
      else if (e.code === 'End') go('closing')
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', keys)
    return () => window.removeEventListener('keydown', keys)
  }, [playing, chapter])
  return {
    time,
    playing,
    go,
    toggle,
    skip,
    choose,
    chapter,
    pause: () => setPlaying(false),
    revision,
  }
}
type Playback = ReturnType<typeof usePlayback>

declare const SCORE: string
// The original score is a small synthesizer, not an embedded audio file.
// Generate it off the main thread only if the visitor enables sound.
function Sound({ time, playing, revision }: Playback) {
  const t = useLabel()
  const [enabled, enable] = useState(false)
  const [audio, setAudio] = useState<AudioBuffer>()
  const [failed, fail] = useState(false)
  const context = useRef<AudioContext>()
  const worker = useRef<Worker>()
  function toggle() {
    if (enabled) {
      enable(false)
      return
    }
    try {
      const ctx = (context.current ??= new AudioContext())
      void ctx.resume().catch(() => fail(true))
      enable(true)
      if (worker.current || audio) return
      const url = URL.createObjectURL(new Blob([SCORE], { type: 'text/javascript' }))
      const synth = (worker.current = new Worker(url))
      URL.revokeObjectURL(url)
      synth.onerror = () => {
        synth.terminate()
        fail(true)
      }
      synth.onmessage = ({ data }: { data: { pcm: ArrayBuffer; rate: number } }) => {
        const pcm = new Float32Array(data.pcm)
        const buffer = ctx.createBuffer(2, pcm.length / 2, data.rate)
        const left = buffer.getChannelData(0),
          right = buffer.getChannelData(1)
        for (let i = 0; i < left.length; i++) {
          left[i] = pcm[2 * i]
          right[i] = pcm[2 * i + 1]
        }
        synth.terminate()
        setAudio(buffer)
      }
      synth.postMessage({
        seconds: duration,
        wipes: wipes.map(([time]) => time),
        taps,
        alerts: Object.values(alerts),
        typing: {
          name: [0.37, 0.48, 0.64, 0.8, 1, 1.21, 1.43, 1.67, 1.83, 2.12, 2.3],
          question: [96.5, 96.76, 97, 97.23, 97.52, 97.8],
        },
        pauses: [12, 13, 16, 18, 23, 24, 25, 28, 32, 34, 43, 45, 48, 49],
        scoreAt: 70.74,
        paidAt: taps.pay,
      })
    } catch {
      fail(true)
    }
  }
  useEffect(() => {
    if (!playing || !enabled || !audio || !context.current) return
    const ctx = context.current
    const source = ctx.createBufferSource()
    source.buffer = audio
    source.connect(ctx.destination)
    source.start(0, time)
    return () => {
      source.stop()
      source.disconnect()
    }
  }, [audio, enabled, playing, revision])
  useEffect(
    () => () => {
      worker.current?.terminate()
      void context.current?.close()
    },
    [],
  )
  const title = enabled
    ? t('Couper le son', 'Mute', 'كتم الصوت')
    : t('Activer le son', 'Unmute', 'تشغيل الصوت')
  if (failed) return null
  return (
    <button
      type="button"
      onClick={toggle}
      className="sound"
      aria-pressed={enabled}
      aria-label={title}
      title={title}
      aria-busy={enabled && !audio}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 4 6 9H3v6h3l6 5Z" />
        <path
          d={enabled ? 'M15.6 8.6a5 5 0 0 1 0 6.8 M18.5 5.4a9 9 0 0 1 0 13.2' : 'm16 9 6 6m0-6-6 6'}
        />
      </svg>
    </button>
  )
}

function Timeline({ time, go, playing, chapter }: Playback) {
  const t = useLabel(),
    translate = useTranslate()
  const [hover, preview] = useState<number>()
  const resume = useRef(false)
  const title = t('Position dans la visite', 'Tour position', 'موضع العرض')
  const aria = `${translate(chapters[chapter].label)} · ${timeLabel(time)}`
  return (
    <div className="rail">
      <div className="track">
        {chapters.map(({ key }, i) => {
          const start = cuts[key],
            end = i + 1 < chapters.length ? cuts[chapters[i + 1].key] : duration
          return (
            <span
              key={key}
              className={hover !== undefined && chapterAt(hover) === i ? 'hovered' : ''}
              style={{ flex: end - start }}
            >
              <i
                style={{
                  transform: `scaleX(${Math.max(0, Math.min(1, (time - start) / (end - start)))})`,
                }}
              />
            </span>
          )
        })}
      </div>
      <b style={{ insetInlineStart: `${(100 * time) / duration}%` }} />
      <input
        type="range"
        min={0}
        max={duration}
        step={0.01}
        value={time}
        aria-label={title}
        aria-valuetext={aria}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          const from = e.currentTarget.matches(':dir(rtl)') ? r.right - e.clientX : e.clientX - r.x
          preview(Math.min(duration, Math.max(0, (from * duration) / r.width)))
        }}
        onPointerLeave={() => preview(undefined)}
        onPointerDown={(e) => {
          resume.current = playing
          e.currentTarget.setPointerCapture(e.pointerId)
          go(time)
        }}
        onPointerUp={(e) => {
          if (resume.current) go(e.currentTarget.valueAsNumber, true)
          resume.current = false
          preview(undefined)
        }}
        onPointerCancel={() => {
          resume.current = false
          preview(undefined)
        }}
        onChange={(e) => go(e.currentTarget.valueAsNumber)}
      />
      {hover !== undefined && (
        <output style={{ insetInlineStart: `clamp(95px,${(100 * hover) / duration}%,100% - 95px)` }}>
          {timeLabel(hover)} · {translate(chapters[chapterAt(hover)].label)}
        </output>
      )}
    </div>
  )
}

export function Controls({
  player,
  select,
}: {
  player: Playback
  select: (lang: Language) => void
}) {
  const { playing, time, toggle, skip, chapter, choose, pause } = player
  const t = useLabel(),
    translate = useTranslate()
  const language = useContext(LanguageContext)
  const resume = useRef(false)
  const menu = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const home = t('Retour à l’accueil', 'Back to home', 'العودة إلى البداية')
  const label = t('Chapitres', 'Chapters', 'الفصول')
  const play = playing ? t('Pause', 'Pause', 'إيقاف مؤقت') : t('Lecture', 'Play', 'تشغيل')
  useEffect(() => {
    if (!open) return
    menu.current
      ?.querySelector('.chapter-list [aria-current]')
      ?.scrollIntoView({ block: 'nearest' })
    function close(event: Event) {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) setOpen(false)
    }
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
      document.removeEventListener('keydown', key)
    }
  }, [open])
  return (
    <footer className="controls" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Timeline {...player} />
      <div className="transport">
        <button
          onClick={() => skip(-1)}
          aria-label={t('Chapitre précédent', 'Previous chapter', 'الفصل السابق')}
        >
          <Icon name="ArrowLeft" />
        </button>
        <button
          className="play"
          onClick={toggle}
          aria-label={play}
          title={play + ' · ' + t('Espace', 'Space', 'مسافة')}
        >
          <Icon name={playing ? 'Pause' : 'Play'} />
        </button>
        <button
          onClick={() => skip(1)}
          aria-label={t('Chapitre suivant', 'Next chapter', 'الفصل التالي')}
        >
          <Icon name="ArrowRight4" />
        </button>
      </div>
      <span className="position">
        {timeLabel(time)}
        <small> / {timeLabel(duration)}</small>
      </span>
      <div ref={menu} className="chapters" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <button
          className="chapter"
          aria-expanded={open}
          aria-label={label + ' · ' + translate(chapters[chapter].label)}
          onClick={() => {
            if (!open) {
              resume.current = playing
              pause()
            } else if (resume.current && !playing) toggle()
            setOpen(!open)
          }}
        >
          <Icon name="Menu" />
          <span>{translate(chapters[chapter].label)}</span>
          <Icon name="ArrowDown" />
        </button>
        {open && (
          <nav aria-label={label} className="chapter-list">
            {chapters.map((item, i) => (
              <button
                key={item.id}
                data-chapter={item.id}
                aria-current={i === chapter ? 'step' : undefined}
                onClick={() => {
                  choose(item.key, resume.current)
                  setOpen(false)
                }}
              >
                <Icon name={item.icon} />
                {translate(item.label)}
                <bdi>{timeLabel(cuts[item.key])}</bdi>
              </button>
            ))}
          </nav>
        )}
      </div>
      <div className="settings">
        <Sound {...player} />
        {embedded ? (
          <button
            aria-label={home}
            title={home}
            onClick={() => parent.postMessage('tour:home', location.origin)}
          >
            <Icon name="Home" />
          </button>
        ) : (
          <div className="language">
            <Select
              up
              value={language}
              label={t('Langue', 'Language', 'اللغة')}
              shown={language === 'ar' ? 'ع' : language.toUpperCase()}
              choices={[
                { value: 'fr', label: 'Français' },
                { value: 'en', label: 'English' },
                { value: 'ar', label: 'العربية' },
              ]}
              onChange={select}
            />
          </div>
        )}
      </div>
    </footer>
  )
}
