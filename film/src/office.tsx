import { useContext, useLayoutEffect, useRef, useState } from 'react'
import { mother, names, pupil } from './cast'
import { Invoice } from './Invoice'
import { Caption, Rays, Underline, colors, enter } from './motion'
import {
  LanguageContext,
  ease,
  l,
  languages,
  latinDigits,
  matchExample,
  pop,
  rise,
  taps,
  typed,
  useTranslate,
  type Channel,
  type Language,
  type Template,
  type Props,
} from './tour'
import { Select } from './select'
import { DocumentPreview, Icon, Panel, useLabel } from './ui'

export function Bill({ time, data, go }: Props) {
  const s = time - 84,
    t = useLabel(),
    language = useContext(LanguageContext)
  const zoom = ease(s, 1.19, 2.14)
  const titleOut = ease(s, 1.04, 1.58)
  const title = t('Facture', 'Invoice', 'الفاتورة') + ' F-0264'
  return (
    <>
      <h1
        className="wide-title"
        style={{
          ...enter(s),
          translate: `0 ${-125 * titleOut}%`,
          opacity: rise(s) * (1 - titleOut),
        }}
      >
        {t('Et les frais de scolarité ?', 'What about tuition fees?', 'وماذا عن مصاريف الدراسة؟')}
      </h1>
      <div
        className="statement"
        style={{
          transform: `translate(-50%,-50%) translateY(${-7.6 * zoom}cqh) scale(${0.92 + 0.08 * rise(s) + 0.23 * zoom})`,
          animationDelay: `-${s}s`,
        }}
      >
        <DocumentPreview name={'invoice-' + language} alt={title}>
          <Invoice student={data.student} />
        </DocumentPreview>
        <Rays t={s - 0.46} color={colors.blue} />
      </div>
      <div className="invoice-actions" style={enter(s, 1.59)}>
        <button className="remind-action" onClick={() => go('reminder', true)}>
          <Icon name="Clock" />
          {t('Programmer un rappel', 'Schedule reminder', 'برمجة تذكير')}
        </button>
        <button onClick={() => go('payment')}>
          <Icon name="Wallet" />
          {t('Encaisser', 'Take payment', 'تسجيل الدّفع')}
        </button>
      </div>
    </>
  )
}

const reminderTitle = l('Relance de paiement', 'Payment reminder', 'تذكير بالدفع')
const reminderBody = l(
  'La facture F-0264 reste à régler.',
  'Invoice F-0264 is still outstanding.',
  'لم تُسدّد الفاتورة F-0264 بعد.',
)
const languageNames = {
  fr: l('Français', 'French', 'الفرنسية'),
  en: l('Anglais', 'English', 'الإنجليزية'),
  ar: l('Arabe', 'Arabic', 'العربية'),
}
function Switch({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={onChange}
    >
      <span />
    </button>
  )
}
function MessageTemplates({ time, data, edits, live, change }: Props) {
  const language = useContext(LanguageContext)
  const t = useLabel(),
    translate = useTranslate()
  const channels = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [editing, edit] = useState<{ channel: Channel; lang: Language; value: Template }>()
  const templates = live.templates ?? edits.templates
  const forced = live.forced ?? edits.forced
  const labels = {
    push: t('Notification', 'Notification', 'إشعار'),
    email: t('Email', 'Email', 'البريد الإلكتروني'),
    sms: t('SMS', 'SMS', 'رسالة نصية'),
  }
  const descriptions = {
    push: t('Sur l’application mobile.', 'On the mobile app.', 'عبر تطبيق الهاتف.'),
    email: t('Par courrier électronique.', 'By email.', 'عبر البريد الإلكتروني.'),
    sms: t('Par message sur le téléphone.', 'By text message.', 'عبر رسالة قصيرة.'),
  }
  const activate = t('Activer', 'Activate', 'تفعيل')
  const subject = t('Objet', 'Subject', 'عنوان الرسالة')
  const template = t('Modèle du message', 'Message template', 'نموذج الرسالة')
  useLayoutEffect(() => {
    const list = channels.current
    if (!list) return
    const mail = list.querySelector<HTMLElement>('.email')
    const sms = list.querySelector<HTMLElement>('.sms')
    if (!mail || !sms) return
    const first = mail.offsetTop
    list.scrollTop = data.reminderActive
      ? first * ease(time, 88.37, 89) + (sms.offsetTop - first) * ease(time, 89.72, 90.37)
      : 0
  }, [time, language, data.reminderActive])
  const active = data.reminderActive
  return (
    <section className="notification-settings">
      <header>
        <div>
          <h4>{translate(reminderTitle)}</h4>
          <small>
            {t(
              'Factures échues et non réglées',
              'Overdue invoices',
              'الفواتير المتأخّرة غير المسدّدة',
            )}
          </small>
        </div>
        <span>{activate}</span>
        <Switch
          label={activate}
          checked={active}
          onChange={() => change({ reminderActive: !active })}
        />
      </header>
      <div className="channels" ref={channels}>
        {(['push', 'email', 'sms'] as const).map((channel) => {
          const key = channel === 'email' ? 'reminderMail' : 'reminderSms'
          const enabled = active && (channel === 'push' || data[key])
          return (
            <fieldset
              disabled={!active}
              key={channel}
              className={channel === 'push' ? 'notification' : channel}
            >
              <header>
                {channel !== 'push' && (
                  <Switch
                    label={labels[channel]}
                    checked={data[key]}
                    onChange={() => change({ [key]: !data[key] })}
                  />
                )}
                <div>
                  <h4>{labels[channel]}</h4>
                  <small>{descriptions[channel]}</small>
                </div>
              </header>
              <div className="templates" key={language}>
                {[language, ...languages.filter((lang) => lang !== language)].map((lang) => {
                  const value = templates?.[`${channel}-${lang}`] ?? {
                    subject: reminderTitle[lang],
                    body: reminderBody[lang],
                  }
                  const label = translate(languageNames[lang])
                  return (
                    <button
                      type="button"
                      disabled={!enabled}
                      key={lang}
                      aria-label={template + ' · ' + labels[channel] + ' · ' + label}
                      onClick={() => {
                        edit({ channel, lang, value })
                        dialog.current?.showModal()
                      }}
                    >
                      <b>
                        {label}
                        <Icon name="Edit2" />
                      </b>
                      {channel !== 'sms' && <strong dir="auto">{value.subject}</strong>}
                      <span dir="auto">{value.body}</span>
                    </button>
                  )
                })}
              </div>
              <label className="force">
                <input
                  type="checkbox"
                  disabled={!enabled}
                  checked={forced?.[channel] ?? false}
                  onChange={(e) => change({ forced: { ...forced, [channel]: e.target.checked } })}
                />
                {t('Forcer l’envoi', 'Force send', 'فرض الإرسال')}
              </label>
            </fieldset>
          )
        })}
      </div>
      <dialog
        className="template-editor"
        ref={dialog}
        onClose={() => edit(undefined)}
        aria-label={template}
      >
        {editing && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const { channel, lang, value } = editing
              if (!value.body.trim() || (channel !== 'sms' && !value.subject.trim())) return
              change({ templates: { ...templates, [`${channel}-${lang}`]: value } })
              dialog.current?.close()
            }}
          >
            <h4>
              {labels[editing.channel]} · {translate(languageNames[editing.lang])}
            </h4>
            {editing.channel !== 'sms' && (
              <label>
                {subject}
                <input
                  required
                  dir="auto"
                  maxLength={75}
                  value={editing.value.subject}
                  onChange={(e) =>
                    edit({ ...editing, value: { ...editing.value, subject: e.target.value } })
                  }
                />
              </label>
            )}
            <label>
              {template}
              <textarea
                required
                dir="auto"
                rows={4}
                maxLength={280}
                value={editing.value.body}
                onChange={(e) =>
                  edit({ ...editing, value: { ...editing.value, body: e.target.value } })
                }
              />
            </label>
            <footer>
              <button type="button" onClick={() => dialog.current?.close()}>
                {t('Annuler', 'Cancel', 'إلغاء')}
              </button>
              <button
                type="submit"
                disabled={
                  !editing.value.body.trim() ||
                  (editing.channel !== 'sms' && !editing.value.subject.trim())
                }
              >
                {t('Enregistrer', 'Save', 'حفظ')}
              </button>
            </footer>
          </form>
        )}
      </dialog>
    </section>
  )
}

export function Reminder(props: Props) {
  const { time, data, edits, change, submit, errors, live } = props
  const language = useContext(LanguageContext)
  const t = useLabel(),
    s = time - 87
  const saved = time >= taps.plan && !Object.keys(live).length
  const offset = Number(edits.days ?? '3')
  const when = new Date(Date.UTC(2026, 11, 10 + offset)).toLocaleDateString(
    language === 'ar' ? 'ar-TN' : language,
    { timeZone: 'UTC' },
  )
  const active = data.reminderActive
  const inactive = t('Désactivée', 'Disabled', 'معطّل')
  const daysAr =
    offset === 1
      ? 'يوم واحد'
      : offset === 2
        ? 'يومين'
        : `${offset} ${offset <= 10 ? 'أيام' : 'يومًا'}`
  return (
    <>
      <Caption
        t={s}
        role="office"
        title={
          active
            ? t(
                `Un rappel|à J + ${offset}.`,
                `A reminder|on day ${offset}.`,
                `تذكير بعد|${daysAr}.`,
              )
            : t('Relance|désactivée.', 'Reminder|disabled.', 'التذكير|معطّل.')
        }
        body={
          active
            ? t(
                'Sur l’application, par e‑mail ou par SMS.',
                'By app notification, email or text.',
                'عبر التطبيق أو البريد الإلكتروني أو رسالة قصيرة.',
              )
            : undefined
        }
      />
      <div className="subject">
        <div className="rig" style={{ transform: `scale(${0.92 + 0.08 * rise(s)})` }}>
          <Panel
            className="reminders"
            title={t('Configuration des relances', 'Reminder configuration', 'إعدادات التذكير')}
          >
            <div className="reminder-grid">
              <form
                className="trigger"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault()
                  submit(taps.plan, {
                    days: String(Number(data.days)),
                    reminderName: data.reminderName.trim(),
                    reminderMail: data.reminderMail,
                    reminderSms: data.reminderSms,
                  })
                }}
              >
                <header>
                  <Icon name="Clock" />
                  <div>
                    <h4>{t('Déclenchement', 'Triggering', 'إطلاق التذكير')}</h4>
                    <small>
                      {t(
                        'Quand envoie-t-on ce niveau ?',
                        'When is this reminder level sent?',
                        'متى نرسل هذا المستوى؟',
                      )}
                    </small>
                  </div>
                </header>
                <label className={'field' + (time > 87.53 && time < 87.99 ? ' writing' : '')}>
                  <span>
                    {t(
                      'Jours après échéance',
                      'Days after due date',
                      'عدد الأيام بعد تاريخ الاستحقاق',
                    )}
                  </span>
                  <input
                    required
                    inputMode="numeric"
                    placeholder={t('J +', 'Day +', 'يوم +')}
                    aria-invalid={!!errors.days}
                    value={data.days}
                    onChange={(e) =>
                      change({
                        days: latinDigits(e.target.value),
                      })
                    }
                  />
                  <i aria-hidden="true">{data.days}</i>
                  {errors.days && <small className="issue">{errors.days}</small>}
                </label>
                <label className={'field' + (time >= 87.99 && time < 88.9 ? ' writing' : '')}>
                  <span>{t('Nom de la relance', 'Reminder name', 'اسم التذكير')}</span>
                  <input
                    required
                    maxLength={35}
                    dir="auto"
                    aria-invalid={!!errors.reminderName}
                    value={data.reminderName}
                    onChange={(e) => change({ reminderName: e.target.value })}
                  />
                  <i dir="auto" aria-hidden="true">
                    {data.reminderName}
                  </i>
                  {errors.reminderName && <small className="issue">{errors.reminderName}</small>}
                </label>
                {saved ? (
                  <div className="success" style={enter(time, taps.plan)}>
                    <Icon name="TickCircle" />
                    {active ? <bdi>{when}</bdi> : inactive}
                  </div>
                ) : (
                  <button type="submit" className="native">
                    {t('Enregistrer', 'Save', 'حفظ')}
                  </button>
                )}
              </form>
              <MessageTemplates {...props} />
            </div>
          </Panel>
          <Rays t={s - 4.58} />
        </div>
      </div>
    </>
  )
}

export function Payment({ time, data, go, change }: Props) {
  const t = useLabel(),
    s = time - 93
  const paid = data.paid
  return (
    <>
      <h1 className="wide-title" key={String(paid)} style={enter(paid ? time - taps.pay : s)}>
        {paid
          ? t('Le paiement est enregistré.', 'Payment recorded.', 'تمّ تسجيل الدّفع.')
          : t('Encaisser la facture.', 'Collect the payment.', 'تسجيل الدّفع.')}
      </h1>
      <div
        className="receipt"
        style={{ transform: `translate(-50%,-50%) scale(${0.95 + 0.05 * rise(s)})` }}
      >
        <Panel title={t('Factures', 'Invoices', 'الفواتير')} icon="Wallet">
          <div className="invoice-row">
            <div>
              <strong>F-0264</strong>
              <span>{mother}</span>
              {paid ? (
                <b className="paid" style={{ transform: `scale(${pop(time, taps.pay)})` }}>
                  ● {t('Payée', 'Paid', 'مدفوعة')}
                </b>
              ) : (
                <b className="unpaid">● {t('À payer', 'Due', 'للدّفع')}</b>
              )}
            </div>
            <div>
              <strong dir="ltr">320.000 TND</strong>
              <span>
                {paid
                  ? t('Reste à payer', 'Outstanding', 'المتبقي')
                  : t('Date d’échéance', 'Due date', 'تاريخ الاستحقاق')}
              </span>
              <bdi>{paid ? '0.000 TND' : '10/12/2026'}</bdi>
            </div>
          </div>
          {!paid && (
            <div className="pay-action">
              <Select
                up
                label={t('Moyen de paiement', 'Payment method', 'طريقة الدّفع')}
                value={data.method}
                choices={[
                  { value: 'cash', label: t('Espèces', 'Cash', 'نقدًا') },
                  { value: 'check', label: t('Chèque', 'Cheque', 'شيك') },
                  { value: 'transfer', label: t('Virement', 'Bank transfer', 'تحويل بنكي') },
                ]}
                onChange={(method) => change({ method })}
              />
              <button className="native settle" onClick={() => go(taps.pay, true)}>
                <Icon name="MoneyTick" />
                {t('Encaisser', 'Take payment', 'تسجيل الدّفع')}
              </button>
            </div>
          )}
        </Panel>
        <Rays t={time - taps.pay} color="#007b65" />
      </div>
    </>
  )
}

function ResultTable({
  title,
  columns,
  rows,
}: {
  title: string
  columns: string[]
  rows: { id: string; cells: string[]; onOpen?: () => void }[]
}) {
  const language = useContext(LanguageContext)
  const [sort, setSort] = useState<{ column: number; descending: boolean }>()
  const sorted = sort
    ? [...rows].sort(
        (a, b) =>
          a.cells[sort.column].localeCompare(b.cells[sort.column], language, { numeric: true }) *
          (sort.descending ? -1 : 1),
      )
    : rows
  return (
    <div className="answer-table">
      <strong>{title}</strong>
      <div className="table-scroll" tabIndex={0}>
        <table aria-label={title}>
          <thead>
            <tr>
              {columns.map((label, column) => {
                const current = sort?.column === column
                return (
                  <th
                    scope="col"
                    key={label}
                    aria-sort={current ? (sort.descending ? 'descending' : 'ascending') : 'none'}
                  >
                    <button
                      onClick={() =>
                        setSort(
                          current && sort.descending ? undefined : { column, descending: current },
                        )
                      }
                    >
                      {label}
                      <span aria-hidden="true" />
                    </button>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map(({ id, cells, onOpen }) => (
              <tr key={id}>
                {cells.map((value, i) => (
                  <td key={i}>
                    {i === 0 && onOpen ? (
                      <button className="record-link" onClick={onOpen}>
                        <bdi>{value}</bdi>
                      </button>
                    ) : (
                      <bdi>{value}</bdi>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
export function Assistant({ time, playing, data, change, go, submit, errors }: Props) {
  const t = useLabel(),
    translate = useTranslate()
  const s = time - 96
  const posed = time >= taps.ask
  const answer = s >= 3.45
  const split = ease(s, 2.96, 3.66)
  const example = matchExample(data.prompt, data.choices)
  const roster = example === 'roster'
  const fees = example === 'fees'
  const send = t('Envoyer', 'Send', 'إرسال')
  const placeholder = t('Écrire un message', 'Write a message', 'اكتب رسالة')
  const amount = '960 TND'
  const reply = fees
    ? t(
        'Il reste 960 TND à encaisser sur 3 factures.',
        '960 TND remains outstanding on 3 invoices.',
        'المتبقي 960 دينارًا على 3 فواتير.',
      )
    : roster
      ? t(
          `Il y a ${names.length} élèves en ${data.group}.`,
          `${names.length} students are in class ${data.group}.`,
          `يوجد ${names.length} تلميذًا في ${data.group}.`,
        )
      : t(
          'Cette démo présente deux questions. Choisissez un exemple.',
          'This demo covers two questions. Pick an example.',
          'يحتوي هذا العرض على سؤالين. اختر مثالًا.',
        )
  function edit(question: string) {
    change({ question }, posed ? 97.94 : undefined)
  }
  return (
    <>
      <h1 className="wide-title" style={{ ...enter(s), opacity: rise(s) * (1 - split) }}>
        {roster
          ? t('Et la liste de classe ?', 'What about the class list?', 'وقائمة التلاميذ؟')
          : fees
            ? t('Et les autres factures ?', 'And the other invoices?', 'وباقي الفواتير؟')
            : t('Assistant', 'Assistant', 'المساعد')}
      </h1>
      {answer && (fees || roster) && (
        <div className="balance" style={enter(s, 3.6, 30)}>
          <h1 dir="ltr">{fees ? amount : names.length}</h1>
          <p>
            {fees
              ? t('restent à encaisser.', 'still outstanding.', 'لم تُدفع بعد.')
              : t(
                  `élèves en ${data.group}.`,
                  `students in ${data.group}.`,
                  `تلميذًا في ${data.group}.`,
                )}
            <Underline t={s - 3.97} />
          </p>
        </div>
      )}
      <div
        className={'conversation' + (answer ? ' answered' : posed ? ' waiting' : '')}
        style={{
          transform: `translate(-50%,-50%) scale(${0.96 + 0.04 * rise(s)})`,
          left: `${50 + (data.rtl ? -22 : 22) * split}%`,
          top: `${55 - 5 * split}%`,
          width: `${74 - 13 * ease(s, 2, 2.55) - 13 * split}%`,
        }}
      >
        <Panel className="assistant">
          <h3>
            <Icon name="MessageNotif" />
            {t('Assistant', 'Assistant', 'المساعد')}
            <small>
              {posed && !answer
                ? t('Réponse…', 'Replying…', 'قيد الردّ…')
                : t('Prêt', 'Ready', 'جاهز')}
            </small>
          </h3>
          {posed && (
            <div className="exchange">
              <div className="question" style={enter(time, taps.ask, 22)}>
                <b>{t('Vous', 'You', 'أنت')}</b>
                <bdi>{data.question}</bdi>
              </div>
              {!answer ? (
                <div className="thinking">
                  {t('Réflexion', 'Thinking', 'جارٍ التفكير')}
                  {[0, 1, 2].map((i) => (
                    <i
                      key={i}
                      style={{
                        transform: `translateY(${-0.16 * Math.sin(s * 12 - 1.35 * i)}em)`,
                        opacity: 0.65 + 0.35 * Math.sin(s * 12 - 1.35 * i),
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="answer" style={enter(s, 3.44, 14)}>
                  <b>{t('Assistant', 'Assistant', 'المساعد')}</b>
                  <p>{typed(reply, s, 3.45, 3.91)}</p>
                  {(fees || roster) && (
                    <div style={enter(s, 3.67)}>
                      {fees ? (
                        <ResultTable
                          title={t(
                            'Factures non payées · Décembre 2026',
                            'Unpaid invoices · December 2026',
                            'الفواتير غير المدفوعة · ديسمبر 2026',
                          )}
                          columns={[
                            t('Facture', 'Invoice', 'الفاتورة'),
                            t('Échéance', 'Due date', 'تاريخ الاستحقاق'),
                            t('Reste', 'Balance', 'المتبقي'),
                          ]}
                          rows={['F-0268', 'F-0271', 'F-0275'].map((number) => ({
                            id: number,
                            cells: [number, '10/12/2026', '320 TND'],
                          }))}
                        />
                      ) : (
                        <ResultTable
                          title={t(
                            `Élèves de ${data.group}`,
                            `Class ${data.group} students`,
                            `تلاميذ القسم ${data.group}`,
                          )}
                          columns={[
                            t('Prénom', 'First name', 'الاسم'),
                            t('Nom', 'Last name', 'اللقب'),
                            t('Classe', 'Class', 'القسم'),
                          ]}
                          rows={names.map((name) =>
                            name === pupil
                              ? {
                                  id: name,
                                  cells: [data.first.trim(), data.last.trim(), data.group],
                                  onOpen: () => go('family'),
                                }
                              : { id: name, cells: [...name.split(' '), data.group] },
                          )}
                        />
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!posed)
                submit(
                  taps.ask,
                  data.question === data.prompt ? {} : { question: data.question.trim() },
                  100.95,
                )
            }}
          >
            <label className={s > 0.43 && s < 1.98 && playing ? 'writing' : ''}>
              <input
                type="text"
                dir={posed || !data.question ? undefined : 'auto'}
                aria-invalid={!!errors.question}
                autoComplete="off"
                aria-label={placeholder}
                placeholder={placeholder}
                maxLength={85}
                value={posed ? '' : data.question}
                onFocus={() => {
                  if (posed) edit('')
                }}
                onChange={(e) => edit(e.target.value)}
              />
              <i dir="auto" aria-hidden="true">
                {data.question}
              </i>
              {errors.question && <small className="issue">{errors.question}</small>}
            </label>
            <button type="submit" disabled={posed} className="ask" aria-label={send}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m3 4 18 8-18 8 3-8-3-8zM6 12h15" />
              </svg>
            </button>
          </form>
        </Panel>
      </div>
      {(!playing || (answer && !roster && !fees)) && (
        <div className="suggestions">
          {(['fees', 'roster'] as const).map((example) => (
            <button
              key={example}
              onClick={() => {
                change({ example, question: undefined })
                go(96.41, true, 100.95)
              }}
            >
              {translate(data.choices[example])}
            </button>
          ))}
        </div>
      )}
      <small className="fiction">
        {t('Exemple avec données fictives', 'Example with fictional data', 'مثال ببيانات افتراضية')}
      </small>
    </>
  )
}
