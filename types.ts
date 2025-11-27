export enum UserRole {
  GUEST = 'GUEST',
  CLIENT = 'CLIENT',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  balance: number;
}

export enum ServerStatus {
  RUNNING = 'running',
  STOPPED = 'stopped',
  STARTING = 'starting',
  ERROR = 'error',
  INSTALLING = 'installing'
}

export interface Server {
  id: string;
  name: string;
  node: string;
  ip: string;
  port: number;
  cpu: number; // Percentage
  ram: number; // MB
  disk: number; // MB
  status: ServerStatus;
  game: 'Minecraft' | 'NodeJS' | 'Python' | 'Rust';
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  cpu: string;
  ram: string;
  disk: string;
  description: string;
  popular?: boolean;
}

export interface PterodactylConfig {
  url: string;
  clientApiKey: string;
  adminApiKey: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}