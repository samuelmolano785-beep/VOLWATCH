import { Leaf, Zap, BarChart3, TrendingDown } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { name: 'Lun', consumo: 12.5, meta: 15 },
  { name: 'Mar', consumo: 14.0, meta: 15 },
  { name: 'Mie', consumo: 11.2, meta: 15 },
  { name: 'Jue', consumo: 15.8, meta: 15 },
  { name: 'Vie', consumo: 18.5, meta: 15 },
  { name: 'Sab', consumo: 22.1, meta: 15 },
  { name: 'Dom', consumo: 20.3, meta: 15 },
];

export function CiudadanoHomeView() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-emerald-950/20 border border-emerald-900/30 p-6 rounded-xl">
        <div>
          <h2 className="text-xl font-semibold text-emerald-400 flex items-center gap-2">
            <Leaf className="w-5 h-5" /> Tu Ciudad Sostenible
          </h2>
          <p className="text-sm text-emerald-500/80 mt-1 max-w-xl">
            Este mes la ciudad ha reducido su consumo eléctrico en un 12%. Gracias a las medidas automáticas de VoltWatch y la colaboración ciudadana.
          </p>
        </div>
        <div className="text-center bg-zinc-950/50 p-4 rounded-lg border border-emerald-900/50">
           <span className="block text-2xl font-bold text-emerald-400">-12%</span>
           <span className="text-xs text-zinc-400 uppercase tracking-widest font-semibold">Tu Consumo</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="col-span-1 md:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <div className="mb-6 flex justify-between items-center">
               <h3 className="font-medium text-zinc-200 flex items-center gap-2">
                 <BarChart3 className="w-4 h-4 text-amber-500" /> Consumo de tu Hogar
               </h3>
               <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-1 rounded">Últimos 7 días</span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorConsumo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                    itemStyle={{ color: '#e4e4e7' }}
                    formatter={(value: number) => [`${value} kWh`, '']}
                  />
                  <Area type="monotone" dataKey="consumo" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorConsumo)" />
                  <Area type="step" dataKey="meta" stroke="#f59e0b" strokeWidth={1} strokeDasharray="5 5" fill="none" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
         </div>

         <div className="space-y-4">
            <h3 className="font-medium text-zinc-200">Impacto Ambiental</h3>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex flex-col justify-center h-[135px]">
               <div className="flex justify-between items-center mb-2">
                 <span className="text-sm text-zinc-500">CO2 Evitado</span>
                 <TrendingDown className="text-emerald-500 w-4 h-4" />
               </div>
               <span className="text-3xl font-bold text-zinc-100">45 Ton</span>
               <p className="text-xs text-zinc-500 mt-1">Equivale a plantar 2,500 árboles</p>
            </div>
            
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex flex-col justify-center h-[135px]">
               <div className="flex justify-between items-center mb-2">
                 <span className="text-sm text-zinc-500">Cortes Prevenidos</span>
                 <Zap className="text-amber-500 w-4 h-4" />
               </div>
               <span className="text-3xl font-bold text-zinc-100">14</span>
               <p className="text-xs text-zinc-500 mt-1">Mantenimiento autónomo efectivo</p>
            </div>
         </div>
      </div>
    </div>
  );
}
