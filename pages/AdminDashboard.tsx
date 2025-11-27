import React, { useEffect, useState } from 'react';
import { useAuth, useConfig } from '../App';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Server, Settings, Users, LogOut, Power, RotateCw, Square } from 'lucide-react';
import { fetchServers, getSystemStats, setServerPowerState } from '../services/pterodactylService';
import { ServerStatus } from '../types';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const AdminDashboard = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [stats, setStats] = useState<any>({ active: 0, revenue: 0, nodes: 0 });
    const [servers, setServers] = useState<any[]>([]);

    useEffect(() => {
        getSystemStats().then(setStats);
        fetchServers().then(setServers);
    }, []);

    const handlePower = async (id: string, action: 'start' | 'stop' | 'restart') => {
        // Optimistic update
        setServers(prev => prev.map(s => s.id === id ? { 
            ...s, 
            status: action === 'stop' ? ServerStatus.STOPPED : ServerStatus.RUNNING 
        } : s));
        await setServerPowerState(id, action);
    };

    // Mock revenue data
    const revenueData = [
        { name: 'Jan', value: 2000 },
        { name: 'Feb', value: 2500 },
        { name: 'Mar', value: 2200 },
        { name: 'Apr', value: 3500 },
        { name: 'May', value: 4250 },
    ];

    return (
        <div className="flex min-h-screen bg-dark-900">
            {/* Sidebar */}
            <aside className="w-64 bg-dark-800 border-r border-white/5">
                <div className="p-6">
                    <h2 className="text-xl font-bold text-white">PinCloud <span className="text-brand-500 text-xs uppercase ml-1">Admin</span></h2>
                </div>
                <nav className="mt-4 px-4 space-y-2">
                    <Link to="/admin" className="flex items-center gap-3 px-4 py-3 bg-brand-600 text-white rounded-lg">
                        <LayoutDashboard size={20} /> Dashboard
                    </Link>
                    <Link to="/admin" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-dark-700 rounded-lg">
                        <Server size={20} /> All Servers
                    </Link>
                    <Link to="/admin/settings" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-dark-700 rounded-lg">
                        <Settings size={20} /> API Settings
                    </Link>
                    <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-dark-700 rounded-lg mt-10">
                        <LogOut size={20} /> Logout
                    </button>
                </nav>
            </aside>

            {/* Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                <h1 className="text-2xl font-bold text-white mb-8">System Overview</h1>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard title="Active Servers" value={stats.active} icon={<Server className="text-brand-400" />} />
                    <StatCard title="Monthly Revenue" value={`$${stats.revenue}`} icon={<span className="text-green-400 font-bold">$</span>} />
                    <StatCard title="Healthy Nodes" value={stats.nodes} icon={<div className="w-3 h-3 rounded-full bg-green-500"></div>} />
                </div>

                {/* Revenue Chart */}
                <div className="bg-dark-800 rounded-xl p-6 border border-white/5 mb-8">
                    <h3 className="text-lg font-bold text-white mb-4">Revenue Growth</h3>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="name" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155' }} />
                                <Area type="monotone" dataKey="value" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Server Table */}
                <div className="bg-dark-800 rounded-xl border border-white/5 overflow-hidden">
                    <div className="p-6 border-b border-white/5">
                        <h3 className="text-lg font-bold text-white">Recent Deployments</h3>
                    </div>
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="bg-dark-900 text-gray-200">
                            <tr>
                                <th className="px-6 py-3">Server Name</th>
                                <th className="px-6 py-3">Node</th>
                                <th className="px-6 py-3">Resources</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {servers.map((s) => (
                                <tr key={s.id} className="hover:bg-dark-700/50">
                                    <td className="px-6 py-4 font-medium text-white">{s.name}</td>
                                    <td className="px-6 py-4">{s.node}</td>
                                    <td className="px-6 py-4">{s.ram}MB / {s.disk}MB</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-xs border uppercase font-bold ${s.status === 'running' ? 'border-green-500/20 text-green-400 bg-green-500/10' : 'border-red-500/20 text-red-400 bg-red-500/10'}`}>
                                            {s.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button 
                                                onClick={() => handlePower(s.id, 'start')}
                                                disabled={s.status === ServerStatus.RUNNING || s.status === ServerStatus.STARTING}
                                                className="p-1.5 rounded bg-green-500/10 text-green-400 hover:bg-green-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                                title="Start Server"
                                            >
                                                <Power size={16} />
                                            </button>
                                            <button 
                                                onClick={() => handlePower(s.id, 'restart')}
                                                className="p-1.5 rounded bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                                title="Restart Server"
                                            >
                                                <RotateCw size={16} />
                                            </button>
                                            <button 
                                                onClick={() => handlePower(s.id, 'stop')}
                                                disabled={s.status === ServerStatus.STOPPED}
                                                className="p-1.5 rounded bg-red-500/10 text-red-400 hover:bg-red-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                                title="Stop Server"
                                            >
                                                <Square size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

const StatCard = ({ title, value, icon }: any) => (
    <div className="bg-dark-800 p-6 rounded-xl border border-white/5 flex items-center justify-between">
        <div>
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-3xl font-bold text-white mt-1">{value}</p>
        </div>
        <div className="p-3 bg-dark-700 rounded-lg">
            {icon}
        </div>
    </div>
);