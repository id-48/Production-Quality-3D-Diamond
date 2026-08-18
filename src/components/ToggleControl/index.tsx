import { useId, type ReactNode } from 'react'
import styles from './ToggleControl.module.css'

interface ToggleControlProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  icon?: ReactNode
}

export function ToggleControl({ label, checked, onChange, icon }: ToggleControlProps) {
  const labelId = useId()

  return (
    <label className={styles.row}>
      <span className={styles.label} id={labelId}>
        {icon}
        {label}
      </span>
      <span className={styles.widget}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={checked}
          aria-labelledby={labelId}
          onChange={(event) => onChange(event.target.checked)}
        />
      </span>
    </label>
  )
}
