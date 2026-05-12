import { useState } from 'react';
import { Search, Thermometer, Zap, CloudLightning, Droplets, Flame, CheckCircle2, ChevronRight, Activity } from 'lucide-react';
import { useSensorData } from '../../context/SensorContext';
import { TransformerStatus, Transformer } from '../../types';

export function TransformersView() {
  const { transformers } = useSensorData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = transformers.filter(tr => 
    tr.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    tr.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedTransformer = transformers.find(t => t.id === selectedId) || null;

  const getStatusDisplay = (status: TransformerStatus) => {
    switch (status) {
      case 'ok': return { icon: CheckCircle2, label: 'Normal', color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' };
      case 'overheating': return { icon: Thermometer, label: 'Recalentándose', color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/20' };
      case 'overvoltage': return { icon: Zap, label: 'Sobretensión', color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20' };
      case 'lightning_risk': return { icon: CloudLightning, label: 'Alerta Tormenta', color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20' };
      case 'leakage': return { icon: Droplets, label: 'Fuga', color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20' };
      case 'fire_risk': return { icon: Flame, label: 'Riesgo Fuego', color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20' };
    }
  };

  if (selectedTransformer) {
    const status = getStatusDisplay(selectedTransformer.status);
    const SIcon = status.icon;
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button onClick={() => setSelectedId(null)} className="text-zinc-400 hover:text-zinc-100 font-medium text-sm transition-colors py-2 px-3 bg-zinc-900 rounded-lg">
            ← Volver a la lista
          </button>
          <h2 className="text-xl font-semibold">{selectedTransformer.id} - {selectedTransformer.name}</h2>
          <span className="ml-auto flex items-center gap-2 text-xs font-medium text-emerald-400 animate-pulse bg-emerald-900/20 px-2 py-1 rounded">
             <Activity className="h-3 w-3" /> Datos en vivo conectando...
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className={`col-span-1 lg:col-span-2 rounded-xl border ${status.border} bg-zinc-900/50 p-6 relative overflow-hidden transition-colors duration-500`}>
            <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] ${status.bg} rounded-full`}></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
               <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl ${status.bg} ${status.color}`}>
                      <SIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-zinc-400">Estado Actual</h3>
                      <p className={`text-xl font-bold ${status.color} transition-colors duration-300`}>{status.label}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-widest font-semibold mb-1">Temperatura</p>
                      <p className="text-2xl font-mono text-zinc-100 flex items-center gap-2 transition-all">
                        {selectedTransformer.temperature}°C 
                        {selectedTransformer.temperature > 80 && <Thermometer className="h-4 w-4 text-red-500" />}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-widest font-semibold mb-1">Voltaje</p>
                      <p className="text-2xl font-mono text-zinc-100 transition-all">{selectedTransformer.voltage} kV</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-widest font-semibold mb-1">Corriente/Carga</p>
                      <p className="text-2xl font-mono text-zinc-100 transition-all">{selectedTransformer.load}%</p>
                    </div>
                  </div>
               </div>
               
               {selectedTransformer.status !== 'ok' && (
                 <div className="mt-8 rounded-lg bg-zinc-950 p-4 border border-zinc-800 transition-all duration-300">
                    <h4 className="text-sm font-semibold text-zinc-300 mb-2 flex items-center gap-2">
                       <Activity className="h-4 w-4" /> Recomendación Específica / Acción AI
                    </h4>
                    <p className="text-sm text-zinc-400">
                      {selectedTransformer.status === 'overheating' ? 'La IA está regulando la carga automáticamente e inició sistema de ventilación de emergencia.' : 
                       selectedTransformer.status === 'overvoltage' ? 'Ajustando taps del transformador mediante control inteligente.' : 
                       selectedTransformer.status === 'lightning_risk' ? 'Pararrayos y sistema de puesta a tierra alertados.' : 
                       selectedTransformer.status === 'leakage' ? 'Iniciando protocolo de contención; reportando fuga a sistema SCADA.' : 
                       selectedTransformer.status === 'fire_risk' ? '¡CRÍTICO! Desconectando carga inmediatamente. IA deteniendo corriente de falla para prevenir incendio.' : ''}
                    </p>
                 </div>
               )}
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
             <h3 className="text-base font-semibold mb-4">Últimas Fallas</h3>
             <div className="space-y-4">
                <div className="pl-4 border-l-2 border-zinc-800">
                   <p className="text-xs text-zinc-500 mb-1">12 de Octubre, 2025</p>
                   <p className="text-sm text-zinc-300">Caída de tensión (Fase R)</p>
                </div>
                <div className="pl-4 border-l-2 border-zinc-800">
                   <p className="text-xs text-zinc-500 mb-1">5 de Septiembre, 2025</p>
                   <p className="text-sm text-zinc-300">Alerta térmica menor (80°C)</p>
                </div>
                <div className="pl-4 border-l-2 border-zinc-800">
                   <p className="text-xs text-zinc-500 mb-1">20 de Mayo, 2024</p>
                   <p className="text-sm text-zinc-300">Mantenimiento preventivo anual</p>
                </div>
             </div>
             
             <button className="w-full mt-6 py-2 border border-zinc-800 rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors">
               Ver Historial Completo
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Buscar en la lista..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-10 w-full sm:w-80 rounded-lg border border-zinc-800 bg-zinc-900/50 pl-9 pr-4 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
          />
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 overflow-hidden">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_100px] gap-4 border-b border-zinc-800 bg-zinc-900/50 px-6 py-3">
          <div className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">ID / Ubicación</div>
          <div className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">Estado</div>
          <div className="text-[11px] font-medium uppercase tracking-widest text-zinc-500 hidden sm:block">Temp / Voltaje</div>
          <div className="text-[11px] font-medium uppercase tracking-widest text-zinc-500 hidden sm:block">Nivel de Carga</div>
          <div className="text-[11px] font-medium uppercase tracking-widest text-zinc-500 text-right">Acción</div>
        </div>

        <div className="divide-y divide-zinc-800/50 relative">
          {filtered.map(tr => {
            const status = getStatusDisplay(tr.status);
            const SIcon = status.icon;
            return (
              <div key={tr.id} className={`grid grid-cols-[2fr_1fr_1fr_1fr_100px] gap-4 px-6 py-4 items-center hover:bg-zinc-800/30 transition-colors duration-300 ${tr.status !== 'ok' ? 'bg-zinc-900/80 shadow-inner' : ''}`}>
                <div>
                  <div className="font-mono text-sm font-semibold text-zinc-200">{tr.id}</div>
                  <div className="text-xs text-zinc-500 truncate mt-0.5">{tr.name}</div>
                </div>
                <div>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${status.bg} ${status.color} ${status.border} transition-colors duration-300`}>
                    <SIcon className="h-3 w-3" />
                    {status.label}
                  </span>
                </div>
                <div className="hidden sm:block">
                  <div className={`font-mono text-sm transition-colors duration-300 ${tr.temperature > 80 ? 'text-red-400' : 'text-zinc-300'}`}>{tr.temperature.toFixed(1)}°C</div>
                  <div className={`font-mono text-xs transition-colors duration-300 ${tr.voltage > 14 ? 'text-yellow-400' : 'text-zinc-500'}`}>{tr.voltage.toFixed(1)} kV</div>
                </div>
                <div className="hidden sm:block">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-24 bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${tr.load > 90 ? 'bg-red-500' : tr.load > 75 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                        style={{ width: `${tr.load}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-zinc-400">{tr.load.toFixed(0)}%</span>
                  </div>
                </div>
                <div className="text-right">
                  <button 
                    onClick={() => setSelectedId(tr.id)}
                    className="inline-flex items-center justify-center p-2 rounded-lg text-zinc-400 hover:text-amber-500 hover:bg-amber-500/10 transition-colors bg-zinc-900"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
