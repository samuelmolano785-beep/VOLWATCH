export type TransformerStatus = 'ok' | 'overheating' | 'overvoltage' | 'lightning_risk' | 'leakage' | 'fire_risk';

export interface Transformer {
  id: string;
  name: string;
  status: TransformerStatus;
  load: number;
  voltage: number;
  temperature: number;
  lastUpdate: string;
}

export interface Alert {
  id: string;
  transformerId: string;
  location: string;
  type: string;
  urgency: 'high' | 'medium' | 'low';
  message: string;
  time: string;
  status: 'active' | 'in_process' | 'resolved';
}

export interface Decision {
  id: string;
  time: string;
  transformerId: string;
  action: string;
  description: string;
}
