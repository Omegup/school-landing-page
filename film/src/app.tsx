import { useEffect, useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Enrolment, Family, APS, Week, Homework, Message, EditLesson } from './campus'
import { Roll, Notification, Story, Marks } from './mobile'
import { Published, Reports, Bulletin, isHighMark } from './results'
import { clock } from './planning'
import { Bill, Reminder, Payment, Assistant } from './office'
import { Office, Community, Closing } from './finale'
import { Backdrop, Hand, Wipe } from './motion'
import { Controls, embedded, usePlayback } from './player'
import {
  LanguageContext,
  at,
  duration,
  frame,
  languages,
  validate,
  type Edits,
  type Props,
  type Step,
} from './tour'
import { art } from './ui'
import { portrait } from './portraits'
import { pupil, mother, tutor } from './cast'
import './cinema.css'
import './devices.css'
import './school.css'
import './viewer.css'
import './scenes.css'
import './office.css'
import './portrait.css'

const scenes = {
  form: Enrolment,
  family: Family,
  aps: APS,
  schedule: Week,
  roll: Roll,
  attendance: Notification,
  work: Homework,
  posted: Notification,
  message: Message,
  edit: EditLesson,
  moved: Notification,
  story: Story,
  marks: Marks,
  published: Published,
  reports: Reports,
  report: Bulletin,
  invoice: Bill,
  reminder: Reminder,
  payment: Payment,
  assistant: Assistant,
  dashboard: Office,
  community: Community,
  closing: Closing,
} satisfies Record<Step, (props: Props) => React.JSX.Element>

const interactive = 'a,button,input,label,textarea,.pick,.preview,dialog,.table-scroll,.channels'
type Draft = { revision: number; step: Step; values: Edits; before: Edits; attempted?: boolean }
function App() {
  const [language, select] = useState(() => {
    const lang = new URLSearchParams(location.search).get('lang')
    return languages.find((item) => item === lang) ?? 'fr'
  })
  const player = usePlayback(select)
  const { time, playing, go, pause, toggle } = player
  const [edits, setEdits] = useState<Edits>({})
  // Signal readiness and share only the validated replay values with the homepage.
  useEffect(() => {
    if (!embedded) return
    const { name, group, absent, assignment, savedLesson, mark } = frame(duration, edits, language)
    parent.postMessage(
      {
        type: 'tour:preview',
        name,
        group,
        absent,
        assignment,
        mark,
        highMark: isHighMark(mark),
        start: clock(savedLesson.start),
        notified: savedLesson.notified,
      },
      location.origin,
    )
  }, [edits, language])

  // The active form shows live keystrokes. A seek starts a new take, replaying
  // only valid edits; an unfinished entry must never appear in a later scene.
  const [draft, setDraft] = useState<Draft>()
  const step = at(time)
  const { revision } = player
  const active = draft?.revision === revision && draft.step === step ? draft : undefined
  const live = active?.values ?? {}
  const data = frame(time, edits, language, live)
  // Until an explicit submit, don't flag fields the animation hasn't reached.
  const errors = active
    ? validate(step, active.attempted ? data : frame(duration, edits, language, live), language)
    : {}
  const invalid = Object.keys(errors).length > 0
  useLayoutEffect(() => {
    if (!playing || !active) return
    if (invalid) pause()
    else setDraft(undefined)
  }, [playing, active, invalid])
  const change: Props['change'] = (patch, seekTo) => {
    if (seekTo !== undefined) go(seekTo)
    else pause()
    const values = { ...live, ...patch }
    const before = active?.before ?? edits
    const next = { ...before, ...values }
    setDraft({
      revision: revision + Number(seekTo !== undefined),
      step,
      values,
      before,
      attempted: active?.attempted,
    })
    // If e.g. 2 becomes 21, a chapter jump must not publish the intermediate 2.
    const issues = validate(step, frame(duration, next, language), language)
    setEdits(Object.keys(issues).length ? before : next)
  }
  const submit: Props['submit'] = (when, fields, stopAt) => {
    if (Object.keys(validate(step, data, language)).length) {
      pause()
      setDraft({ revision, step, values: live, before: active?.before ?? edits, attempted: true })
      return
    }
    // Don't turn an unedited translated example into a fixed-language value.
    const complete = frame(duration, edits, language)
    const submitted = { ...fields }
    for (const key of [
      'first',
      'last',
      'assignment',
      'note',
      'invitation',
      'reminderName',
    ] as const)
      if (submitted[key] === complete[key]) delete submitted[key]
    setEdits({ ...edits, ...submitted })
    go(when, true, stopAt)
  }
  function cancel(when: number) {
    if (active) setEdits(active.before)
    go(when)
  }
  const Scene = scenes[step]
  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])
  return (
    <LanguageContext.Provider value={language}>
      <main
        lang={language}
        dir={language === 'ar' ? 'rtl' : 'ltr'}
        data-embedded={embedded || undefined}
        className={`cinema shot-${step}${playing ? ' running' : ' paused'}`}
        onPointerDownCapture={(e) => {
          if (e.target instanceof Element && e.target.closest(interactive)) pause()
        }}
        onWheelCapture={(e) => {
          if (e.target instanceof Element && e.target.closest('.table-scroll,.channels')) pause()
        }}
        onFocusCapture={(e) => {
          if (e.target.matches('input,textarea,[role=combobox]')) pause()
        }}
        onClick={(e) => {
          if (
            e.target instanceof Element &&
            !e.target.closest(interactive) &&
            window.getSelection()?.isCollapsed
          )
            toggle()
        }}
      >
        <Backdrop step={step} time={time} />
        <div className="set">
          <Scene
            key={step}
            {...{ step, time, playing, data, edits, live, errors, go, change, submit, cancel }}
          />
          {playing && <Hand {...{ step, time, data, edits, live }} />}
        </div>
        {playing && <Wipe time={time} />}
      </main>
      <Controls player={player} select={select} />
    </LanguageContext.Provider>
  )
}

// Start the clock only when all of the film's artwork and type can be drawn.
const artCache = [art.logo, art.workshop, ...[pupil, mother, tutor].map(portrait)].map((src) => {
  const image = new Image()
  image.src = src
  return image
})
const root = document.getElementById('app')
if (root)
  Promise.allSettled([
    ...artCache.map((image) => image.decode()),
    document.fonts.load('500 16px Cairo', 'المدرسة'),
    ...[400, 500, 600, 700, 800].map((weight) => document.fonts.load(`${weight} 16px Poppins`)),
  ]).then(() => createRoot(root).render(<App />))
