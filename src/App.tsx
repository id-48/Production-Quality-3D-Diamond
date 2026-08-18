import { useCallback, useState } from 'react'
import { ConfigPanel } from './components/ConfigPanel'
import { DiamondScene } from './three/DiamondScene'
import styles from './App.module.css'

export default function App() {
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])

  return (
    <div className={styles.app}>
      <main className={styles.stage}>
        <DiamondScene onReady={onReady} />
        {!ready ? <div className={styles.loading}>Loading diamond…</div> : null}
      </main>
      <ConfigPanel />
    </div>
  )
}
