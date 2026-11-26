import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Lock, Globe2, ShieldCheck, ArrowRight, UserPlus, LogIn } from 'lucide-react';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-nature-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-xs text-slate-500 font-semibold">Verifying secure member credentials...</p>
        </div>
      </div>
    );
  }

  // If not logged in, show the Members-Only Gate
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-maritime-950 to-slate-900 text-white flex items-center justify-center p-4 py-16">
        <div className="max-w-md w-full bg-slate-900/90 rounded-3xl p-8 border border-slate-800 shadow-2xl text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-nature-600/20 border border-nature-500/40 text-nature-400 flex items-center justify-center mx-auto shadow-inner">
            <Lock className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest bg-nature-950 border border-nature-800 text-nature-300 px-3 py-1 rounded-full inline-block">
              Members Only Platform
            </span>
            <h2 className="font-heading font-extrabold text-2xl text-white tracking-tight">
              Sign In to Unlock NexTrade
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm mx-auto">
              Our worldwide trade database, compliance checker, and B2B listings are accessible exclusively to registered and verified members.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <Link
              to="/login"
              className="w-full bg-nature-600 hover:bg-nature-500 text-white font-bold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 text-xs shadow-md"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In to Your Account</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/register"
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 text-xs border border-slate-700"
            >
              <UserPlus className="w-4 h-4 text-nature-400" />
              <span>Create Free Member Profile</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-slate-800/80 text-[11px] text-slate-400 space-y-1">
            <p>Admin Login Shortcut: <span className="font-mono bg-slate-800 px-2 py-0.5 rounded text-amber-300 font-bold">Ctrl + Shift + 1</span></p>
          </div>
        </div>
      </div>
    );
  }

  // If page requires Admin and user is not Admin
  if (adminOnly && !isAdmin) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-4 shadow-lg">
          <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="font-heading font-bold text-xl text-slate-900">Admin Area Only</h2>
          <p className="text-xs text-slate-600">
            This section is accessible exclusively by Aditya (Head Admin). Press <kbd className="bg-slate-100 px-2 py-0.5 rounded font-mono font-bold">Ctrl + Shift + 1</kbd> to log in with admin credentials.
          </p>
          <Link
            to="/marketplace"
            className="inline-block bg-nature-700 hover:bg-nature-800 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition"
          >
            Back to Trade Board
          </Link>
        </div>
      </div>
    );
  }

  return children;
}
