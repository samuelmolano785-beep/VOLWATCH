import { Vote, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const encuestas = [
  {
     id: 1,
     title: 'Proyecto de Iluminación Solar Parque Central',
     desc: '¿Estás de acuerdo con destinar presupuesto de innovación a instalar farolas 100% solares en el parque?',
     votesTotal: 1245,
     voted: false
  },
  {
     id: 2,
     title: 'Horario de Mantenimiento Preventivo',
     desc: 'Para la zona Norte, ¿qué horario prefieres para los mantenimientos mensuales (duración 1hr)?',
     votesTotal: 890,
     voted: true,
     result: 'Madrugada (2:00 AM) - Ganador temporal'
  }
];

export function ParticipacionView() {
  const [polls, setPolls] = useState(encuestas);

  const handleVote = (id: number) => {
     setPolls(polls.map(p => p.id === id ? { ...p, voted: true, votesTotal: p.votesTotal + 1 } : p));
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-xl font-semibold mb-1">Participación Ciudadana</h2>
        <p className="text-sm text-zinc-500">Tu voz importa. Ayuda a decidir sobre proyectos de eficiencia y mejoras en tu zona.</p>
      </div>

      <div className="space-y-6">
         {polls.map(poll => (
            <div key={poll.id} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
               <div className="flex justify-between items-start mb-4">
                 <div>
                    <h3 className="text-lg font-medium text-zinc-200">{poll.title}</h3>
                    <p className="text-sm text-zinc-400 mt-1 max-w-xl">{poll.desc}</p>
                 </div>
                 <div className="flex items-center gap-2 text-zinc-500 bg-zinc-950 px-3 py-1.5 rounded-full border border-zinc-800">
                    <Vote className="w-4 h-4" />
                    <span className="text-xs font-semibold">{poll.votesTotal} votos</span>
                 </div>
               </div>

               {!poll.voted ? (
                 <div className="flex gap-4 mt-6">
                    <button onClick={() => handleVote(poll.id)} className="px-6 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 text-sm font-semibold rounded-lg transition-colors">
                      A Favor
                    </button>
                    <button onClick={() => handleVote(poll.id)} className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-sm font-semibold rounded-lg transition-colors border border-zinc-700">
                      En Contra
                    </button>
                 </div>
               ) : (
                 <div className="mt-6 bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-emerald-500">
                       <CheckCircle2 className="w-5 h-5" />
                       <span className="text-sm font-medium">Has votado en esta iniciativa.</span>
                    </div>
                    {poll.result && (
                       <span className="text-xs text-zinc-400">Tendencia actual: {poll.result}</span>
                    )}
                 </div>
               )}
            </div>
         ))}
      </div>
    </div>
  );
}
