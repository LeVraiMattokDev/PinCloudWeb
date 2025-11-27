import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { User, UserRole, PterodactylConfig } from './types';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { ClientDashboard } from './pages/ClientDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminSettings } from './pages/AdminSettings';
import { Navbar } from './components/Navbar';

// --- Contexts ---
interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

interface ConfigContextType {
  config: PterodactylConfig;
  updateConfig: (newConfig: Partial<PterodactylConfig>) => void;
}

const ConfigContext = createContext<ConfigContextType>({} as ConfigContextType);

export const useAuth = () => useContext(AuthContext);
export const useConfig = () => useContext(ConfigContext);

// --- App Component ---
export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [config, setConfig] = useState<PterodactylConfig>({
    url: 'https://panel.example.com',
    clientApiKey: '',
    adminApiKey: ''
  });

  const login = (role: UserRole) => {
    setUser({
      id: 'usr-123',
      name: role === UserRole.ADMIN ? 'Admin User' : 'John Doe',
      email: 'user@pincloud.io',
      role,
      balance: 150.00
    });
  };

  const logout = () => setUser(null);

  const updateConfig = (newConfig: Partial<PterodactylConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <ConfigContext.Provider value={{ config, updateConfig }}>
        <HashRouter>
          <div className="min-h-screen flex flex-col font-sans text-slate-100 bg-dark-900">
            <AppRoutes />
          </div>
        </HashRouter>
      </ConfigContext.Provider>
    </AuthContext.Provider>
  );
}

function AppRoutes() {
  const { user } = useAuth();
  const location = useLocation();
  
  // Hide main navbar on dashboard pages as they have their own layout
  const isDashboard = location.pathname.startsWith('/client') || location.pathname.startsWith('/admin');

  return (
    <>
      {!isDashboard && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        
        {/* Client Routes */}
        <Route path="/client" element={
          user?.role === UserRole.CLIENT || user?.role === UserRole.ADMIN 
            ? <ClientDashboard /> 
            : <Navigate to="/login" />
        } />
        
        {/* Admin Routes */}
        <Route path="/admin" element={
          user?.role === UserRole.ADMIN 
            ? <AdminDashboard /> 
            : <Navigate to="/login" />
        } />
        <Route path="/admin/settings" element={
          user?.role === UserRole.ADMIN 
            ? <AdminSettings /> 
            : <Navigate to="/login" />
        } />
      </Routes>
    </>
  );
}