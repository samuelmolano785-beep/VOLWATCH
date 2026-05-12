import { useState } from 'react';
import { 
  LogOut, 
  Search, 
  Home,
  Zap,
  Bell,
  BarChart3,
  BrainCircuit,
  Settings,
  User,
  Users,
  Menu,
  X,
  BookOpen,
  Vote,
  MessageSquare,
  Award,
  Radio
} from 'lucide-react';
import { HomeView } from './views/HomeView';
import { TransformersView } from './views/TransformersView';
import { AlertsView } from './views/AlertsView';
import { ReportsView } from './views/ReportsView';
import { PredictiveView } from './views/PredictiveView';
import { SettingsView } from './views/SettingsView';
import { ProfileView } from './views/ProfileView';

// Role-specific views
import { CiudadanoHomeView } from './views/ciudadano/CiudadanoHomeView';
import { EducacionView } from './views/ciudadano/EducacionView';
import { ParticipacionView } from './views/ciudadano/ParticipacionView';
import { NoticiasView } from './views/ciudadano/NoticiasView';
import { ComunidadView } from './views/ciudadano/ComunidadView';

import { OperarioHomeView } from './views/operario/OperarioHomeView';
import { OperarioAlertasView } from './views/operario/OperarioAlertasView';
import { RecompensasView } from './views/operario/RecompensasView';
import { ChatInternoView } from './views/operario/ChatInternoView';

const EmpleadosView = () => <div className="p-8 text-center text-zinc-400"><h2>Gestión de Trabajadores</h2><p>Asignación de tareas y monitoreo de empleados.</p></div>;

export function MainLayout({ role, onLogout }: { role: string; onLogout: () => void }) {
  const [currentView, setCurrentView] = useState<string>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Role-based navigation
  let navigation: any[] = [];

  if (role === 'ciudadano') {
    navigation = [
      { id: 'home', name: 'Inicio', icon: Home },
      { id: 'educacion', name: 'Educación', icon: BookOpen },
      { id: 'participacion', name: 'Participación', icon: Vote },
      { id: 'noticias', name: 'Noticias', icon: Radio },
      { id: 'comunidad', name: 'Comunidad / Solicitar', icon: MessageSquare },
      { id: 'settings', name: 'Configuración', icon: Settings },
      { id: 'profile', name: 'Perfil', icon: User },
    ];
  } else if (role === 'operario') {
    navigation = [
      { id: 'home', name: 'Desempeño', icon: Home },
      { id: 'alertas', name: 'Trabajos y Alertas', icon: Bell },
      { id: 'recompensas', name: 'Recompensas', icon: Award },
      { id: 'chat', name: 'Chat Interno', icon: MessageSquare },
      { id: 'settings', name: 'Configuración', icon: Settings },
      { id: 'profile', name: 'Perfil', icon: User },
    ];
  } else {
    // jefe
    navigation = [
      { id: 'home', name: 'Inicio', icon: Home },
      { id: 'transformers', name: 'Transformadores', icon: Zap },
      { id: 'alerts', name: 'Alertas', icon: Bell },
      { id: 'empleados', name: 'Empleados', icon: Users },
      { id: 'reports', name: 'Reportes', icon: BarChart3 },
      { id: 'predictive', name: 'Predictivo', icon: BrainCircuit },
      { id: 'settings', name: 'Configuración', icon: Settings },
      { id: 'profile', name: 'Perfil', icon: User },
    ];
  }

  const renderView = () => {
    if (role === 'ciudadano') {
      switch (currentView) {
        case 'home': return <CiudadanoHomeView />;
        case 'educacion': return <EducacionView />;
        case 'participacion': return <ParticipacionView />;
        case 'noticias': return <NoticiasView />;
        case 'comunidad': return <ComunidadView />;
        // Settings and Profile adapted inside their components via `role` prop
        case 'settings': return <SettingsView role={role} />;
        case 'profile': return <ProfileView role={role} />;
        default: return <CiudadanoHomeView />;
      }
    } else if (role === 'operario') {
      switch (currentView) {
        case 'home': return <OperarioHomeView />;
        case 'alertas': return <OperarioAlertasView />;
        case 'recompensas': return <RecompensasView />;
        case 'chat': return <ChatInternoView />;
        // Settings and Profile adapted inside their components via `role` prop
        case 'settings': return <SettingsView role={role} />;
        case 'profile': return <ProfileView role={role} />;
        default: return <OperarioHomeView />;
      }
    } else {
       // jefe
       switch (currentView) {
          case 'home': return <HomeView onNavigate={(view) => setCurrentView(view)} />;
          case 'transformers': return <TransformersView />;
          case 'alerts': return <AlertsView />;
          case 'empleados': return <EmpleadosView />;
          case 'reports': return <ReportsView />;
          case 'predictive': return <PredictiveView />;
          // Settings and Profile adapted inside their components via `role` prop
          case 'settings': return <SettingsView role={role} />;
          case 'profile': return <ProfileView role={role} />;
          default: return <HomeView onNavigate={(view) => setCurrentView(view)} />;
       }
    }
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 font-sans overflow-hidden">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-zinc-800 bg-zinc-950 transition-transform duration-300 lg:static lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center justify-between px-6 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-500/10 text-amber-500">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-semibold tracking-wide">VoltWatch</h1>
              <p className="text-[10px] text-zinc-500 uppercase font-bold">{role}</p>
            </div>
          </div>
          <button className="lg:hidden text-zinc-500" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col justify-between h-[calc(100%-4rem)] py-4">
          <nav className="space-y-1 px-3">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-amber-500/10 text-amber-500' 
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="px-3">
            <button 
              onClick={onLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-500 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
            >
              <LogOut className="h-4 w-4" />
              Cerrar Sesión
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-950 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden text-zinc-400 hover:text-zinc-100"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <h2 className="text-lg font-medium capitalize hidden sm:block">
              {navigation.find(n => n.id === currentView)?.name}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input 
                type="text" 
                placeholder="Buscar (ID, Ubicación)..." 
                className="h-9 w-64 rounded-full border border-zinc-800 bg-zinc-900 pl-9 pr-4 text-sm focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors placeholder:text-zinc-600"
              />
            </div>
            
            <button className="relative flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-100">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-amber-500 ring-2 ring-zinc-950"></span>
            </button>
          </div>
        </header>

        {/* View Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-zinc-950">
          {renderView()}
        </main>
      </div>
    </div>
  );
}
