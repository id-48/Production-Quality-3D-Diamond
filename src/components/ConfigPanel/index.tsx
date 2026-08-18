import { COLOR_TYPE_OPTIONS, FANCY_COLOR_OPTIONS, INTENSITY_OPTIONS } from '../../data/colors'
import { ENVIRONMENT_OPTIONS } from '../../data/environments'
import { GRADE_LABELS } from '../../data/grades'
import { SHAPE_OPTIONS } from '../../data/shapes'
import { SIZE_MAX_MM, SIZE_MIN_MM, SIZE_STEP_MM, useDiamondStore } from '../../store/diamondStore'
import { DIAMOND_GRADES } from '../../types/diamond'
import { gradeToIndex, indexToGrade } from '../../utils/color'
import { SelectControl } from '../SelectControl'
import { SliderControl } from '../SliderControl'
import { ToggleControl } from '../ToggleControl'
import styles from './ConfigPanel.module.css'

function Icon({ path }: { path: string }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ConfigPanel() {
  const shape = useDiamondStore((state) => state.shape)
  const sizeMm = useDiamondStore((state) => state.sizeMm)
  const colorType = useDiamondStore((state) => state.colorType)
  const grade = useDiamondStore((state) => state.grade)
  const fancyColor = useDiamondStore((state) => state.fancyColor)
  const intensity = useDiamondStore((state) => state.intensity)
  const environment = useDiamondStore((state) => state.environment)
  const autoRotate = useDiamondStore((state) => state.autoRotate)
  const showGrid = useDiamondStore((state) => state.showGrid)
  const setShape = useDiamondStore((state) => state.setShape)
  const setSizeMm = useDiamondStore((state) => state.setSizeMm)
  const setColorType = useDiamondStore((state) => state.setColorType)
  const setGrade = useDiamondStore((state) => state.setGrade)
  const setFancyColor = useDiamondStore((state) => state.setFancyColor)
  const setIntensity = useDiamondStore((state) => state.setIntensity)
  const setEnvironment = useDiamondStore((state) => state.setEnvironment)
  const setAutoRotate = useDiamondStore((state) => state.setAutoRotate)
  const setShowGrid = useDiamondStore((state) => state.setShowGrid)

  return (
    <aside className={styles.panel} aria-label="Diamond configuration">
      <SelectControl label="Shape" value={shape} options={SHAPE_OPTIONS} onChange={setShape} />
      <SliderControl
        label="Diameter"
        icon={<Icon path="M4 12h16M7 9l-3 3 3 3M17 9l3 3-3 3" />}
        value={sizeMm}
        min={SIZE_MIN_MM}
        max={SIZE_MAX_MM}
        step={SIZE_STEP_MM}
        display={sizeMm.toFixed(1)}
        onChange={setSizeMm}
      />
      <SelectControl
        label="Color Type"
        icon={<Icon path="M12 3l7 4v5c0 4.5-2.8 8.2-7 9.5C7.8 20.2 5 16.5 5 12V7l7-4z" />}
        value={colorType}
        options={COLOR_TYPE_OPTIONS}
        onChange={setColorType}
      />
      {colorType === 'colorless' ? (
        <>
          <SliderControl
            label="Grade"
            icon={<Icon path="M12 3l7 4v5c0 4.5-2.8 8.2-7 9.5C7.8 20.2 5 16.5 5 12V7l7-4z" />}
            value={gradeToIndex(grade)}
            min={0}
            max={DIAMOND_GRADES.length - 1}
            step={1}
            display={grade}
            onChange={(value) => setGrade(indexToGrade(value))}
          />
          <div className={styles.gradeRow}>
            <span className={styles.gradeLabel}>{GRADE_LABELS[grade]}</span>
          </div>
        </>
      ) : (
        <>
          <SelectControl
            label="Fancy Color"
            value={fancyColor}
            options={FANCY_COLOR_OPTIONS}
            onChange={setFancyColor}
          />
          <SelectControl
            label="Intensity Grade"
            value={intensity}
            options={INTENSITY_OPTIONS}
            onChange={setIntensity}
          />
        </>
      )}
      <SelectControl
        label="Environment"
        icon={<Icon path="M4 18h16M6 18l3-7 3 4 2-3 4 6M8 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />}
        value={environment}
        options={ENVIRONMENT_OPTIONS}
        onChange={setEnvironment}
      />
      <ToggleControl
        label="Auto Rotate"
        icon={<Icon path="M4 12a8 8 0 0 1 13.5-5.8M20 12a8 8 0 0 1-13.5 5.8M18 4v4h-4M6 20v-4h4" />}
        checked={autoRotate}
        onChange={setAutoRotate}
      />
      <ToggleControl
        label="Show Grid"
        icon={<Icon path="M4 4h16v16H4zM4 12h16M12 4v16" />}
        checked={showGrid}
        onChange={setShowGrid}
      />
    </aside>
  )
}
