import { useMemo, useState } from 'react'
import type { AppSettings, PieceInput } from '../../types'
import { calculateCosts, getQuotedPieceLabel } from '../../utils/calculations'
import { usePieceInput } from '../../hooks/usePieceInput'
import { useSavedPieces } from '../../hooks/useSavedPieces'
import { Card } from '../ui/Card'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Button } from '../ui/Button'
import { CostBreakdown } from './CostBreakdown'
import { CostPieChart } from './CostPieChart'

interface Props {
  settings: AppSettings
}

export function CalculatorPanel({ settings }: Props) {
  const [input, setInput] = usePieceInput(settings)
  const { pieces, savePiece, loadPiece, deletePiece } = useSavedPieces()
  const [selectedPieceId, setSelectedPieceId] = useState<string>('')

  const breakdown = useMemo(
    () => calculateCosts(input, settings),
    [input, settings]
  )

  const patch = (partial: Partial<PieceInput>) =>
    setInput((prev) => ({ ...prev, ...partial }))

  const handleSave = () => {
    if (!breakdown) return
    const saveName = prompt('Nombre de la cotización:', input.projectName)
    if (saveName !== null) {
      savePiece(input, breakdown.salePrice, saveName || undefined)
      alert('Pieza guardada correctamente')
    }
  }

  const handleLoad = () => {
    if (!selectedPieceId) return
    const piece = loadPiece(selectedPieceId)
    if (piece) {
      const { id, savedName, timestamp, salePrice, ...pieceData } = piece
      setInput(pieceData)
      setSelectedPieceId('')
    }
  }

  const handleDelete = () => {
    if (!selectedPieceId) return
    if (confirm('¿Eliminar esta pieza cotizada?')) {
      deletePiece(selectedPieceId)
      setSelectedPieceId('')
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card title="Datos de la pieza">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Nombre del modelo"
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
            label="Mano de obra (MXN/h)"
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

        <div className="border-t border-slate-200 pt-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-900">Piezas cotizadas</h3>
          <div className="space-y-2">
            {pieces.length > 0 ? (
              <>
                <Select
                  label="Cargar pieza guardada"
                  value={selectedPieceId}
                  onChange={(e) => setSelectedPieceId(e.target.value)}
                  options={pieces.map((p) => ({
                    value: p.id,
                    label: getQuotedPieceLabel(p),
                  }))}
                />
                <div className="flex gap-2">
                  <Button
                    onClick={handleLoad}
                    disabled={!selectedPieceId}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    Cargar
                  </Button>
                  <Button
                    onClick={handleDelete}
                    disabled={!selectedPieceId}
                    className="flex-1 bg-red-600 hover:bg-red-700"
                  >
                    Eliminar
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-xs text-slate-500">No hay piezas guardadas</p>
            )}
            <Button
              onClick={handleSave}
              disabled={!breakdown}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              Guardar pieza actual
            </Button>
          </div>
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
