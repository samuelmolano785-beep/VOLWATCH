import { Award, Star, ThumbsUp, Medal, Zap, ShieldCheck } from 'lucide-react';

const reseñas = [
  { id: 1, usuario: 'Centro de Control', comentario: 'Respuesta inmediata ante alerta de sobrecalentamiento en TR-1002. Excelente trabajo conteniendo la situación.', puntos: 50, fecha: 'Hoy' },
  { id: 2, usuario: 'Supervisor Juan', comentario: 'Buen reporte de mantenimiento preventivo. Detallado y oportuno.', puntos: 20, fecha: 'Ayer' },
  { id: 3, usuario: 'Ciudadano Anónimo', comentario: 'El técnico fue muy amable y resolvió el corte de energía en mi barrio rápido.', puntos: 15, fecha: 'Hace 3 días' },
];

export function RecompensasView() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-xl font-semibold mb-1">Mi Rendimiento y Recompensas</h2>
        <p className="text-sm text-zinc-500">Acumula puntos por buen desempeño y feedback positivo.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-gradient-to-br from-amber-500/20 via-amber-900/10 to-zinc-950 border border-amber-500/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-10">
             <Star className="w-48 h-48 animate-pulse text-amber-500" />
           </div>
           <Award className="h-16 w-16 text-amber-500 mb-4" />
           <p className="text-sm text-amber-500 font-semibold tracking-widest uppercase mb-2">Puntos Acumulados</p>
           <h3 className="text-6xl font-bold text-zinc-100 flex items-baseline gap-2">
             1,250 <span className="text-lg text-zinc-500 font-medium">pts</span>
           </h3>
           <p className="text-sm text-zinc-400 mt-4 max-w-xs">Estás en el <strong>Top 10%</strong> de operarios este mes. ¡Sigue así!</p>
           
           <div className="w-full bg-zinc-900/50 rounded-full h-3 mt-6 border border-zinc-800">
              <div className="bg-amber-500 h-full rounded-full w-[70%]"></div>
           </div>
           <p className="text-xs text-zinc-500 mt-2 w-full text-right">Faltan 250 pts para Nivel Oro</p>
        </div>

        <div className="flex-1 space-y-4">
           <h3 className="text-base font-semibold flex items-center gap-2">
             <ThumbsUp className="h-5 w-5 text-emerald-500" />
             Feedback Reciente de la Comunidad y Jefes
           </h3>
           
           <div className="space-y-3">
              {reseñas.map(r => (
                <div key={r.id} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 flex gap-4">
                   <div className="flex flex-col items-center justify-center shrink-0 w-12 h-12 bg-amber-500/10 text-amber-500 rounded-full">
                      <span className="text-xs font-bold">+{r.puntos}</span>
                   </div>
                   <div>
                     <div className="flex items-center justify-between mb-1">
                       <span className="font-medium text-sm text-zinc-200">{r.usuario}</span>
                       <span className="text-xs text-zinc-500">{r.fecha}</span>
                     </div>
                     <p className="text-sm text-zinc-400 leading-relaxed">{r.comentario}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      <div className="pt-6 border-t border-zinc-800">
         <h3 className="text-base font-semibold mb-4">Misiones Activas</h3>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-start gap-4">
               <ShieldCheck className="w-8 h-8 text-emerald-500 shrink-0" />
               <div>
                  <h4 className="text-sm font-bold text-zinc-200">Cero Accidentes</h4>
                  <p className="text-xs text-zinc-500 mt-1">Completa la semana sin reportes de seguridad.</p>
                  <p className="text-xs font-bold text-amber-500 mt-2">+100 pts</p>
               </div>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-start gap-4">
               <Zap className="w-8 h-8 text-blue-500 shrink-0" />
               <div>
                  <h4 className="text-sm font-bold text-zinc-200">Eficiencia Energética</h4>
                  <p className="text-xs text-zinc-500 mt-1">Resuelve 5 fallas de recalentamiento a tiempo.</p>
                  <p className="text-xs text-emerald-400 mt-2 font-medium">3/5 completados</p>
               </div>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-start gap-4 opacity-50 grayscale">
               <Medal className="w-8 h-8 text-zinc-500 shrink-0" />
               <div>
                  <h4 className="text-sm font-bold text-zinc-200">Ronda Perfecta</h4>
                  <p className="text-xs text-zinc-500 mt-1">Completar todas las revisiones preventivas.</p>
                  <p className="text-xs font-bold text-zinc-400 mt-2">Completado</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
