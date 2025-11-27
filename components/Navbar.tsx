import React from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Menu, X, Terminal } from 'lucide-react';
import { useAuth } from '../App';

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { user } = useAuth();

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-white/10 bg-dark-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="bg-brand-600 p-2 rounded-lg">
                <Cloud className="w-6 h-6 text-white" />
            </div>
            <span className="self-center text-2xl font-bold whitespace-nowrap text-white">PinCloud</span>
        </Link>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg hover:bg-gray-700 focus:outline-none"
        >
          <span className="sr-only">Open main menu</span>
          {isOpen ? <X /> : <Menu />}
        </button>
        <div className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}>
          <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-700 rounded-lg md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0">
            <li>
              <a href="#features" className="block py-2 px-3 text-gray-300 rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-brand-400 md:p-0">Features</a>
            </li>
            <li>
              <a href="#pricing" className="block py-2 px-3 text-gray-300 rounded hover:bg-gray-700 md:hover:bg-transparent md:hover:text-brand-400 md:p-0">Pricing</a>
            </li>
            <li>
              {user ? (
                <Link to={user.role === 'ADMIN' ? '/admin' : '/client'} className="flex items-center gap-2 py-2 px-3 text-white bg-brand-600 rounded md:bg-transparent md:text-brand-400 md:p-0 md:dark:text-brand-400">
                    <Terminal size={16}/> Dashboard
                </Link>
              ) : (
                <Link to="/login" className="block py-2 px-3 text-white bg-brand-600 rounded md:bg-brand-600 md:hover:bg-brand-700 md:px-5 md:py-1">
                    Client Area
                </Link>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};