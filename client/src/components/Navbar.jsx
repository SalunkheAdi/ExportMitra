import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Globe2,
  ShieldCheck,
  Compass,
  BookOpen,
  PlusCircle,
  LogOut,
  Menu,
  X,
  Sliders,
  ArrowUpRight
} from 'lucide-react';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { path: '/', label: 'Home', icon: null },
    { path: '/compliance-checker', label: 'Rule Checker', icon: ShieldCheck, iconColor: 'text-emerald-600' },
    { path: '/marketplace', label: 'Trade Board', icon: Compass, iconColor: 'text-sky-600' },
    { path: '/guides', label: 'EXIM Guide', icon: BookOpen, iconColor: 'text-amber-600' }
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-900 via-maritime-900 to-emerald-700 flex items-center justify-center text-white shadow-sm ring-1 ring-slate-900/10 group-hover:scale-105 transition-transform">
              <Globe2 className="w-5 h-5 text-emerald-300" />
            </div>
            <div className="leading-none">
              <div className="flex items-center gap-1">
                <span className="font-heading font-bold text-lg text-slate-900">NexTrade</span>
                <span className="font-heading font-extrabold text-lg bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  EXIM
                </span>
              </div>
              <p className="text-[9px] text-slate-500 font-semibold tracking-widest uppercase mt-0.5">
                India Global Trade Desk
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl border border-slate-200/70 text-xs font-semibold">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200/60'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {Icon && <Icon className={`w-3.5 h-3.5 ${active ? item.iconColor : 'text-slate-400'}`} />}
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {isAdmin && (
              <Link
                to="/admin"
                className={`px-3.5 py-1.5 rounded-xl transition flex items-center gap-1.5 font-bold ${
                  isActive('/admin')
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'text-red-600 hover:bg-red-50'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            )}
          </nav>

          {/* Right User & CTA Controls */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/post-trade"
              className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl font-semibold text-xs shadow-xs transition active:scale-95"
            >
              <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Post Trade</span>
            </Link>

            {user ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-2.5 py-1 rounded-xl hover:bg-slate-100 transition"
                  title="My Trade Dashboard"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white font-bold text-xs shadow-2xs">
                    {user.name ? user.name[0].toUpperCase() : 'U'}
                  </div>
                  <div className="text-left leading-tight">
                    <p className="text-xs font-bold text-slate-900 truncate max-w-[110px]">{user.name}</p>
                    <p className="text-[10px] text-slate-500 capitalize">{user.role}</p>
                  </div>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <Link
                  to="/login"
                  className="text-xs font-semibold text-slate-700 hover:text-slate-900 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 rounded-xl transition shadow-xs flex items-center gap-1"
                >
                  <span>Join Free</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              to="/post-trade"
              className="bg-slate-900 text-white p-2 rounded-xl text-xs"
            >
              <PlusCircle className="w-4 h-4 text-emerald-400" />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 space-y-1.5 text-xs font-medium animate-fadeIn">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3.5 py-2.5 rounded-xl ${
                isActive(item.path)
                  ? 'bg-slate-900 text-white font-bold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </Link>
          ))}

          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3.5 py-2.5 rounded-xl text-red-700 bg-red-50 font-bold"
            >
              Admin Command Center
            </Link>
          )}

          <div className="pt-3 mt-2 border-t border-slate-200">
            {user ? (
              <div className="flex items-center justify-between px-1">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-bold text-slate-900"
                >
                  {user.name} (Dashboard)
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-red-600 font-bold"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 border border-slate-300 rounded-xl font-bold text-slate-700"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2.5 bg-emerald-600 text-white rounded-xl font-bold"
                >
                  Join Free
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
