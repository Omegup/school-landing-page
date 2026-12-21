import { useRef, useState, type ReactNode } from 'react'
import { portrait } from './portraits'
import { l, useTranslate } from './tour'

export function useLabel() {
  const translate = useTranslate()
  return (fr: string, en: string, ar: string) => translate(l(fr, en, ar))
}

export function Icon({ name }: { name: string }) {
  return (
    <svg className="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <use href={`#ff-${name}`} />
    </svg>
  )
}
export function Face({ name }: { name: string }) {
  return <img className="face" alt="" src={portrait(name)} />
}
declare const INLINE_ART: { logo: string; workshop: string }
export const art = INLINE_ART

export function Brand() {
  return (
    <span className="brand" dir="ltr">
      <img src={art.logo} width="40" height="40" alt="" />
      Forfellow
    </span>
  )
}

export function DocumentPreview({
  name,
  alt,
  children,
}: {
  name: string
  alt: string
  children: ReactNode
}) {
  const t = useLabel()
  const dialog = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState(false)
  const title = t('Agrandir', 'Enlarge', 'تكبير')
  const scale = zoom ? t('Réduire', 'Zoom out', 'تصغير') : title
  const canZoom = (e: React.MouseEvent) =>
    e.target instanceof Element && !e.target.closest('button') && window.getSelection()?.isCollapsed
  return (
    <>
      <div
        className={`preview ${name}`}
        role="group"
        aria-label={alt}
        onClick={(e) => {
          if (canZoom(e)) dialog.current?.showModal()
        }}
      >
        <div className="document-surface">{children}</div>
        <button
          className="magnify"
          title={title}
          aria-label={title + ' · ' + alt}
          onClick={() => dialog.current?.showModal()}
        >
          <Icon name="SearchStatus" />
        </button>
      </div>
      <dialog
        className="lightbox"
        ref={dialog}
        onClose={() => setZoom(false)}
        aria-label={alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div className="lightbox-top">
          <strong>{alt}</strong>
          <button aria-pressed={zoom} onClick={() => setZoom(!zoom)} aria-label={scale}>
            <Icon name="SearchStatus" />
          </button>
          <button
            aria-label={t('Fermer', 'Close', 'إغلاق')}
            onClick={() => dialog.current?.close()}
          >
            <Icon name="Close" />
          </button>
        </div>
        <div className={'zoom-area' + (zoom ? ' zoomed' : '')}>
          <div
            className={`document-surface ${name}`}
            onClick={(e) => {
              if (canZoom(e)) setZoom(!zoom)
            }}
          >
            {children}
          </div>
        </div>
      </dialog>
    </>
  )
}

export function Panel({
  children,
  className = '',
  title,
  icon,
}: {
  children: ReactNode
  className?: string
  title?: string
  icon?: string
}) {
  return (
    <section className={'panel ' + className}>
      {title && (
        <h3>
          {icon && <Icon name={icon} />}
          {title}
        </h3>
      )}
      {children}
    </section>
  )
}

export function Phone({
  children,
  clock = '08:45',
  className = '',
}: {
  children: ReactNode
  clock?: string
  className?: string
}) {
  return (
    <div className={'phone ' + className}>
      <div className="glass">
        <div dir="ltr" className="status">
          <b>{clock}</b>
          <span className="camera" />
          <svg viewBox="0 0 50 12" aria-hidden="true" fill="currentColor">
            <path d="M0 11V8h2v3zm3.5 0V6h2v5zM7 11V4h2v7zm3.5 0V1h2v10zM16 4Q23-2 30 4L28 6Q23 2 18 6ZM19 7Q23 3 27 7l-2 2q-2-2-4 0zm2.8 2.6q1.3-1.2 2.6 0L23 11Z" />
            <rect
              x="33"
              y="2"
              height="8"
              width="15"
              rx="2"
              fill="none"
              stroke="currentColor"
              opacity=".54"
            />
            <rect x="34.5" y="3.5" width="11" height="5" rx="1" />
            <rect x="49" y="4" width="1" height="3.5" />
          </svg>
        </div>
        {children}
        <span className="homebar" />
      </div>
    </div>
  )
}
