import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  AlertOctagon, 
  FilePieChart, 
  User, 
  Layers
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Threats', path: '/threats', icon: ShieldAlert },
    { name: 'Incidents', path: '/incidents', icon: AlertOctagon },
    { name: 'Reports', path: '/reports', icon: FilePieChart },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <aside className="fixed left-0 top-16 z-30 hidden h-[calc(100vh-4rem)] w-64 border-r border-gray-200 bg-white dark:border-gray-800 dark:bg-[#161B26] md:block transition-colors duration-300">
      <div className="flex h-full flex-col justify-between py-6 px-4">
        <div className="space-y-6">
          <div className="px-3 text-xs font-semibold tracking-wider text-gray-400 dark:text-gray-500 uppercase">
            Navigation
          </div>
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-600 dark:bg-cyan-500/10 dark:text-cyan-400'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800/50 dark:hover:text-gray-100'
                    }`
                  }
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Footer Info */}
        <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-cyan-400 mb-1">
            <Layers className="h-4 w-4" />
            <span className="text-xs font-bold font-mono">NODE v1.0.0</span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-snug">
            AI Cyber Threat Platform core engine online.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
