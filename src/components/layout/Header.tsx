export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-5">
        <img
          src="/src/images/logo-calculator.png"
          alt="Logo calculadora 3D"
          className="h-16 w-16 rounded-xl object-cover"
        />
        <div className="flex-col sm: flex:row">
          <h1 className="text-xl font-bold text-slate-900">Calculadora de modelos 3D</h1>
          <p className="text-sm text-slate-500">
            Configura el costo de luz, filamento, electricidad de acuerdo a tus necesidades. </p>
          <p className="text-sm text-slate-500"> 
            Después, ingresa los datos de tu pieza para obtener un desglose detallado del costo de tu pieza.</p>
        </div>
      </div>
    </header>
  )
}
