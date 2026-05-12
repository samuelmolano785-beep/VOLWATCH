import React, { useState } from 'react';
import { Send, User as UserIcon } from 'lucide-react';

interface Message {
  id: number;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
}

export function ChatInternoView() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'Centro de Control', text: 'Atención operarios sector Norte, se reporta incremento de carga en TR-1002.', time: '10:05 AM', isMe: false },
    { id: 2, sender: 'Carlos (Operario 3)', text: 'Entendido. Estoy a 5 minutos, voy a revisar.', time: '10:07 AM', isMe: false },
    { id: 3, sender: 'Tú', text: 'Recomiendo llevar ventiladores auxiliares, la temperatura ambiente está alta hoy.', time: '10:10 AM', isMe: true },
    { id: 4, sender: 'Carlos (Operario 3)', text: 'Gracias por el dato, los subo a la camioneta.', time: '10:11 AM', isMe: false },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      setMessages([...messages, {
        id: Date.now(),
        sender: 'Tú',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true
      }]);
      setNewMessage('');
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-zinc-800 bg-zinc-900 flex justify-between items-center">
         <h2 className="font-semibold flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
            Canal General Operarios
         </h2>
         <span className="text-xs text-zinc-500">12 conectados</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
         {messages.map(msg => (
           <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex flex-col max-w-[70%] ${msg.isMe ? 'items-end' : 'items-start'}`}>
                 <span className="text-[10px] text-zinc-500 mb-1 ml-1">{msg.sender} • {msg.time}</span>
                 <div className={`px-4 py-2 rounded-2xl ${msg.isMe ? 'bg-amber-500 text-zinc-950 rounded-tr-sm' : 'bg-zinc-800 text-zinc-200 rounded-tl-sm'}`}>
                    <p className="text-sm">{msg.text}</p>
                 </div>
              </div>
           </div>
         ))}
      </div>

      <form onSubmit={handleSend} className="p-4 bg-zinc-900 border-t border-zinc-800 flex gap-2">
         <input 
           type="text" 
           value={newMessage}
           onChange={e => setNewMessage(e.target.value)}
           placeholder="Escribe un mensaje al equipo..." 
           className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-amber-500"
         />
         <button 
           type="submit" 
           disabled={!newMessage.trim()}
           className="bg-amber-500 text-zinc-950 p-2.5 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-400 transition-colors"
         >
           <Send className="w-4 h-4" />
         </button>
      </form>
    </div>
  );
}
