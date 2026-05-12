import React, { useState } from 'react';
import { Eye, EyeOff, Zap, Shield, User, HardHat } from 'lucide-react';

export function Login({ onLogin, onForgot }: { onLogin: (role: string) => void; onForgot: () => void }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('ciudadano');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(role);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-zinc-950 p-4 font-sans text-zinc-100 overflow-y-auto">
      <div className="w-full max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl my-8">
        <div className="mb-6 flex flex-col items-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-500">
            <Zap className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">VoltWatch</h1>
          <p className="text-sm font-medium tracking-wide text-zinc-500 uppercase mt-1">Gestión de Transformadores</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-xs font-semibold text-zinc-400 uppercase tracking-widest">
               Perfil de Acceso
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setRole('ciudadano')}
                className={`flex flex-col items-center justify-center gap-1 sm:gap-2 rounded-lg border p-2 transition-colors ${role === 'ciudadano' ? 'border-amber-500 bg-amber-500/10 text-amber-500' : 'border-zinc-800 bg-zinc-950 text-zinc-500 hover:bg-zinc-800'}`}
              >
                <User className="h-4 w-4" />
                <span className="text-[10px] sm:text-xs font-medium">Ciudadano</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('operario')}
                className={`flex flex-col items-center justify-center gap-1 sm:gap-2 rounded-lg border p-2 transition-colors ${role === 'operario' ? 'border-amber-500 bg-amber-500/10 text-amber-500' : 'border-zinc-800 bg-zinc-950 text-zinc-500 hover:bg-zinc-800'}`}
              >
                <HardHat className="h-4 w-4" />
                <span className="text-[10px] sm:text-xs font-medium">Operario</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('jefe')}
                className={`flex flex-col items-center justify-center gap-1 sm:gap-2 rounded-lg border p-2 transition-colors ${role === 'jefe' ? 'border-amber-500 bg-amber-500/10 text-amber-500' : 'border-zinc-800 bg-zinc-950 text-zinc-500 hover:bg-zinc-800'}`}
              >
                <Shield className="h-4 w-4" />
                <span className="text-[10px] sm:text-xs font-medium">Jefe</span>
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 mt-4 block text-xs font-semibold text-zinc-400 uppercase tracking-widest">
              Usuario / Correo
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
              placeholder={role === 'ciudadano' ? "tu@correo.com" : "admin@energia.com"}
              required
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest">
                Contraseña
              </label>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors pr-10"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-500 hover:text-zinc-300"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {!isRegistering && (
            <div className="flex justify-end mt-1">
               <button
                  type="button"
                  onClick={onForgot}
                  className="text-xs text-amber-500 hover:text-amber-400 hover:underline transition-colors"
                >
                  ¿Olvidó su contraseña?
                </button>
            </div>
          )}

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-amber-500 px-4 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-400 transition-colors"
          >
            {isRegistering ? 'Crear Cuenta' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-zinc-500">
          {isRegistering ? '¿Ya tienes una cuenta?' : '¿No tienes cuenta?'}
          {' '}
          <button
            type="button"
            onClick={() => setIsRegistering(!isRegistering)}
            className="font-medium text-amber-500 hover:text-amber-400 hover:underline"
          >
            {isRegistering ? 'Iniciar sesión' : 'Registrarse'}
          </button>
        </div>
      </div>
    </div>
  );
}
