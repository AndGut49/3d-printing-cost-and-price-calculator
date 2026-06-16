# 3D Printing Calculator - Agent Instructions

## Project Overview
This is a React + TypeScript + Vite web calculator for estimating 3D printing costs and sale prices. It calculates component costs (material, electricity, machine depreciation, labor) and applies profit margins to generate quotes.

**Key Technologies:**
- React 19 with TypeScript
- Vite for fast dev/build
- TailwindCSS 4 for styling
- Recharts for visualizations
- Lucide React for icons

## Architecture

### Main Sections
1. **Calculator Tab** - Input piece details (weight, print time, etc.) and get cost breakdown
2. **Settings Tab** - Manage printers and filaments (name, wattage, cost, specs)
3. **Charts/Breakdown** - Visualize cost distribution via pie chart and detailed breakdown

### Component Structure
```
src/components/
├── calculator/      # Cost calculation UI
├── layout/          # Header & tab navigation
├── settings/        # Printer & filament management
└── ui/              # Reusable buttons, inputs, cards, selects
```

## Key Patterns & Conventions

### State Management
- **Custom Hooks:** 
  - `useAppSettings()` — persists printer/filament definitions & kwhPrice (key: `calculadora-3d-settings-mxn`)
  - `usePieceInput()` — persists calculator form values across navigation (key: `calculadora-3d-piece-input`)
  - `useLocalStorage()` — generic hook for both (handles JSON serialization)
- **Validation:** `usePieceInput()` auto-validates that selected printer/filament IDs still exist in settings
- **Props Pattern:** Settings passed down to calculator and settings panels

### Core Logic
- **Calculations:** All cost math in [src/utils/calculations.ts](src/utils/calculations.ts) — pure functions, no side effects
- **Formulas:**
  - Material: `(gramsUsed / spoolWeightGrams) * spoolPrice`
  - Electricity: `(watts / 1000) * printTimeHours * kwhPrice`
  - Machine: `amortizationPerHour * printTimeHours`
  - Labor: `postProcessMinutes / 60 * laborRatePerHour`
  - Sale Price: `total * (1 + profitMarginPercent / 100)`

### Types
All domain types in [src/types/index.ts](src/types/index.ts):
- `Printer`, `Filament`, `AppSettings`, `PieceInput`, `CostBreakdown`

### Utilities
- [src/utils/format.ts](src/utils/format.ts) — Number/currency formatting
- [src/constants/defaults.ts](src/constants/defaults.ts) — Default printers, filaments, settings

## Development

### Commands
```bash
npm run dev          # Start dev server (port 5173)
npm run build        # TypeScript check + Vite build
npm run lint         # ESLint check
npm run preview      # Preview production build
```

### Adding Features
1. **New cost factor?** Add to `PieceInput` type, calculation logic in `calculateCosts()`, and input form in `CalculatorPanel`
2. **New setting?** Extend `AppSettings` type, update defaults, and add UI in `SettingsPanel`
3. **UI Component?** Add to `src/components/ui/` with consistent styling (TailwindCSS classes)

## Common Pitfalls
- **Calculation errors:** Remember grams/weight conversions and hour decimal conversions (`toDecimalHours`)
- **Storage sync:** Settings changes must trigger `setSettings()` to persist to localStorage
- **Type safety:** All cost-related data flows through `CostBreakdown` interface — keep it accurate

## Quick Navigation
| Task | File |
|------|------|
| Persist calculator form values | [src/hooks/usePieceInput.ts](src/hooks/usePieceInput.ts) |
| Add a calculation type | [src/utils/calculations.ts](src/utils/calculations.ts) |
| Update cost factors | [src/types/index.ts](src/types/index.ts), `PieceInput` interface |
| Change default settings | [src/constants/defaults.ts](src/constants/defaults.ts) |
| Add UI components | [src/components/ui/](src/components/ui/) |
| Modify calculator input form | [src/components/calculator/CalculatorPanel.tsx](src/components/calculator/CalculatorPanel.tsx) |
| Adjust printer/filament management | [src/components/settings/](src/components/settings/) |
