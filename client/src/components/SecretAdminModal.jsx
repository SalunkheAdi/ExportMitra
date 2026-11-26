import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Lock, Key, X, ArrowRight, UserCheck } from 'lucide-react';

export default function SecretAdminModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [userId, setUserId] = useState('Admin.adi');
  const [password, setPassword] = useState('Aditya@1138');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // Listen for Ctrl + Shift + 1
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === '1' || e.code === 'Digit1' || e.keyCode === 49)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!isOpen) return null;

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const cleanUser = userId.trim();
      const cleanPass = password.trim();
      const res = await login(cleanUser, cleanPass);
      if (res.user?.role === 'admin' || res.user?.username === 'Admin.adi') {
        setIsOpen(false);
        navigate('/admin');
      } else {
        setError('These credentials do not have Admin privileges.');
      }
    } catch (err) {
      setError(err.message || 'Admin login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 text-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-red-500/40 relative">
        
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
          title="Close (or press Ctrl+Shift+1)"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-red-600/20 border border-red-500/50 text-red-400 flex items-center justify-center mx-auto shadow-inner">
            <Key className="w-7 h-7" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest bg-red-950 border border-red-800 text-red-300 px-3 py-0.5 rounded-full inline-block">
            Secret Admin Command Console
          </span>
          <h2 className="font-heading font-extrabold text-2xl text-white tracking-tight">
            Admin Access Portal
          </h2>
          <p className="text-xs text-slate-400">
            Opened via shortcut <span className="bg-slate-800 px-2 py-0.5 rounded text-amber-300 font-mono font-bold">Ctrl + Shift + 1</span>
          </p>
        </div>

        {error && (
          <div className="p-3 mb-4 rounded-xl bg-red-950/80 text-red-300 text-xs font-semibold border border-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleAdminLogin} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">
              Admin User ID *
            </label>
            <input
              type="text"
              required
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Admin.adi"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-500 font-medium"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">
              Admin Password *
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-500 font-mono"
            />
          </div>

          {/* Quick Auto Fill Button */}
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-[11px] text-slate-400 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-amber-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Aditya's Verified Credentials:
              </span>
              <button
                type="button"
                onClick={() => {
                  setUserId('Admin.adi');
                  setPassword('Aditya@1138');
                }}
                className="text-[10px] bg-red-950 text-red-300 hover:text-white px-2 py-0.5 rounded border border-red-800 font-bold transition"
              >
                Auto-Fill
              </button>
            </div>
            <p className="font-mono text-slate-300">User ID: <strong>Admin.adi</strong></p>
            <p className="font-mono text-slate-300">Password: <strong>Aditya@1138</strong></p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 text-xs shadow-lg shadow-red-900/40 disabled:opacity-50 mt-2"
          >
            <span>{loading ? 'Verifying Admin...' : 'Unlock Admin Command Center'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
