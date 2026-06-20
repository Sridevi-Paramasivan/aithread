import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Bell, Shield, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Logout logic in later milestones
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm dark:border-gray-800 dark:bg-[#161B26] transition-colors duration-300">
      {/* Brand logo */}
      <div className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-500 dark:text-cyan-400 dark:bg-cyan-500/10">
          <Shield className="h-6 w-6" />
        </div>
        <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
          THREAT<span className="text-indigo-600 dark:text-cyan-400">.AI</span>
        </span>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-4">
        {/* Alerts count */}
        <button className="relative p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          aria-label="Toggle Dark Mode"
        >
          {theme === 'dark' ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5" />}
        </button>

        {/* User Badge */}
        <div className="flex items-center gap-3 border-l border-gray-200 pl-4 dark:border-gray-800">
          <div className="hidden text-right md:block">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-200">SecAnalyst_01</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">ANALYST</p>
          </div>
          <button 
            onClick={() => navigate('/profile')}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
          >
            <User className="h-5 w-5" />
          </button>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="p-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 rounded-lg hover:bg-red-500/10"
          title="Sign Out"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
};
export default Navbar;
