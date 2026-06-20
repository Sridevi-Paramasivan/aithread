import React from 'react';
import { Plus, Tag, Calendar, User } from 'lucide-react';

export const Threats: React.FC = () => {
  // Placeholder Threats Data
  const threats = [
    {
      id: 'THR-7821',
      title: 'Emotet Trojan Variant Beaconing',
      type: 'MALWARE',
      severity: 'CRITICAL',
      status: 'OPEN',
      indicators: ['185.122.10.4', 'sha256:d82910f...', 'hxxp://c2-command.ru'],
      createdBy: 'Analyst Sarah',
      date: '2026-06-20',
    },
    {
      id: 'THR-4329',
      title: 'Spear-Phishing targeting Office365 accounts',
      type: 'PHISHING',
      severity: 'HIGH',
      status: 'IN_PROGRESS',
      indicators: ['admin-login-microsoft.com', '103.55.9.12'],
      createdBy: 'Analyst Sarah',
      date: '2026-06-19',
    },
    {
      id: 'THR-1011',
      title: 'Active scanning on internal Elasticsearch nodes',
      type: 'INSIDER',
      severity: 'MEDIUM',
      status: 'CLOSED',
      indicators: ['10.0.12.84'],
      createdBy: 'Admin Admin',
      date: '2026-06-18',
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'bg-red-500/10 text-red-500 border border-red-500/20';
      case 'HIGH': return 'bg-orange-500/10 text-orange-500 border border-orange-500/20';
      case 'MEDIUM': return 'bg-amber-500/10 text-amber-500 border border-amber-500/20';
      case 'LOW': return 'bg-green-500/10 text-green-500 border border-green-500/20';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPEN': return 'bg-blue-500/10 text-blue-400';
      case 'IN_PROGRESS': return 'bg-yellow-500/10 text-yellow-400';
      case 'RESOLVED': return 'bg-green-500/10 text-green-400';
      case 'CLOSED': return 'bg-gray-500/10 text-gray-400';
      default: return 'bg-gray-500/10 text-gray-500';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Threat Indicators Database</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage IOCs, intelligence feeds, and threat intelligence mapping</p>
        </div>
        <button className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 px-4 py-2.5 text-sm font-semibold text-white shadow-md active:translate-y-[1px] transition-all duration-200">
          <Plus className="h-4 w-4" />
          <span>Publish IOC Threat</span>
        </button>
      </div>

      {/* Database Indicators Grid list */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#161B26] overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <h3 className="text-base font-bold text-gray-900 dark:text-white">Threat Records</h3>
          <span className="text-xs text-gray-400 font-mono">Total Registry: {threats.length} entries</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/20">
                <th className="p-4 font-semibold">ID</th>
                <th className="p-4 font-semibold">Threat Info</th>
                <th className="p-4 font-semibold">Classification</th>
                <th className="p-4 font-semibold">Indicators of Compromise</th>
                <th className="p-4 font-semibold">Reporter</th>
                <th className="p-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {threats.map((threat) => (
                <tr key={threat.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/10">
                  <td className="p-4 font-mono text-xs font-bold text-indigo-600 dark:text-cyan-400">{threat.id}</td>
                  <td className="p-4">
                    <div className="font-semibold text-gray-900 dark:text-gray-100">{threat.title}</div>
                    <div className="flex gap-2 mt-1">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${getSeverityColor(threat.severity)}`}>
                        {threat.severity}
                      </span>
                      <span className={`inline-flex rounded px-1.5 py-0.5 text-[10px] font-mono font-bold ${getStatusColor(threat.status)}`}>
                        {threat.status}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 text-xs text-gray-700 dark:text-gray-300 font-mono">
                      <Tag className="h-3.5 w-3.5 text-indigo-400 dark:text-cyan-400" />
                      {threat.type}
                    </span>
                  </td>
                  <td className="p-4 max-w-xs">
                    <div className="flex flex-wrap gap-1.5">
                      {threat.indicators.map((ind, idx) => (
                        <span key={idx} className="bg-gray-100 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-1.5 py-0.5 rounded text-[10px] font-mono">
                          {ind}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                      <User className="h-3.5 w-3.5" />
                      <span>{threat.createdBy}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-0.5">
                      <Calendar className="h-3 w-3" />
                      <span>{threat.date}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button className="text-xs font-semibold text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200">
                        Edit
                      </button>
                      <button className="text-xs font-semibold text-red-500 hover:text-red-700">
                        Purge
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default Threats;
