import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Globe2, ShieldCheck, Lock, User, ArrowRight, Key } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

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
        navigate('/marketplace');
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
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-nature-700 to-maritime-800 flex items-center justify-center mx-auto text-white shadow-md">
            <Globe2 className="w-7 h-7" />
          </div>
          <h2 className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight">
            Member Sign In
          </h2>
          <p className="text-xs text-slate-500">
            Sign in with your User ID to access global trade listings & regulatory checks
          </p>
        </div>

        {/* 1-Click Quick Demo Profiles */}
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-2">
          <p className="font-bold text-slate-700 flex items-center justify-between">
            <span>Quick Login Profiles:</span>
            <span className="text-[10px] text-amber-700 bg-amber-100 px-2 py-0.5 rounded font-mono font-bold">
              Ctrl + Shift + 1 for Admin
            </span>
          </p>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => handleQuickLogin('Admin.adi', 'Aditya@1138')}
              className="bg-white hover:bg-red-50 border border-red-200 py-2 px-2.5 rounded-xl text-left font-bold text-red-900 transition flex items-center gap-1.5"
            >
              <Key className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
              <div>
                <span className="block leading-tight">👑 Aditya (Admin)</span>
                <span className="block text-[10px] text-slate-400 font-normal">User ID: Admin.adi</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('rajesh.export', 'Trader@123')}
              className="bg-white hover:bg-nature-50 border border-nature-200 py-2 px-2.5 rounded-xl text-left font-bold text-nature-900 transition flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-nature-600 flex-shrink-0" />
              <div>
                <span className="block leading-tight">📦 Global Trader</span>
                <span className="block text-[10px] text-slate-400 font-normal">User ID: rajesh.export</span>
              </div>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold border border-red-200">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">User ID *</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                placeholder="Enter User ID (e.g. Admin.adi or your username)"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none"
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
                className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-nature-700 hover:bg-nature-800 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 text-xs shadow-md disabled:opacity-50 mt-2"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In with User ID'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Not a registered member yet? </span>
          <Link to="/register" className="font-bold text-nature-700 hover:underline">
            Register Free
          </Link>
        </div>

      </div>
    </div>
  );
}
