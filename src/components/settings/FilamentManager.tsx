import { Plus, Trash2 } from 'lucide-react'
import type { Filament } from '../../types'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Input } from '../ui/Input'

interface Props {
  filaments: Filament[]
  onChange: (filaments: Filament[]) => void
}

export function FilamentManager({ filaments, onChange }: Props) {
  const add = () => {
    onChange([
      ...filaments,
      {
        id: crypto.randomUUID(),
        name: 'Nuevo filamento',
        spoolPrice: 450,
        spoolWeightGrams: 1000,
      },
    ])
  }

  const update = (id: string, patch: Partial<Filament>) => {
    onChange(filaments.map((f) => (f.id === id ? { ...f, ...patch } : f)))
  }

  const remove = (id: string) => {
    onChange(filaments.filter((f) => f.id !== id))
  }

  return (
    <Card title="Filamentos">
      <div className="space-y-4">
        {filaments.map((filament) => (
          <div
            key={filament.id}
            className="grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 md:grid-cols-4"
          >
            <Input
              label="Nombre / Tipo"
              value={filament.name}
              onChange={(e) => update(filament.id, { name: e.target.value })}
            />
            <Input
              label="Precio bobina (MXN)"
              type="number"
              min={0}
              step={0.01}
              value={filament.spoolPrice}
              onChange={(e) =>
                update(filament.id, { spoolPrice: Number(e.target.value) })
              }
            />
            <Input
              label="Peso bobina (g)"
              type="number"
              min={1}
              value={filament.spoolWeightGrams}
              onChange={(e) =>
                update(filament.id, {
                  spoolWeightGrams: Number(e.target.value),
                })
              }
            />
            <div className="flex items-end">
              <Button
                variant="danger"
                onClick={() => remove(filament.id)}
                disabled={filaments.length === 1}
              >
                <Trash2 size={16} />
                Eliminar
              </Button>
            </div>
          </div>
        ))}
        <Button variant="secondary" onClick={add}>
          <Plus size={16} />
          Añadir filamento
        </Button>
      </div>
    </Card>
  )
}
