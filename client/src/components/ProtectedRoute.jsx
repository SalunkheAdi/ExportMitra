import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import { Lock, ArrowRight, UserPlus, LogIn } from 'lucide-react';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, isAdmin, loading } = useAuth();
  const location = useLocation();
  const fromPath = `${location.pathname}${location.search}`;

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-slate-500 font-medium">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[80vh] bg-gradient-to-b from-emerald-50/70 to-slate-50 flex items-center justify-center p-4 py-16">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-lg text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <h2 className="font-heading font-bold text-2xl text-slate-900">
              Sign In to Continue
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
              Create a free account or sign in to post Import/Export trades and browse verified offers.
            </p>
          </div>

          <div className="space-y-3 pt-1">
            <Link
              to="/login"
              state={{ from: fromPath }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-sm"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/register"
              state={{ from: fromPath }}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 text-sm"
            >
              <UserPlus className="w-4 h-4 text-emerald-700" />
              <span>Create Free Account</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (adminOnly && !isAdmin) {
    return (
      <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-4 shadow-md">
          <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="font-heading font-bold text-xl text-slate-900">Restricted Access</h2>
          <p className="text-sm text-slate-600">
            This section is restricted to authorized administrators only.
          </p>
          <Link
            to="/marketplace"
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
          >
            Back to Browse Trades
          </Link>
        </div>
      </div>
    );
  }

  return children;
}
