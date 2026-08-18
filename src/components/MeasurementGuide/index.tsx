import { useDiamondStore } from '../../store/diamondStore'
import styles from './MeasurementGuide.module.css'

export function MeasurementGuide() {
  const sizeMm = useDiamondStore((state) => state.sizeMm)
  const width = `${Math.min(78, Math.max(28, (sizeMm / 20) * 70))}%`

  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.bar} style={{ width }}>
        <span className={styles.line} />
        <span className={styles.value}>{sizeMm.toFixed(1)}mm</span>
        <span className={styles.line} />
      </div>
    </div>
  )
}
