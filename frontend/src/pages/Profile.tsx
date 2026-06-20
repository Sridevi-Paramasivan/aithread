import React from 'react';
import { User, Mail, ShieldAlert, Cpu, Key, CheckCircle } from 'lucide-react';

export const Profile: React.FC = () => {
  const profileDetails = {
    name: 'SecAnalyst_01',
    email: 'analyst_01@threat.ai',
    role: 'ANALYST',
    joined: '2026-04-15',
    clearanceLevel: 'LEVEL 3 SECRET',
    status: 'ACTIVE',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 font-sans">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Node Account Profiles</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage credentials, cryptographic keys, and analyst clearance status</p>
      </div>

      {/* Main card */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* User Card info */}
        <div className="md:col-span-1 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#161B26] text-center flex flex-col items-center justify-center">
          <div className="h-20 w-20 rounded-full bg-indigo-500/10 dark:bg-cyan-500/10 text-indigo-500 dark:text-cyan-400 flex items-center justify-center mb-4">
            <User className="h-10 w-10" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{profileDetails.name}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-mono mt-1">{profileDetails.role}</p>

          <div className="mt-6 flex items-center gap-1.5 rounded-full bg-green-500/10 text-green-500 border border-green-500/20 px-3 py-1 text-xs font-semibold">
            <CheckCircle className="h-4 w-4" />
            <span>{profileDetails.status} node</span>
          </div>
        </div>

        {/* Security Clearance Details */}
        <div className="md:col-span-2 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#161B26]">
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Key className="h-5 w-5 text-indigo-500 dark:text-cyan-400" />
            <span>Node Metadata Security</span>
          </h3>

          <div className="divide-y divide-gray-100 dark:divide-gray-800 text-sm">
            <div className="py-3 flex justify-between">
              <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>Operator Email</span>
              </span>
              <span className="font-semibold text-gray-900 dark:text-white font-mono">{profileDetails.email}</span>
            </div>
            <div className="py-3 flex justify-between">
              <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4" />
                <span>Security Clearance</span>
              </span>
              <span className="font-bold text-cyan-500 font-mono">{profileDetails.clearanceLevel}</span>
            </div>
            <div className="py-3 flex justify-between">
              <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Cpu className="h-4 w-4" />
                <span>Registered Date</span>
              </span>
              <span className="font-semibold text-gray-900 dark:text-white font-mono">{profileDetails.joined}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Profile;
