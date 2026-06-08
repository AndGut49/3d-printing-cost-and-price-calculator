import { useMemo, useState } from 'react'
import type { AppSettings, PieceInput } from '../../types'
import { calculateCosts } from '../../utils/calculations'
import { Card } from '../ui/Card'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { CostBreakdown } from './CostBreakdown'
import { CostPieChart } from './CostPieChart'

interface Props {
  settings: AppSettings
}

export function CalculatorPanel({ settings }: Props) {
  const [input, setInput] = useState<PieceInput>({
    projectName: '',
    printerId: settings.printers[0]?.id ?? '',
    filamentId: settings.filaments[0]?.id ?? '',
    gramsUsed: 25,
    printHours: 2,
    printMinutes: 30,
    postProcessMinutes: 15,
    laborRatePerHour: 12,
    profitMarginPercent: 30,
  })

  const breakdown = useMemo(
    () => calculateCosts(input, settings),
    [input, settings]
  )

  const patch = (partial: Partial<PieceInput>) =>
    setInput((prev) => ({ ...prev, ...partial }))

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card title="Datos de la pieza">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Nombre del proyecto"
            className="sm:col-span-2"
            value={input.projectName}
            onChange={(e) => patch({ projectName: e.target.value })}
            placeholder="Ej: Soporte de móvil"
          />
          <Select
            label="Impresora"
            value={input.printerId}
            onChange={(e) => patch({ printerId: e.target.value })}
            options={settings.printers.map((p) => ({
              value: p.id,
              label: p.name,
            }))}
          />
          <Select
            label="Filamento"
            value={input.filamentId}
            onChange={(e) => patch({ filamentId: e.target.value })}
            options={settings.filaments.map((f) => ({
              value: f.id,
              label: f.name,
            }))}
          />
          <Input
            label="Gramos utilizados"
            type="number"
            min={0}
            step={0.1}
            value={input.gramsUsed}
            onChange={(e) => patch({ gramsUsed: Number(e.target.value) })}
            hint="Valor del slicer"
          />
          <Input
            label="Horas de impresión"
            type="number"
            min={0}
            value={input.printHours}
            onChange={(e) => patch({ printHours: Number(e.target.value) })}
          />
          <Input
            label="Minutos de impresión"
            type="number"
            min={0}
            max={59}
            value={input.printMinutes}
            onChange={(e) => patch({ printMinutes: Number(e.target.value) })}
          />
          <Input
            label="Post-procesado (min)"
            type="number"
            min={0}
            value={input.postProcessMinutes}
            onChange={(e) =>
              patch({ postProcessMinutes: Number(e.target.value) })
            }
          />
          <Input
            label="Mano de obra (€/h)"
            type="number"
            min={0}
            step={0.5}
            value={input.laborRatePerHour}
            onChange={(e) =>
              patch({ laborRatePerHour: Number(e.target.value) })
            }
          />
          <Input
            label="Margen de beneficio (%)"
            type="number"
            min={0}
            value={input.profitMarginPercent}
            onChange={(e) =>
              patch({ profitMarginPercent: Number(e.target.value) })
            }
            className="sm:col-span-2"
          />
        </div>
      </Card>

      <div className="space-y-6">
        {breakdown ? (
          <>
            <CostBreakdown breakdown={breakdown} />
            <CostPieChart breakdown={breakdown} />
          </>
        ) : (
          <Card title="Resultados">
            <p className="text-sm text-slate-500">
              Selecciona impresora, filamento y gramos para calcular.
            </p>
          </Card>
        )}
      </div>
    </div>
  )
}
