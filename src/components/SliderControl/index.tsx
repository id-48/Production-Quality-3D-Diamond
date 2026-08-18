import { useId, type ReactNode } from 'react'
import styles from './SliderControl.module.css'

interface SliderControlProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  display: string
  onChange: (value: number) => void
  icon?: ReactNode
}

export function SliderControl({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
  icon,
}: SliderControlProps) {
  const labelId = useId()
  const progress = ((value - min) / Math.max(max - min, 0.0001)) * 100

  return (
    <div className={styles.row}>
      <span className={styles.label} id={labelId}>
        {icon}
        {label}
      </span>
      <div className={styles.widget}>
        <input
          className={styles.slider}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-labelledby={labelId}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          onChange={(event) => onChange(Number(event.target.value))}
          style={{ ['--progress' as string]: `${progress}%` }}
        />
        <span className={styles.value}>{display}</span>
      </div>
    </div>
  )
}
