import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import styles from './SelectControl.module.css'

interface SelectControlProps<T extends string> {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  icon?: ReactNode
}

export function SelectControl<T extends string>({
  label,
  value,
  options,
  onChange,
  icon,
}: SelectControlProps<T>) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(Math.max(0, options.findIndex((item) => item.value === value)))
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const labelId = useId()
  const listId = useId()
  const selected = options.find((item) => item.value === value) ?? options[0]

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    setActive(Math.max(0, options.findIndex((item) => item.value === value)))
  }, [options, value])

  useEffect(() => {
    if (!open) return
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [active, open])

  const commit = (index: number) => {
    const option = options[index]
    if (!option) return
    onChange(option.value)
    setOpen(false)
  }

  return (
    <div className={styles.row} ref={rootRef}>
      <span className={styles.label} id={labelId}>
        {icon}
        {label}
      </span>
      <div className={styles.widget}>
        <button
          type="button"
          className={styles.trigger}
          aria-labelledby={labelId}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((valueOpen) => !valueOpen)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              setOpen(true)
            }
          }}
        >
          {selected.label}
        </button>
        {open ? (
          <ul
            ref={listRef}
            id={listId}
            className={styles.menu}
            role="listbox"
            aria-labelledby={labelId}
            tabIndex={-1}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                setActive((index) => Math.min(options.length - 1, index + 1))
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                setActive((index) => Math.max(0, index - 1))
              } else if (event.key === 'Enter') {
                event.preventDefault()
                commit(active)
              } else if (event.key === 'Home') {
                event.preventDefault()
                setActive(0)
              } else if (event.key === 'End') {
                event.preventDefault()
                setActive(options.length - 1)
              }
            }}
          >
            {options.map((option, index) => (
              <li
                key={option.value}
                data-index={index}
                role="option"
                aria-selected={option.value === value}
                className={`${styles.option} ${option.value === value ? styles.selected : ''} ${index === active ? styles.active : ''}`}
                onMouseEnter={() => setActive(index)}
                onMouseDown={(event) => {
                  event.preventDefault()
                  commit(index)
                }}
              >
                {option.label}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  )
}
