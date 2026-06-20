import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Lock, Mail, ArrowRight } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Auth logic in Milestone 7
    navigate('/');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B0F19] px-4 font-sans relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-[#161B26] p-8 shadow-2xl relative z-10">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 mb-3 border border-cyan-500/20">
            <Shield className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Access Threat Control</h1>
          <p className="text-sm text-gray-400 mt-1">AI Cyber Threat Intelligence Console</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider" htmlFor="email">
              SecOps Email
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                <Mail className="h-5 w-5" />
              </span>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="analyst@threat.ai"
                className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] py-2.5 pl-10 pr-4 text-white placeholder-gray-600 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition duration-200"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider" htmlFor="password">
              Secure Key (Password)
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                <Lock className="h-5 w-5" />
              </span>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] py-2.5 pl-10 pr-4 text-white placeholder-gray-600 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition duration-200"
              />
            </div>
          </div>

          {/* Action button */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 py-3 text-sm font-semibold text-white hover:from-cyan-400 hover:to-indigo-500 focus:outline-none shadow-lg shadow-cyan-500/20 active:translate-y-[1px] transition-all duration-200"
          >
            <span>Decrypt Credentials</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center border-t border-gray-800/60 pt-6">
          <p className="text-xs text-gray-400">
            Authorized Personnel Only.{' '}
            <Link to="/register" className="text-cyan-400 hover:text-cyan-300 font-semibold underline decoration-cyan-400/30">
              Register Device
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
export default Login;
