import { useEffect, useRef, useState } from 'react'
import { useDiamondStore } from '../../store/diamondStore'
import { DiamondRenderer } from '../DiamondRenderer'
import { detectQuality, isWebGLAvailable, RENDER_CONFIG } from '../../utils/performance'
import styles from './DiamondScene.module.css'

interface DiamondSceneProps {
  onReady: () => void
}

export function DiamondScene({ onReady }: DiamondSceneProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [webgl, setWebgl] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    if (!isWebGLAvailable()) {
      setWebgl(false)
      return
    }

    const quality = RENDER_CONFIG[detectQuality()]
    let renderer: DiamondRenderer
    try {
      renderer = new DiamondRenderer(canvas, wrap, quality, onReady)
    } catch {
      setWebgl(false)
      return
    }
    const initial = useDiamondStore.getState()
    let previous = initial
    void renderer.applyConfig(initial)

    const unsubscribe = useDiamondStore.subscribe((state) => {
      void renderer.applyConfig(state, previous)
      previous = state
    })

    return () => {
      unsubscribe()
      renderer.dispose()
    }
  }, [onReady])

  if (!webgl) {
    return (
      <div className={styles.fallback} role="alert">
        Your browser does not support WebGL required for the 3D diamond viewer.
      </div>
    )
  }

  return (
    <div ref={wrapRef} className={styles.viewer}>
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  )
}
