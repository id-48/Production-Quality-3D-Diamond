import type { EnvironmentPreset, SelectOption } from '../types/diamond'

export interface EnvironmentAsset {
  id: EnvironmentPreset
  label: string
  file: string
}

export const ENVIRONMENT_ASSETS: EnvironmentAsset[] = [
  { id: 'ferndale-studio-01', label: 'Ferndale Studio 01', file: 'ferndale-studio-01.hdr' },
  { id: 'white-studio-01', label: 'White Studio 01', file: 'white-studio-01.hdr' },
  { id: 'white-studio-02', label: 'White Studio 02', file: 'white-studio-02.hdr' },
  { id: 'white-studio-05', label: 'White Studio 05', file: 'white-studio-05.hdr' },
  { id: 'white-studio-06', label: 'White Studio 06', file: 'white-studio-06.hdr' },
  { id: 'white-home-studio', label: 'White Home Studio', file: 'white-home-studio.hdr' },
]

export const ENVIRONMENT_OPTIONS: SelectOption<EnvironmentPreset>[] = ENVIRONMENT_ASSETS.map(
  (item) => ({ value: item.id, label: item.label }),
)

export const ENVIRONMENT_FALLBACK: EnvironmentPreset = 'white-studio-01'

export function getEnvironmentAsset(id: EnvironmentPreset): EnvironmentAsset {
  return ENVIRONMENT_ASSETS.find((item) => item.id === id) ?? ENVIRONMENT_ASSETS[1]
}
