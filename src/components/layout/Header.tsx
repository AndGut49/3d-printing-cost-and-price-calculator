import { Box } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <Box size={20} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Calculadora 3D</h1>
          <p className="text-sm text-slate-500">
            Costos y precio de venta de piezas impresas
          </p>
        </div>
      </div>
    </header>
  )
}
