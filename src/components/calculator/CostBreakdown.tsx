import { Coins, Cpu, Plug, User, Wrench } from 'lucide-react'
import type { CostBreakdown as CostBreakdownType } from '../../types'
import { formatCurrency } from '../../utils/format'
import { Card } from '../ui/Card'

const rows = [
  { key: 'material', label: 'Material', icon: Wrench, color: 'text-amber-600' },
  {
    key: 'electricity',
    label: 'Electricidad',
    icon: Plug,
    color: 'text-yellow-600',
  },
  { key: 'machine', label: 'Máquina', icon: Cpu, color: 'text-blue-600' },
  { key: 'labor', label: 'Mano de obra', icon: User, color: 'text-emerald-600' },
] as const

interface Props {
  breakdown: CostBreakdownType
}

export function CostBreakdown({ breakdown }: Props) {
  return (
    <Card title="Desglose de costos">
      <ul className="space-y-3">
        {rows.map(({ key, label, icon: Icon, color }) => (
          <li
            key={key}
            className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3"
          >
            <span className="flex items-center gap-2 text-sm text-slate-700">
              <Icon size={16} className={color} />
              {label}
            </span>
            <span className="font-medium text-slate-900">
              {formatCurrency(breakdown[key])}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 space-y-2 border-t border-slate-200 pt-4">
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Costo total</span>
          <span className="font-semibold">{formatCurrency(breakdown.total)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Beneficio estimado</span>
          <span className="font-semibold text-emerald-600">
            {formatCurrency(breakdown.profit)}
          </span>
        </div>
        <div className="flex justify-between rounded-xl bg-indigo-50 px-4 py-3">
          <span className="flex items-center gap-2 font-semibold text-indigo-900">
            <Coins size={18} />
            Precio de venta sugerido
          </span>
          <span className="text-lg font-bold text-indigo-700">
            {formatCurrency(breakdown.salePrice)}
          </span>
        </div>
      </div>
    </Card>
  )
}
