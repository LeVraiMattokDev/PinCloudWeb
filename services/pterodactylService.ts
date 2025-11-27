import { Server, ServerStatus } from '../types';

// In a real app, this would fetch from the Pterodactyl API URL stored in context
// For this demo, we simulate the async nature and data structure.

const MOCK_SERVERS: Server[] = [
  {
    id: 'srv-01',
    name: 'Survival SMP',
    node: 'Node-NY-1',
    ip: '192.168.1.10',
    port: 25565,
    cpu: 45,
    ram: 2048,
    disk: 10240,
    status: ServerStatus.RUNNING,
    game: 'Minecraft'
  },
  {
    id: 'srv-02',
    name: 'Test Network',
    node: 'Node-DE-2',
    ip: '192.168.1.11',
    port: 25566,
    cpu: 0,
    ram: 512,
    disk: 5120,
    status: ServerStatus.STOPPED,
    game: 'NodeJS'
  },
  {
    id: 'srv-03',
    name: 'Rust PVP',
    node: 'Node-FR-1',
    ip: '192.168.1.12',
    port: 28015,
    cpu: 12,
    ram: 8192,
    disk: 20480,
    status: ServerStatus.RUNNING,
    game: 'Rust'
  }
];

export const fetchServers = async (): Promise<Server[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...MOCK_SERVERS]), 800);
  });
};

export const setServerPowerState = async (serverId: string, signal: 'start' | 'stop' | 'restart'): Promise<ServerStatus> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (signal === 'start') resolve(ServerStatus.RUNNING);
      if (signal === 'stop') resolve(ServerStatus.STOPPED);
      if (signal === 'restart') resolve(ServerStatus.RUNNING);
      resolve(ServerStatus.ERROR);
    }, 1200);
  });
};

export const createServer = async (name: string, game: string): Promise<Server> => {
   return new Promise((resolve) => {
    setTimeout(() => {
        const newServer: Server = {
            id: `srv-${Math.floor(Math.random() * 1000)}`,
            name,
            game: game as any,
            node: 'Node-Auto',
            ip: '10.0.0.X',
            port: 25565 + Math.floor(Math.random() * 100),
            cpu: 0,
            ram: 1024,
            disk: 5000,
            status: ServerStatus.INSTALLING
        };
        resolve(newServer);
    }, 2000);
   });
};

export const getSystemStats = async () => {
    // Simulating Pterodactyl Admin Analytics
    return new Promise<{active: number, revenue: number, nodes: number}>((resolve) => {
        setTimeout(() => resolve({
            active: 142,
            revenue: 4250.00,
            nodes: 8
        }), 600);
    });
}