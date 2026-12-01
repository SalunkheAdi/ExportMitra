import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Globe2, ShieldCheck, Lock, User, ArrowRight } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/marketplace';

  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(userId.trim(), password.trim());
      if (res.user?.role === 'admin' || res.user?.username === 'Admin.adi') {
        navigate('/admin');
      } else {
        navigate(redirectTo);
      }
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (userVal, passVal) => {
    setUserId(userVal);
    setPassword(passVal);
  };

  return (
    <div className="min-h-[85vh] bg-[#060f1e] bg-trade-grid flex items-center justify-center p-4 py-12 relative overflow-hidden">
      <div className="absolute -top-20 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200/80 shadow-2xl space-y-6 relative z-10">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-900 to-emerald-700 flex items-center justify-center mx-auto text-white shadow-md">
            <Globe2 className="w-6 h-6 text-emerald-300" />
          </div>
          <h2 className="font-heading font-bold text-2xl text-slate-900 tracking-tight">
            Member Sign In
          </h2>
          <p className="text-xs text-slate-500">
            Sign in with your User ID to post Import/Export trades &amp; view regulatory dossiers
          </p>
        </div>

        {/* Quick Member Demo Profile */}
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2">
          <p className="font-bold text-slate-700 flex items-center justify-between">
            <span>Quick Member Demo Profile:</span>
            <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">
              Demo Trader
            </span>
          </p>
          <button
            type="button"
            onClick={() => handleQuickLogin('rajesh.export', 'Trader@123')}
            className="w-full bg-white hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-300 py-2.5 px-3 rounded-xl text-left font-bold text-slate-900 transition flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <div>
                <span className="block leading-tight text-xs">Global Trader (Rajesh Sharma)</span>
                <span className="block text-[10px] text-slate-400 font-normal font-mono">User ID: rajesh.export</span>
              </div>
            </div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              Auto-Fill
            </span>
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">User ID *</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                placeholder="Enter your User ID or username"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50/50"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Password *</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50/50"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 text-xs shadow-md disabled:opacity-50 mt-2"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to NexTrade'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Not a registered member yet? </span>
          <Link to="/register" state={{ from: redirectTo }} className="font-bold text-emerald-700 hover:underline">
            Register Free
          </Link>
        </div>
      </div>
    </div>
  );
}
