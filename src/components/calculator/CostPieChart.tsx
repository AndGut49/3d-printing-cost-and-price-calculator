import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import type { CostBreakdown } from '../../types'
import { formatCurrency } from '../../utils/format'
import { Card } from '../ui/Card'

const COLORS = ['#f59e0b', '#eab308', '#3b82f6', '#10b981']

interface Props {
  breakdown: CostBreakdown
}

export function CostPieChart({ breakdown }: Props) {
  const data = [
    { name: 'Material', value: breakdown.material },
    { name: 'Electricidad', value: breakdown.electricity },
    { name: 'Máquina', value: breakdown.machine },
    { name: 'Mano de obra', value: breakdown.labor },
  ].filter((d) => d.value > 0)

  if (data.length === 0) {
    return (
      <Card title="Distribución de costos">
        <p className="text-center text-sm text-slate-500">
          Introduce datos válidos para ver el gráfico.
        </p>
      </Card>
    )
  }

  return (
    <Card title="Distribución de costos">
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
