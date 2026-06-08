import type { AppSettings } from '../types'

export const DEFAULT_SETTINGS: AppSettings = {
  kwhPrice: 0.18,
  printers: [
    {
      id: '1',
      name: 'Bambu Lab A1',
      watts: 120,
      amortizationPerHour: 0.5,
    },
  ],
  filaments: [
    {
      id: '1',
      name: 'PLA Blanco',
      spoolPrice: 18,
      spoolWeightGrams: 1000,
    },
  ],
}
