import React, { createContext, useContext, useState, useEffect } from 'react';
import { Transformer, Alert, Decision } from '../types';

export interface Solicitud {
  id: string;
  ciudadano: string;
  descripcion: string;
  estado: 'pendiente' | 'asignada' | 'resuelta';
  fecha: string;
  operarioId?: string;
  ubicacion: string;
}

interface SensorContextType {
  transformers: Transformer[];
  alerts: Alert[];
  decisions: Decision[];
  solicitudes: Solicitud[];
  resolveAlert: (id: string) => void;
  processAlert: (id: string) => void;
  createSolicitud: (descripcion: string, ubicacion: string) => void;
  asignarOperario: (solicitudId: string, operarioId: string) => void;
  resolverSolicitud: (solicitudId: string) => void;
}

const SensorContext = createContext<SensorContextType | undefined>(undefined);

const initialTransformers: Transformer[] = [
  { id: 'TR-1001', name: 'Subestación Centro', status: 'ok', load: 45, voltage: 13.2, temperature: 45, lastUpdate: 'Hace instantes' },
  { id: 'TR-1002', name: 'Sector Industrial Norte', status: 'overheating', load: 92, voltage: 13.1, temperature: 92, lastUpdate: 'Hace instantes' },
  { id: 'TR-1003', name: 'Zona Residencial Este', status: 'overvoltage', load: 88, voltage: 14.8, temperature: 55, lastUpdate: 'Hace instantes' },
  { id: 'TR-1004', name: 'Cerro Alto (Torre 4)', status: 'lightning_risk', load: 60, voltage: 13.2, temperature: 48, lastUpdate: 'Hace instantes' },
  { id: 'TR-1005', name: 'Parque Comercial', status: 'leakage', load: 75, voltage: 12.8, temperature: 60, lastUpdate: 'Hace instantes' },
  { id: 'TR-1006', name: 'Valle Verde (Antiguo)', status: 'fire_risk', load: 105, voltage: 13.6, temperature: 105, lastUpdate: 'Hace instantes' },
  { id: 'TR-1007', name: 'Planta de Bombeo', status: 'ok', load: 30, voltage: 13.2, temperature: 42, lastUpdate: 'Hace instantes' },
  { id: 'TR-1008', name: 'Ampliación Sur', status: 'ok', load: 50, voltage: 13.3, temperature: 43, lastUpdate: 'Hace instantes' },
];

const initialAlerts: Alert[] = [
  { id: 'AL-001', transformerId: 'TR-1006', location: 'Valle Verde (Antiguo)', type: 'fire', urgency: 'high', message: 'Humo detectado, temperatura excede 100°C. Posible incendio.', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), status: 'active' },
  { id: 'AL-002', transformerId: 'TR-1002', location: 'Sector Industrial Norte', type: 'temperature', urgency: 'high', message: 'Recalentamiento rápido. Tasa de incremento +5°C/min.', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), status: 'active' },
];

const initialDecisions: Decision[] = [
  { id: 'DEC-001', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), transformerId: 'TR-1006', action: 'Desconexión Automática (Smart Trip)', description: 'Se desconectó el circuito para prevenir explosión por fuego inminente en Valle Verde.' },
  { id: 'DEC-002', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), transformerId: 'TR-1002', action: 'Activación de Ventilación Forzada', description: 'Sistema de enfriamiento de emergencia activado debido a superación del umbral de 90°C.'}
];

export const SensorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transformers, setTransformers] = useState<Transformer[]>(initialTransformers);
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [decisions, setDecisions] = useState<Decision[]>(initialDecisions);
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);

  const createSolicitud = (descripcion: string, ubicacion: string) => {
    const newSolicitud: Solicitud = {
      id: `SOL-${Date.now()}`,
      ciudadano: 'Juan Pérez (CI-889922)',
      descripcion,
      ubicacion,
      estado: 'pendiente',
      fecha: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    setSolicitudes(prev => [newSolicitud, ...prev]);
  };

  const asignarOperario = (solicitudId: string, operarioId: string) => {
    setSolicitudes(prev => prev.map(s => s.id === solicitudId ? { ...s, estado: 'asignada', operarioId } : s));
  };

  const resolverSolicitud = (solicitudId: string) => {
    setSolicitudes(prev => prev.map(s => s.id === solicitudId ? { ...s, estado: 'resuelta' } : s));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTransformers(prev => prev.map(tr => {
        let newTemp = tr.temperature + (Math.random() * 2 - 1);
        let newVolt = tr.voltage + (Math.random() * 0.2 - 0.1);
        let newLoad = tr.load + (Math.random() * 4 - 2);

        // If load/voltage is very low (e.g. disconnected/reduced), cool down faster
        if (tr.load < 20) {
          newTemp -= 1.5;
        }

        newLoad = Math.max(0, Math.min(110, newLoad));
        newTemp = Math.max(30, Math.min(120, newTemp));
        
        let newStatus = tr.status;
        
        if (newTemp >= 100 && tr.status !== 'fire_risk') {
           newStatus = 'fire_risk';
           const autoAction: Decision = { 
             id: `DEC-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`, 
             time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'}), 
             transformerId: tr.id, 
             action: 'Desconexión de Emergencia', 
             description: `Temperatura crítica (${newTemp.toFixed(1)}°C). El sistema cortó el suministro eléctrico de forma autónoma.`
           };
           setDecisions(d => [autoAction, ...d].slice(0, 20));
           newLoad = 0;
           newVolt = 0;
        } else if (newTemp > 85 && newTemp < 100) {
           newStatus = 'overheating';
           // If we are overheating and load/voltage is still high, drop them automatically
           if (newLoad > 30 || newVolt > 10) {
             // Only log decision occasionally to avoid spam
             if (Math.random() > 0.5) {
               const autoAction: Decision = { 
                 id: `DEC-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`, 
                 time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'}), 
                 transformerId: tr.id, 
                 action: 'Reducción de Voltaje y Carga', 
                 description: `Recalentamiento detectado (${newTemp.toFixed(1)}°C). Tensión disminuida para estabilizar temperatura sin intervención de operador.`
               };
               setDecisions(d => [autoAction, ...d].slice(0, 20));
             }
             newLoad -= 25; // Reduce load drastically
             newVolt -= 1.5; // Reduce voltage
           }
        } else if (newVolt > 14.5 && newStatus === 'ok') {
            newStatus = 'overvoltage';
            const autoAction: Decision = { 
               id: `DEC-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`, 
               time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'}), 
               transformerId: tr.id, 
               action: 'Regulación de Tap Automática', 
               description: `Tensión superior a 14.5kV. Ajuste inteligente reduciendo voltios.`
            };
            setDecisions(d => [autoAction, ...d].slice(0, 20));
            newVolt -= 0.8;
        }

        // Recover to ok status if things stabilized
        if (tr.status !== 'ok' && newTemp < 60 && newLoad < 80 && newVolt < 13.8 && newVolt > 12.5) {
            newStatus = 'ok';
        }

        // Keep 0 bounds if we shut down
        newLoad = Math.max(0, newLoad);
        newVolt = Math.max(0, newVolt);

        return {
          ...tr,
          temperature: parseFloat(newTemp.toFixed(1)),
          voltage: parseFloat(newVolt.toFixed(1)),
          load: parseFloat(newLoad.toFixed(1)),
          status: newStatus,
          lastUpdate: 'Hace instantes'
        };
      }));
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const resolveAlert = (id: string) => setAlerts(a => a.map(alert => alert.id === id ? { ...alert, status: 'resolved' } : alert));
  const processAlert = (id: string) => setAlerts(a => a.map(alert => alert.id === id ? { ...alert, status: 'in_process' } : alert));

  return (
    <SensorContext.Provider value={{ transformers, alerts, decisions, solicitudes, resolveAlert, processAlert, createSolicitud, asignarOperario, resolverSolicitud }}>
      {children}
    </SensorContext.Provider>
  );
};

export const useSensorData = () => {
  const context = useContext(SensorContext);
  if (!context) throw new Error("useSensorData must be used within SensorProvider");
  return context;
};
