export interface Printer {
  id: string
  name: string
  watts: number
  amortizationPerHour: number
}

export interface Filament {
  id: string
  name: string
  spoolPrice: number
  spoolWeightGrams: number
}

export interface AppSettings {
  kwhPrice: number
  printers: Printer[]
  filaments: Filament[]
}

export interface PieceInput {
  projectName: string
  printerId: string
  filamentId: string
  gramsUsed: number
  printHours: number
  printMinutes: number
  postProcessMinutes: number
  laborRatePerHour: number
  profitMarginPercent: number
}

export interface CostBreakdown {
  material: number
  electricity: number
  machine: number
  labor: number
  total: number
  salePrice: number
  profit: number
}

export interface QuotedPiece extends PieceInput {
  id: string
  savedName: string
  timestamp: number
  salePrice?: number
}
