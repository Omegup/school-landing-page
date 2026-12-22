import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Brand, Icon, useLabel } from './ui'
import { ease, phase, pop, rise, taps, wipes, type Props, type Step } from './tour'

export const enter = (t: number, wait = 0, amount = 10) => {
  const k = rise(t, wait)
  return { opacity: k, transform: `translateY(${(1 - k) * amount}%)` }
}
const ink = '#10284a',
  blue = '#1166e8',
  gold = '#ffcb45',
  orange = '#ff7251'

export function Backdrop({ step, time }: { step: Step; time: number }) {
  const ribbon =
    step === 'form' ||
    step === 'reminder' ||
    step === 'edit' ||
    step === 'moved' ||
    step === 'posted'
  const disc =
    step === 'family' ||
    step === 'aps' ||
    step === 'attendance' ||
    step === 'message' ||
    step === 'marks'
  const mirror = step === 'aps'
  const dots =
    step === 'schedule' ||
    step === 'roll' ||
    step === 'work' ||
    step === 'story' ||
    step === 'reports' ||
    step === 'report' ||
    step === 'invoice' ||
    step === 'assistant'
  return (
    <svg className="backdrop" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">
      {ribbon && (
        <g className="ribbon" transform={`translate(${17 * Math.sin(time * 0.65)} 0)`}>
          <path d="M1100 -80 C1310 580 944 635 897 1190 H2140 V-80Z" fill="var(--sweep)" />
          <path
            d="M1049 -80 C1259 580 893 635 846 1190 M1002 -80 C1212 580 846 635 799 1190"
            fill="none"
            stroke="var(--sweep)"
            strokeOpacity=".24"
            strokeWidth="4"
          />
        </g>
      )}
      {disc && (
        <circle
          cx={mirror ? 1750 : 134}
          cy={574}
          r={770 + 22 * Math.sin(time * 0.76)}
          fill="var(--sweep)"
        />
      )}
      {dots && (
        <>
          <defs>
            <pattern id="line-grid" width="73" height="73" patternUnits="userSpaceOnUse">
              <path d="M0 73V0H73" fill="none" stroke="currentColor" strokeWidth="3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" opacity=".048" fill="url(#line-grid)" />
        </>
      )}
      {step === 'community' && (
        <circle cx="960" cy="2110" r={1542 + 19 * Math.sin(time)} fill={blue} />
      )}
      {step === 'payment' && (
        <circle cx="540" cy="770" r={1880 * ease(time, 93.88, 94.63)} fill="#d5faeb" />
      )}
    </svg>
  )
}
export function Wipe({ time }: { time: number }) {
  const wipe = wipes.find(([at]) => Math.abs(time - at) < 0.295)
  if (!wipe) return null
  const [at, color] = wipe
  const delta = time - at
  return (
    <svg className="wipe" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">
      <path
        transform={`translate(${Math.sign(delta) * 2680 * ease(Math.abs(delta), 0, 0.295)} 0)`}
        fill={color}
        d="M-360 -10 H2560 Q1910 440 2240 1090 H-620 Q-95 600 -360 -10Z"
      />
    </svg>
  )
}
export function Arrow({ t }: { t: number }) {
  const k = ease(t, 0, 0.65)
  const arrow = useRef<SVGSVGElement>(null)
  useLayoutEffect(() => {
    const node = arrow.current
    const words = node?.closest('.words')
    const rig = words?.closest('.set')?.querySelector('.subject .rig')
    if (!node || !words || !rig || !k) return
    const align = () => {
      const card = rig.getBoundingClientRect()
      const text = words.getBoundingClientRect()
      const reverse = card.left < text.left
      node.classList.toggle('reverse', reverse)
      node.style.left = (reverse ? card.right : card.left) - text.left + 'px'
    }
    align()
    if (words.closest('.running')) return
    const observer = new ResizeObserver(align)
    observer.observe(words)
    observer.observe(rig)
    return () => observer.disconnect()
  })
  return (
    <svg
      ref={arrow}
      className="arrow"
      viewBox="0 0 280 130"
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M8 53C80 132 172 105 143 61C113 17 50 129 164 93Q214 78 260 15"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={1 - k}
      />
      <path d="M229 21L260 15L260 47" opacity={rise(t, 0.4, 0.22)} />
    </svg>
  )
}
export function Glints({ t }: { t: number }) {
  return (
    <svg className="glints" viewBox="0 0 144 120" aria-hidden="true">
      <path
        fill="currentColor"
        transform={`rotate(${t * 13} 48 66)`}
        d="M48 18Q54 60 96 66Q54 72 48 114Q42 72 0 66Q42 60 48 18Z"
      />
      <path
        fill={gold}
        transform={`rotate(${-t * 18} 118 22)`}
        d="M118 0Q121 19 140 22Q121 25 118 44Q115 25 96 22Q115 19 118 0Z"
      />
    </svg>
  )
}
export function Rays({ t, color = gold }: { t: number; color?: string }) {
  return (
    <svg
      className="rays"
      style={{ transform: `scale(${pop(t)})` }}
      viewBox="-15 -70 98 103"
      aria-hidden="true"
    >
      <path
        d="M0 -19L-3 -57 M23 -10L50 -39 M34 15L68 9"
        stroke={color}
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  )
}
export function Underline({ t }: { t: number }) {
  return (
    <svg
      className="underline"
      viewBox="0 0 410 28"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ clipPath: `inset(0 ${(1 - ease(t, 0, 0.54)) * 100}% 0 0)` }}
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="8"
        d="M7 20Q205 -4 394 12M219 23Q343 10 403 18"
      />
    </svg>
  )
}
export function Stamp({ role }: { role: 'parent' | 'office' | 'teacher' | 'student' | 'brand' }) {
  const t = useLabel()
  const labels = {
    parent: t('Espace parent', 'Parent app', 'فضاء الوليّ'),
    office: t('Direction', 'School office', 'الإدارة'),
    teacher: t('Espace enseignant', 'Teacher app', 'فضاء المعلّم'),
    student: t('Espace élève', 'Student app', 'فضاء التلميذ'),
    brand: '',
  }
  return (
    <div className="stamp">
      <Brand />
      {labels[role] && (
        <span className="where">
          <Icon
            name={
              role === 'office'
                ? 'Element3'
                : role === 'teacher'
                  ? 'TeacherCap'
                  : role === 'student'
                    ? 'Book'
                    : 'People'
            }
          />
          {labels[role]}
        </span>
      )}
    </div>
  )
}
export function Caption({
  t,
  role,
  title,
  body,
  delay = 1,
  children,
}: {
  t: number
  role: Parameters<typeof Stamp>[0]['role']
  title: string
  body?: string
  delay?: number
  children?: ReactNode
}) {
  const lines = title.split('|')
  const heading = useRef<HTMLHeadingElement>(null)
  // Keep the two intentional title lines together, even for a custom name.
  useLayoutEffect(() => {
    const node = heading.current
    const stage = node?.closest('.set')
    if (!node || !stage) return
    const fit = () => {
      node.style.removeProperty('font-size')
      const width = Math.max(
        ...Array.from(node.children, (line) => line.getBoundingClientRect().width),
      )
      if (width > node.clientWidth) {
        node.style.fontSize =
          (parseFloat(getComputedStyle(node).fontSize) * node.clientWidth) / width + 'px'
      }
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [title])
  return (
    <div className="caption">
      <Stamp role={role} />
      <div className="words">
        <h1 ref={heading}>
          {lines.map((value, i) => (
            <span className="line" key={i} style={enter(t + 0.13, 0.11 * i, 45)}>
              {value}
              {i === lines.length - 1 && <Underline t={t - 0.47} />}
            </span>
          ))}
        </h1>
        {body && <p style={enter(t, delay, 28)}>{body}</p>}
        {children}
      </div>
    </div>
  )
}

// Read the location from the actual control, including responsive layouts and RTL.
// A tap in the movie therefore lands on the same button the viewer can press.
type Hit = [number, string | false, ('pointer' | 'touch')?]
type Action = Pick<Props, 'step' | 'time' | 'data' | 'edits' | 'live'>
function gestures({ step, data, edits, live }: Action) {
  const targets: Partial<Record<Step, Hit[]>> = {
    form: [
      [taps.openLevel, '.enrol .pick button', 'touch'],
      [taps.level, '.enrol .pick li[data-active]', 'touch'],
      [taps.submit, '.enrol .native', 'touch'],
    ],
    aps: [
      [taps.block, edits.blocked !== false && live.blocked === undefined && '.block-slot'],
      [taps.prefer, edits.preferred !== false && live.preferred === undefined && '.slot'],
      [taps.generate, '.generate'],
    ],
    roll: [
      [taps.ticket, '.reg-list li:nth-child(2) button:last-child', 'touch'],
      [taps.late, data.absent ? '.ticket .absent' : '.ticket .late', 'touch'],
      [taps.confirm, '.finish', 'touch'],
    ],
    attendance: [[29.28, '.push', 'touch']],
    work: [[taps.post, '.assignment .native']],
    posted: [[39.59, '.push', 'touch']],
    message: [
      [taps.sms, edits.sms !== false && live.sms === undefined && '.checks label:last-child input'],
      [taps.send, '.compose .native'],
    ],
    edit: [
      [taps.select, '.times .pick button'],
      [taps.saveLesson, '.spot.save'],
      [taps.notify, edits.savedLesson?.notified === false ? '.spot.no' : '.spot.yes'],
    ],
    moved: [[53.54, '.push', 'touch']],
    story: [
      [taps.openReactions, data.targetReaction && '.post-reactions button', 'touch'],
      [taps.react, data.targetReaction && '.post-reactions li[data-active]', 'touch'],
    ],
    marks: [
      [taps.mark, '.reg-list li:nth-child(2) button', 'touch'],
      ...data.keys.map<Hit>(({ key, at }) => [
        at,
        live.mark === undefined && `.keys [data-key="${key}"]`,
        'touch',
      ]),
      [taps.publish, '.keypad .native', 'touch'],
    ],
    reports: [[77.51, '.open-report']],
    invoice: [[taps.reminder, '.remind-action']],
    reminder: [
      [
        taps.email,
        data.reminderActive &&
          edits.reminderMail !== false &&
          live.reminderMail === undefined &&
          '.channels .email [role=switch] span',
      ],
      [
        taps.text,
        data.reminderActive &&
          edits.reminderSms !== false &&
          live.reminderSms === undefined &&
          '.channels .sms [role=switch] span',
      ],
      [taps.plan, '.reminders .native'],
    ],
    payment: [[taps.pay, '.settle']],
    assistant: [[taps.ask, '.ask']],
  }
  return targets[step]?.filter(([, selector]) => selector)
}
export function Hand(action: Action) {
  const { time } = action
  const hand = useRef<HTMLDivElement>(null)
  const last = useRef<{ at: number; x: number; y: number }>()
  useLayoutEffect(() => {
    const cursor = hand.current
    const stage = cursor?.parentElement
    const hits = gestures(action)
    if (!cursor || !stage) return
    cursor.hidden = true
    if (!hits) return
    const index = hits.findIndex(
      ([at], i) => time < Math.min(at + 0.42, (at + (hits[i + 1]?.[0] ?? Infinity)) / 2),
    )
    if (index < 0) return
    const [at, selector, kind] = hits[index]
    if (!selector) return
    const delta = time - at
    if (delta < -(kind === 'touch' ? 0.45 : 1.02)) return
    const target = stage.querySelector(selector)
    const box = stage.getBoundingClientRect()
    let point = last.current
    if (target && (delta < 0 || point?.at !== at)) {
      const r = target.getBoundingClientRect()
      if (!r.width) return
      point = { at, x: r.x + r.width / 2 - box.x, y: r.y + r.height / 2 - box.y }
      last.current = point
    }
    if (!point || point.at !== at) return
    const { x, y } = point
    const enter = kind === 'touch' ? -0.4 : -0.98
    const fly = 1 - ease(delta, enter, -0.095)
    const p = phase(delta, -0.035, 0.41)
    cursor.hidden = false
    cursor.style.left = x + 'px'
    cursor.style.top = y + 'px'
    cursor.style.opacity = String(rise(delta, enter, 0.22) * (1 - ease(delta, 0.14, 0.42)))
    cursor.style.setProperty('--press', String(0.76 * Math.exp(-(delta ** 2) / 0.006)))
    cursor.style.setProperty(
      '--x',
      `${(action.data.rtl ? -1 : 1) * box.width * (fly * 0.114 + ease(delta, 0.14, 0.42) * 0.05)}px`,
    )
    cursor.style.setProperty(
      '--y',
      `${box.height * (fly * 0.12 + ease(delta, 0.14, 0.42) * 0.095)}px`,
    )
    cursor.style.setProperty('--pulse', String(p))
    cursor.classList.toggle('touch', kind === 'touch')

    // Use film time so pausing or seeking clears the effect without firing a click.
    if (!target || delta < -0.3 || delta > 0.14) return
    target.setAttribute('data-gesture', delta < -0.11 ? 'hover' : 'press')
    return () => target.removeAttribute('data-gesture')
  }, [action])
  return (
    <div ref={hand} hidden className="hand" aria-hidden="true">
      <i />
      <b />
      <svg viewBox="-5 -5 56 73">
        <path
          d="M0 0L44 35L26 36L34 56L23 61L15 40L1 52Z"
          fill={ink}
          stroke="white"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
export const colors = { ink, blue, gold, orange }
