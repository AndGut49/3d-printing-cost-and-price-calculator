import { Calculator, Settings } from 'lucide-react'

type Tab = 'calculator' | 'settings'

interface TabNavProps {
  active: Tab
  onChange: (tab: Tab) => void
}

export function TabNav({ active, onChange }: TabNavProps) {
  const tabs = [
    { id: 'calculator' as const, label: 'Calculadora', icon: Calculator },
    { id: 'settings' as const, label: 'Configuración', icon: Settings },
  ]

  return (
    <nav className="flex gap-2 rounded-xl bg-slate-100 p-1">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
            active === id
              ? 'bg-white text-indigo-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Icon size={16} />
          {label}
        </button>
      ))}
    </nav>
  )
}
