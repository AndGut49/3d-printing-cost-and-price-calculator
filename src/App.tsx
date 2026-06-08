import { useState } from 'react'
import { CalculatorPanel } from './components/calculator/CalculatorPanel'
import { Header } from './components/layout/Header'
import { TabNav } from './components/layout/TabNav'
import { SettingsPanel } from './components/settings/SettingsPanel'
import { useAppSettings } from './hooks/useAppSettings'

type Tab = 'calculator' | 'settings'

export default function App() {
  const [tab, setTab] = useState<Tab>('calculator')
  const [settings, setSettings] = useAppSettings()

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <TabNav active={tab} onChange={setTab} />
        {tab === 'calculator' ? (
          <CalculatorPanel settings={settings} />
        ) : (
          <SettingsPanel settings={settings} onChange={setSettings} />
        )}
      </main>
    </div>
  )
}
