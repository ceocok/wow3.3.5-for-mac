export enum View {
  DASHBOARD = 'DASHBOARD',
  GUIDE = 'GUIDE',
  CONFIG_GEN = 'CONFIG_GEN',
  AI_SUPPORT = 'AI_SUPPORT',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface MacConfig {
  architecture: 'ARM64' | 'INTEL';
  resolution: string;
  renderScale: number;
  useMetal: boolean;
  windowed: boolean;
  realmlist: string;
}

export interface ServerStatus {
  name: string;
  status: 'Online' | 'Offline' | 'Maintenance';
  players: number;
  latency: number;
}