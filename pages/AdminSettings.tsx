import React from 'react';
import { useConfig } from '../App';
import { Link } from 'react-router-dom';
import { Save, ChevronLeft } from 'lucide-react';

export const AdminSettings = () => {
  const { config, updateConfig } = useConfig();
  const [localConfig, setLocalConfig] = React.useState(config);
  const [saved, setSaved] = React.useState(false);

  const handleSave = () => {
    updateConfig(localConfig);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-dark-900 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
            <Link to="/admin" className="text-gray-400 hover:text-white flex items-center gap-2 mb-4">
                <ChevronLeft size={16} /> Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-white">API Configuration</h1>
            <p className="text-gray-400 mt-2">Connect PinCloud to your Pterodactyl Panel instance.</p>
        </div>

        <div className="bg-dark-800 rounded-xl border border-white/5 p-8 space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Panel URL</label>
                <input 
                    type="url" 
                    value={localConfig.url}
                    onChange={e => setLocalConfig({...localConfig, url: e.target.value})}
                    placeholder="https://panel.yourdomain.com"
                    className="w-full bg-dark-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                />
            </div>
            
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Application API Key (Admin)</label>
                <input 
                    type="password" 
                    value={localConfig.adminApiKey}
                    onChange={e => setLocalConfig({...localConfig, adminApiKey: e.target.value})}
                    placeholder="ptla_..."
                    className="w-full bg-dark-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">Used for server creation and user management.</p>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Client API Key (Optional Default)</label>
                <input 
                    type="password" 
                    value={localConfig.clientApiKey}
                    onChange={e => setLocalConfig({...localConfig, clientApiKey: e.target.value})}
                    placeholder="ptlc_..."
                    className="w-full bg-dark-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                />
                <p className="text-xs text-gray-500 mt-1">Used for server status checks if user key is missing.</p>
            </div>

            <div className="pt-4 flex items-center justify-between">
                <span className={`text-green-400 text-sm transition-opacity ${saved ? 'opacity-100' : 'opacity-0'}`}>
                    Settings saved successfully!
                </span>
                <button 
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                    <Save size={18} /> Save Settings
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};