import { Plus, Trash2 } from 'lucide-react'
import type { Printer } from '../../types'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Input } from '../ui/Input'

interface Props {
  printers: Printer[]
  onChange: (printers: Printer[]) => void
}

export function PrinterManager({ printers, onChange }: Props) {
  const add = () => {
    onChange([
      ...printers,
      {
        id: crypto.randomUUID(),
        name: 'Nueva impresora',
        watts: 120,
        amortizationPerHour: 12,
      },
    ])
  }

  const update = (id: string, patch: Partial<Printer>) => {
    onChange(printers.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }

  const remove = (id: string) => {
    onChange(printers.filter((p) => p.id !== id))
  }

  return (
    <Card title="Impresoras">
      <div className="space-y-4">
        {printers.map((printer) => (
          <div
            key={printer.id}
            className="grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 md:grid-cols-4"
          >
            <Input
              label="Nombre"
              value={printer.name}
              onChange={(e) => update(printer.id, { name: e.target.value })}
            />
            <Input
              label="Consumo (W)"
              type="number"
              min={0}
              value={printer.watts}
              onChange={(e) =>
                update(printer.id, { watts: Number(e.target.value) })
              }
            />
            <Input
              label="Amortización (MXN/h)"
              type="number"
              min={0}
              step={0.01}
              value={printer.amortizationPerHour}
              onChange={(e) =>
                update(printer.id, {
                  amortizationPerHour: Number(e.target.value),
                })
              }
            />
            <div className="flex items-end">
              <Button
                variant="danger"
                onClick={() => remove(printer.id)}
                disabled={printers.length === 1}
              >
                <Trash2 size={16} />
                Eliminar
              </Button>
            </div>
          </div>
        ))}
        <Button variant="secondary" onClick={add}>
          <Plus size={16} />
          Añadir impresora
        </Button>
      </div>
    </Card>
  )
}
