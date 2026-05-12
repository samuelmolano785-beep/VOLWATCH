import React, { useState } from 'react';
import { MessageSquare, UserPlus } from 'lucide-react';
import { useSensorData } from '../../../context/SensorContext';

export function ComunidadView() {
  const [solicitudEnviada, setSolicitudEnviada] = useState(false);
  const [desc, setDesc] = useState('');
  const { createSolicitud } = useSensorData();

  const handleSolicitar = (e: React.FormEvent) => {
    e.preventDefault();
    if (desc.trim()) {
      createSolicitud(desc, 'Sector Centro - Casa 45 (Ciudadano)');
      setSolicitudEnviada(true);
      setDesc('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-xl font-semibold mb-1">Comunidad y Soporte Operativo</h2>
        <p className="text-sm text-zinc-500">Conecta con tus vecinos o solicita directamente la asistencia de un operario técnico.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {/* Foro / Chat */}
         <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl flex flex-col h-[500px]">
            <div className="p-4 border-b border-zinc-800 bg-zinc-900 flex justify-between items-center rounded-t-xl">
               <h3 className="font-medium text-zinc-200 flex items-center gap-2">
                 <MessageSquare className="w-4 h-4 text-zinc-400" /> Foro Vecinal Zona Centro
               </h3>
            </div>
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
               {/* Mock messages */}
               <div className="bg-zinc-800/50 p-3 rounded-lg w-[85%]">
                 <p className="text-xs text-zinc-500 font-medium mb-1">María (Calle 4) • Hace 1 hora</p>
                 <p className="text-sm text-zinc-300">Hay una rama tocando el cableado cerca al parque. Tengan cuidado.</p>
               </div>
               <div className="bg-zinc-800/50 p-3 rounded-lg w-[85%]">
                 <p className="text-xs text-zinc-500 font-medium mb-1">José (Av. Sur) • Hace 30 min</p>
                 <p className="text-sm text-zinc-300">¿Alguien sabe a qué hora vuelve la luz en la manzana 2?</p>
               </div>
               <div className="bg-amber-900/20 border border-amber-500/20 p-3 rounded-lg w-[85%] ml-auto">
                 <p className="text-xs text-amber-500 font-medium mb-1">Moderador VoltWatch • Hace 10 min</p>
                 <p className="text-sm text-zinc-300">Hola José, mantenimiento durará unos 15 minutos más. Gracias por la paciencia.</p>
               </div>
            </div>
            <div className="p-4 border-t border-zinc-800 bg-zinc-900 rounded-b-xl flex gap-2">
               <input type="text" placeholder="Escribe al foro..." className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm focus:border-amber-500 focus:outline-none" />
               <button className="bg-amber-500 text-zinc-950 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-amber-400">Enviar</button>
            </div>
         </div>

         {/* Solicitar Operario */}
         <div className="bg-blue-950/10 border border-blue-900/30 rounded-xl p-6 flex flex-col justify-center">
            <div className="w-16 h-16 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center mb-6">
              <UserPlus className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-zinc-100 mb-2">Solicitar Asistencia Técnica</h3>
            <p className="text-sm text-zinc-400 mb-8 max-w-sm">Si tienes una falla en tu acometida, observas chispas en el poste o requieres revisión directa, solicita un operario aquí. Una unidad será asignada lo antes posible.</p>
            
            {!solicitudEnviada ? (
              <form onSubmit={handleSolicitar} className="space-y-4">
                 <textarea 
                   placeholder="Describe brevemente el problema (Ej: Chispas en el poste frente al número 45)..." 
                   required 
                   rows={3} 
                   value={desc}
                   onChange={e => setDesc(e.target.value)}
                   className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm focus:border-blue-500 focus:outline-none"></textarea>
                 <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg font-semibold text-sm transition-colors">
                   Solicitar Operario Ahora
                 </button>
              </form>
            ) : (
              <div className="bg-emerald-950/30 border border-emerald-900/50 p-6 rounded-xl text-center">
                 <h4 className="font-medium text-emerald-400 mb-2">Solicitud Enviada con Éxito</h4>
                 <p className="text-xs text-emerald-500/80">Un operario ha sido notificado y se dirigirá a la zona. Te notificaremos al llegar.</p>
                 <button onClick={() => setSolicitudEnviada(false)} className="mt-4 text-xs font-semibold text-zinc-400 hover:text-zinc-200">Nueva solicitud</button>
              </div>
            )}
         </div>
      </div>
    </div>
  );
}
