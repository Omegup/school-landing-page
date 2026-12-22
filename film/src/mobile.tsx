import { useLayoutEffect, useRef } from 'react'
import { names, pupil, tutor } from './cast'
import { LessonTitle } from './campus'
import { Arrow, Caption, Glints, Rays, Underline, colors, enter } from './motion'
import { StoryPhone } from './overview'
import { clock, frenchTime, interval } from './planning'
import { Register } from './records'
import { alerts, ease, phase, pop, rise, taps, validMark, type Props } from './tour'
import { art, Face, Icon, Phone, useLabel } from './ui'

// Follow the register from the selected row to the bottom sheet or confirm button.
// Travel is the part of this particular phone below the crop (also in portrait).
const pan = (k: number) => ({
  width: `${100 - k * 11}%`,
  marginInline: 'auto',
  transform: `translateY(min(0px,calc((var(--travel,93cqh) - 100%) * ${k})))`,
})

export function Roll(props: Props) {
  const { data, time, go, change } = props
  const s = time - 20,
    t = useLabel()
  const ticket = time >= taps.ticket && time < taps.late
  const recap = time >= taps.confirm
  const slide = 0.48 * ease(s, 0.62, 1.66) + 0.52 * ease(s, 3.09, 4.12) - 0.5 * ease(s, 4.65, 5.26)
  const absent = t('Absence', 'Absent', 'غياب')
  const delayed = t('Retard', 'Late', 'تأخير')
  function choose(absent: boolean) {
    change({ absent })
    go(24.32)
  }
  return (
    <>
      <Caption
        t={s}
        role="teacher"
        title={t('L’appel,|sur mobile.', 'Taking attendance|by phone.', 'تسجيل الحضور|على الهاتف.')}
        body={
          data.absent
            ? t(
                `Inès signale l’absence de ${data.name}.`,
                `Inès marks ${data.name} absent.`,
                `تسجّل إيناس غياب ${data.name}.`,
              )
            : t(
                `Inès signale le retard de ${data.name} et valide l’appel.`,
                `Inès marks ${data.name} late and confirms.`,
                `تسجّل إيناس تأخّر ${data.name} وتؤكّد الحضور.`,
              )
        }
      />
      <div className="subject crop">
        <div className={'rig' + (time < taps.ticket ? ' spotlight' : '')} style={pan(slide)}>
          <Phone clock="08:07">
            <Register {...props} />
            {(ticket || recap) && (
              <div className="veil">
                {ticket ? (
                  <section className="ticket" style={enter(s, 1.37)}>
                    <h3>{t('Type de billet', 'Attendance slip', 'نوع البطاقة')}</h3>
                    <small>{data.student}</small>
                    <button className="native late" onClick={() => choose(false)}>
                      {t('Billet de retard', 'Late slip', 'بطاقة تأخير')}
                    </button>
                    <button className="native absent" onClick={() => choose(true)}>
                      {t('Billet d’absence', 'Absence slip', 'بطاقة غياب')}
                    </button>
                    <button className="native cancel" onClick={() => go('roll')}>
                      {t('Annuler', 'Cancel', 'إلغاء')}
                    </button>
                  </section>
                ) : (
                  <section className="recap" style={enter(s, 4.61)}>
                    <Icon name="TickCircle" />
                    <h3>{t('Appel confirmé', 'Attendance confirmed', 'تمّ تأكيد الحضور')}</h3>
                    <div>
                      <span>{t('Présent', 'Present', 'حاضر')}</span>
                      <b>{names.length - 1}</b>
                    </div>
                    <div>
                      <span>{absent}</span>
                      <b>{Number(data.absent)}</b>
                    </div>
                    <div>
                      <span>{delayed}</span>
                      <b>{Number(!data.absent)}</b>
                    </div>
                    <button className="native" onClick={() => go('attendance', true)}>
                      {t('Fermer', 'Close', 'إغلاق')}
                    </button>
                  </section>
                )}
              </div>
            )}
          </Phone>
        </div>
      </div>
    </>
  )
}

function useNotices({ data, go }: Props) {
  const t = useLabel()
  const { start, duration, from } = data.savedLesson
  return {
    attendance: {
      title:
        (data.absent
          ? t('Absence de ', 'Absent: ', 'غياب ')
          : t('Retard de ', 'Late: ', 'تأخّر ')) + data.name,
      body: (
        <>
          {t('Mathématiques', 'Maths', 'الرياضيات')} · {data.group} · {interval(480)}
        </>
      ),
      clock: '08:07',
      date: '21/09/2026',
      day: t('Lundi 21 septembre', 'Monday, 21 September', 'الإثنين 21 سبتمبر'),
      open: () => go('attendance'),
    },
    posted: {
      title: t('Nouveau devoir', 'New homework', 'واجب جديد'),
      body: data.assignment + t(' · Pour jeudi', ' · Due Thursday', ' · ليوم الخميس'),
      clock: '16:10',
      date: '21/09/2026',
      day: t('Lundi 21 septembre', 'Monday, 21 September', 'الإثنين 21 سبتمبر'),
      open: () => go('posted'),
    },
    message: {
      title: t('Sortie au musée', 'Museum visit', 'زيارة المتحف'),
      body: data.invitation,
      clock: '16:30',
      date: '23/09/2026',
      open: () => go('message'),
    },
    moved: {
      title: t('Emploi du temps modifié', 'Timetable updated', 'تغيير في جدول الأوقات'),
      body:
        start === from.start ? (
          <>
            {t('Anglais · Vendredi', 'English · Friday', 'الإنجليزية · الجمعة')} ·{' '}
            {interval(start, duration)}
          </>
        ) : (
          t(
            `Vendredi, le cours d’anglais passe de ${frenchTime(from.start)} à ${frenchTime(start)}.`,
            `Friday’s English lesson moves from ${clock(from.start)} to ${clock(start)}.`,
            `يتغيّر موعد حصّة الإنجليزية يوم الجمعة من ${clock(from.start)} إلى ${clock(start)}.`,
          )
        ),
      clock: '08:45',
      date: '24/09/2026',
      day: t('Jeudi 24 septembre', 'Thursday, 24 September', 'الخميس 24 سبتمبر'),
      open: () => go('edit'),
    },
  }
}
export function Alerts(props: Props) {
  const t = useLabel(),
    n = useNotices(props)
  const list = [
    ...(props.data.savedLesson.notified ? [n.moved] : []),
    n.message,
    n.posted,
    n.attendance,
  ]
  return (
    <div className="alerts">
      <h4>{t('Notifications', 'Notifications', 'الإشعارات')}</h4>
      {list.map((item) => (
        <button key={item.clock} onClick={item.open}>
          <Face name={item === n.message ? tutor : pupil} />
          <span>
            <strong>{item.title}</strong>
            <span>{item.body}</span>
            <small>
              <bdi>{item.clock}</bdi>
              <bdi>{item.date}</bdi>
            </small>
          </span>
        </button>
      ))}
    </div>
  )
}
export function Student({ data }: Pick<Props, 'data'>) {
  return (
    <div className="author">
      <Face name={pupil} />
      <span>
        <strong>{data.student}</strong>
        <small>{data.group}</small>
      </span>
    </div>
  )
}
function Status({ data }: Props) {
  const t = useLabel()
  return (
    <div className="parent-content">
      <Student data={data} />
      <h4>{t('Présence', 'Attendance', 'الحضور')}</h4>
      <div className="status-card">
        <b className={data.absent ? 'danger' : 'warning'}>
          {data.absent ? t('Absence', 'Absent', 'غياب') : t('Retard', 'Late', 'تأخير')}
        </b>
        {interval(480)}
        <span>
          <Icon name="Book" />
          {t('Mathématiques', 'Maths', 'الرياضيات')}
        </span>
        <span>
          <Face name={tutor} />
          {tutor}
        </span>
        <span>
          <Icon name="Calendar" />
          21/09/2026
        </span>
      </div>
    </div>
  )
}
function Assignment({ data }: Props) {
  const t = useLabel()
  return (
    <div className="parent-content homework-sheet">
      <Student data={data} />
      <h4>{t('Devoirs à la maison', 'Homework', 'الواجبات المنزلية')}</h4>
      <article>
        <strong>{data.assignment}</strong>
        <span className="subject-label">{t('Mathématiques', 'Maths', 'الرياضيات')}</span>
        <p>{data.note}</p>
        <div className="byline">
          <Face name={tutor} />
          {tutor}
        </div>
        <div className="byline">
          <Icon name="Calendar" />
          {t('Jeudi 24 septembre 2026', 'Thursday 24 September 2026', 'الخميس 24 سبتمبر 2026')}
        </div>
        <span className="fraction" />
      </article>
    </div>
  )
}

export function Notification(props: Props) {
  const { step, time, data, go } = props
  const t = useLabel(),
    notices = useNotices(props)
  const kind = step === 'attendance' ? 'attendance' : step === 'posted' ? 'posted' : 'moved'
  const n = notices[kind]
  const s = time - alerts[kind]
  const reveal = { attendance: 29.31, posted: 39.61, moved: 53.56 }[kind]
  const open = ease(time, reveal, reveal + 0.63)
  const throb = ease(s, -0.16, 0.16) * (1 - rise(s, 0.09, 0.36))
  const locked = open < 0.53
  const silent = kind === 'moved' && !data.savedLesson.notified
  const k = pop(s, 0, 0.56)
  return (
    <>
      {kind === 'moved' ? (
        <LessonTitle {...props} />
      ) : kind === 'attendance' ? (
        <Caption
          role="parent"
          t={time - 26}
          title={t(
            'Sa mère est|prévenue aussitôt.',
            'Mum knows|right away.',
            'تصل المعلومة|فورًا إلى والدتها.',
          )}
          body={t(
            'Une notification lui indique le cours et l’heure.',
            'The alert shows the lesson and the time.',
            'يحدّد الإشعار المادّة والتوقيت.',
          )}
          delay={2}
        >
          <Arrow t={s - 2.84} />
          <Glints t={s} />
        </Caption>
      ) : (
        <Caption
          role={locked ? 'parent' : 'student'}
          t={time - 37}
          title={t('Un devoir|est publié.', 'New homework|is ready.', 'تمّ نشر|واجب جديد.')}
          body={t(
            `Sa mère reçoit l’alerte. ${data.name} retrouve la consigne.`,
            `Mum gets the alert. ${data.name} sees the task.`,
            `تتلقّى الأم إشعارًا وترى ${data.name} التعليمات.`,
          )}
        >
          <Arrow t={s - 1.6} />
        </Caption>
      )}
      {silent ? (
        <div className="subject">
          <div className="rig">
            <div className="panel quiet" style={enter(s + 0.4)}>
              <Icon name="CalendarTick" />
              <h3>
                {t('Anglais', 'English', 'الإنجليزية')} · {data.group}
              </h3>
              {interval(data.savedLesson.start, data.savedLesson.duration)}
              <button className="native" onClick={() => go('schedule')}>
                {t('Voir le planning', 'See timetable', 'عرض الجدول')}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="subject crop">
          <div
            className="rig"
            style={{
              transform: `translate(${Math.sin(s * 53) * 0.8 * throb}%,${8 * (1 - rise(s + 0.44, 0, 0.55))}%) scale(${0.977 + 0.037 * ease(s, -0.1, 2.18)})`,
            }}
          >
            <Phone clock={n.clock} className={locked ? 'locked' : ''}>
              {open < 1 && (
                <div
                  className="lockscreen"
                  style={{ filter: `brightness(${0.38 + 0.62 * ease(s, -0.15, 0.2)})` }}
                >
                  <div className="lock-day">{n.day}</div>
                  <bdi className="lock-time">{n.clock}</bdi>
                  <button
                    className="push"
                    style={{
                      opacity: rise(s, 0, 0.23),
                      transform: `translateY(${-40 * (1 - k)}%) scale(${0.95 + 0.05 * k})`,
                    }}
                    onClick={() => go(reveal + 0.76)}
                  >
                    <span>
                      <img src={art.logo} alt="" />
                      Forfellow<small>{t('maintenant', 'now', 'الآن')}</small>
                    </span>
                    <strong>{n.title}</strong>
                    <span className="push-body">{n.body}</span>
                  </button>
                </div>
              )}
              {open > 0 && (
                <div
                  className="revealed"
                  style={{
                    clipPath: `inset(${29 * (1 - open)}% ${3 * (1 - open)}% ${51 * (1 - open)}% round ${6 * (1 - open)}cqw)`,
                  }}
                >
                  {kind === 'attendance' ? (
                    <Status {...props} />
                  ) : kind === 'posted' ? (
                    <Assignment {...props} />
                  ) : (
                    <Alerts {...props} />
                  )}
                </div>
              )}
            </Phone>
            <Rays t={s} color={kind === 'attendance' ? colors.orange : colors.gold} />
          </div>
        </div>
      )}
    </>
  )
}

export function Story(props: Props) {
  const t = useLabel(),
    s = props.time - 56
  const zoom = ease(s, 1.42, 3.02)
  const age = props.time - taps.react
  const lead = useRef<HTMLDivElement>(null)
  // Match the full-bleed photo to the actual post, including localized text
  // and the phone's responsive width. Only one copy is visible at any time.
  useLayoutEffect(() => {
    const photo = lead.current
    const stage = photo?.parentElement
    const post = stage?.querySelector('.workshop-photo')
    if (!photo || !stage || !post) return
    const align = () => {
      const start = stage.getBoundingClientRect()
      const end = post.getBoundingClientRect()
      const full = stage.parentElement?.getBoundingClientRect() ?? start
      const push = full.width * 0.038 * ease(s, 0, 1.65)
      const mix = (a: number, b: number) => `${a + (b - a) * zoom}px`
      photo.style.left = mix(full.x - start.x - push, end.x - start.x)
      photo.style.top = mix(-push, end.y - start.y)
      photo.style.width = mix(full.width + 2 * push, end.width)
      photo.style.height = mix(full.height + 2 * push, end.height)
    }
    align()
    if (props.playing) return
    const observer = new ResizeObserver(align)
    observer.observe(stage)
    return () => observer.disconnect()
  })
  return (
    <>
      <Caption
        t={s - 2.55}
        role="parent"
        title={t('Les fractions|prennent vie.', 'Fractions|come to life.', 'الكسور|تنبض بالحياة.')}
        body={t(
          'Inès partage l’atelier de mosaïque dans les Stories de la classe.',
          'Inès shares the mosaic workshop in class Stories.',
          'تشارك إيناس ورشة الفسيفساء في قصص القسم.',
        )}
        delay={0.76}
      />
      <div className="subject crop">
        <div
          className={'rig' + (zoom < 1 ? ' pulling' : '')}
          style={{
            opacity: rise(s, 1.74, 0.98),
            transform: `scale(${1 + (1 - zoom) * 0.42})`,
            transformOrigin: '50% 35%',
          }}
        >
          <StoryPhone {...props} />
          {props.data.reaction === 'ReactHeart' &&
            [colors.orange, colors.gold, '#ff9fbe', 'white'].map((color, i) => {
              const life = age - 0.083 * i
              const p = rise(life, 0, 1.48)
              return (
                <span
                  className="heart"
                  aria-hidden="true"
                  key={i}
                  style={{
                    color,
                    opacity: 1 - ease(life, 0.41, 1.38),
                    transform: `translate(${(props.data.rtl ? 1 : -1) * (130 + i * 49) * p}%,${-(210 + 50 * i) * p}%) rotate(${-25 + 15 * i}deg) scale(${pop(life, 0, 0.47) * (1 - i * 0.14)})`,
                  }}
                >
                  ♥
                </span>
              )
            })}
        </div>
      </div>
      {zoom < 1 && (
        <div className="photo-lead" ref={lead}>
          <img src={art.workshop} alt="" />
          <span style={{ opacity: 1 - ease(s, 1.23, 2.14) }} />
        </div>
      )}
      {s < 1.7 && (
        <h1 className="museum" style={{ opacity: 1 - ease(s, 1.13, 1.68) }}>
          {t('Vendredi, au musée.', 'Friday at the museum.', 'يوم الجمعة في المتحف.')}
          <Underline t={s - 0.22} />
        </h1>
      )}
    </>
  )
}

export function Marks(props: Props) {
  const { time, data, live, change, cancel, submit, errors } = props
  const s = time - 63,
    t = useLabel()
  const open = time >= taps.mark && time < taps.publish
  const entered = time >= taps.publish
  const erase = t('Effacer', 'Clear', 'محو')
  function enterKey(key: string) {
    const before = live.mark ?? ''
    const mark =
      key === 'C' ? '' : ((before || (key === ',' ? '0' : '')) + key).replace(/^0(?=\d)/, '')
    if (!mark || /^\d{1,2}(,\d{0,2})?$/.test(mark)) change({ mark })
  }
  const complete =
    validMark(data.mark) && (live.mark !== undefined || data.mark.length === data.keys.length)
  const scroll = ease(s, 1.34, 2.21) * (1 - ease(s, 5.45, 6.18))
  return (
    <>
      <Caption
        t={s}
        role="teacher"
        title={t('Inès saisit|la note.', 'Inès enters|the mark.', 'تُدخل إيناس|العدد.')}
        body={t(
          'Elle enregistre et passe à l’élève suivant.',
          'Save, then move to the next student.',
          'تحفظ العدد وتنتقل إلى التلميذ التالي.',
        )}
        delay={3.27}
      >
        <Glints t={s} />
      </Caption>
      <div className="subject crop">
        <div className={'rig' + (!open ? ' spotlight' : '')} style={pan(scroll)}>
          <Phone clock="12:06">
            <Register {...props} />
            {open && (
              <div className="veil bottom" style={{ opacity: rise(time, taps.mark, 0.33) }}>
                <section className="keypad" style={enter(s, 1.38, 36)}>
                  <div className="grip" />
                  <h3>{data.student}</h3>
                  <small>
                    {data.group} · <bdi dir="ltr">2/{names.length}</bdi>
                  </small>
                  <output
                    dir="ltr"
                    aria-invalid={!!errors.mark}
                    className={complete ? 'circled' : ''}
                  >
                    {data.mark || '–'} / 20
                  </output>
                  {errors.mark && (
                    <small className="issue" role="alert">
                      {errors.mark}
                    </small>
                  )}
                  <div className="keys" dir="ltr">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', ','].map((key) => (
                      <button
                        key={key}
                        data-key={key}
                        onClick={() => enterKey(key)}
                        aria-label={key === 'C' ? erase : key}
                      >
                        {key}
                      </button>
                    ))}
                  </div>
                  <div className="save-grade">
                    <button className="cancel" onClick={() => cancel(64.05)}>
                      {t('Annuler', 'Cancel', 'إلغاء')}
                    </button>
                    <button
                      className="native"
                      disabled={!validMark(data.mark)}
                      onClick={() => submit(taps.publish, { mark: data.mark })}
                    >
                      {t('Enregistrer et publier', 'Save & publish', 'حفظ ونشر')}
                    </button>
                  </div>
                </section>
              </div>
            )}
            {entered && (
              <div className="grade-saved" style={{ opacity: 1 - phase(s, 6.3, 6.91) }}>
                <Icon name="TickCircle" />
                {t('Note enregistrée', 'Mark saved', 'تمّ الحفظ')}
              </div>
            )}
          </Phone>
        </div>
      </div>
    </>
  )
}
