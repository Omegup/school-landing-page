import { createContext, useContext } from 'react'

export type Language = 'fr' | 'en' | 'ar'
export const languages: Language[] = ['fr', 'en', 'ar']
export const LanguageContext = createContext<Language>('fr')
export const l = (fr: string, en: string, ar: string) => ({ fr, en, ar })
export function useTranslate() {
  const language = useContext(LanguageContext)
  return (phrase: ReturnType<typeof l>) => phrase[language]
}

// Seconds from the first frame of V2. The reminder from cut 1 occupies 87–93.
export const duration = 116
export const cuts = {
  form: 0,
  family: 6,
  aps: 10,
  schedule: 15,
  roll: 20,
  attendance: 26,
  work: 32,
  posted: 37,
  message: 42,
  edit: 47,
  moved: 51,
  story: 56,
  marks: 63,
  published: 70,
  reports: 74,
  report: 78,
  invoice: 84,
  reminder: 87,
  payment: 93,
  assistant: 96,
  dashboard: 102,
  community: 105,
  closing: 111,
}
export type Step = keyof typeof cuts
function isStep(key: string): key is Step {
  return Object.hasOwn(cuts, key)
}
const steps = Object.keys(cuts).filter(isStep)
export const at = (time: number) => steps.findLast((key) => cuts[key] <= time) ?? 'form'
export const wipes: [number, string][] = [
  [6, '#35a7ff'],
  [10, '#ffcb45'],
  [15, '#1166e8'],
  [26, '#ffcb45'],
  [37, '#dbf9eb'],
  [47, '#35a7ff'],
  [63, '#ffcb45'],
  [74, '#007860'],
  [84, '#35a7ff'],
  [87, '#1166e8'],
  [96, '#1166e8'],
  [105, '#35a7ff'],
]
export const taps = {
  openLevel: 2.45,
  level: 3.32,
  submit: 4.25,
  block: 11.45,
  prefer: 12.55,
  generate: 14.42,
  ticket: 21.38,
  late: 22.88,
  confirm: 24.62,
  post: 36.29,
  sms: 44.13,
  send: 45.85,
  select: 47.91,
  saveLesson: 49.34,
  notify: 50.61,
  openReactions: 60.25,
  react: 61.36,
  mark: 64.4,
  publish: 68.45,
  reminder: 86.62,
  email: 89.15,
  text: 90.55,
  plan: 91.62,
  pay: 94.04,
  ask: 98.25,
}
export const alerts = { attendance: 26.5, posted: 37.48, moved: 51.43 }
export const chapters = [
  {
    key: 'form',
    id: 'inscriptions',
    icon: 'DocumentText',
    label: l('Inscriptions', 'Enrolment', 'التسجيل'),
  },
  {
    key: 'aps',
    id: 'aps',
    icon: 'CalendarTick',
    label: l('Génération APS', 'APS scheduling', 'الجدولة الآليّة'),
  },
  {
    key: 'schedule',
    id: 'planning',
    icon: 'Calendar',
    label: l('Emploi du temps', 'Timetable', 'جدول الأوقات'),
  },
  { key: 'roll', id: 'presences', icon: 'ProfileTick', label: l('Appel', 'Attendance', 'الحضور') },
  {
    key: 'attendance',
    id: 'notifications',
    icon: 'Notification',
    label: l('Alerte parent', 'Parent alert', 'إشعار الوليّ'),
  },
  { key: 'work', id: 'devoirs', icon: 'Book', label: l('Devoirs', 'Homework', 'الواجبات') },
  {
    key: 'message',
    id: 'communication',
    icon: 'MessageText',
    label: l('Communication', 'Communication', 'التواصل'),
  },
  {
    key: 'edit',
    id: 'horaire',
    icon: 'CalendarEdit',
    label: l('Changement de cours', 'Lesson change', 'تغيير التوقيت'),
  },
  { key: 'story', id: 'stories', icon: 'Heart', label: l('Stories', 'Stories', 'القصص') },
  {
    key: 'marks',
    id: 'notes',
    icon: 'Edit2',
    label: l('Saisie des notes', 'Grade entry', 'إدخال الأعداد'),
  },
  {
    key: 'reports',
    id: 'bulletins',
    icon: 'Award',
    label: l('Bulletins', 'Reports', 'بطاقات الأعداد'),
  },
  {
    key: 'invoice',
    id: 'facturation',
    icon: 'Wallet',
    label: l('Facturation', 'Billing', 'الفوترة'),
  },
  {
    key: 'reminder',
    id: 'relances',
    icon: 'Clock',
    label: l('Relances', 'Reminders', 'التذكيرات'),
  },
  { key: 'payment', id: 'paiement', icon: 'MoneyTick', label: l('Paiement', 'Payment', 'الدفع') },
  {
    key: 'assistant',
    id: 'assistant',
    icon: 'MessageNotif',
    label: l('Assistant', 'Assistant', 'المساعد'),
  },
  {
    key: 'dashboard',
    id: 'tableau',
    icon: 'Element3',
    label: l('Tableau de bord', 'Dashboard', 'لوحة القيادة'),
  },
  {
    key: 'community',
    id: 'accueil',
    icon: 'People',
    label: l('Quatre espaces', 'Four spaces', 'أربعة فضاءات'),
  },
  { key: 'closing', id: 'contact', icon: 'Sms', label: l('Forfellow', 'Forfellow', 'فورفيلو') },
] satisfies { key: Step; id: string; icon: string; label: ReturnType<typeof l> }[]
export const chapterAt = (time: number) =>
  Math.max(
    0,
    chapters.findLastIndex((c) => cuts[c.key] <= time),
  )
export const tabs = [
  'dashboard',
  'form',
  'schedule',
  'roll',
  'work',
  'marks',
  'message',
  'invoice',
  'assistant',
] as const
export const modules = Object.fromEntries(chapters.map((chapter) => [chapter.key, chapter]))
export const timeLabel = (s: number) =>
  Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0')
export const phase = (t: number, a: number, b: number) =>
  Math.min(1, Math.max(0, (t - a) / (b - a)))
export function ease(t: number, a: number, b: number) {
  const p = phase(t, a, b)
  return p ** 3 * (10 + p * (-15 + 6 * p))
}
export const rise = (time: number, start = 0, length = 0.72) =>
  1 - (1 - phase(time, start, start + length)) ** 4
export function pop(time: number, start = 0, length = 0.64) {
  const u = phase(time, start, start + length) - 1
  return 1 + 2.43 * u ** 3 + 1.43 * u * u
}
// Never split a base letter from its diacritics, or split an emoji in half.
const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : undefined
export function typed(text: string, time: number, from: number, to: number) {
  if (time <= from) return ''
  if (time >= to) return text
  const letters = segmenter
    ? Array.from(segmenter.segment(text), (x) => x.segment)
    : Array.from(text)
  return letters.slice(0, Math.round(letters.length * phase(time, from, to))).join('')
}
export const markValue = (text: string) => Number(text.replace(',', '.'))
export const validMark = (text: string) =>
  /^\d{1,2}([,.]\d{1,2})?$/.test(text) && markValue(text) <= 20
export function markKeys(mark: string) {
  const interval = Math.min(0.55, 1.8 / Math.max(1, mark.length - 1))
  return [...mark].map((key, i) => ({ key, at: 66 + i * interval }))
}

function groupName(level: number) {
  return l(`${level}${level === 1 ? 'ʳᵉ' : 'ᵉ'} A`, `${level}A`, `${level} أ`)
}
function examples(group: ReturnType<typeof groupName>) {
  return {
    fees: l(
      'Quelles factures restent à régler ?',
      'Which invoices are outstanding?',
      'ما هي الفواتير غير المدفوعة؟',
    ),
    roster: l(
      `Qui sont les élèves de ${group.fr} ?`,
      `Who is in class ${group.en}?`,
      `من هم تلاميذ ${group.ar}؟`,
    ),
  }
}
type Example = keyof ReturnType<typeof examples>
// The film has two offline examples. Allow punctuation, accents and 6ᵉ A / 6A.
export const latinDigits = (text: string) =>
  text.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
const normalize = (text: string) =>
  latinDigits(text)
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '')
    .replace(/(\d)(?:re|e)a$/, '$1a')
export function matchExample(question: string, choices: ReturnType<typeof examples>) {
  const text = normalize(question)
  return (['fees', 'roster'] as const).find((id) =>
    languages.some((language) => normalize(choices[id][language]) === text),
  )
}

// Only the viewer's edits are stored. Rewinding the film reconstructs its other
// values at the requested time, including partially typed fields and switches.
type Slot = { start: number; duration: number }
type Lesson = Slot & { from: Slot; notified: boolean }
export const originalSlot: Slot = { start: 9 * 60, duration: 60 }
const exampleLesson: Lesson = { from: originalSlot, start: 14 * 60, duration: 60, notified: true }
export type Channel = 'push' | 'email' | 'sms'
export type Template = { subject: string; body: string }
export const reactions = [
  { icon: 'ReactLike', label: l('J’aime', 'Like', 'أعجبني') },
  { icon: 'ReactClap', label: l('Bravo', 'Bravo', 'أحسنت') },
  { icon: 'ReactHeart', label: l('J’adore', 'Love', 'أحببته') },
  { icon: 'ReactLamp', label: l('Bonne idée', 'Great idea', 'فكرة رائعة') },
  { icon: 'ReactLaughing', label: l('Drôle', 'Funny', 'مضحك') },
] as const
export type Edits = Partial<{
  first: string
  last: string
  level: number
  preferred: boolean
  blocked: boolean
  absent: boolean
  savedLesson: Lesson
  assignment: string
  note: string
  invitation: string
  email: boolean
  sms: boolean
  mark: string
  reaction: (typeof reactions)[number]['icon'] | false
  days: string
  reminderName: string
  reminderMail: boolean
  reminderSms: boolean
  reminderActive: boolean
  forced: Partial<Record<Channel, boolean>>
  templates: Partial<Record<`${Channel}-${Language}`, Template>>
  example: Example
  method: string
  question: string
}>
export function frame(time: number, edits: Edits, lang: Language, live: Edits = {}) {
  const rtl = lang === 'ar'
  const first = edits.first ?? l('Yasmine', 'Yasmine', 'ياسمين')[lang]
  const last = edits.last ?? l('Ben Salem', 'Ben Salem', 'بن سالم')[lang]
  const level = edits.level ?? 6
  const groups = groupName(level)
  const group = groups[lang]
  // Keep both ends of the latest change, so a replay, a new edit and the
  // parent alert all use the same before/after times.
  const lesson = edits.savedLesson ?? exampleLesson
  const slot = time < taps.select && !live.savedLesson ? lesson.from : lesson
  const savedLesson =
    edits.savedLesson ??
    (time >= cuts.moved ? exampleLesson : { ...originalSlot, from: originalSlot, notified: false })
  const assignment = l('Le défi des fractions', 'The fraction challenge', 'تحدّي الكسور')[lang]
  const note = l(
    'Colorie les trois quarts du disque. Explique ton raisonnement.',
    'Colour three quarters of the circle. Explain your thinking.',
    'لوّن ثلاثة أرباع القرص. اشرح طريقتك.',
  )[lang]
  const invitation = l(
    `Vendredi 25 septembre, les élèves de ${group} participent à un atelier mosaïque. Rendez-vous à 8 h 45 devant l’école.`,
    `Mosaic workshop for ${group} on Friday 25 September. Meet at 8:45 am outside the school.`,
    `ورشة فسيفساء للقسم ${group} يوم الجمعة 25 سبتمبر. اللقاء أمام المدرسة الساعة 8:45.`,
  )[lang]
  const targetReaction = edits.reaction ?? 'ReactHeart'
  const keys = markKeys(edits.mark ?? '16')
  const reminderName = l('Premier rappel', 'First reminder', 'التذكير الأوّل')[lang]
  const choices = examples(groups)
  const prompt = edits.question ?? choices[edits.example ?? 'fees'][lang]
  const toggle = (value: boolean | undefined, when: number) => value !== false && time >= when
  return {
    first: live.first ?? typed(first, time, 1.16, 2.35),
    last: live.last ?? typed(last, time, 0.28, 1.1),
    rtl,
    name: first.trim(),
    student: `${first.trim()} ${last.trim()}`,
    previewLevel: time >= taps.openLevel && time < taps.level ? level : undefined,
    level: live.level ?? (time >= taps.level ? level : 0),
    group,
    preferred: live.preferred ?? toggle(edits.preferred, taps.prefer),
    blocked: live.blocked ?? toggle(edits.blocked, taps.block),
    slot,
    previousSlot: lesson.from,
    savedLesson,
    options: time >= taps.saveLesson,
    absent: edits.absent ?? false,
    keys,
    mark:
      live.mark ??
      keys
        .filter(({ at }) => time >= at)
        .map(({ key }) => key)
        .join(''),
    targetReaction,
    reaction: time >= taps.react ? targetReaction : false,
    assignment: live.assignment ?? typed(edits.assignment ?? assignment, time, 32.19, 33.44),
    note: live.note ?? typed(edits.note ?? note, time, 33.51, 35.73),
    invitation: live.invitation ?? typed(edits.invitation ?? invitation, time, 42.18, 44.07),
    email: live.email ?? edits.email ?? true,
    sms: live.sms ?? toggle(edits.sms, taps.sms),
    days: live.days ?? typed(edits.days ?? '3', time, 87.54, 87.94),
    reminderName:
      live.reminderName ?? typed(edits.reminderName ?? reminderName, time, 87.99, 88.86),
    reminderMail: live.reminderMail ?? toggle(edits.reminderMail, taps.email),
    reminderSms: live.reminderSms ?? toggle(edits.reminderSms, taps.text),
    reminderActive: live.reminderActive ?? edits.reminderActive ?? true,
    paid: time >= taps.pay,
    method: edits.method ?? 'cash',
    choices,
    prompt,
    question: live.question ?? typed(prompt, time, 96.46, 97.85),
  }
}
export type Demo = ReturnType<typeof frame>
export function validate(step: Step, data: Demo, lang: Language) {
  const errors: Partial<Record<keyof Edits, string>> = {}
  const required = l('Champ obligatoire', 'Required', 'حقل مطلوب')[lang]
  if (step === 'form') {
    for (const key of ['first', 'last'] as const) {
      const name = data[key].trim()
      if (!name) errors[key] = required
      else if (!/^\p{L}[\p{L}\p{M} .’'-]*$/u.test(name))
        errors[key] = l('Nom non valide', 'Enter a valid name', 'اسم غير صالح')[lang]
    }
    if (!data.level) errors.level = required
  } else if (step === 'work') {
    if (!data.assignment.trim()) errors.assignment = required
    if (!data.note.trim()) errors.note = required
  } else if (step === 'message') {
    if (!data.invitation.trim()) errors.invitation = required
    if (!data.email && !data.sms)
      errors.sms = l('Choisissez un canal', 'Choose a channel', 'اختر وسيلة إرسال')[lang]
  } else if (step === 'marks' && !validMark(data.mark)) {
    errors.mark = l('Note entre 0 et 20', 'Enter a mark from 0 to 20', 'أدخل عددًا بين 0 و20')[lang]
  } else if (step === 'reminder') {
    if (!/^\d{1,3}$/.test(data.days) || +data.days < 1 || +data.days > 365)
      errors.days = l('De 1 à 365 jours', '1 to 365 days', 'من 1 إلى 365 يومًا')[lang]
    if (!data.reminderName.trim()) errors.reminderName = required
  } else if (step === 'assistant' && !data.question.trim()) {
    errors.question = required
  }
  return errors
}
export type Go = (target: Step | number, play?: boolean, stopAt?: number) => void
export type Props = {
  step: Step
  time: number
  playing: boolean
  data: Demo
  edits: Edits
  live: Edits
  errors: ReturnType<typeof validate>
  go: Go
  change: (edits: Edits, seekTo?: number) => void
  submit: (when: number, fields: Edits, stopAt?: number) => void
  cancel: (when: number) => void
}
