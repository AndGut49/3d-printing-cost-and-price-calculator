import type { AppSettings } from '../types'

export const DEFAULT_SETTINGS: AppSettings = {
  kwhPrice: 3.2,
  printers: [
    {
      id: '1',
      name: 'Creality Ender V3 KE',
      watts: 350,
      amortizationPerHour: 12,
    },
  ],
  filaments: [
    {
      id: '1',
      name: 'PLA Blanco',
      spoolPrice: 220,
      spoolWeightGrams: 1000,
    },
  ],
}
