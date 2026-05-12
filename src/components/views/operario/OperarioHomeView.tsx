import { Activity, Zap, ShieldCheck, Wrench, Clock } from 'lucide-react';

export function OperarioHomeView() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-1">Tu Desempeño</h2>
        <p className="text-sm text-zinc-500">Resumen y métricas de tus labores en campo.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-zinc-400">Trabajos Completados</h3>
            <Wrench className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-zinc-100">42</span>
            <span className="text-sm text-emerald-500">+5 este mes</span>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-zinc-400">Eficiencia Promedio</h3>
            <Activity className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-zinc-100">94%</span>
            <span className="text-sm text-zinc-500">Tiempo de respuesta</span>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-zinc-400">Ahorro Energético Logrado</h3>
            <Zap className="h-4 w-4 text-blue-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-zinc-100">12MWh</span>
            <span className="text-sm text-zinc-500">Equivalencias red</span>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-zinc-400">Reportes de Seguridad</h3>
            <ShieldCheck className="h-4 w-4 text-purple-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-zinc-100">100%</span>
            <span className="text-sm text-zinc-500">Cero incidentes</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
           <h3 className="text-base font-semibold text-zinc-100 mb-4 flex items-center gap-2">
             <Activity className="h-5 w-5 text-emerald-500" /> Operarios en Campo (Activos)
           </h3>
           <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold text-xs ring-2 ring-emerald-500/50">CO</div>
                   <div>
                     <p className="text-sm font-medium text-zinc-200">Carlos Operario <span className="text-xs text-zinc-500">(Tú)</span></p>
                     <p className="text-xs text-zinc-500">Sector Norte - Mantenimiento</p>
                   </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Activo
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold text-xs">AO</div>
                   <div>
                     <p className="text-sm font-medium text-zinc-200">Ana Operario</p>
                     <p className="text-xs text-zinc-500">Sector Sur - Atención a reportes</p>
                   </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Activo
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center font-bold text-xs">LO</div>
                   <div>
                     <p className="text-sm font-medium text-zinc-200">Luis Operario</p>
                     <p className="text-xs text-zinc-500">Sector Centro - En trayecto</p>
                   </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-amber-400">
                  <Clock className="w-3 h-3" /> Ocupado
                </div>
              </div>
           </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
           <h3 className="text-base font-semibold text-zinc-100 mb-4">Metas Colectivas de Equipo</h3>
           <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-zinc-300">Reducción de Fallas (Este mes)</span>
                  <span className="font-medium text-emerald-400">80%</span>
                </div>
                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-500" style={{ width: '80%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-zinc-300">Tiempo de Atención a Reportes</span>
                  <span className="font-medium text-amber-400">65%</span>
                </div>
                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                   <div className="h-full bg-amber-500" style={{ width: '65%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-zinc-300">Cobertura de Mantenimiento Preventivo</span>
                  <span className="font-medium text-blue-400">90%</span>
                </div>
                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-500" style={{ width: '90%' }}></div>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
