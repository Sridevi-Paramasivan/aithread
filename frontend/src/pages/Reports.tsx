import React from 'react';
import { Plus, FileText, Download, User, Calendar } from 'lucide-react';


export const Reports: React.FC = () => {
  const reports = [
    {
      id: 'REP-102',
      title: 'Weekly SOC Threat Intelligence Digest',
      format: 'PDF',
      filePath: '/reports/weekly-digest-2026-w24.pdf',
      generatedBy: 'Sarah Jenkins',
      date: '2026-06-20',
    },
    {
      id: 'REP-101',
      title: 'DDoS mitigation audit metrics export',
      format: 'JSON',
      filePath: '/reports/ddos-audit-export.json',
      generatedBy: 'System Cron',
      date: '2026-06-19',
    },
    {
      id: 'REP-100',
      title: 'Phishing Campaign Impact & Training Audit',
      format: 'CSV',
      filePath: '/reports/phishing-impact.csv',
      generatedBy: 'Sarah Jenkins',
      date: '2026-06-18',
    },
  ];

  const getFormatBadge = (format: string) => {
    switch (format) {
      case 'PDF': return 'bg-red-500/10 text-red-500 border border-red-500/20';
      case 'CSV': return 'bg-green-500/10 text-green-500 border border-green-500/20';
      case 'JSON': return 'bg-cyan-500/10 text-cyan-500 border border-cyan-500/20';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Security Reports Hub</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Audit logs, forensic analysis exports, and executive PDF generation</p>
        </div>
        <button className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 px-4 py-2.5 text-sm font-semibold text-white shadow-md active:translate-y-[1px] transition-all duration-200">
          <Plus className="h-4 w-4" />
          <span>Compile New Report</span>
        </button>
      </div>

      {/* Reports Listing Table */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#161B26] overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-500 dark:text-cyan-400" />
            <span>Compiled Threat Intel Reports</span>
          </h3>
          <span className="text-xs text-gray-400 font-mono">Total Compiled: {reports.length}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/20">
                <th className="p-4 font-semibold">Report ID</th>
                <th className="p-4 font-semibold">Title</th>
                <th className="p-4 font-semibold">Format</th>
                <th className="p-4 font-semibold">Compiler</th>
                <th className="p-4 font-semibold">Download</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/10">
                  <td className="p-4 font-mono text-xs font-bold text-indigo-600 dark:text-cyan-400">{report.id}</td>
                  <td className="p-4 font-medium text-gray-900 dark:text-gray-100">{report.title}</td>
                  <td className="p-4">
                    <span className={`inline-flex rounded px-1.5 py-0.5 text-xs font-mono font-bold ${getFormatBadge(report.format)}`}>
                      {report.format}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                      <User className="h-3.5 w-3.5" />
                      <span>{report.generatedBy}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-0.5">
                      <Calendar className="h-3 w-3" />
                      <span>{report.date}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <button className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 dark:text-cyan-400 dark:hover:text-cyan-300">
                      <Download className="h-4 w-4" />
                      <span>Fetch Link</span>
                    </button>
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
export default Reports;
