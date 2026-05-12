import { Radio, Calendar, Info } from 'lucide-react';

const noticias = [
  {
    id: 1,
    title: 'Mantenimiento Preventivo Zona Este',
    type: 'Corte Programado',
    date: 'Mañana, 09:00 AM - 11:00 AM',
    content: 'Se realizará ajuste en las líneas de media tensión para prevenir sobrecargas durante el verano. Sugerimos desconectar aparatos sensibles.',
    icon: Calendar,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10'
  },
  {
    id: 2,
    title: 'Nueva Subestación Inteligente',
    type: 'Infraestructura',
    date: 'Hace 2 días',
    content: 'Inauguramos un nuevo transformador autónomo que reduce en un 99% el riesgo de cortes en el Sector Industrial Norte.',
    icon: Info,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10'
  }
];

export function NoticiasView() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
           <Radio className="w-6 h-6 text-zinc-300" />
        </div>
        <div>
          <h2 className="text-xl font-semibold">Noticias y Alertas Públicas</h2>
          <p className="text-sm text-zinc-500">Comunicados oficiales de la empresa de energía.</p>
        </div>
      </div>

      <div className="space-y-4">
         {noticias.map(item => {
            const Icon = item.icon;
            return (
               <div key={item.id} className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl flex gap-6 hover:bg-zinc-800/30 transition-colors">
                  <div className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center ${item.bg} ${item.color}`}>
                     <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex gap-2 items-center mb-1">
                      <span className={`text-[10px] uppercase font-bold tracking-widest ${item.color}`}>{item.type}</span>
                      <span className="text-xs text-zinc-500">• {item.date}</span>
                    </div>
                    <h3 className="text-lg font-medium text-zinc-200 mb-2">{item.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.content}</p>
                  </div>
               </div>
            )
         })}
      </div>
    </div>
  );
}
