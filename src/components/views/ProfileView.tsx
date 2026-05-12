import { User, Mail, Phone, Shield, Edit3 } from 'lucide-react';

export function ProfileView({ role = 'jefe' }: { role?: string }) {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-amber-500/20 to-zinc-900 border-b border-zinc-800 relative">
          <div className="absolute -bottom-12 left-6">
            <div className="w-24 h-24 rounded-full border-4 border-zinc-900 bg-zinc-800 flex items-center justify-center relative overflow-hidden">
              <User className="w-12 h-12 text-zinc-500" />
            </div>
          </div>
          <button className="absolute top-4 right-4 px-3 py-1.5 bg-zinc-900/50 hover:bg-zinc-800 text-sm font-medium rounded-lg border border-zinc-700 transition-colors flex items-center gap-2">
            <Edit3 className="w-4 h-4" /> Editar
          </button>
        </div>
        
        <div className="pt-16 pb-6 px-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-zinc-100">
                {role === 'ciudadano' ? 'Juan Pérez' : role === 'operario' ? 'Carlos Operario' : 'Ing. Rodríguez'}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-zinc-400 uppercase tracking-widest font-semibold flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" /> 
                  {role === 'ciudadano' ? 'Ciudadano' : role === 'operario' ? 'Operario Nivel 2' : 'Administrador del Sistema / Jefe de Despacho'}
                </span>
                <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-xs font-semibold">
                  Activo
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-zinc-800">
             <div className="space-y-4">
               <div>
                  <p className="text-xs text-zinc-500 font-semibold uppercase tracking-widest mb-1">Información de Contacto</p>
                  <div className="flex items-center gap-2 text-zinc-300 bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                    <Mail className="w-4 h-4 text-zinc-500" />
                    {role === 'ciudadano' ? 'juan.perez@ciudadano.com' : role === 'operario' ? 'carlos@energia.com' : 'admin@voltwatch.net'}
                  </div>
               </div>
               <div>
                  <div className="flex items-center gap-2 text-zinc-300 bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                    <Phone className="w-4 h-4 text-zinc-500" />
                    +1 234 567 8900
                  </div>
               </div>
             </div>

             <div className="space-y-4">
               <div>
                  <p className="text-xs text-zinc-500 font-semibold uppercase tracking-widest mb-1">Detalles Operativos</p>
                  <div className="bg-zinc-950 p-4 rounded-lg border border-zinc-800 space-y-3">
                     <div className="flex justify-between text-sm">
                       <span className="text-zinc-500">ID Empleado / Usuario</span>
                       <span className="font-mono text-zinc-300">{role === 'ciudadano' ? 'CI-889922' : 'VW-001'}</span>
                     </div>
                     <div className="flex justify-between text-sm">
                       <span className="text-zinc-500">Zona Asignada</span>
                       <span className="text-zinc-300">{role === 'ciudadano' ? 'Distrito Central - Manzana 2' : 'Toda la ciudad'}</span>
                     </div>
                     {role !== 'ciudadano' && (
                       <div className="flex justify-between text-sm">
                         <span className="text-zinc-500">Nivel de Acceso</span>
                         <span className="font-medium text-amber-500">Tier {role === 'jefe' ? '1 (Lectura y Escritura Total)' : '2 (Lectura y Escritura Parcial)'}</span>
                       </div>
                     )}
                  </div>
               </div>
             </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
         <button className="text-red-500 hover:text-red-400 text-sm font-semibold transition-colors">
            Cerrar Sesión en todos los dispositivos
         </button>
      </div>
    </div>
  );
}
