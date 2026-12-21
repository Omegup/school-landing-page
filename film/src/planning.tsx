import { tutor } from './cast'
import { cuts, l, originalSlot, rise, taps, useTranslate, type Props } from './tour'
import { DocumentPreview, Face, Icon, useLabel } from './ui'

export const subjects = [
  l('Mathématiques', 'Maths', 'الرياضيات'),
  l('Français', 'French', 'الفرنسية'),
  l('Arabe', 'Arabic', 'العربية'),
  l('Anglais', 'English', 'الإنجليزية'),
  l('Sciences', 'Science', 'العلوم'),
  l('Histoire', 'History', 'التاريخ'),
  l('Arts plastiques', 'Visual arts', 'التربية التشكيلية'),
  l('Éducation physique', 'Physical education', 'التربية البدنية'),
]
const weekdays = [
  l('Lun.', 'Mon', 'الإثنين'),
  l('Mar.', 'Tue', 'الثلاثاء'),
  l('Mer.', 'Wed', 'الأربعاء'),
  l('Jeu.', 'Thu', 'الخميس'),
  l('Ven.', 'Fri', 'الجمعة'),
]
const teachers = [
  tutor,
  'Nadia Haddad',
  'Hiba Saïdi',
  'Hana Khelifi',
  'Ali Jaziri',
  'Nour Zidi',
  'Leïla Abid',
  'Sami Riahi',
]
const week = [
  [0, 2, 3, 1, 0],
  [1, 4, 0, 2, 3],
  [2, 3, 4, 5, 1],
  [6, 7, 1, 0, 2],
]
const preferences = [
  ['available', 'blocked', 'available', 'blocked', 'preferred'],
  ['available', 'blocked', 'preferred', 'available', 'available'],
  ['available', 'available', 'available', 'available', 'available'],
  ['available', 'available', 'available', 'available', 'available'],
]
const pad = (value: number) => String(value).padStart(2, '0')
export const clock = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`
export function interval(start: number, duration = 60) {
  return (
    <bdi dir="ltr">
      {clock(start)} – {clock(start + duration)}
    </bdi>
  )
}

export const frenchTime = (minutes: number) =>
  Math.floor(minutes / 60) + '\u00a0h' + (minutes % 60 ? '\u00a0' + clock(minutes).slice(-2) : '')

function WeekHeader() {
  const translate = useTranslate()
  return (
    <thead>
      <tr>
        <th />
        {weekdays.map((day) => (
          <th key={day.fr} scope="col">
            {translate(day)}
          </th>
        ))}
      </tr>
    </thead>
  )
}

export function Availability({ data, go, change }: Props) {
  const t = useLabel()
  return (
    <div className="schedule-frame">
      <div className="document-surface">
        <section className="availability">
          <h3>
            <Icon name="Calendar" />
            {t('Génération des emplois du temps', 'Timetable generation', 'إنشاء جداول الأوقات')}
          </h3>
          <div className="byline">
            <Face name={tutor} />
            <strong>{tutor}</strong> · {t('Mathématiques', 'Maths', 'الرياضيات')}
          </div>
          <table>
            <WeekHeader />
            <tbody>
              {preferences.map((row, i) => (
                <tr key={i}>
                  <th scope="row">{interval((8 + i) * 60)}</th>
                  {row.map((state, j) => {
                    const example = i === 0 && j === 0
                    const blocked = i === 1 && j === 1
                    const current =
                      blocked && !data.blocked
                        ? 'available'
                        : example && data.preferred
                          ? 'preferred'
                          : state
                    const sign =
                      current === 'preferred' ? (
                        <Icon name="Star" />
                      ) : current === 'blocked' ? (
                        '×'
                      ) : (
                        '✓'
                      )
                    return (
                      <td key={j} className={current}>
                        {blocked ? (
                          <button
                            className="block-slot"
                            aria-pressed={data.blocked}
                            aria-label={t(
                              'Indisponible mardi à 9 h',
                              'Unavailable Tuesday at 9',
                              'غير متاحة يوم الثلاثاء الساعة التاسعة',
                            )}
                            onClick={() => change({ blocked: !data.blocked })}
                          >
                            {sign}
                          </button>
                        ) : example ? (
                          <button
                            className="spot slot"
                            aria-label={t(
                              'Lundi à 8 h',
                              'Monday at 8 am',
                              'الإثنين الساعة الثامنة',
                            )}
                            aria-pressed={data.preferred}
                            onClick={() => change({ preferred: !data.preferred })}
                          >
                            {sign}
                          </button>
                        ) : (
                          sign
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <footer>
            <Icon name="Star" />
            {t('Préférées', 'Preferred', 'مفضّلة')}
            <b>×</b>
            {t('Indisponibles', 'Unavailable', 'غير متاحة')}
            <button className="spot generate" onClick={() => go('schedule', true)}>
              {t('Générer', 'Generate', 'إنشاء')}
            </button>
          </footer>
        </section>
      </div>
    </div>
  )
}

export function Timetable({ go, data, time }: Props) {
  const { group } = data
  const t = useLabel(),
    translate = useTranslate()
  const rooms = [
    12,
    14,
    11,
    10,
    t('Laboratoire', 'Lab', 'المخبر'),
    15,
    t('Atelier', 'Workshop', 'الورشة'),
    t('Gymnase', 'Gym', 'القاعة الرياضية'),
  ]
  const move = t(
    'Déplacer la séance d’anglais de vendredi',
    'Move Friday’s English lesson',
    'تغيير موعد حصّة الإنجليزية يوم الجمعة',
  )
  const moved =
    data.savedLesson.start !== originalSlot.start ||
    data.savedLesson.duration !== originalSlot.duration
  const rows = week.map((row, i) => ({ row, start: (8 + i) * 60, duration: 60 }))
  if (moved) {
    rows.push({
      row: [-1, -1, -1, -1, 3],
      start: data.savedLesson.start,
      duration: data.savedLesson.duration,
    })
    rows.sort((a, b) => a.start - b.start)
  }
  return (
    <div className="schedule-frame">
      <DocumentPreview
        name="schedule"
        alt={t('Emploi du temps', 'Timetable', 'جدول الأوقات') + ' · ' + group}
      >
        <section className={'week' + (moved ? ' revised' : '')}>
          <p>
            {t('Séances', 'Lessons', 'الحصص')} : <bdi>20 / 20</bdi>
            {data.preferred && (
              <span className="matched">
                <Icon name="Star" />
                {t(
                  'Lundi à 8 h · Préférence d’Inès respectée',
                  'Monday at 8 am · Inès’s preference met',
                  'الإثنين الساعة الثامنة · تمّ احترام رغبة إيناس',
                )}
              </span>
            )}
          </p>
          <table>
            <WeekHeader />
            <tbody>
              {rows.map(({ row, start, duration }, i) => {
                const period = interval(start, duration)
                return (
                  <tr key={i}>
                    <th scope="row">{period}</th>
                    {row.map((id, j) => {
                      if (id < 0 || (moved && row === week[1] && j === 4)) return <td key={j} />
                      const room = rooms[id]
                      const content = (
                        <>
                          <strong>
                            {id === 7 ? t('Sport', 'PE', 'الرياضة') : translate(subjects[id])}
                          </strong>
                          <span>
                            <Icon name="Clock" />
                            {period}
                          </span>
                          <span>
                            <Icon name="TeacherCap" />
                            {teachers[id]}
                          </span>
                          <span>
                            <Icon name="People" />
                            {group}
                          </span>
                          <span>
                            <Icon name="Home" />
                            {typeof room === 'number'
                              ? t('Salle ' + room, 'Room ' + room, 'القاعة ' + room)
                              : room}
                          </span>
                        </>
                      )
                      return (
                        <td
                          key={j}
                          data-subject={id}
                          style={{
                            opacity: rise(time, 15.14 + 0.15 * j + 0.19 * i, 0.62),
                            transform: `translateY(${(1 - rise(time, 15.14 + 0.15 * j + 0.19 * i, 0.62)) * 22}%)`,
                          }}
                        >
                          {id === 3 && j === 4 ? (
                            <button
                              className="lesson spot english"
                              aria-label={move}
                              title={move}
                              onClick={() => go('edit')}
                            >
                              {content}
                              <Icon name="Edit2" />
                            </button>
                          ) : (
                            <div className="lesson">{content}</div>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>
      </DocumentPreview>
    </div>
  )
}

export function LessonEditor({ time, data, live, edits, change, submit, cancel }: Props) {
  const { group, options, slot } = data
  const t = useLabel()
  const { start, duration } = slot
  const prior = edits.savedLesson ?? originalSlot
  const last = { start: prior.start, duration: prior.duration }
  const from = live.savedLesson?.from ?? last
  const lesson = { from, start, duration, notified: edits.savedLesson?.notified ?? true }
  const hour = Math.floor(start / 60)
  const minutes = start % 60
  // An hour and its minutes form one entry. Changing the same part again
  // starts the next entry, even if the editor hasn't been closed.
  function setStart(next: number, repeated: boolean) {
    if (next !== start)
      change({ savedLesson: { ...lesson, from: repeated ? last : from, start: next } })
  }
  function save(notified: boolean) {
    submit(cuts.moved, { savedLesson: { from: data.previousSlot, start, duration, notified } })
  }
  const end = start + duration
  const hours = t('Heure de début', 'Start time', 'وقت البداية')
  function durationText(value: number) {
    const hours = Math.floor(value / 60)
    const min = value % 60
    const compact = hours ? `${hours}h${min || ''}` : value + ' min'
    return t(compact, compact, hours ? hours + ' س' + (min ? ' ' + min + ' د' : '') : min + ' د')
  }
  return (
    <div className="lesson-frame">
      <section className="lesson-editor">
        <h3>
          {t('Modifier une séance', 'Edit lesson', 'تعديل حصّة')}
          <button
            className="spot dismiss"
            onClick={() => cancel(17.12)}
            aria-label={t('Fermer', 'Close', 'إغلاق')}
          >
            <Icon name="Close" />
          </button>
        </h3>
        <div className="lesson-status">
          <strong>{t('Statut', 'Status', 'الحالة')} :</strong>
          <span>
            {t('Planifié', 'Scheduled', 'مبرمجة')}
            <Icon name="ArrowDown" />
          </span>
        </div>
        <div className="times">
          <div className="time-field">
            <span>{hours}</span>
            <div dir="ltr">
              <select
                aria-label={hours}
                value={hour}
                onChange={(e) =>
                  setStart(
                    Number(e.target.value) * 60 + minutes,
                    hour !== Math.floor(from.start / 60),
                  )
                }
              >
                {[9, 12, 13, 14, 15, 16].map((hour) => (
                  <option key={hour}>{hour}</option>
                ))}
              </select>
              :
              <select
                aria-label={t('Minutes', 'Minutes', 'الدقائق')}
                value={minutes}
                onChange={(e) =>
                  setStart(hour * 60 + Number(e.target.value), minutes !== from.start % 60)
                }
              >
                {[0, 15, 30, 45].map((min) => (
                  <option key={min} value={min}>
                    {pad(min)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="time-field">
            <span>{t('Heure de fin', 'End time', 'وقت النهاية')}</span>
            <div dir="ltr">
              <b>{pad(Math.floor(end / 60))}</b>:<b>{pad(end % 60)}</b>
            </div>
          </div>
        </div>
        <div className="quick-caption">
          {t(
            'Durées rapides depuis le début',
            'Quick durations from start',
            'المدّة من وقت البداية',
          )}
        </div>
        <div className="quick-times">
          {[30, 45, 60, 90, 120].map((value) => (
            <button
              key={value}
              aria-pressed={duration === value}
              onClick={() => change({ savedLesson: { ...lesson, duration: value } })}
            >
              <bdi>{durationText(value)}</bdi>
              <small>
                {t('→', '→', '←')} <bdi dir="ltr">{clock(start + value)}</bdi>
              </small>
            </button>
          ))}
        </div>
        <div className="time-result">
          <Icon name="TickCircle" />
          <div>
            {t('Durée', 'Duration', 'المدّة')}
            <strong>
              {durationText(duration)}{' '}
              {duration >= 60 && (
                <bdi>
                  ({duration} {t('min', 'min', 'د')})
                </bdi>
              )}
            </strong>
            {interval(start, duration)}
          </div>
        </div>
        <div className="time-field">
          <span>{t('Enseignant', 'Teacher', 'المعلّم')}</span>
          <small>{teachers[3]}</small>
        </div>
        <div className="time-field">
          <span>{t('Salle', 'Room', 'القاعة')}</span>
          {t('Salle 10', 'Room 10', 'القاعة 10')}
        </div>
        <div className="time-field">
          <span>{t('Titre de la séance', 'Lesson title', 'عنوان الحصّة')}</span>
          {t('Anglais', 'English', 'الإنجليزية')} · {group}
        </div>
        <footer>
          <button className="spot cancel" onClick={() => cancel(17.12)}>
            {t('Annuler', 'Cancel', 'إلغاء')}
          </button>
          <button
            className="spot save"
            onClick={() =>
              change(time < taps.select ? { savedLesson: lesson } : {}, options ? 49.17 : 49.93)
            }
            aria-expanded={options}
          >
            {t('Enregistrer', 'Save', 'حفظ')}
          </button>
          {options && (
            <div className="save-options" data-notify={edits.savedLesson?.notified ?? true}>
              <button className="spot yes" onClick={() => save(true)}>
                {t('Sauvegarder avec notification', 'Save with notification', 'حفظ وإرسال إشعار')}
              </button>
              <button className="spot no" onClick={() => save(false)}>
                {t('Sauvegarder sans notification', 'Save without notification', 'حفظ دون إشعار')}
              </button>
            </div>
          )}
        </footer>
      </section>
    </div>
  )
}
