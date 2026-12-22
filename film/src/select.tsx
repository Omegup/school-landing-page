import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Icon } from './ui'

export type Choice<V extends string | number> = { value: V; label: ReactNode }

type Props<V extends string | number> = {
  value: V | undefined
  choices: readonly Choice<V>[]
  onChange: (value: V) => void
  label: string
  // What the closed control shows; defaults to the selected choice.
  shown?: ReactNode
  preview?: V
  up?: boolean
  required?: boolean
  invalid?: boolean
  describedBy?: string
}

// A listbox that looks and behaves like the app's dropdown menu, not the browser's native picker.
export function Select<V extends string | number>({
  value,
  choices,
  onChange,
  label,
  shown,
  preview,
  up,
  required,
  invalid,
  describedBy,
}: Props<V>) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const [manualOpen, setOpen] = useState(false)
  const open = manualOpen || preview !== undefined
  const selected = choices.findIndex((choice) => choice.value === value)
  const [highlight, setActive] = useState(Math.max(selected, 0))
  const active =
    preview === undefined ? highlight : choices.findIndex((choice) => choice.value === preview)

  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  const show = () => {
    setActive(Math.max(selected, 0))
    setOpen(true)
  }
  const pick = (index: number) => {
    onChange(choices[index].value)
    setOpen(false)
  }
  const move = (to: number) => setActive((to + choices.length) % choices.length)
  const key = (event: KeyboardEvent) => {
    if (event.key === 'Tab') return setOpen(false)
    const next: Partial<Record<string, () => void>> = {
      ArrowDown: () => (open ? move(active + 1) : show()),
      ArrowUp: () => (open ? move(active - 1) : show()),
      Home: () => open && setActive(0),
      End: () => open && setActive(choices.length - 1),
      Enter: () => (open ? pick(active) : show()),
      ' ': () => (open ? pick(active) : show()),
      Escape: () => open && setOpen(false),
    }
    const run = next[event.key]
    if (!run) return
    event.preventDefault()
    event.stopPropagation()
    run()
  }

  return (
    <div
      className="pick"
      ref={root}
      data-up={up ? '' : undefined}
      // A pointer press pauses playback. Keep the list mounted until the click lands.
      onPointerDown={() => {
        if (preview !== undefined) setOpen(true)
      }}
    >
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        aria-required={required}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={key}
      >
        <span>{shown ?? choices[selected]?.label}</span>
        <Icon name="ArrowDown" />
      </button>
      {open && (
        <ul id={id} role="listbox" aria-label={label}>
          {choices.map((choice, index) => (
            <li
              key={choice.value}
              id={`${id}-${index}`}
              role="option"
              aria-selected={index === selected}
              data-active={index === active ? '' : undefined}
              onPointerEnter={() => setActive(index)}
              onPointerDown={(event) => event.preventDefault()}
              onClick={(event) => {
                // Don't let the wrapping label click the trigger again.
                event.preventDefault()
                pick(index)
              }}
            >
              {choice.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
