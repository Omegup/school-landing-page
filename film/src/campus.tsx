import { mother, pupil, school, tutor } from './cast'
import { Arrow, Caption, Glints, Rays, colors, enter } from './motion'
import { Availability, LessonEditor, Timetable, clock, frenchTime, interval } from './planning'
import { ease, pop, rise, taps, type Props } from './tour'
import { Select } from './select'
import { Face, Icon, Panel, Phone, useLabel } from './ui'

export function Enrolment({ time, playing, data, change, submit, errors, live }: Props) {
  const t = useLabel()
  const sent = time >= taps.submit && !Object.keys(live).length
  const scale = 1 + 0.055 * (1 - rise(time, 0, 1.45)) + 0.031 * ease(time, 2.75, 4)
  const grade = (n: number) => t(n === 1 ? '1ʳᵉ année' : `${n}ᵉ année`, 'Grade ' + n, 'السنة ' + n)
  const { name, first, last, level } = data
  const elide = /^[aàâeéèiîoôu]/i.test(name) ? 'd’' : 'de '
  return (
    <>
      <Caption
        role="parent"
        t={time + 0.1}
        title={t(
          `C’est la rentrée|${elide}${name}.`,
          `Back to school,|${name}!`,
          `عادت ${name}|إلى المدرسة.`,
        )}
        body={t(
          'Sa mère remplit en ligne le formulaire personnalisé de l’école.',
          'Her mother fills out the school’s custom form online.',
          'تملأ والدتها استمارة المدرسة المخصّصة عبر الإنترنت.',
        )}
        delay={0.89}
      >
        <Arrow t={time - 2.37} />
      </Caption>
      <div className="subject crop">
        <div
          className="rig"
          style={{ transform: `scale(${scale}) rotate(${1.4 * (1 - rise(time, 0, 1.48))}deg)` }}
        >
          <Phone clock="08:14">
            <Panel className="enrol" title={school} icon="TeacherCap">
              <p>
                {t('Préinscription', 'Pre-enrolment', 'التسجيل الأوّلي')} ·{' '}
                <bdi dir="ltr">2026 – 2027</bdi>
              </p>
              <form
                autoComplete="off"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault()
                  submit(taps.submit, { first: first.trim(), last: last.trim(), level })
                }}
              >
                <label className={'field' + (time > 0.22 && time < 1.15 ? ' writing' : '')}>
                  <span>
                    {t('Nom', 'Last name', 'اللقب')}
                    <b>*</b>
                  </span>
                  <input
                    maxLength={22}
                    required
                    dir="auto"
                    aria-invalid={!!errors.last}
                    aria-describedby={errors.last && 'last-error'}
                    value={data.last}
                    onChange={(e) => change({ last: e.target.value })}
                  />
                  <i dir="auto" aria-hidden="true">
                    {data.last}
                  </i>
                  {errors.last && (
                    <small className="issue" id="last-error">
                      {errors.last}
                    </small>
                  )}
                </label>
                <label
                  className={'field' + (time >= 1.15 && time < taps.openLevel ? ' writing' : '')}
                >
                  <span>
                    {t('Prénom', 'First name', 'الاسم')}
                    <b>*</b>
                  </span>
                  <input
                    maxLength={16}
                    required
                    dir="auto"
                    aria-invalid={!!errors.first}
                    aria-describedby={errors.first && 'first-error'}
                    value={data.first}
                    onChange={(e) => change({ first: e.target.value })}
                  />
                  <i dir="auto" aria-hidden="true">
                    {data.first}
                  </i>
                  {errors.first && (
                    <small className="issue" id="first-error">
                      {errors.first}
                    </small>
                  )}
                </label>
                <label
                  className={
                    'field' + (time >= taps.openLevel && time < taps.level ? ' selecting' : '')
                  }
                >
                  <span>
                    {t('Niveau', 'Grade', 'المستوى')}
                    <b>*</b>
                  </span>
                  <Select
                    required
                    up
                    preview={playing ? data.previewLevel : undefined}
                    invalid={!!errors.level}
                    describedBy={errors.level && 'level-error'}
                    label={t('Niveau', 'Grade', 'المستوى')}
                    value={level || undefined}
                    choices={[1, 2, 3, 4, 5, 6].map((n) => ({ value: n, label: grade(n) }))}
                    onChange={(value) =>
                      change({ level: value }, data.previewLevel ? taps.level : undefined)
                    }
                  />
                  {errors.level && (
                    <small className="issue" id="level-error">
                      {errors.level}
                    </small>
                  )}
                </label>
                {sent ? (
                  <div className="success" style={enter(time, taps.submit)}>
                    <Icon name="TickCircle" />
                    {t('Réponse envoyée avec succès', 'Response submitted', 'تمّ إرسال الإجابة')}
                  </div>
                ) : (
                  <button className="native" type="submit">
                    {t('Envoyer', 'Submit', 'إرسال')}
                  </button>
                )}
              </form>
            </Panel>
          </Phone>
          <Rays t={time - 4.33} />
        </div>
      </div>
    </>
  )
}

export function Family({ time, data, go }: Props) {
  const t = useLabel(),
    s = time - 6
  return (
    <>
      <Caption
        t={s}
        role="office"
        title={t(
          `Bienvenue|en ${data.group} !`,
          `Welcome to|class ${data.group}!`,
          `مرحبًا بك|في ${data.group}!`,
        )}
        body={t(
          'Sa classe et les coordonnées de sa mère sur la même fiche.',
          'Her class and her mother’s contact details, together.',
          'قسمها وبيانات والدتها في بطاقة واحدة.',
        )}
      >
        <Arrow t={s - 1.5} />
      </Caption>
      <div className="subject">
        <div className="rig" style={{ transform: `scale(${0.956 + 0.044 * rise(s, 0, 1.2)})` }}>
          <Panel
            icon="TeacherCap"
            title={t('Élèves & Parents', 'Students & Parents', 'التلاميذ والأولياء')}
            className="family"
          >
            <div className="profile">
              <Face name={pupil} />
              <div>
                <strong>{data.student}</strong>
                <small>{data.group}</small>
              </div>
              <Icon name="TickCircle" />
            </div>
            <p>{t('Parent et tuteur', 'Parent or guardian', 'الوليّ')}</p>
            <button className="guardian" onClick={() => go('message')} style={enter(s, 0.46)}>
              <Face name={mother} />
              <strong>{mother}</strong>
              <bdi dir="ltr">+216 •• ••• •••</bdi>
              <Icon name="MessageText" />
            </button>
          </Panel>
          <Glints t={s} />
        </div>
      </div>
    </>
  )
}

export function APS(props: Props) {
  const t = useLabel(),
    s = props.time - 10
  return (
    <>
      <Caption
        t={s}
        role="office"
        title={t(
          'Inès préfère|le lundi à 8 h.',
          'Inès prefers|Monday at 8.',
          'تفضّل إيناس|الإثنين صباحًا.',
        )}
        body={t(
          'L’école saisit les disponibilités de chaque enseignant.',
          'The school sets each teacher’s availability.',
          'تحدّد المدرسة أوقات توفّر كلّ معلّم.',
        )}
      >
        <Arrow t={s - 3} />
      </Caption>
      <div className="subject">
        <div
          className="rig"
          style={{
            transform: `translateX(${14 * (1 - rise(s, 0, 0.8))}%) scale(${0.96 + 0.04 * ease(s, 0, 2.65)})`,
          }}
        >
          <Availability {...props} />
          <Glints t={s} />
        </div>
      </div>
    </>
  )
}

export function Week(props: Props) {
  const t = useLabel(),
    s = props.time - 15
  const zoom = ease(s, 2.34, 3.31)
  return (
    <>
      <h1 className="wide-title" style={{ ...enter(s), opacity: rise(s) * (1 - zoom) }}>
        {t(
          'L’APS génère l’emploi du temps.',
          'APS builds the timetable.',
          'يُنشئ APS جدول الأوقات.',
        )}
      </h1>
      <div
        className="week-wide"
        style={{
          transform: `translate(-50%,${-50 + 6 * (1 - rise(s))}%) scale(${0.957 + 0.043 * ease(s, 0, 2.6)})`,
        }}
      >
        <Timetable {...props} />
      </div>
      {zoom > 0 && (
        <div className="week-focus" style={{ background: `rgba(5,29,69,${0.82 * zoom})` }}>
          <h1 style={enter(s, 2.74)}>
            {t(
              'Lundi, 8\u00a0h. Mathématiques.',
              'Monday, 8\u00a0am. Maths.',
              'الإثنين، الثامنة. الرياضيات.',
            )}
          </h1>
          <div
            className="maths"
            style={{
              opacity: Math.min(1, zoom * 4),
              transform: `translate(${(zoom - 1) * (props.data.rtl ? -55 : 55)}%,${(zoom - 1) * 49}%) scale(${0.3 + 0.7 * zoom})`,
            }}
          >
            <button onClick={() => props.go('roll', true)}>
              <strong>{t('Mathématiques', 'Maths', 'الرياضيات')}</strong>
              <span>
                <Icon name="Clock" />
                {interval(480)}
              </span>
              <span>
                <Icon name="TeacherCap" />
                {tutor}
              </span>
              <span>
                <Icon name="People" />
                {props.data.group}
              </span>
              <span>
                <Icon name="Home" />
                {t('Salle 12', 'Room 12', 'القاعة 12')}
              </span>
            </button>
            <Rays t={s - 3.22} />
            <Arrow t={s - 3.15} />
          </div>
        </div>
      )}
    </>
  )
}

function Quarters({ time }: { time: number }) {
  return (
    <svg className="quarters" viewBox="-151 -150 565 300" aria-label="3/4">
      <circle r="134" fill="#ffffff16" />
      {[colors.gold, '#ffdf73', '#ffbe44'].map((color, i) => {
        const p = ease(time, 0.3 + i * 0.48, 0.87 + i * 0.48)
        return (
          <path
            key={color}
            fill={color}
            transform={`rotate(${90 * i})`}
            d={`M0 0V-131A131 131 0 0 1 ${131 * Math.sin((p * Math.PI) / 2)} ${-131 * Math.cos((p * Math.PI) / 2)}Z`}
          />
        )
      })}
      <path d="M-130 0H130 M0 -130V130" stroke="#064c49" strokeWidth="6" />
      <circle
        r="134"
        stroke="white"
        strokeWidth="6"
        fill="none"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={1 - ease(time, 0, 0.55)}
      />
      <g opacity={rise(time, 1.48)} fontSize="90" fontWeight="700" textAnchor="middle" fill="white">
        <text x="218" y="30">
          =
        </text>
        <text x="340" y="-19" fill={colors.gold}>
          3
        </text>
        <path d="M292 4H392" stroke="white" strokeWidth="7" />
        <text x="340" y="102">
          4
        </text>
      </g>
    </svg>
  )
}
export function Homework({ time, data, change, submit, errors, live }: Props) {
  const t = useLabel(),
    s = time - 32
  return (
    <>
      <Caption
        t={s}
        role="teacher"
        title={t(
          'Le défi du jour :|les fractions.',
          'Today’s challenge:|fractions.',
          'تحدّي اليوم:|الكسور.',
        )}
      >
        <Quarters time={s - 0.4} />
      </Caption>
      <div className="subject">
        <div
          className="rig"
          style={{
            transform: `rotate(${-2 + 2.3 * ease(s, 0.1, 2.3)}deg) scale(${1 + 0.022 * Math.sin(s * 0.85)})`,
          }}
        >
          <Panel
            className="assignment"
            icon="Book"
            title={t('Devoirs à la maison', 'Homework', 'الواجبات المنزلية')}
          >
            <article>
              <div className="typed-field">
                <input
                  aria-label={t('Titre', 'Title', 'العنوان')}
                  required
                  dir="auto"
                  aria-invalid={!!errors.assignment}
                  aria-describedby={errors.assignment && 'assignment-error'}
                  maxLength={39}
                  value={data.assignment}
                  onChange={(e) => change({ assignment: e.target.value })}
                />
                {time > 32.16 && time < 33.48 && live.assignment === undefined && (
                  <i dir="auto" aria-hidden="true">
                    {data.assignment}
                  </i>
                )}
              </div>
              {errors.assignment && (
                <small className="issue" id="assignment-error">
                  {errors.assignment}
                </small>
              )}
              <span className="subject-label">
                {t('Mathématiques', 'Maths', 'الرياضيات')} · {data.group}
              </span>
              <div className="typed-field">
                <textarea
                  aria-label={t('Consigne', 'Instructions', 'التعليمات')}
                  rows={3}
                  required
                  dir="auto"
                  aria-invalid={!!errors.note}
                  aria-describedby={errors.note && 'note-error'}
                  maxLength={140}
                  value={data.note}
                  onChange={(e) => change({ note: e.target.value })}
                />
                {time >= 33.48 && time < 35.83 && live.note === undefined && (
                  <i dir="auto" aria-hidden="true">
                    {data.note}
                  </i>
                )}
              </div>
              {errors.note && (
                <small className="issue" id="note-error">
                  {errors.note}
                </small>
              )}
              <div className="byline">
                <Face name={tutor} />
                {tutor}
              </div>
              <div className="byline">
                <Icon name="Calendar" />
                {t(
                  'Jeudi 24 septembre 2026',
                  'Thursday 24 September 2026',
                  'الخميس 24 سبتمبر 2026',
                )}
              </div>
            </article>
            <button
              className="native"
              onClick={() =>
                submit(taps.post, { assignment: data.assignment.trim(), note: data.note.trim() })
              }
            >
              {time >= taps.post && !Object.keys(live).length ? (
                <>
                  <Icon name="TickCircle" />
                  {t('Publié', 'Published', 'تمّ النشر')}
                </>
              ) : (
                t('Publier le devoir', 'Publish homework', 'نشر الواجب')
              )}
            </button>
          </Panel>
          <Rays t={s - 0.62} />
        </div>
      </div>
    </>
  )
}

export function Message({ data, time, change, submit, errors, live }: Props) {
  const t = useLabel(),
    s = time - 42
  const sent = time >= taps.send && !Object.keys(live).length
  const fly = ease(s, 3.8, 4.96)
  const channels = [
    data.email && t('E-mail', 'Email', 'بريد إلكتروني'),
    data.sms && t('SMS', 'SMS', 'رسالة قصيرة'),
  ]
    .filter(Boolean)
    .join(' + ')
  return (
    <>
      <Caption
        t={s}
        role="office"
        title={t(
          'Vendredi,|sortie au musée !',
          'Museum trip|on Friday!',
          'يوم الجمعة،|زيارة للمتحف!',
        )}
        body={t(
          `L’école prévient les parents de ${data.group}.`,
          `The school notifies the families of ${data.group}.`,
          `تُعلم المدرسة أولياء ${data.group}.`,
        )}
      >
        <svg
          className="envelope"
          viewBox="-208 -67 312 134"
          aria-hidden="true"
          style={{
            transform: `translate(${260 * fly}%,${-390 * fly ** 2.5}%) rotate(${-10 - 24 * fly}deg) scale(${pop(s, 1.94)})`,
          }}
        >
          <rect x="-83" y="-53" width="166" height="106" rx="14" fill={colors.blue} />
          <path
            d="M-74 -43L0 7L74 -43 M-73 42L-22 -5 M73 42L22 -5"
            fill="none"
            stroke="white"
            strokeWidth="6"
          />
          <path
            d="M-116 -21h-48 M-111 1h-26 M-118 24h-77"
            stroke={colors.blue}
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </Caption>
      <div className="subject">
        <div className="rig" style={{ transform: `scale(${0.955 + 0.045 * ease(s, 0, 3)})` }}>
          <Glints t={s} />
          <Panel
            className="compose"
            title={t('Espace de communication', 'Communication space', 'فضاء التواصل')}
            icon="MessageText"
          >
            <div className="field">
              <span>{t('Assigné pour', 'Recipients', 'المستلمون')}</span>
              {t('Parents', 'Parents', 'الأولياء')} · {data.group}
            </div>
            <article>
              <strong>{t('Sortie au musée', 'Museum visit', 'زيارة المتحف')}</strong>
              <div className="typed-field">
                <textarea
                  aria-label={t('Invitation', 'Invitation', 'الدعوة')}
                  rows={4}
                  required
                  dir="auto"
                  aria-invalid={!!errors.invitation}
                  aria-describedby={errors.invitation && 'invitation-error'}
                  maxLength={185}
                  value={data.invitation}
                  onChange={(e) => change({ invitation: e.target.value })}
                />
                {time > 42.15 && time < 44.1 && live.invitation === undefined && (
                  <i dir="auto" aria-hidden="true">
                    {data.invitation}
                  </i>
                )}
              </div>
              {errors.invitation && (
                <small className="issue" id="invitation-error">
                  {errors.invitation}
                </small>
              )}
            </article>
            <div className="checks">
              <label>
                <input
                  type="checkbox"
                  checked={data.email}
                  aria-invalid={!!errors.sms}
                  onChange={(e) => change({ email: e.target.checked, sms: data.sms })}
                />
                {t('E-mail', 'Email', 'بريد إلكتروني')}
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={data.sms}
                  aria-invalid={!!errors.sms}
                  onChange={(e) => change({ sms: e.target.checked, email: data.email })}
                />
                {t('SMS', 'SMS', 'رسالة قصيرة')}
              </label>
              {errors.sms && (
                <small className="issue" role="alert">
                  {errors.sms}
                </small>
              )}
            </div>
            {sent ? (
              <div className="success" style={enter(time, taps.send)}>
                <Icon name="TickCircle" />
                {t('Invitation reçue', 'Invitation received', 'وصلت الدعوة')} · {channels}
              </div>
            ) : (
              <button
                className="native"
                onClick={() =>
                  submit(taps.send, {
                    invitation: data.invitation.trim(),
                    email: data.email,
                    sms: data.sms,
                  })
                }
              >
                {t('Envoyer', 'Send', 'إرسال')}
              </button>
            )}
          </Panel>
        </div>
      </div>
    </>
  )
}

export function LessonTitle({ data, time, step, live }: Props) {
  const t = useLabel(),
    s = time - 47
  const editing = step === 'edit'
  const slot = editing ? data.slot : data.savedLesson
  const previous = data.previousSlot
  const endChanged = slot.start === previous.start && slot.duration !== previous.duration
  const before = previous.start + (endChanged ? previous.duration : 0)
  const after = slot.start + (endChanged ? slot.duration : 0)
  const hour = (value: number) => t(frenchTime(value), clock(value), clock(value))
  const slide = before === after ? 0 : live.savedLesson || !editing ? 1 : ease(s, 0.91, 1.38)
  const caption = editing
    ? t(
        `L’école met à jour l’emploi du temps de la ${data.group}.`,
        `The school updates the ${data.group} timetable.`,
        `تحدّث الإدارة جدول ${data.group}.`,
      )
    : data.savedLesson.notified
      ? t(
          'Les parents reçoivent le nouvel horaire.',
          'Parents receive the new time.',
          'يتلقّى الأولياء التوقيت الجديد.',
        )
      : t(
          'Séance enregistrée sans notification.',
          'Lesson saved without an alert.',
          'تمّ الحفظ دون إشعار.',
        )
  return (
    <Caption
      role={editing || !data.savedLesson.notified ? 'office' : 'parent'}
      t={s}
      title={t(
        'Le cours d’anglais|change d’heure.',
        'English class|is moving.',
        'يتغيّر موعد|حصّة الإنجليزية.',
      )}
      body={caption}
      delay={1.24}
    >
      <div className={'hours' + (before % 60 || after % 60 ? ' precise' : '')}>
        <span dir="ltr">
          {hour(before)}
          <i style={{ transform: `rotate(-12deg) scaleX(${slide})` }} />
        </span>
        <span style={{ opacity: slide }}>
          <Icon name="ArrowRight4" />
        </span>
        <b dir="ltr" style={{ transform: `scale(${slide}) rotate(-3deg)` }}>
          {hour(after)}
          <Rays t={s - 1.65} color={colors.orange} />
        </b>
      </div>
    </Caption>
  )
}

export function EditLesson(props: Props) {
  const progress = ease(props.time, 48.51, 49.24)
  return (
    <>
      <LessonTitle {...props} />
      <div className="subject">
        <div
          className="rig"
          style={{
            transform: `scale(${1 + 0.06 * (1 - progress)}) translateY(${(1 - progress) * 1.8}%)`,
          }}
        >
          <LessonEditor {...props} />
        </div>
      </div>
    </>
  )
}
