import React, { useState } from 'react';
import { Zap, ArrowLeft } from 'lucide-react';

export function Recovery({ onBack }: { onBack: () => void }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-zinc-950 p-4 font-sans text-zinc-100">
      <div className="w-full max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl relative">
        <button 
          onClick={onBack}
          className="absolute top-6 left-6 text-zinc-500 hover:text-zinc-300 transition-colors"
          aria-label="Volver"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        
        <div className="mb-8 flex flex-col items-center mt-6">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800 text-zinc-400">
             <Zap className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-center">Recuperar Contraseña</h2>
          <p className="mt-2 text-center text-sm text-zinc-400">
            Ingrese su correo electrónico asociado a la empresa de energía.
          </p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-semibold text-zinc-400 uppercase tracking-widest">
                Correo Electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
                placeholder="operador@energia.com"
                required
              />
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-zinc-100 px-4 py-3 text-sm font-semibold text-zinc-900 hover:bg-white transition-colors"
            >
              Enviar link de recuperación
            </button>
          </form>
        ) : (
          <div className="text-center bg-zinc-950 border border-zinc-800 rounded-lg p-6">
            <p className="text-sm text-green-400">
              Se ha enviado un enlace de recuperación a <strong>{email}</strong>. Por favor revise su bandeja de entrada.
            </p>
            <button
              onClick={onBack}
              className="mt-6 w-full rounded-lg bg-zinc-800 px-4 py-3 text-sm font-medium text-zinc-100 hover:bg-zinc-700 transition-colors"
            >
              Volver al Inicio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
