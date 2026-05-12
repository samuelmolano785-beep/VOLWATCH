import { BrainCircuit, Activity, Wrench, ShieldAlert, Cpu } from 'lucide-react';
import { useSensorData } from '../../context/SensorContext';

const predictions = [
  { id: 'TR-1002', name: 'Sector Industrial', risk: 'high', probability: 94, days: 2, issue: 'Falla aislamiento por estrés térmico contínuo.', rec: 'Cambiar aceite aislante y reducir carga base en 15%.' },
  { id: 'TR-1045', name: 'Barrio Las Lomas', risk: 'medium', probability: 78, days: 14, issue: 'Degradación de empaques. Posible fuga a futuro.', rec: 'Programar inspección visual y apriete en próximo mantenimiento.' },
  { id: 'TR-1089', name: 'Centro Financiero', risk: 'low', probability: 45, days: 45, issue: 'Desequilibrio leve de fases.', rec: 'Monitorear armónicos. Sin acción inmediata.' },
];

export function PredictiveView() {
  const { decisions } = useSensorData();
  
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-blue-900/40 bg-zinc-900 p-6 flex flex-col md:flex-row gap-6 items-start">
        <div className="flex-1 flex gap-4">
          <div className="p-3 bg-blue-500/10 rounded-xl h-fit shrink-0">
             <BrainCircuit className="h-6 w-6 text-blue-400" />
          </div>
          <div>
             <h2 className="text-lg font-semibold text-zinc-100">Motor de IA Predictivo</h2>
             <p className="text-sm text-zinc-400 mt-1">El modelo analiza patrones históricos de temperatura, carga y clima para predecir fallas antes de que ocurran en la infraestructura.</p>
          </div>
        </div>
        
        <div className="flex-1 w-full bg-zinc-950 p-4 rounded-xl border border-zinc-800 h-32 overflow-hidden flex flex-col relative">
           <h3 className="text-sm font-semibold text-zinc-300 mb-2 flex items-center gap-2">
             <Cpu className="h-4 w-4 text-emerald-500" /> Decisiones Autonomas Recientes
           </h3>
           <div className="overflow-y-auto pr-2 space-y-3 flex-1 flex flex-col-reverse">
              {decisions.slice(0,4).reverse().map((d, i) => (
                <div key={d.id} className="text-xs animate-in fade-in slide-in-from-bottom-2">
                  <span className="text-zinc-500 mr-2">[{d.time}]</span>
                  <span className="font-mono text-emerald-400 mr-2">{d.transformerId}:</span>
                  <span className="text-zinc-300">{d.action}</span>
                </div>
              ))}
           </div>
           <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-zinc-950 to-transparent pointer-events-none"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {predictions.map(pred => {
          const isHigh = pred.risk === 'high';
          const isMed = pred.risk === 'medium';
          const badgeColor = isHigh ? 'bg-red-500/10 text-red-500 border-red-500/20' : isMed ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20';
          const pbColor = isHigh ? 'bg-red-500' : isMed ? 'bg-amber-500' : 'bg-blue-500';

          return (
            <div key={pred.id} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 relative overflow-hidden">
               <div className="flex justify-between items-start mb-4">
                 <div>
                    <h3 className="font-mono font-bold text-zinc-200">{pred.id}</h3>
                    <p className="text-xs text-zinc-500">{pred.name}</p>
                 </div>
                 <span className={`px-2 py-1 text-[10px] uppercase font-bold tracking-widest rounded border ${badgeColor}`}>
                    {pred.risk} RISK
                 </span>
               </div>
               
               <div className="mb-4">
                 <div className="flex justify-between text-xs mb-1 font-medium">
                    <span className="text-zinc-400">Probabilidad de falla</span>
                    <span className="text-zinc-200">{pred.probability}%</span>
                 </div>
                 <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                   <div className={`h-full ${pbColor} transition-all duration-1000`} style={{ width: `${pred.probability}%` }}></div>
                 </div>
                 <p className="mt-2 text-sm text-zinc-300 flex items-center gap-2">
                   <ShieldAlert className="h-4 w-4 text-zinc-500" />
                   Falla estimada en <strong className={isHigh ? 'text-red-400' : ''}>{pred.days} días</strong>
                 </p>
               </div>

               <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 mb-4">
                  <p className="text-xs font-semibold text-zinc-500 uppercase flex items-center gap-1.5 mb-1">
                    <Activity className="h-3 w-3" /> Patrón Detectado
                  </p>
                  <p className="text-sm text-zinc-300">{pred.issue}</p>
               </div>

               <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-sm font-medium rounded-lg transition-colors border border-zinc-700">
                  <Wrench className="h-4 w-4" /> Ver Recomendación
               </button>
            </div>
          )
        })}
      </div>
    </div>
  );
}
