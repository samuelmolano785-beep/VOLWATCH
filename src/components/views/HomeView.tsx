import { AlertTriangle, TrendingUp, CheckCircle2, Zap, Thermometer, ArrowRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useSensorData } from '../../context/SensorContext';

const data = [
  { time: '00:00', carga: 4000, voltaje: 13.2, temp: 45 },
  { time: '04:00', carga: 3000, voltaje: 13.2, temp: 40 },
  { time: '08:00', carga: 5500, voltaje: 13.1, temp: 50 },
  { time: '12:00', carga: 7800, voltaje: 12.8, temp: 65 },
  { time: '16:00', carga: 8200, voltaje: 12.7, temp: 72 },
  { time: '20:00', carga: 6500, voltaje: 13.0, temp: 58 },
  { time: '24:00', carga: 4500, voltaje: 13.2, temp: 48 },
];

export function HomeView({ onNavigate }: { onNavigate: (view: string) => void }) {
  const { transformers, alerts } = useSensorData();
  
  const total = transformers.length;
  const okCount = transformers.filter(t => t.status === 'ok').length;
  const criticalCount = transformers.filter(t => t.status === 'fire_risk' || t.status === 'leakage' || t.status === 'lightning_risk').length;
  const warningCount = total - okCount - criticalCount;
  
  const okPercent = ((okCount / total) * 100).toFixed(1);
  const warnPercent = ((warningCount / total) * 100).toFixed(1);
  const critPercent = ((criticalCount / total) * 100).toFixed(1);

  const recentAlerts = alerts.filter(a => a.status === 'active' || a.status === 'in_process').slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Resumen principal */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-zinc-400">Total Transformadores</h3>
            <Zap className="h-4 w-4 text-zinc-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-zinc-100">{total}</span>
            <span className="text-sm text-zinc-500">Activos en red</span>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-900/30 bg-emerald-950/10 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-emerald-400/80">Operación Normal</h3>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-emerald-400">{okCount}</span>
            <span className="text-sm text-emerald-500/50">{okPercent}%</span>
          </div>
        </div>

        <div className="rounded-xl border border-amber-900/30 bg-amber-950/10 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-amber-400/80">En Riesgo (Revisar)</h3>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-amber-400">{warningCount}</span>
            <span className="text-sm text-amber-500/50">{warnPercent}%</span>
          </div>
        </div>

        <div className="rounded-xl border border-red-900/30 bg-red-950/10 p-6 cursor-pointer hover:bg-red-950/20 transition-colors" onClick={() => onNavigate('alerts')}>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-red-400/80">Fallando / Crítico</h3>
            <div className={`flex h-2 w-2 ${criticalCount > 0 ? '' : 'hidden'}`}>
              <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
            </div>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-semibold text-red-400">{criticalCount}</span>
              <span className="text-sm text-red-500/50">{critPercent}%</span>
            </div>
            <ArrowRight className="h-4 w-4 text-red-500/50" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Gráfico */}
        <div className="col-span-1 lg:col-span-2 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-zinc-100">Tendencia de Carga Global</h3>
              <p className="text-sm text-zinc-500">Demanda de la red en las últimas 24 hrs</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-zinc-800/50 px-3 py-1">
              <TrendingUp className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-medium text-zinc-300">Pico a las 16:00</span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCarga" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="time" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#e4e4e7' }}
                />
                <Area type="monotone" dataKey="carga" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorCarga)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alertas Recientes */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 flex flex-col">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-zinc-100">Alertas Recientes</h3>
            <button className="text-xs font-medium text-amber-500 hover:text-amber-400" onClick={() => onNavigate('alerts')}>Ver todas</button>
          </div>
          
          <div className="space-y-4 flex-1">
            {recentAlerts.length > 0 ? recentAlerts.map(alert => (
               <div key={alert.id} className={`flex items-start gap-3 rounded-lg border p-3 ${
                 alert.urgency === 'high' ? 'border-red-900/20 bg-red-950/10' : 
                 alert.urgency === 'medium' ? 'border-amber-900/20 bg-amber-950/10' : 
                 'border-zinc-800 bg-zinc-900'
               }`}>
                 {alert.type === 'temperature' || alert.type === 'fire' ? <Thermometer className={`h-5 w-5 mt-0.5 ${alert.urgency === 'high' ? 'text-red-500' : 'text-amber-500'}`} /> : <Zap className={`h-5 w-5 mt-0.5 ${alert.urgency === 'high' ? 'text-red-500' : 'text-amber-500'}`} />}
                 <div>
                   <p className="text-sm font-medium text-zinc-200">{alert.transformerId} ({alert.location})</p>
                   <p className="text-xs text-zinc-400 mt-0.5">{alert.message}</p>
                   <p className="text-[10px] text-zinc-500 mt-1 uppercase">{alert.time}</p>
                 </div>
               </div>
            )) : (
               <div className="flex flex-col items-center justify-center h-full text-zinc-500 opacity-60">
                  <CheckCircle2 className="h-8 w-8 mb-2 text-emerald-500" />
                  <p className="text-sm">Sin alertas pendientes</p>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
