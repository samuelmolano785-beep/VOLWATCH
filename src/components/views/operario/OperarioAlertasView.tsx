import { Flame, Thermometer, AlertTriangle, CheckCircle2, Wrench, Clock, MapPin, UserIcon, Phone } from 'lucide-react';
import { useSensorData } from '../../../context/SensorContext';

export function OperarioAlertasView() {
  const { alerts, processAlert, resolveAlert, solicitudes, resolverSolicitud } = useSensorData();
  const activeAlerts = alerts.filter(a => a.status === 'active' || a.status === 'in_process');
  
  // Show non-resolved solicitudes (pendiente or asignada)
  const activeSolicitudes = solicitudes.filter(s => s.estado !== 'resuelta');

  const getUrgencyStyles = (urgency: string) => {
    switch(urgency) {
      case 'high': return 'border-red-500/50 bg-red-950/20 text-red-400';
      case 'medium': return 'border-amber-500/50 bg-amber-950/20 text-amber-400';
      case 'low': return 'border-blue-500/50 bg-blue-950/20 text-blue-400';
      default: return 'border-zinc-800 bg-zinc-900 text-zinc-400';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-1">Trabajos y Alertas Urgentes</h2>
        <p className="text-sm text-zinc-500">Notificaciones de riesgos y mantenimientos asignados a su área.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activeAlerts.length > 0 ? activeAlerts.map(alert => (
          <div key={alert.id} className={`rounded-xl border p-5 ${getUrgencyStyles(alert.urgency)} flex flex-col`}>
             <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-zinc-950/50 rounded-lg">
                    {alert.type === 'temperature' ? <Thermometer className="h-5 w-5" /> : 
                     alert.type === 'fire' ? <Flame className="h-5 w-5" /> : 
                     <AlertTriangle className="h-5 w-5" />}
                  </div>
                  <div>
                    <h3 className="font-bold">{alert.transformerId}</h3>
                    <p className="text-xs opacity-80 flex items-center gap-1 mt-0.5"><MapPin className="h-3 w-3" /> {alert.location}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider ${alert.urgency === 'high' ? 'bg-red-500/20' : alert.urgency === 'medium' ? 'bg-amber-500/20' : 'bg-blue-500/20'}`}>
                   Prioridad {alert.urgency === 'high' ? 'ALTA' : alert.urgency === 'medium' ? 'MEDIA' : 'BAJA'}
                </span>
             </div>
             
             <div className="flex-1">
                <p className="text-sm opacity-90 mb-4">{alert.message}</p>
             </div>

             <div className="flex items-center justify-between border-t border-current/10 pt-4 mt-auto">
               <span className="flex items-center gap-1.5 text-xs font-medium opacity-70">
                 <Clock className="h-3.5 w-3.5" /> Registrado: {alert.time}
               </span>
               <div className="flex gap-2">
                 {alert.status === 'active' && (
                   <button 
                     onClick={() => processAlert(alert.id)}
                     className="px-3 py-1.5 bg-black/20 hover:bg-black/40 rounded-lg text-xs font-semibold transition-colors"
                   >
                     Iniciar Trabajo
                   </button>
                 )}
                 <button 
                   onClick={() => resolveAlert(alert.id)}
                   className="px-3 py-1.5 bg-emerald-500 border border-emerald-400 text-emerald-950 hover:bg-emerald-400 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                 >
                   <CheckCircle2 className="h-3.5 w-3.5" /> Listo
                 </button>
               </div>
             </div>
          </div>
        )) : (
          <div className="col-span-1 lg:col-span-2 text-center py-12 text-zinc-500 bg-zinc-900/30 rounded-xl border border-zinc-800 border-dashed">
            <CheckCircle2 className="mx-auto h-8 w-8 mb-3 opacity-50 text-emerald-500" />
            <p className="text-sm font-medium text-emerald-500">No hay trabajos urgentes asigandos.</p>
            <p className="text-xs mt-1">Tu zona está operando con normalidad.</p>
          </div>
        )}
      </div>

      <div className="mt-8">
         <h3 className="text-lg font-semibold mb-4 text-blue-400 flex items-center gap-2">
           <Phone className="h-5 w-5" /> Llamados de Ciudadanos
         </h3>
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
           {activeSolicitudes.length > 0 ? activeSolicitudes.map(solicitud => (
             <div key={solicitud.id} className="bg-zinc-900 border border-blue-900/40 rounded-xl p-5">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex gap-2 items-center text-sm font-semibold text-blue-300">
                    <UserIcon className="h-4 w-4" /> {solicitud.ciudadano}
                  </div>
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded ${solicitud.estado === 'pendiente' ? 'bg-amber-500/20 text-amber-500' : 'bg-blue-500/20 text-blue-400'}`}>
                    {solicitud.estado === 'pendiente' ? 'Acepta Visita' : 'En Progreso'}
                  </span>
                </div>
                <p className="text-sm text-zinc-300 mb-3">{solicitud.descripcion}</p>
                <p className="text-xs text-zinc-500 flex items-center gap-1 mb-4">
                  <MapPin className="h-3 w-3" /> {solicitud.ubicacion}
                </p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => resolverSolicitud(solicitud.id)}
                    className="px-4 py-2 flex-1 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold transition-colors flex justify-center items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Marcar como Resuelta
                  </button>
                </div>
             </div>
           )) : (
             <div className="col-span-1 lg:col-span-2 text-center py-6 text-zinc-500 bg-zinc-900/30 rounded-xl border border-zinc-800 border-dashed">
               <p className="text-sm font-medium">No hay llamados de ciudadanos pendientes.</p>
             </div>
           )}
         </div>
      </div>

      <div className="mt-8">
         <h3 className="text-lg font-semibold mb-4">Protocolos de Emergencia Activos</h3>
         <div className="bg-blue-950/20 border border-blue-900/30 rounded-xl p-5 text-blue-400">
           <div className="flex items-start gap-3">
             <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
             <div>
               <h4 className="font-medium text-sm text-blue-300">Temporada de Descargas Atmosféricas</h4>
               <p className="text-xs text-blue-500/80 mt-1 leading-relaxed">
                 Mantener 5 metros de distancia de las subestaciones marcadas con riesgo de rayos. Verificar estado de pararrayos sin contacto directo durante las rondas visuales.
               </p>
             </div>
           </div>
         </div>
      </div>
    </div>
  );
}
