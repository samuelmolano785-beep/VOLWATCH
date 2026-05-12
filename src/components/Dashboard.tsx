import { useState } from 'react';
import { 
  LogOut, 
  Search, 
  Thermometer, 
  Zap, 
  CloudLightning, 
  Droplets, 
  Flame, 
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

type TransformerStatus = 'ok' | 'overheating' | 'overvoltage' | 'lightning_risk' | 'leakage' | 'fire_risk';

interface Transformer {
  id: string;
  name: string;
  status: TransformerStatus;
  voltage: string;
  temperature: string;
  lastUpdate: string;
}

const mockTransformers: Transformer[] = [
  { id: 'TR-1001', name: 'Subestación Centro', status: 'ok', voltage: '13.2 kV', temperature: '45°C', lastUpdate: 'Hace 2 min' },
  { id: 'TR-1002', name: 'Sector Industrial Norte', status: 'overheating', voltage: '13.1 kV', temperature: '92°C', lastUpdate: 'Hace 1 min' },
  { id: 'TR-1003', name: 'Zona Residencial Este', status: 'overvoltage', voltage: '14.8 kV', temperature: '55°C', lastUpdate: 'Hace 5 min' },
  { id: 'TR-1004', name: 'Cerro Alto (Torre 4)', status: 'lightning_risk', voltage: '13.2 kV', temperature: '48°C', lastUpdate: 'Hace 3 min' },
  { id: 'TR-1005', name: 'Parque Comercial', status: 'leakage', voltage: '12.8 kV', temperature: '60°C', lastUpdate: 'Hace 10 min' },
  { id: 'TR-1006', name: 'Valle Verde (Antiguo)', status: 'fire_risk', voltage: '13.6 kV', temperature: '105°C', lastUpdate: 'Hace 30 seg' },
  { id: 'TR-1007', name: 'Planta de Bombeo', status: 'ok', voltage: '13.2 kV', temperature: '42°C', lastUpdate: 'Hace 1 min' },
  { id: 'TR-1008', name: 'Ampliación Sur', status: 'ok', voltage: '13.3 kV', temperature: '43°C', lastUpdate: 'Hace 4 min' },
];

export function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransformers = mockTransformers.filter(tr => 
    tr.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    tr.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusDisplay = (status: TransformerStatus) => {
    switch (status) {
      case 'ok':
        return { icon: CheckCircle2, label: 'Operación Normal', color: 'text-emerald-500', bg: 'bg-emerald-500/10' };
      case 'overheating':
        return { icon: Thermometer, label: 'Recalentándose', color: 'text-orange-500', bg: 'bg-orange-500/10' };
      case 'overvoltage':
        return { icon: Zap, label: 'Sobretensión (Mucho voltaje)', color: 'text-yellow-400', bg: 'bg-yellow-400/10' };
      case 'lightning_risk':
        return { icon: CloudLightning, label: 'Alerta de Tormenta / Rayos', color: 'text-amber-400', bg: 'bg-amber-400/10' };
      case 'leakage':
        return { icon: Droplets, label: 'Fuga de Aceite/Aislante', color: 'text-blue-400', bg: 'bg-blue-400/10' };
      case 'fire_risk':
        return { icon: Flame, label: 'Riesgo Crítico de Incendio/Daño', color: 'text-red-500', bg: 'bg-red-500/10' };
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-950/80 px-6 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-500/10 text-amber-500">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-wide">VoltWatch</h1>
            <p className="text-[10px] font-medium uppercase tracking-widest text-zinc-500">Red Activa</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Buscar transformador..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-9 w-64 rounded-full border border-zinc-800 bg-zinc-900 pl-9 pr-4 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
            />
          </div>
          <button 
            onClick={onLogout}
            className="flex h-9 items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 text-sm font-medium hover:bg-zinc-800 transition-colors text-zinc-300"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Salir</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl p-6">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Sensores de Transformadores</h2>
            <p className="text-sm text-zinc-500 mt-1">Monitorización en tiempo real de la red eléctrica</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-zinc-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              Sistema en Línea
            </span>
          </div>
        </div>

        {/* Data Grid */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
          {/* Grid Header */}
          <div className="grid grid-cols-[100px_minmax(200px,1fr)_minmax(250px,1.5fr)_100px_100px_120px] gap-4 border-b border-zinc-800 bg-zinc-900 px-6 py-4">
            <div className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">ID</div>
            <div className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">Nombre / Ubicación</div>
            <div className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">Estado / Alerta</div>
            <div className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">Tensión</div>
            <div className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">Temp.</div>
            <div className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">Última Act.</div>
          </div>

          {/* Grid Body */}
          <div className="divide-y divide-zinc-800/50">
            {filteredTransformers.length > 0 ? filteredTransformers.map((tr) => {
              const statusDisplay = getStatusDisplay(tr.status);
              const SIcon = statusDisplay.icon;
              
              return (
                <div 
                  key={tr.id} 
                  className={`grid grid-cols-[100px_minmax(200px,1fr)_minmax(250px,1.5fr)_100px_100px_120px] gap-4 px-6 py-4 hover:bg-zinc-800/50 transition-colors items-center cursor-pointer ${tr.status !== 'ok' ? 'bg-zinc-900/80' : ''}`}
                >
                  <div className="font-mono text-sm text-zinc-300">{tr.id}</div>
                  <div className="text-sm font-medium text-zinc-100 truncate pr-4">{tr.name}</div>
                  <div className="flex items-center gap-2">
                    <div className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full ${statusDisplay.bg} ${statusDisplay.color}`}>
                      <SIcon className="h-4 w-4" />
                    </div>
                    <span className={`text-sm font-medium ${statusDisplay.color}`}>
                      {statusDisplay.label}
                    </span>
                  </div>
                  <div className={`font-mono text-sm ${tr.status === 'overvoltage' ? 'text-yellow-400 font-semibold' : 'text-zinc-400'}`}>
                    {tr.voltage}
                  </div>
                  <div className={`font-mono text-sm ${tr.status === 'overheating' || tr.status === 'fire_risk' ? 'text-red-400 font-semibold' : 'text-zinc-400'}`}>
                    {tr.temperature}
                  </div>
                  <div className="font-mono text-xs text-zinc-500">
                    {tr.lastUpdate}
                  </div>
                </div>
              );
            }) : (
              <div className="px-6 py-12 text-center text-zinc-500">
                <AlertTriangle className="mx-auto h-8 w-8 mb-3 opacity-50" />
                <p className="text-sm">No se encontraron transformadores coincidiendo con la búsqueda.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
