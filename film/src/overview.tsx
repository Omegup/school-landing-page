import { school, tutor, mother } from './cast'
import { modules, tabs, useTranslate, type Props } from './tour'
import { Brand, Face, Icon, Phone, art, useLabel } from './ui'

export function Dashboard({ go, data }: Props) {
  const { group } = data
  const t = useLabel()
  const translate = useTranslate()
  const stats = [
    ['240', t('Élèves', 'Students', 'التلاميذ'), 'UserTag'],
    ['396', t('Parents', 'Parents', 'الأولياء'), 'People'],
    ['12', t('Classes', 'Classes', 'الأقسام'), 'Book'],
    ['24', t('Enseignants', 'Teachers', 'المعلّمون'), 'Teacher'],
  ]
  const finance = [
    ['76 800', t('Montant total facturé', 'Total billed', 'إجمالي الفواتير'), 'Note'],
    [
      data.paid ? '75 840' : '75 520',
      t('Montant total payé', 'Total paid', 'إجمالي المدفوع'),
      'MoneyTick',
    ],
    [data.paid ? '960' : '1 280', t('Reste à payer', 'Outstanding', 'الباقي'), 'Wallet'],
    ['78 720', t('Montant total prévu', 'Total forecast', 'المبلغ المتوقع'), 'Money'],
  ]
  const lessons = [
    [t('Mathématiques', 'Maths', 'الرياضيات'), t('Géométrie', 'Geometry', 'الهندسة'), group, tutor],
    [
      t('Français', 'French', 'الفرنسية'),
      t('Conjugaison', 'Conjugation', 'تصريف الأفعال'),
      t('5ᵉ A', '5A', '5 أ'),
      'Rim Khelifi',
    ],
    [
      t('Anglais', 'English', 'الإنجليزية'),
      t('Lecture', 'Reading', 'القراءة'),
      t('4ᵉ B', '4B', '4 ب'),
      'Adel Ltifi',
    ],
  ]
  return (
    <section className="dashboard" aria-label={t('Tableau de bord', 'Dashboard', 'لوحة القيادة')}>
      <div className="app-top">
        <Brand />
        <span>{t('Tableau de bord', 'Dashboard', 'لوحة القيادة')}</span>
        <small>{school}</small>
        <button aria-label={translate(modules.message.label)} onClick={() => go('message')}>
          <Icon name="Notification" />
        </button>
        <Face name={mother} />
      </div>
      <div className="app-body">
        <div className="app-rail">
          {tabs.map((key) => (
            <button
              key={key}
              aria-label={translate(modules[key].label)}
              title={translate(modules[key].label)}
              onClick={() => go(key, true)}
            >
              <Icon name={modules[key].icon} />
            </button>
          ))}
        </div>
        <div className="dashboard-data">
          <h4>
            <Icon name="TeacherCap" />
            {t('Scolarité', 'School', 'الدراسة')}
          </h4>
          <button className="school-stats" onClick={() => go('form')}>
            <span>
              <strong>{t('Année scolaire', 'Academic year', 'السنة الدراسية')}</strong>
              <bdi dir="ltr">2026 – 2027</bdi>
              <Icon name="Calendar" />
            </span>
            {stats.map(([count, label, icon]) => (
              <span key={label}>
                <b>{count}</b>
                <span>
                  <Icon name={icon} />
                  {label}
                </span>
              </span>
            ))}
          </button>
          <button className="calendar-line" onClick={() => go('schedule')}>
            <strong>
              <Icon name="Clock" />
              {t('Timeline', 'Timeline', 'التقويم')}
            </strong>
            <span className="dates">
              <span>15/09/2026</span>
              <span>
                {t('Aujourd’hui', 'Today', 'اليوم')}
                <bdi>14/12/2026</bdi>
              </span>
              <span>30/06/2027</span>
            </span>
            <span className="time-track">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <Icon key={i} name="Calendar" />
              ))}
            </span>
          </button>
          <h4>
            <Icon name="Wallet" />
            {t('Finance', 'Finance', 'المالية')}
          </h4>
          <button className="money-stats" onClick={() => go('invoice', true)}>
            {finance.map(([amount, label, icon]) => (
              <span key={label}>
                <Icon name={icon} />
                {label}
                <bdi>
                  {amount}
                  <small>.000 TND</small>
                </bdi>
              </span>
            ))}
          </button>
          <h4>
            <Icon name="CalendarTick" />
            {t('Séances en cours', 'Current lessons', 'الحصص الجارية')}
          </h4>
          <button className="dash-lessons" onClick={() => go('roll')}>
            {lessons.map(([subject, topic, grade, name]) => (
              <span key={grade}>
                <small dir="ltr">08:00 – 09:00</small>
                <em>{grade}</em>
                <b>{subject}</b>
                {topic}
                <span>
                  <Icon name="ProfileCircle" />
                  {name}
                </span>
              </span>
            ))}
          </button>
        </div>
      </div>
    </section>
  )
}

export function StoryPhone({ data, step, go, change }: Props) {
  const t = useLabel()
  const teaser = step === 'community'
  const { group } = data
  const title = t('Stories de la classe', 'Class Stories', 'قصص القسم')
  return (
    <Phone clock="11:02" className="story-phone">
      <div className="post">
        <div className="author">
          <Face name={tutor} />
          <span>
            <strong>{tutor}</strong>
            <small>{t('ven. 25 sept.', 'Fri, 25 Sep', 'الجمعة 25 سبتمبر')} 2026</small>
          </span>
        </div>
        <p>
          {t(
            'Les fractions prennent des couleurs ! Atelier mosaïque au musée avec les ' +
              group +
              '.',
            'Fractions in colour! A mosaic workshop at the museum with class ' + group + '.',
            `الكسور بالألوان! ورشة فسيفساء في المتحف مع ${group}.`,
          )}
        </p>
        <img className="workshop-photo" src={art.workshop} alt={title} draggable={false} />
        <div className="post-reactions">
          <button
            className={data.liked ? 'has-heart' : ''}
            aria-pressed={data.liked}
            onClick={() => change({ liked: !data.liked })}
            aria-label={t('Réagir à la Story', 'React to the Story', 'تفاعل مع القصّة')}
          >
            <Icon name={data.liked ? 'Heart' : 'Like'} />
          </button>
          <span>
            <Icon name="MessageText" />4
          </span>
          <span aria-hidden="true" className="reactions">
            ❤️👏👍
          </span>
        </div>
      </div>
      <div className="mobile-nav" aria-hidden="true">
        <Icon name="Home" />
        <Icon name="Calendar" />
        <Icon name="Book" />
        <Icon name="MessageText" />
        <Face name={mother} />
      </div>
      {teaser && <button className="phone-link" aria-label={title} onClick={() => go('story')} />}
    </Phone>
  )
}
