import { useState } from 'react';
import { AlertTriangle, Clock, CheckCircle2, Flame, Thermometer, Zap, Phone, UserIcon, MapPin } from 'lucide-react';
import { useSensorData } from '../../context/SensorContext';
import { Alert } from '../../types';

export function AlertsView() {
  const { alerts, processAlert, resolveAlert, solicitudes, asignarOperario } = useSensorData();
  const [filter, setFilter] = useState<'all' | 'active' | 'resolved'>('active');

  const filteredAlerts = alerts.filter((a: Alert) => {
    if (filter === 'all') return true;
    if (filter === 'active') return a.status === 'active' || a.status === 'in_process';
    return a.status === 'resolved';
  });

  const pendingSolicitudes = solicitudes.filter(s => s.estado === 'pendiente');

  const getUrgencyStyles = (urgency: string) => {
    switch(urgency) {
      case 'high': return 'border-red-500/50 bg-red-500/10 text-red-400';
      case 'medium': return 'border-amber-500/50 bg-amber-500/10 text-amber-400';
      case 'low': return 'border-blue-500/50 bg-blue-500/10 text-blue-400';
      default: return 'border-zinc-800 bg-zinc-900 text-zinc-400';
    }
  };
  
  const getIcon = (type: string, urgency: string) => {
    if (type === 'fire') return <Flame className="h-5 w-5" />;
    if (type === 'temperature') return <Thermometer className="h-5 w-5" />;
    if (type === 'voltage' || type === 'load') return <Zap className="h-5 w-5" />;
    return <AlertTriangle className="h-5 w-5" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex bg-zinc-900 border border-zinc-800 p-1 rounded-lg w-fit">
        <button 
          onClick={() => setFilter('active')}
          className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${filter === 'active' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          Pendientes
        </button>
        <button 
          onClick={() => setFilter('resolved')}
          className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${filter === 'resolved' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          Resueltas
        </button>
        <button 
          onClick={() => setFilter('all')}
          className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${filter === 'all' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          Todas
        </button>
      </div>

      {pendingSolicitudes.length > 0 && (
        <div className="space-y-4 mb-8">
          <h3 className="text-lg font-semibold flex items-center gap-2 text-blue-400">
            <Phone className="h-5 w-5" /> Solicitudes Ciudadanas Pendientes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingSolicitudes.map(solicitud => (
              <div key={solicitud.id} className="p-4 rounded-xl border border-blue-900/40 bg-zinc-900 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                     <span className="font-semibold text-blue-300 text-sm flex items-center gap-2">
                       <UserIcon className="w-4 h-4" /> {solicitud.ciudadano}
                     </span>
                     <span className="text-[10px] bg-red-500/20 text-red-500 px-2 py-1 rounded font-bold uppercase">Urgencia Ciudadana</span>
                  </div>
                  <p className="text-sm text-zinc-300 mb-2">{solicitud.descripcion}</p>
                  <p className="text-xs text-zinc-500 flex items-center gap-1">
                     <MapPin className="w-3 h-3" /> {solicitud.ubicacion} • {solicitud.fecha}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-zinc-800 flex justify-end">
                  <div className="flex bg-blue-900/20 rounded-lg border border-blue-900/40 p-1">
                    <select className="bg-transparent text-xs text-blue-300 outline-none px-2 pr-4 border-r border-blue-900/40">
                      <option value="OP-01">Carlos (OP-01)</option>
                      <option value="OP-02">Ana (OP-02)</option>
                      <option value="OP-03">Luis (OP-03)</option>
                    </select>
                    <button 
                      onClick={(e) => {
                         const select = e.currentTarget.previousElementSibling as HTMLSelectElement;
                         asignarOperario(solicitud.id, select.value);
                      }}
                      className="px-3 py-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      Asignar Operario
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          Alertas de Sistema 
        </h3>
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-12 text-zinc-500 bg-zinc-900/30 rounded-xl border border-zinc-800 border-dashed">
            <CheckCircle2 className="mx-auto h-8 w-8 mb-3 opacity-50 text-emerald-500" />
            <p className="text-sm">No hay alertas en esta categoría.</p>
          </div>
        ) : filteredAlerts.map(alert => (
          <div key={alert.id} className={`flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center p-4 rounded-xl border bg-zinc-900/50 ${alert.status === 'resolved' ? 'border-zinc-800 opacity-60' : getUrgencyStyles(alert.urgency)}`}>
            <div className="flex gap-4">
              <div className={`mt-1 p-2 rounded-lg ${alert.status === 'resolved' ? 'bg-zinc-800 text-zinc-500' : ''}`}>
                {getIcon(alert.type, alert.urgency)}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-sm font-semibold">{alert.transformerId}</span>
                  <span className="text-xs text-zinc-500">•</span>
                  <span className="text-sm font-medium">{alert.location}</span>
                </div>
                <p className={`text-sm ${alert.status === 'resolved' ? 'text-zinc-500' : 'text-zinc-300'}`}>
                  {alert.message}
                </p>
                <div className="flex items-center gap-3 mt-2 text-xs">
                  <span className="flex items-center gap-1 text-zinc-500">
                    <Clock className="h-3 w-3" /> {alert.time}
                  </span>
                  <span className={`uppercase font-semibold tracking-wider ${
                    alert.urgency === 'high' ? 'text-red-400' : 
                    alert.urgency === 'medium' ? 'text-amber-400' : 'text-blue-400'
                  }`}>
                    {alert.urgency === 'high' ? 'Alta' : alert.urgency === 'medium' ? 'Media' : 'Baja'}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full border ${
                    alert.status === 'active' ? 'bg-zinc-800 border-zinc-700 text-zinc-300' :
                    alert.status === 'in_process' ? 'bg-amber-900/30 border-amber-500/30 text-amber-400' :
                    'bg-emerald-900/30 border-emerald-500/30 text-emerald-400'
                  }`}>
                    {alert.status === 'active' ? 'Activa' : 
                     alert.status === 'in_process' ? 'En Proceso' : 'Atendida'}
                  </span>
                </div>
              </div>
            </div>
            
            {alert.status !== 'resolved' && (
              <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0 items-center">
                {alert.status === 'active' && (
                  <div className="flex bg-zinc-800 rounded-lg border border-zinc-700 p-1">
                    <select className="bg-transparent text-xs text-zinc-300 outline-none px-2 pr-4 border-r border-zinc-700">
                      <option>Carlos (OP-01)</option>
                      <option>Ana (OP-02)</option>
                      <option>Luis (OP-03)</option>
                    </select>
                    <button 
                      onClick={() => processAlert(alert.id)}
                      className="px-3 py-1 text-xs font-medium hover:bg-zinc-700 text-amber-400 transition-colors"
                    >
                      Asignar y Atender
                    </button>
                  </div>
                )}
                <button 
                  onClick={() => resolveAlert(alert.id)}
                  className="flex-1 sm:flex-none px-3 py-2 text-xs font-medium bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg transition-colors border border-emerald-500/20 flex items-center justify-center gap-1"
                >
                  <CheckCircle2 className="h-3 w-3" /> Resuelta
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
