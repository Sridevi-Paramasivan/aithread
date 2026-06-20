import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, User, ShieldCheck } from 'lucide-react';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('ANALYST');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Registration logic in Milestone 7
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B0F19] px-4 font-sans relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-[#161B26] p-8 shadow-2xl relative z-10">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 mb-3 border border-indigo-500/20">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Device Registration</h1>
          <p className="text-sm text-gray-400 mt-1">Register new analyst nodes onto the cluster</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider" htmlFor="name">
              Analyst Name
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                <User className="h-5 w-5" />
              </span>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Agent John Doe"
                className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] py-2 pl-10 pr-4 text-white placeholder-gray-600 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 transition duration-200"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider" htmlFor="email">
              Analyst Email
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
                placeholder="john.doe@threat.ai"
                className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] py-2 pl-10 pr-4 text-white placeholder-gray-600 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 transition duration-200"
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
                placeholder="Min 6 characters"
                className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] py-2 pl-10 pr-4 text-white placeholder-gray-600 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 transition duration-200"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider" htmlFor="role">
              Operation Classification (Role)
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] py-2 px-3 text-white focus:border-indigo-400 focus:outline-none transition duration-200"
            >
              <option value="USER">USER</option>
              <option value="ANALYST">ANALYST</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>

          {/* Action button */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 py-2.5 text-sm font-semibold text-white hover:from-indigo-400 hover:to-cyan-400 focus:outline-none shadow-lg shadow-indigo-500/20 active:translate-y-[1px] transition-all duration-200 mt-6"
          >
            <span>Initialize Node</span>
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center border-t border-gray-800/60 pt-4">
          <p className="text-xs text-gray-400">
            Already registered?{' '}
            <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold underline decoration-indigo-400/30">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
export default Register;
