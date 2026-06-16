import type { AppSettings, CostBreakdown, PieceInput, QuotedPiece } from '../types'

export function toDecimalHours(hours: number, minutes: number): number {
  return hours + minutes / 60
}

export function calculateCosts(
  input: PieceInput,
  settings: AppSettings
): CostBreakdown | null {
  const printer = settings.printers.find((p) => p.id === input.printerId)
  const filament = settings.filaments.find((f) => f.id === input.filamentId)

  if (!printer || !filament || input.gramsUsed <= 0) return null

  const printTimeHours = toDecimalHours(input.printHours, input.printMinutes)
  const postProcessHours = input.postProcessMinutes / 60

  const material =
    (input.gramsUsed / filament.spoolWeightGrams) * filament.spoolPrice

  const electricity =
    (printer.watts / 1000) * printTimeHours * settings.kwhPrice

  const machine = printer.amortizationPerHour * printTimeHours

  const labor = postProcessHours * input.laborRatePerHour

  const total = material + electricity + machine + labor
  const salePrice = total * (1 + input.profitMarginPercent / 100)
  const profit = salePrice - total

  return { material, electricity, machine, labor, total, salePrice, profit }
}

export function formatQuotedPieceDate(timestamp: number): string {
  const date = new Date(timestamp)
  return date.toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getQuotedPieceLabel(piece: QuotedPiece): string {
  return `${piece.savedName} - ${formatQuotedPieceDate(piece.timestamp)}`
}
