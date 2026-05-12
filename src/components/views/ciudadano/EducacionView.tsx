import React, { useState } from 'react';
import { BookOpen, AlertTriangle, ShieldCheck, Zap, X, PlayCircle, CheckCircle2, Info, ArrowLeft, Gamepad2, BatteryWarning, Cable } from 'lucide-react';

const recursos = [
  {
    id: 1,
    title: '¿Qué hacer en caso de cortocircuito?',
    desc: 'Pasos críticos para proteger a tu familia y tu hogar ante una falla eléctrica repentina.',
    icon: AlertTriangle,
    color: 'text-red-500',
    bg: 'bg-red-500/10'
  },
  {
    id: 2,
    title: 'Primeros Auxilios Eléctricos',
    desc: 'Cómo ayudar a una persona que ha sufrido una descarga eléctrica sin ponerte en riesgo.',
    icon: ShieldCheck,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10'
  },
  {
    id: 3,
    title: 'Ahorro en el Hogar',
    desc: 'Prácticas recomendadas para reducir tu factura y ayudar a la estabilidad de la red.',
    icon: Zap,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10'
  }
];

const articulosDetallados: Record<number, { content: React.ReactNode }> = {
  1: {
     content: (
       <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <p className="text-zinc-300 text-lg">Un cortocircuito puede generar chispas, humo o fuego. Actuar rápidamente es vital para prevenir tragedias y daños a la vivienda.</p>
          
          <div className="bg-zinc-800/50 p-6 rounded-xl border border-zinc-700">
             <h4 className="font-semibold text-xl mb-4 text-red-400">Paso a paso para tu seguridad:</h4>
             <ul className="space-y-4 text-zinc-300">
                <li className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" /> 
                  <span><strong className="text-zinc-100">1. Mantén la calma:</strong> No entres en pánico. Aleja a niños, mascotas y a ti mismo de la zona donde se produjo el chispazo.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" /> 
                  <span><strong className="text-zinc-100">2. Baja el interruptor general:</strong> Dirígete al tablero eléctrico (tacos o breakers) y apaga la energía general inmediatamente.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" /> 
                  <span><strong className="text-zinc-100">3. Nunca uses agua:</strong> Si hay fuego, <strong>NUNCA</strong> intentes apagarlo con agua ya que esta conduce la electricidad. Usa únicamente un extintor de polvo químico seco (Clase C).</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" /> 
                  <span><strong className="text-zinc-100">4. Llama a emergencias:</strong> Usa la sección de Comunidad para solicitar a un operario o llama a los bomberos si las llamas se propagan.</span>
                </li>
             </ul>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl flex items-start gap-4">
             <Info className="w-6 h-6 text-red-400 shrink-0" />
             <p className="text-sm text-red-200"><strong>Peligro:</strong> No intentes reparar los cables por tu cuenta bajo ninguna circunstancia. Podrías sufrir una descarga letal o provocar un incendio mayor.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden relative group bg-zinc-900 border border-zinc-800">
               <img src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80&w=800" alt="Tablero eléctrico" className="w-full h-48 object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
               <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-transparent transition-colors">
                  <PlayCircle className="w-12 h-12 text-white/80 hover:text-white transition-colors cursor-pointer drop-shadow-md" />
               </div>
               <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent pointer-events-none">
                 <p className="text-white font-medium text-sm">Identificación de breakers (Video)</p>
               </div>
            </div>
            
            <div className="rounded-xl overflow-hidden relative bg-zinc-900 border border-zinc-800 p-2">
               <img src="https://images.unsplash.com/photo-1544724569-5f546fd6f2b6?auto=format&fit=crop&q=80&w=800" alt="Uso de extintor" className="w-full h-full object-cover rounded-lg opacity-80" />
               <div className="absolute bottom-4 left-4 right-4 p-2 bg-black/60 backdrop-blur-sm rounded-lg">
                 <p className="text-white font-medium text-xs text-center">Extintor tipo C (Polvo Seco)</p>
               </div>
            </div>
          </div>
       </div>
     )
  },
  2: {
     content: (
       <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <p className="text-zinc-300 text-lg">Actuar correctamente en los primeros minutos tras una electrocución salva vidas. Tu propia seguridad es prioritaria.</p>
          
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-emerald-950/20 p-5 rounded-xl border border-emerald-900/30">
               <h4 className="font-semibold text-emerald-400 mb-3 flex items-center gap-2"><ShieldCheck className="w-5 h-5"/> Qué SÍ hacer</h4>
               <ul className="space-y-2 text-sm text-emerald-100">
                  <li>• Cortar el suministro de energía principal.</li>
                  <li>• Separar a la víctima de la fuente usando un palo de madera seca, plástico o goma gruesa.</li>
                  <li>• Comprobar pulso y respiración de la víctima.</li>
                  <li>• Llamar al 911 y servicios médicos.</li>
                  <li>• Iniciar RCP solo si no hay pulso y estás capacitado.</li>
               </ul>
            </div>
            <div className="bg-red-950/20 p-5 rounded-xl border border-red-900/30">
               <h4 className="font-semibold text-red-400 mb-3 flex items-center gap-2"><AlertTriangle className="w-5 h-5"/> Qué NO hacer</h4>
               <ul className="space-y-2 text-sm text-red-200">
                  <li>• Tocar a alguien que sigue en contacto con la electricidad.</li>
                  <li>• Acercarse si hay agua en el suelo cerca de la víctima.</li>
                  <li>• Usar objetos metálicos o húmedos para separar a la persona.</li>
                  <li>• Dar de beber o comer a la víctima.</li>
                  <li>• Mover a la víctima a menos que haya un peligro inminente (ej. fuego).</li>
               </ul>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden relative group max-w-2xl mx-auto border border-zinc-800">
             <div className="bg-zinc-800 flex items-center justify-center aspect-video relative">
                <PlayCircle className="w-16 h-16 text-emerald-500 hover:scale-110 transition-transform cursor-pointer absolute z-10 drop-shadow-xl" />
                <img src="https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=1000" alt="RCP Training" className="w-full h-full object-cover opacity-40 mix-blend-luminosity" />
             </div>
             <div className="p-4 bg-zinc-900 border-t border-zinc-800">
               <p className="font-medium text-zinc-100">Tutorial RCP Básico para Emergencias Eléctricas</p>
               <p className="text-xs text-zinc-500 mt-1">Duración: 5:30 minutos • Cruz Roja</p>
             </div>
          </div>
       </div>
     )
  },
  3: {
     content: (
       <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <p className="text-zinc-300 text-lg">Optimizar el consumo en casa no solo reduce tu factura a final de mes, sino que también alivia la carga de los transformadores en tu barrio, previniendo apagones.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-center">
               <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-3"><Zap className="w-5 h-5"/></div>
               <h4 className="font-semibold text-zinc-200 mb-1">Iluminación</h4>
               <p className="text-xs text-zinc-500">Cambia focos tradicionales por tecnología LED. Apaga las luces al salir de una habitación.</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-center">
               <div className="w-12 h-12 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center mx-auto mb-3"><Gamepad2 className="w-5 h-5"/></div>
               <h4 className="font-semibold text-zinc-200 mb-1">Electrodomésticos</h4>
               <p className="text-xs text-zinc-500">Desconecta cargadores, TVs y consolas ("vampiros eléctricos") cuando no estén en uso.</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl text-center">
               <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-3"><Info className="w-5 h-5"/></div>
               <h4 className="font-semibold text-zinc-200 mb-1">Climatización</h4>
               <p className="text-xs text-zinc-500">Ajusta tu aire acondicionado a 24°C; cada grado extra consume un 8% más de energía.</p>
            </div>
          </div>
          
          <div className="bg-amber-950/20 border border-amber-900/30 p-6 rounded-xl mt-6">
             <h4 className="font-semibold text-amber-400 mb-2">Desafío Mensual:</h4>
             <p className="text-sm text-zinc-300">Si reduces un 10% de tu consumo eléctrico este mes respecto al mes pasado, VoltWatch te otorgará una medalla de "Ciudadano Sostenible" en tu perfil.</p>
          </div>
       </div>
     )
  }
};

export function EducacionView() {
  const [selectedArticleId, setSelectedArticleId] = useState<number | null>(null);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);

  if (isSimulatorOpen) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto h-[calc(100vh-12rem)] flex flex-col">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSimulatorOpen(false)}
            className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-2xl font-semibold text-blue-400 flex items-center gap-2">
            <Gamepad2 className="w-6 h-6" /> Simulador de Riesgos
          </h2>
        </div>
        
        <div className="flex-1 bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden relative flex items-center justify-center p-6 text-center">
          {/* Mock simulator UI */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500 via-zinc-950 to-zinc-950 pointer-events-none"></div>
          
          <div className="z-10 bg-zinc-900/80 backdrop-blur-sm p-8 rounded-2xl border border-zinc-700 max-w-md w-full animate-in zoom-in duration-300">
             <BatteryWarning className="w-16 h-16 text-yellow-500 mx-auto mb-4 animate-pulse" />
             <h3 className="text-xl font-bold mb-2">Entorno Virtual Iniciando</h3>
             <p className="text-zinc-400 text-sm mb-8">El simulador cargará un escenario aleatorio (Ej. Cable pelado en la cocina). Tendrás 20 segundos para tomar la decisión correcta.</p>
             
             <div className="space-y-3">
               <button className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                 <PlayCircle className="w-5 h-5" /> Iniciar Escenario Fácil
               </button>
               <button className="w-full py-3 px-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                 <Cable className="w-5 h-5" /> Iniciar Escenario Difícil
               </button>
             </div>
          </div>
        </div>
      </div>
    );
  }

  if (selectedArticleId !== null) {
    const articleInfo = recursos.find((r) => r.id === selectedArticleId);
    
    return (
      <div className="space-y-6 max-w-5xl mx-auto">
        <div className="flex items-start gap-4">
          <button 
            onClick={() => setSelectedArticleId(null)}
            className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-100 transition-colors mt-1"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
             <h2 className="text-3xl font-bold text-zinc-100 mb-2">{articleInfo?.title}</h2>
             <p className="text-zinc-400">{articleInfo?.desc}</p>
          </div>
        </div>
        
        <div className="mt-8">
           {articulosDetallados[selectedArticleId]?.content}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto py-8 animate-in fade-in slide-in-from-top-4 duration-500">
        <BookOpen className="w-12 h-12 text-amber-500 mx-auto mb-4" />
        <h2 className="text-3xl font-semibold mb-2">Aprende y Protégete</h2>
        <p className="text-zinc-400">Nuestra biblioteca de guías rápidas para mantener la seguridad en casa y saber cómo actuar en emergencias.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {recursos.map((r) => {
           const Icon = r.icon;
           return (
             <div 
               key={r.id} 
               onClick={() => setSelectedArticleId(r.id)}
               className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:bg-zinc-800/80 transition-all cursor-pointer group hover:border-zinc-600 hover:-translate-y-1"
             >
               <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${r.bg} ${r.color} mb-6 group-hover:scale-110 transition-transform`}>
                 <Icon className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-medium text-zinc-200 mb-3">{r.title}</h3>
               <p className="text-sm text-zinc-500 leading-relaxed mb-6">{r.desc}</p>
               <span className="text-sm font-medium text-amber-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                 Leer artículo &rarr;
               </span>
             </div>
           );
         })}
      </div>

      <div className="mt-12 bg-gradient-to-r from-blue-900/20 to-zinc-900 border border-blue-900/30 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-blue-700/50 transition-colors group">
        <div>
           <h3 className="text-lg font-bold text-blue-400 mb-2 flex items-center gap-2">
             <Gamepad2 className="w-5 h-5" /> Simulador de Riesgos Interactivos
           </h3>
           <p className="text-sm text-zinc-400 max-w-md">Un entorno virtual interactivo donde puedes aprender a identificar y reaccionar ante fallas comunes en electrodomésticos y tableros en casa.</p>
        </div>
        <button 
          onClick={() => setIsSimulatorOpen(true)}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-sm transition-all transform group-hover:scale-105 whitespace-nowrap shadow-lg shadow-blue-900/20"
        >
           Iniciar Simulador
        </button>
      </div>
    </div>
  );
}
