import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { UserRole } from '../types';
import { KeyRound, ShieldCheck } from 'lucide-react';

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role: UserRole) => {
    login(role);
    navigate(role === UserRole.ADMIN ? '/admin' : '/client');
  };

  return (
    <div className="flex min-h-screen flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-dark-900">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-white">
          Sign in to your account
        </h2>
        <p className="text-center text-gray-400 mt-2">Simulate login for demo</p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <div className="space-y-6">
          <button
            onClick={() => handleLogin(UserRole.CLIENT)}
            className="flex w-full items-center justify-center gap-3 rounded-md bg-brand-600 px-3 py-4 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            <KeyRound size={20} />
            Login as Client
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-gray-700" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-dark-900 px-2 text-sm text-gray-400">or</span>
            </div>
          </div>

          <button
            onClick={() => handleLogin(UserRole.ADMIN)}
            className="flex w-full items-center justify-center gap-3 rounded-md bg-dark-700 px-3 py-4 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-dark-600 ring-1 ring-inset ring-white/10"
          >
            <ShieldCheck size={20} />
            Login as Admin
          </button>
        </div>
      </div>
    </div>
  );
};