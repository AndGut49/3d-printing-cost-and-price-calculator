import type { AppSettings, PieceInput } from '../types'
import { useLocalStorage } from './useLocalStorage'

const STORAGE_KEY = 'calculadora-3d-piece-input'

function getDefaultPieceInput(settings: AppSettings): PieceInput {
  return {
    projectName: '',
    printerId: settings.printers[0]?.id ?? '',
    filamentId: settings.filaments[0]?.id ?? '',
    gramsUsed: 25,
    printHours: 2,
    printMinutes: 30,
    postProcessMinutes: 15,
    laborRatePerHour: 150,
    profitMarginPercent: 30,
  }
}

export function usePieceInput(settings: AppSettings) {
  const [input, setInput] = useLocalStorage<PieceInput>(
    STORAGE_KEY,
    getDefaultPieceInput(settings)
  )

  // Validar que los IDs de printer y filament existan en settings actual
  // Si no, resetear a los valores por defecto de settings
  const validatedInput: PieceInput = {
    ...input,
    printerId: settings.printers.some((p) => p.id === input.printerId)
      ? input.printerId
      : settings.printers[0]?.id ?? '',
    filamentId: settings.filaments.some((f) => f.id === input.filamentId)
      ? input.filamentId
      : settings.filaments[0]?.id ?? '',
  }

  return [validatedInput, setInput] as const
}
