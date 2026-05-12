import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Download, FileText, Filter } from 'lucide-react';

const dataMeses = [
  { name: 'Ene', sobrecarga: 40, temp: 24, rayos: 10 },
  { name: 'Feb', sobrecarga: 30, temp: 13, rayos: 15 },
  { name: 'Mar', sobrecarga: 20, temp: 48, rayos: 25 },
  { name: 'Abr', sobrecarga: 27, temp: 39, rayos: 40 },
  { name: 'May', sobrecarga: 18, temp: 48, rayos: 55 },
  { name: 'Jun', sobrecarga: 23, temp: 38, rayos: 20 },
];

const dataCausas = [
  { name: 'Sobrecarga', value: 35 },
  { name: 'Alta Temp', value: 40 },
  { name: 'Rayos', value: 15 },
  { name: 'Fugas', value: 10 },
];

export function ReportsView() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold">Reportes de Incidencias</h2>
          <p className="text-sm text-zinc-500">Análisis histórico de fallas y alertas</p>
        </div>
        
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium bg-zinc-900 border border-zinc-800 rounded-lg hover:bg-zinc-800 transition-colors">
            <Filter className="h-4 w-4" /> Filtros
          </button>
          <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium bg-amber-500 text-zinc-950 rounded-lg hover:bg-amber-400 transition-colors">
            <Download className="h-4 w-4" /> Exportar PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h3 className="text-sm font-medium mb-6">Fallas por Mes (Últimos 6 meses)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataMeses}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#e4e4e7' }}
                  cursor={{ fill: '#27272a', opacity: 0.4 }}
                />
                <Bar dataKey="sobrecarga" name="Sobrecarga" stackId="a" fill="#3b82f6" />
                <Bar dataKey="temp" name="Alta Temp." stackId="a" fill="#f59e0b" />
                <Bar dataKey="rayos" name="Rayos/Tormenta" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h3 className="text-sm font-medium mb-6">Distribución Total de Causas</h3>
          <div className="h-72">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={dataCausas} layout="vertical" margin={{ left: 20 }}>
                 <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                 <XAxis type="number" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                 <YAxis type="category" dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                 <Tooltip 
                   contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                   itemStyle={{ color: '#e4e4e7' }}
                   cursor={{ fill: '#27272a', opacity: 0.4 }}
                 />
                 <Bar dataKey="value" name="Incidentes" fill="#f59e0b" radius={[0, 4, 4, 0]} />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <h3 className="text-sm font-medium mb-4">Informes Excedentes Autogenerados</h3>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 border border-zinc-800 rounded-lg hover:bg-zinc-800/50 transition-colors">
              <div className="flex items-center gap-3 mb-2 sm:mb-0">
                <div className="p-2 bg-zinc-800 rounded-md">
                  <FileText className="h-4 w-4 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-medium">Reporte Mensual Octubre 2025</p>
                  <p className="text-xs text-zinc-500">2.4 MB • Generado automáticament</p>
                </div>
              </div>
              <button className="text-xs font-medium text-amber-500 hover:text-amber-400 transition-colors">Descargar PDF</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
