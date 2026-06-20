import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center px-4 font-sans">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-500 mb-6 border border-red-500/20 cyber-glow">
        <ShieldAlert className="h-8 w-8" />
      </div>
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">404 - Node Disconnected</h1>
      <p className="mt-2 text-base text-gray-500 dark:text-gray-400 max-w-md">
        The resource endpoint or security node path you are attempting to address is unrecognized or out of bounds.
      </p>
      <button
        onClick={() => navigate('/')}
        className="mt-8 flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition duration-200 shadow-md"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Command Console</span>
      </button>
    </div>
  );
};
export default NotFound;
