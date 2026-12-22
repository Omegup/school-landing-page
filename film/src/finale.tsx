import { useRef } from 'react'
import { Alerts } from './mobile'
import { embedded } from './player'
import { Glints, Rays, Stamp, Underline, colors, enter } from './motion'
import { Dashboard, StoryPhone } from './overview'
import { duration, ease, rise, type Props } from './tour'
import { Brand, Icon, Phone, useLabel } from './ui'

export function Office(props: Props) {
  const s = props.time - 102,
    t = useLabel()
  const zoom = 1 - ease(s, 0.04, 1.38)
  return (
    <>
      <h1 className="wide-title" style={enter(s, 0.98)}>
        {t(
          'La direction voit l’essentiel.',
          'The essentials at a glance.',
          'أهمّ المعلومات أمام الإدارة.',
        )}
      </h1>
      <div className="desk" style={{ transform: `translate(-50%,-50%) scale(${1 + zoom * 1.26})` }}>
        <Dashboard {...props} />
      </div>
    </>
  )
}

export function Community(props: Props) {
  const t = useLabel(),
    s = props.time - 105
  return (
    <>
      <Stamp role="brand" />
      <div className="motto">
        <h1 style={enter(s)}>
          {t('Une action à l’école.', 'One action at school.', 'إجراء واحد في المدرسة.')}
          <span style={enter(s, 0.49)}>
            {t('Toute la communauté informée.', 'Everyone in the loop.', 'والجميع على علم.')}
          </span>
        </h1>
        <p style={enter(s, 0.97)}>
          {t(
            'Administration   ·   Enseignants   ·   Parents   ·   Élèves',
            'Administration   ·   Teachers   ·   Parents   ·   Students',
            'الإدارة   ·   المعلّمون   ·   الأولياء   ·   التلاميذ',
          )}
        </p>
        <Glints t={s} />
      </div>
      <div
        className="desk"
        style={{
          transform: `translate(-50%,${84 * (1 - rise(s, 0, 1.47))}%) scale(${0.929 + 0.071 * ease(s, 0.26, 5.4)})`,
        }}
      >
        <Dashboard {...props} />
        <Rays t={s - 1.65} color={colors.orange} />
      </div>
      <div
        className="handset inbox"
        style={{
          transform: `translateY(${86 * (1 - rise(s, 0.68, 1.6))}%) rotate(${-6 + 1.6 * rise(s, 1.4, 3.8)}deg)`,
        }}
      >
        <Phone clock="08:45">
          <Alerts {...props} />
        </Phone>
      </div>
      <div
        className="handset moments"
        style={{
          transform: `translateY(${93 * (1 - rise(s, 1.02, 1.43))}%) rotate(${8.3 - 2.6 * rise(s, 1.4, 3.8)}deg)`,
        }}
      >
        <StoryPhone {...props} />
      </div>
      <div className="iris" style={{ transform: `scale(${ease(s, 5.48, 6)})` }} />
    </>
  )
}

export function Closing({ time, go }: Props) {
  const s = time - 111,
    t = useLabel()
  const dialog = useRef<HTMLDialogElement>(null)
  const title = t('Demander une démo', 'Request a demo', 'اطلب عرضًا')
  const reload = t(
    'Retour à l’accueil avec lecture automatique',
    'Return home with autoplay',
    'العودة إلى البداية مع التشغيل التلقائي',
  )
  return (
    <div className="closing">
      <h1 style={{ transform: `scale(${0.82 + 0.18 * rise(s, 0, 1.23)})`, opacity: rise(s) }}>
        <Brand />
      </h1>
      <p style={enter(s, 0.52, 45)}>
        {t(
          'Une seule application pour toute la vie scolaire.',
          'One app for the whole school.',
          'تطبيق واحد لكلّ الحياة المدرسية.',
        )}
      </p>
      <div className="closing-actions" style={enter(s, 1.39, 40)}>
        <button
          className="request"
          onClick={() => {
            if (embedded) parent.postMessage('tour:demo', location.origin)
            else dialog.current?.showModal()
          }}
        >
          {title}
          {embedded ? (
            <Icon name="ArrowRight4" />
          ) : (
            <>
              {' '}
              {t('sur', 'on', 'على')}{' '}
              <strong>
                forfellow.net
                <Underline t={s - 1.91} />
              </strong>
            </>
          )}
        </button>
        <Rays t={s - 1.85} />
        {time >= duration && (
          <button
            className="reload"
            aria-label={reload}
            title={reload}
            onClick={() => {
              if (embedded) parent.postMessage('tour:reload', location.origin)
              else go(0, true)
            }}
          >
            <Icon name="Refresh" />
          </button>
        )}
      </div>
      <dialog
        className="contact"
        aria-label={title}
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <section>
          <Brand />
          <button
            className="close"
            aria-label={t('Fermer', 'Close', 'إغلاق')}
            onClick={() => dialog.current?.close()}
          >
            <Icon name="Close" />
          </button>
          <h2>{title}</h2>
          <a href="mailto:contact@omegup.tn">contact@omegup.tn</a>
          <a dir="ltr" href="tel:+21628827941">
            +216 28 827 941
          </a>
          <a href="https://forfellow.net/" target="_blank" rel="noopener noreferrer">
            forfellow.net
          </a>
        </section>
      </dialog>
    </div>
  )
}
