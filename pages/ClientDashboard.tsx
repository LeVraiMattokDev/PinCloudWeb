import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { Server, ServerStatus, ChatMessage } from '../types';
import { fetchServers, setServerPowerState, createServer } from '../services/pterodactylService';
import { generateSupportResponse } from '../services/geminiService';
import { Power, RotateCw, Square, Terminal, Plus, MessageSquare, Send, Server as ServerIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const ClientDashboard = () => {
  const { user, logout } = useAuth();
  const [servers, setServers] = useState<Server[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'servers' | 'order' | 'support'>('servers');
  const navigate = useNavigate();

  useEffect(() => {
    fetchServers().then(data => {
      setServers(data);
      setLoading(false);
    });
  }, []);

  const handlePower = async (id: string, action: 'start' | 'stop' | 'restart') => {
    // Optimistic update
    setServers(prev => prev.map(s => s.id === id ? { ...s, status: action === 'stop' ? ServerStatus.STOPPED : ServerStatus.RUNNING } : s));
    await setServerPowerState(id, action);
  };

  const handleCreate = async () => {
      setLoading(true);
      const newServer = await createServer("My New Server", "Minecraft");
      setServers([...servers, newServer]);
      setView('servers');
      setLoading(false);
  }

  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-dark-800 border-r border-white/5 flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-600 rounded flex items-center justify-center">PC</div>
            PinCloud
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <SidebarItem icon={<ServerIcon />} label="My Servers" active={view === 'servers'} onClick={() => setView('servers')} />
          <SidebarItem icon={<Plus />} label="Order Service" active={view === 'order'} onClick={() => setView('order')} />
          <SidebarItem icon={<MessageSquare />} label="AI Support" active={view === 'support'} onClick={() => setView('support')} />
        </nav>
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-brand-900 flex items-center justify-center text-brand-300 font-bold">
              {user?.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-white">{user?.name}</p>
              <p className="text-xs text-gray-400">${user?.balance.toFixed(2)}</p>
            </div>
          </div>
          <button onClick={() => { logout(); navigate('/'); }} className="w-full py-2 text-sm text-gray-400 hover:text-white bg-dark-700/50 hover:bg-dark-700 rounded transition">
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <header className="bg-dark-800/50 backdrop-blur border-b border-white/5 p-6">
          <h2 className="text-2xl font-bold text-white">
            {view === 'servers' && 'My Servers'}
            {view === 'order' && 'Order New Service'}
            {view === 'support' && 'AI Support Center'}
          </h2>
        </header>

        <main className="p-6">
          {view === 'servers' && (
             loading ? <div className="text-center mt-20 text-gray-400">Loading your infrastructure...</div> :
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {servers.map(server => (
                    <ServerCard key={server.id} server={server} onPower={handlePower} />
                ))}
             </div>
          )}

          {view === 'order' && (
             <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Mock Pricing Cards re-used logic */}
                    <OrderCard title="Minecraft Starter" price={5} onClick={handleCreate} />
                    <OrderCard title="Rust Power" price={15} onClick={handleCreate} />
                    <OrderCard title="VPS General" price={10} onClick={handleCreate} />
                </div>
             </div>
          )}

          {view === 'support' && <SupportChat />}
        </main>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }: any) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      active ? 'bg-brand-600 text-white' : 'text-gray-400 hover:bg-dark-700 hover:text-white'
    }`}
  >
    {React.cloneElement(icon, { size: 20 })}
    <span className="font-medium">{label}</span>
  </button>
);

const ServerCard = ({ server, onPower }: { server: Server, onPower: (id: string, action: any) => void }) => {
    const isRunning = server.status === ServerStatus.RUNNING;
    
    // Mock chart data for this server
    const data = [
        { name: '1', usage: Math.random() * 100 },
        { name: '2', usage: Math.random() * 100 },
        { name: '3', usage: Math.random() * 100 },
        { name: '4', usage: isRunning ? (server.cpu > 0 ? server.cpu : Math.random() * 60) : 0 },
        { name: '5', usage: isRunning ? (server.cpu > 0 ? server.cpu : Math.random() * 60) : 0 },
    ];

    return (
        <div className="glass-panel rounded-xl p-5 flex flex-col gap-4">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-lg font-bold text-white">{server.name}</h3>
                    <p className="text-xs text-gray-400">{server.ip}:{server.port}</p>
                </div>
                <StatusBadge status={server.status} />
            </div>
            
            <div className="h-24 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <Bar dataKey="usage" radius={[2, 2, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.usage > 80 ? '#ef4444' : '#0ea5e9'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm text-gray-300">
                <div className="bg-dark-900/50 p-2 rounded">
                    <span className="text-xs text-gray-500 block">RAM</span>
                    {server.ram}MB
                </div>
                <div className="bg-dark-900/50 p-2 rounded">
                    <span className="text-xs text-gray-500 block">DISK</span>
                    {server.disk}MB
                </div>
            </div>

            <div className="flex gap-2 mt-auto">
                <button onClick={() => onPower(server.id, 'start')} disabled={isRunning} className="flex-1 bg-green-600/20 text-green-400 hover:bg-green-600/30 py-2 rounded flex justify-center disabled:opacity-50">
                    <Power size={18} />
                </button>
                <button onClick={() => onPower(server.id, 'restart')} className="flex-1 bg-yellow-600/20 text-yellow-400 hover:bg-yellow-600/30 py-2 rounded flex justify-center">
                    <RotateCw size={18} />
                </button>
                <button onClick={() => onPower(server.id, 'stop')} disabled={!isRunning} className="flex-1 bg-red-600/20 text-red-400 hover:bg-red-600/30 py-2 rounded flex justify-center disabled:opacity-50">
                    <Square size={18} />
                </button>
                <button className="flex-1 bg-gray-700 hover:bg-gray-600 py-2 rounded flex justify-center text-white">
                    <Terminal size={18} />
                </button>
            </div>
        </div>
    );
};

const StatusBadge = ({ status }: { status: ServerStatus }) => {
    const colors = {
        [ServerStatus.RUNNING]: 'bg-green-500/10 text-green-400 border-green-500/20',
        [ServerStatus.STOPPED]: 'bg-red-500/10 text-red-400 border-red-500/20',
        [ServerStatus.STARTING]: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
        [ServerStatus.ERROR]: 'bg-red-500/10 text-red-400 border-red-500/20',
        [ServerStatus.INSTALLING]: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    };
    return (
        <span className={`px-2 py-1 rounded text-xs border ${colors[status]} uppercase font-bold tracking-wider`}>
            {status}
        </span>
    );
};

const OrderCard = ({ title, price, onClick }: any) => (
    <div className="bg-dark-800 p-6 rounded-xl border border-white/5 hover:border-brand-500 cursor-pointer transition-all" onClick={onClick}>
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-2xl font-bold text-brand-400 mt-2">${price}<span className="text-sm text-gray-500">/mo</span></p>
        <button className="w-full mt-4 bg-brand-600 text-white py-2 rounded font-medium">Deploy Now</button>
    </div>
);

const SupportChat = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { id: '1', role: 'model', text: 'Hello! I am the PinCloud AI assistant. How can I help you configure your server today?', timestamp: new Date() }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = React.useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;
        
        const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input, timestamp: new Date() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        const responseText = await generateSupportResponse(userMsg.text, "Client Dashboard - Support Tab");
        
        const botMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText, timestamp: new Date() };
        setMessages(prev => [...prev, botMsg]);
        setIsTyping(false);
    };

    return (
        <div className="max-w-4xl mx-auto h-[600px] flex flex-col bg-dark-800 rounded-xl border border-white/5 overflow-hidden">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-3 rounded-lg ${msg.role === 'user' ? 'bg-brand-600 text-white' : 'bg-dark-700 text-gray-200'}`}>
                            <p className="whitespace-pre-wrap">{msg.text}</p>
                            <span className="text-[10px] opacity-50 block mt-1">{msg.timestamp.toLocaleTimeString()}</span>
                        </div>
                    </div>
                ))}
                {isTyping && <div className="text-gray-500 text-sm ml-4">AI is typing...</div>}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-white/5 bg-dark-900 flex gap-2">
                <input 
                    type="text" 
                    value={input} 
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about Minecraft optimization, error logs, etc..." 
                    className="flex-1 bg-dark-800 border-none rounded-lg text-white focus:ring-1 focus:ring-brand-500 px-4"
                />
                <button onClick={handleSend} className="bg-brand-600 hover:bg-brand-500 p-2 rounded-lg text-white">
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
};