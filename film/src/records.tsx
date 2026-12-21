import { useContext } from 'react'
import { names, school } from './cast'
import {
  LanguageContext,
  l,
  markValue,
  taps,
  useTranslate,
  validMark,
  type Demo,
  type Props,
} from './tour'
import { art, Icon, useLabel } from './ui'
import { subjects } from './planning'

export function Register({ step, data, go, change, time }: Props) {
  const { group, student: pupil } = data
  const t = useLabel()
  const marks = step === 'marks'
  const late = time >= taps.late && !data.absent
  const absent = time >= taps.late && data.absent
  const maths = t('Mathématiques', 'Maths', 'الرياضيات')
  const present = t('Présent', 'Present', 'حاضر')
  const missing = t('Absence', 'Absent', 'غياب')
  const delayed = t('Retard', 'Late', 'تأخير')
  const count = names.length + ' ' + t('Étudiants', 'Students', 'تلميذًا')
  const first = names.length - Number(late || absent)
  return (
    <div className={'phone-sheet' + (marks ? ' marks-sheet' : '')}>
      <div className="reg-title">
        <div>
          <Icon name="ArrowLeft" />
          <strong>{marks ? data.assignment : maths + ' · ' + group}</strong>
          <span>{marks ? maths : <bdi dir="ltr">08:00 – 09:00</bdi>}</span>
        </div>
        <div>
          {!marks && (
            <span>
              <Icon name="Home" />
              {t('Salle 12', 'Room 12', 'القاعة 12')}
            </span>
          )}
          <span>
            <Icon name="People" />
            {count}
          </span>
          <span>
            <Icon name="Calendar" />
            <bdi>{marks ? '28/09/2026' : '21/09/2026'}</bdi>
          </span>
        </div>
      </div>
      {marks ? (
        <div className="reg-group">{group}</div>
      ) : (
        <>
          <div className="reg-count">
            <span>
              <b>{first}</b>
              {present}
            </span>
            <span>
              <b>{Number(absent)}</b>
              {missing}
            </span>
            <span>
              <b>{Number(late)}</b>
              {delayed}
            </span>
            <span>
              <b>0</b>
              {t('Expulsion', 'Expelled', 'طرد')}
            </span>
          </div>
          <div className="reg-tools">
            <span>⊖ {t('Exclure', 'Exclude', 'إقصاء')}</span>
            <button
              onClick={() => {
                change({ absent: undefined })
                go('roll')
              }}
            >
              <Icon name="TimerReset" />
              {t('Réinitialiser', 'Reset', 'إعادة الضبط')}
            </button>
          </div>
        </>
      )}
      <ol className="reg-list">
        {names.map((name, i) => {
          const focus = i === 1
          const state = marks
            ? i === 0 || (focus && validMark(data.mark))
              ? 'done'
              : 'pending'
            : focus && absent
              ? 'absent'
              : focus && late
                ? 'late'
                : 'present'
          return (
            <li key={name} className={state}>
              <span>{i + 1}</span>
              <div>
                <strong>{focus ? pupil : name}</strong>
                {!marks && <small>{t('Dernier cours', 'Last lesson', 'آخر حصّة')}:</small>}
              </div>
              {marks ? (
                <>
                  <bdi className="mark-cell" dir="ltr">
                    {i === 0
                      ? '15 / 20'
                      : focus && validMark(data.mark)
                        ? data.mark + ' / 20'
                        : '--'}
                  </bdi>
                  {focus ? (
                    <button
                      className="reg-cell"
                      aria-label={t('Saisir la note', 'Enter mark', 'إدخال العدد')}
                      onClick={() => go(65.65)}
                    >
                      <Icon name="Edit2" />
                    </button>
                  ) : (
                    <span className="reg-cell">
                      <Icon name="Edit2" />
                    </span>
                  )}
                </>
              ) : focus ? (
                <>
                  <button
                    className="reg-cell"
                    aria-label={present}
                    onClick={() => {
                      change({ absent: undefined })
                      go('roll')
                    }}
                  >
                    ✓
                  </button>
                  <button
                    className="reg-cell"
                    aria-label={missing}
                    onClick={() => {
                      change({ absent: true })
                      go(24.36)
                    }}
                  >
                    ×
                  </button>
                  <button className="reg-cell" aria-label={delayed} onClick={() => go(22.2)}>
                    <Icon name="Note" />
                  </button>
                </>
              ) : (
                <>
                  <span className="reg-cell">✓</span>
                  <span className="reg-cell">×</span>
                  <span className="reg-cell">
                    <Icon name="Note" />
                  </span>
                </>
              )}
            </li>
          )
        })}
      </ol>
      {!marks && (
        <button
          className="spot finish"
          disabled={time < taps.late}
          onClick={() => go(taps.confirm, true)}
        >
          <Icon name="ProfileTick" />
          {t('Terminer l’appel', 'Finish attendance', 'إتمام تسجيل الحضور')}
        </button>
      )}
    </div>
  )
}

const comments = [
  l('Très bon raisonnement.', 'Very good reasoning.', 'استدلال جيّد جدًا.'),
  l('Expression précise.', 'Clear expression.', 'تعبير دقيق.'),
  l('Lecture fluide.', 'Fluent reading.', 'قراءة سلسة.'),
  l('Bonne participation.', 'Good participation.', 'مشاركة جيّدة.'),
  l('Démarche rigoureuse.', 'A methodical approach.', 'عمل منظّم.'),
  l('Des progrès réguliers.', 'Steady progress.', 'تقدّم منتظم.'),
  l('Belle créativité !', 'Very creative!', 'إبداع جميل!'),
  l('Bon esprit d’équipe.', 'Great teamwork.', 'روح جماعية.'),
]
export function Report({ data, focus }: { data: Demo; focus: number }) {
  const { student: pupil, group } = data
  const t = useLabel(),
    translate = useTranslate()
  const language = useContext(LanguageContext)
  const result = markValue(data.mark)
  const exercises = [result, 15, 17, 15, 16, 14, 18, 16]
  const exams = [17, 16, 15, 15, 16, 15, 18, 17]
  const rows = subjects.map((title, i) => ({
    subject: translate(title),
    exercise: exercises[i],
    exam: exams[i],
    mean: (exercises[i] + exams[i]) / 2,
    comment:
      i === 0 && result < 12
        ? t('Revoir les fractions.', 'Review fractions.', 'مراجعة الكسور.')
        : translate(comments[i]),
  }))
  const average = t('Moyenne', 'Average', 'المعدّل')
  const format = (n: number) =>
    n.toLocaleString(language === 'ar' ? 'ar-TN' : language, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  return (
    <article className="term-report">
      <header>
        <div>
          <h3>{t('Bulletin de notes', 'Report card', 'بطاقة الأعداد')}</h3>
          <b>{t('Année scolaire', 'School year', 'السنة الدراسية')}</b>{' '}
          <bdi dir="ltr">2026 – 2027</bdi>
        </div>
        <h3>
          {school} <img src={art.logo} alt="" />
        </h3>
      </header>
      <div className="student-details">
        <div>
          <b>{t('Élève', 'Student', 'التلميذ')}</b>
          <span>{pupil}</span>
          <b>{t('Classe', 'Class', 'القسم')}</b>
          <span>{group}</span>
        </div>
        <strong>{t('1er trimestre', 'First term', 'الثلاثي الأوّل')}</strong>
        <div>
          <b>{t('E-mail', 'Email', 'البريد')}</b>
          <span>ecole@example.org</span>
          <b>{t('Tél.', 'Phone', 'الهاتف')}</b>
          <bdi dir="ltr">+216 •• ••• •••</bdi>
        </div>
      </div>
      <table className="marks-table">
        <thead>
          <tr>
            <th aria-label={t('Matière', 'Subject', 'المادّة')} />
            <th>{t('Contrôle', 'Test', 'مراقبة')}</th>
            <th>{t('Examen', 'Exam', 'اختبار')}</th>
            <th>{average}</th>
            <th>{t('Appréciation', 'Comment', 'الملاحظة')}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={row.subject}
              style={
                index === 0 && focus
                  ? {
                      transform: `scale(${1 + 0.27 * focus})`,
                      boxShadow: `0 .85cqw 2.4cqw rgba(18,32,64,${0.21 * focus})`,
                    }
                  : undefined
              }
            >
              <th scope="row">{row.subject}</th>
              <td
                className={row.exercise < 10 ? 'danger' : undefined}
                style={
                  index === 0 && focus
                    ? { backgroundColor: `rgba(255,213,78,${0.38 * focus})` }
                    : undefined
                }
              >
                {row.exercise.toLocaleString(language === 'ar' ? 'ar-TN' : language)}
              </td>
              <td>{row.exam}</td>
              <td>{format(row.mean)}</td>
              <td>{row.comment}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <table className="mean-table">
        <thead>
          <tr>
            <th>{average}</th>
            <th>{t('Certificat', 'Certificate', 'الشهادة')}</th>
            <th>{t('Observation', 'Remarks', 'ملاحظات')}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{format(rows.reduce((sum, row) => sum + row.mean, 0) / rows.length)}</td>
            <td />
            <td />
          </tr>
        </tbody>
      </table>
      <div className="attendance-strip">
        <span>
          <b>198</b>
          {t('Présent', 'Present', 'حاضر')}
        </span>
        <span>
          <b>0</b>
          {t('Absence justifiée', 'Excused absence', 'غياب مبرّر')}
        </span>
        <span>
          <b>{Number(!data.absent)}</b>
          {t('Retard', 'Late', 'تأخير')}
        </span>
        <span>
          <b>0</b>
          {t('Expulsion', 'Expelled', 'طرد')}
        </span>
        <span>
          <b>{Number(data.absent)}</b>
          {t('Absence', 'Absent', 'غياب')}
        </span>
      </div>
      <footer>
        <section>
          <b>{t('Les parents', 'Parents', 'الأولياء')}</b>
          {t('Signature', 'Signature', 'الإمضاء')}
        </section>
        <section>
          <b>{t('La direction', 'School office', 'الإدارة')}</b>
          {t('Signature', 'Signature', 'الإمضاء')}
          <p>{t('Nom', 'Name', 'الاسم')} Sonia Ayari</p>
        </section>
      </footer>
    </article>
  )
}
