import { DEFAULT_SETTINGS } from '../constants/defaults'
import type { AppSettings } from '../types'
import { useLocalStorage } from './useLocalStorage'

const STORAGE_KEY = 'calculadora-3d-settings-mxn'

export function useAppSettings() {
  return useLocalStorage<AppSettings>(STORAGE_KEY, DEFAULT_SETTINGS)
}
