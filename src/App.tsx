/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { Login } from './components/Login';
import { MainLayout } from './components/MainLayout';
import { Recovery } from './components/Recovery';
import { SensorProvider } from './context/SensorContext';

type AppState = 'login' | 'dashboard' | 'recovery';
type UserRole = 'ciudadano' | 'operario' | 'jefe' | null;

export default function App() {
  const [appState, setAppState] = useState<AppState>('login');
  const [userRole, setUserRole] = useState<UserRole>(null);

  const handleLogin = (role: string) => {
    setUserRole(role as UserRole);
    setAppState('dashboard');
  };

  const handleLogout = () => {
    setUserRole(null);
    setAppState('login');
  };

  return (
    <SensorProvider>
      {appState === 'login' && (
        <Login 
          onLogin={handleLogin} 
          onForgot={() => setAppState('recovery')} 
        />
      )}
      {appState === 'recovery' && (
        <Recovery 
          onBack={() => setAppState('login')} 
        />
      )}
      {appState === 'dashboard' && userRole && (
        <MainLayout 
          role={userRole}
          onLogout={handleLogout} 
        />
      )}
    </SensorProvider>
  );
}
