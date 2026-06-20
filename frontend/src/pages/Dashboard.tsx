import React from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  Activity, 
  Percent, 
  Clock, 
  UserCheck 
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  // Static placeholder data
  const metrics = [
    { title: 'Threat Count', value: '142', sub: '+12% from yesterday', icon: ShieldAlert, color: 'text-cyan-500 bg-cyan-500/10' },
    { title: 'Active Incidents', value: '18', sub: '5 designated critical', icon: AlertTriangle, color: 'text-red-500 bg-red-500/10' },
    { title: 'Dynamic Risk Score', value: '72%', sub: 'High risk status', icon: Percent, color: 'text-amber-500 bg-amber-500/10' },
    { title: 'System Security', value: '98.4%', sub: 'Node active & healthy', icon: Activity, color: 'text-green-500 bg-green-500/10' },
  ];

  const recentIncidents = [
    { id: 'INC-2026-04', title: 'Brute-force SSH attack on database host', severity: 'HIGH', status: 'IN_PROGRESS', time: '10 mins ago' },
    { id: 'INC-2026-03', title: 'Phishing campaign targeting HR team leads', severity: 'CRITICAL', status: 'OPEN', time: '45 mins ago' },
    { id: 'INC-2026-02', title: 'Unauthorized access attempt to staging API key', severity: 'MEDIUM', status: 'ASSIGNED', time: '2 hours ago' },
    { id: 'INC-2026-01', title: 'Suspicious outbound DNS beaconing detected', severity: 'LOW', status: 'RESOLVED', time: '1 day ago' },
  ];

  const threatSpread = [
    { type: 'Malware', count: 64, pct: 45, color: 'bg-red-500' },
    { type: 'Phishing', count: 32, pct: 22, color: 'bg-amber-500' },
    { type: 'Ransomware', count: 21, pct: 15, color: 'bg-cyan-500' },
    { type: 'DDoS', count: 15, pct: 11, color: 'bg-indigo-500' },
    { type: 'Insider', count: 10, pct: 7, color: 'bg-purple-500' },
  ];

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'bg-red-500/10 text-red-500 border border-red-500/20';
      case 'HIGH': return 'bg-orange-500/10 text-orange-500 border border-orange-500/20';
      case 'MEDIUM': return 'bg-amber-500/10 text-amber-500 border border-amber-500/20';
      case 'LOW': return 'bg-green-500/10 text-green-500 border border-green-500/20';
      default: return 'bg-gray-500/10 text-gray-500';
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'OPEN': return 'bg-blue-500/10 text-blue-400';
      case 'ASSIGNED': return 'bg-purple-500/10 text-purple-400';
      case 'IN_PROGRESS': return 'bg-yellow-500/10 text-yellow-400';
      case 'RESOLVED': return 'bg-green-500/10 text-green-400';
      case 'CLOSED': return 'bg-gray-500/10 text-gray-400';
      default: return 'bg-gray-500/10 text-gray-500';
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Title Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Threat Command Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Real-time heuristics and automated incident lifecycle tracking</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.title} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-[#161B26] transition-colors duration-300">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{m.title}</span>
                <div className={`rounded-lg p-2 ${m.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{m.value}</span>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{m.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2 Grid */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Recent Incidents Table */}
        <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#161B26]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Clock className="h-5 w-5 text-indigo-500 dark:text-cyan-400" />
              <span>Recent Incidents Log</span>
            </h2>
            <button className="text-xs font-semibold text-indigo-600 dark:text-cyan-400 hover:underline">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400">
                  <th className="pb-3 font-semibold">Incident ID</th>
                  <th className="pb-3 font-semibold">Details</th>
                  <th className="pb-3 font-semibold">Severity</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {recentIncidents.map((incident) => (
                  <tr key={incident.id} className="text-gray-700 dark:text-gray-300">
                    <td className="py-3.5 font-mono text-xs font-semibold text-indigo-600 dark:text-cyan-400">{incident.id}</td>
                    <td className="py-3.5 pr-4 max-w-xs truncate">
                      <p className="font-medium text-gray-900 dark:text-gray-100">{incident.title}</p>
                      <span className="text-[10px] text-gray-400">{incident.time}</span>
                    </td>
                    <td className="py-3.5">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-bold ${getSeverityStyle(incident.severity)}`}>
                        {incident.severity}
                      </span>
                    </td>
                    <td className="py-3.5">
                      <span className={`inline-flex rounded px-1.5 py-0.5 text-xs font-mono font-bold ${getStatusStyle(incident.status)}`}>
                        {incident.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Threat Distribution */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#161B26]">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-indigo-500 dark:text-cyan-400" />
            <span>Threat Vector Vectors</span>
          </h2>
          <div className="space-y-5">
            {threatSpread.map((t) => (
              <div key={t.type} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-gray-700 dark:text-gray-300">{t.type}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{t.count} ({t.pct}%)</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                  <div className={`h-full rounded-full ${t.color}`} style={{ width: `${t.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
