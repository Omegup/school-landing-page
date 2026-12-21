import { names, tutor } from './cast'
import { Student } from './mobile'
import { Arrow, Caption, Rays, Underline, colors, enter } from './motion'
import { Report } from './records'
import { ease, phase, pop, rise, markValue, type Props } from './tour'
import { DocumentPreview, Face, Icon, Panel, useLabel } from './ui'

export const isHighMark = (mark: string) => markValue(mark) >= 14

export function Published({ time, data, go }: Props) {
  const t = useLabel(),
    s = time - 70
  const { mark } = data
  const celebrate = isHighMark(mark)
  const failed = markValue(mark) < 10
  const label = t('Notes publiées', 'Published marks', 'الأعداد المنشورة')
  return (
    <>
      {celebrate && (
        <div className="confetti" dir="ltr" aria-hidden="true">
          {Array.from({ length: 44 }, (_, i) => {
            const p = phase(s, (i % 9) * 0.05, 2.5 + (i % 17) * 0.13)
            return (
              <i
                key={i}
                style={{
                  background: [colors.blue, '#09806c', colors.orange, colors.gold][i % 4],
                  left: `${(i * 47) % 102}%`,
                  top: `${-9 + 120 * p}%`,
                  transform: `translateX(${Math.sin(i + 8 * p) * 7}cqw) rotate(${p * 809 + i * 44}deg) scaleX(${Math.cos(i + 6 * p)})`,
                }}
              />
            )
          })}
        </div>
      )}
      <div className={failed ? 'words failed' : 'words'}>
        <h1
          dir="ltr"
          style={{
            transform: celebrate
              ? `scale(${pop(s, 0.06)}) rotate(${-4.5 + 1.35 * rise(s, 0.56, 1.6)}deg)`
              : undefined,
            opacity: rise(s, 0.06),
            fontSize: mark.length > 3 ? '0.63em' : mark.length > 2 ? '0.78em' : undefined,
          }}
        >
          {mark}/20
          {celebrate && (
            <>
              {' '}
              !<Underline t={s - 0.48} />
            </>
          )}
        </h1>
        <p style={enter(s, 1.03)}>
          {t(
            'Sa mère découvre la note publiée.',
            'Her mother sees the published mark.',
            'ترى والدتها العدد المنشور.',
          )}
        </p>
      </div>
      <div className="subject">
        <div className="rig" style={enter(s, 0.12, 24)}>
          <Panel className="grade">
            <Student data={data} />
            <h3>
              <Icon name="TeacherCap" />
              {label}
            </h3>
            <button onClick={() => go('marks')}>
              <span className="subject-label">{t('Mathématiques', 'Maths', 'الرياضيات')}</span>
              <span>{data.assignment}</span>
              <strong className={failed ? 'failed' : undefined}>
                {t('Note', 'Mark', 'العدد')} : <bdi dir="ltr">{mark} / 20</bdi>
              </strong>
            </button>
            <div className="byline">
              <Face name={tutor} />
              {tutor}
            </div>
            <dl>
              <div>
                <dt>{t('Date de l’examen', 'Exam date', 'تاريخ الاختبار')}</dt>
                <dd>28/09/2026</dd>
              </div>
              <div>
                <dt>{t('Évaluable', 'Assessed', 'يدخل في المعدّل')}</dt>
                <dd>{t('Oui', 'Yes', 'نعم')}</dd>
              </div>
              <div>
                <dt>{t('Type d’examen', 'Test type', 'نوع الاختبار')}</dt>
                <dd>{t('Contrôle', 'Test', 'مراقبة')}</dd>
              </div>
              <div>
                <dt>{t('Coefficient', 'Weight', 'الضارب')}</dt>
                <dd>1</dd>
              </div>
            </dl>
          </Panel>
        </div>
      </div>
    </>
  )
}

export function Reports({ time, data, go }: Props) {
  const t = useLabel(),
    s = time - 74
  const term = t('1er trimestre', 'First term', 'الثلاثي الأوّل')
  const n = names.length
  return (
    <>
      <h1 className="wide-title" style={enter(s)}>
        {t(
          `${n} élèves. ${n} bulletins.`,
          `${n} students. ${n} reports.`,
          `${n} تلميذًا. ${n} بطاقة أعداد.`,
        )}
      </h1>
      <div className="pair">
        <div className="stack" style={enter(s, 0.19, 28)}>
          <Panel title={data.group + ' · ' + term} icon="TeacherCap">
            <article>
              <Icon name="DocumentText" />
              {t(
                'Nombre total de bulletins générés',
                'Report cards generated',
                'مجموع البطاقات الصادرة',
              )}
              <strong>{Math.round(n * ease(s, 0.32, 1.44))}</strong>
            </article>
          </Panel>
        </div>
        <Arrow t={s - 1.1} />
        <div className="documents" style={enter(s, 1.36, 33)}>
          <Panel title={t('Documents', 'Documents', 'الوثائق')} icon="DocumentText">
            <article>
              <Student data={data} />
              <div>
                <Icon name="Calendar" />
                {term} · <bdi dir="ltr">2026 – 2027</bdi>
              </div>
              <button className="open-report" onClick={() => go('report', true)}>
                <Icon name="DocumentText" />
                {t('Bulletin de notes', 'Report card', 'بطاقة الأعداد')}
              </button>
            </article>
          </Panel>
          <Rays t={s - 1.95} color={colors.blue} />
        </div>
      </div>
      <p className="delivery" style={enter(s, 1.91)}>
        {t(
          'Chaque famille retrouve le sien.',
          'Each family gets their own.',
          'لكلّ عائلة بطاقتها.',
        )}
      </p>
    </>
  )
}

export function Bulletin({ time, data }: Props) {
  const s = time - 78,
    t = useLabel()
  const focus = ease(s, 0.86, 1.49) * (1 - ease(s, 2.48, 3.12))
  const pan = ease(s, 2.8, 4.48)
  return (
    <>
      <Caption
        role="parent"
        t={s}
        title={t(
          `Le bulletin|de ${data.name}.`,
          `${data.name}’s|report card.`,
          `بطاقة أعداد|${data.name}.`,
        )}
        body={t(
          'Notes, appréciations et assiduité sur une même page.',
          'Grades, comments and attendance on one page.',
          'الأعداد والملاحظات والحضور في صفحة واحدة.',
        )}
      >
        <Arrow t={s - 3.66} />
      </Caption>
      <div
        className={'subject' + (s > 3.74 ? (data.absent ? ' absent-focus' : ' late-focus') : '')}
      >
        <div
          className="rig"
          style={{
            transform: `translateY(${(1 - rise(s)) * 30 - 1.2 * pan}%) scale(${0.95 + 0.05 * rise(s) + 0.065 * pan})`,
          }}
        >
          <DocumentPreview
            name="report"
            alt={t('Bulletin de notes', 'Report card', 'بطاقة الأعداد') + ' · ' + data.student}
          >
            <Report data={data} focus={focus} />
          </DocumentPreview>
        </div>
      </div>
    </>
  )
}
