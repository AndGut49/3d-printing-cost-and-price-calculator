import type { AppSettings } from '../../types'
import { Card } from '../ui/Card'
import { Input } from '../ui/Input'
import { FilamentManager } from './FilamentManager'
import { PrinterManager } from './PrinterManager'

interface Props {
  settings: AppSettings
  onChange: (settings: AppSettings) => void
}

export function SettingsPanel({ settings, onChange }: Props) {
  return (
    <div className="space-y-6">
      <Card title="Electricidad">
        <Input
          label="Precio del kWh (MXN)"
          type="number"
          min={0}
          step={0.001}
          value={settings.kwhPrice}
          onChange={(e) =>
            onChange({ ...settings, kwhPrice: Number(e.target.value) })
          }
          hint="Consulta tu factura eléctrica para un valor preciso."
        />
      </Card>

      <PrinterManager
        printers={settings.printers}
        onChange={(printers) => onChange({ ...settings, printers })}
      />

      <FilamentManager
        filaments={settings.filaments}
        onChange={(filaments) => onChange({ ...settings, filaments })}
      />
    </div>
  )
}
