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
  Lock,
  UserCheck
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

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-maritime-950 via-nature-950 to-slate-950 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="inline-block w-2 h-2 rounded-full bg-nature-400 animate-pulse"></span>
            <span className="font-medium text-slate-200">
              🌍 Worldwide Import-Export Compliance Platform &bull; Powered by PostgreSQL
            </span>
          </div>
          <div className="hidden sm:flex items-center space-x-3 text-slate-300 text-[11px]">
            <span>Aditya's Secret Admin Access:</span>
            <kbd className="bg-slate-800 text-amber-300 px-2 py-0.5 rounded font-mono font-bold border border-slate-700">
              Ctrl + Shift + 1
            </kbd>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nature-700 to-maritime-800 flex items-center justify-center text-white shadow-md">
              <Globe2 className="w-6 h-6 text-nature-100" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-heading font-bold text-xl text-slate-900 tracking-tight">NexTrade</span>
                <span className="font-heading font-extrabold text-xl text-nature-700">EXIM</span>
              </div>
              <p className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase">
                Global Trade Network
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 font-medium text-xs">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-xl transition ${
                isActive('/') ? 'text-nature-800 bg-nature-50 font-bold' : 'text-slate-600 hover:text-nature-700 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            <Link 
              to="/compliance-checker" 
              className={`px-3 py-2 rounded-xl transition flex items-center gap-1.5 ${
                isActive('/compliance-checker') ? 'text-nature-800 bg-nature-50 font-bold' : 'text-slate-600 hover:text-nature-700 hover:bg-slate-50'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-nature-600" />
              <span>Rule Checker</span>
            </Link>

            <Link 
              to="/marketplace" 
              className={`px-3 py-2 rounded-xl transition flex items-center gap-1.5 ${
                isActive('/marketplace') ? 'text-nature-800 bg-nature-50 font-bold' : 'text-slate-600 hover:text-nature-700 hover:bg-slate-50'
              }`}
            >
              <Compass className="w-4 h-4 text-maritime-600" />
              <span>Trade Board</span>
            </Link>

            <Link 
              to="/guides" 
              className={`px-3 py-2 rounded-xl transition flex items-center gap-1.5 ${
                isActive('/guides') ? 'text-nature-800 bg-nature-50 font-bold' : 'text-slate-600 hover:text-nature-700 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-4 h-4 text-amber-600" />
              <span>EXIM Guide</span>
            </Link>

            {/* Admin Desk Link (Exclusive to Aditya) */}
            {isAdmin && (
              <Link 
                to="/admin" 
                className={`px-3 py-2 rounded-xl transition flex items-center gap-1.5 font-bold ${
                  isActive('/admin') ? 'text-red-700 bg-red-50' : 'text-red-600 hover:text-red-700 hover:bg-red-50'
                }`}
              >
                <Sliders className="w-4 h-4 text-red-600" />
                <span>Admin Command Center</span>
                <span className="bg-red-600 text-white text-[9px] px-1.5 py-0.5 rounded-full">Owner</span>
              </Link>
            )}
          </nav>

          {/* User Controls / Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              to="/post-trade"
              className="inline-flex items-center gap-1.5 bg-nature-700 hover:bg-nature-800 text-white px-3.5 py-2 rounded-xl font-bold text-xs shadow-xs transition"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Post Trade Req</span>
            </Link>

            {user ? (
              <div className="flex items-center space-x-2 pl-2 border-l border-slate-200 text-xs">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-slate-700 hover:bg-slate-100 transition"
                  title="My Trade Dashboard"
                >
                  <div className="w-7 h-7 rounded-full bg-nature-100 border border-nature-300 flex items-center justify-center text-nature-800 font-bold text-xs">
                    {user.name ? user.name[0].toUpperCase() : 'U'}
                  </div>
                  <div className="text-left text-xs leading-tight">
                    <p className="font-bold text-slate-900 truncate max-w-[110px]">{user.name}</p>
                    <p className="text-[10px] text-slate-500 capitalize">{user.role}</p>
                  </div>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-slate-100 transition"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
                <Link
                  to="/login"
                  className="text-xs font-bold text-slate-700 hover:text-nature-800 px-3 py-2 transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="text-xs font-bold text-white bg-nature-700 hover:bg-nature-800 px-3.5 py-2 rounded-xl transition shadow-xs"
                >
                  Register Free
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <Link
              to="/post-trade"
              className="bg-nature-700 text-white p-2 rounded-lg text-xs"
            >
              <PlusCircle className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 space-y-2 text-xs font-medium">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-slate-50"
          >
            Home
          </Link>
          <Link
            to="/compliance-checker"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-slate-50"
          >
            Country Rule & Eligibility Checker
          </Link>
          <Link
            to="/marketplace"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-slate-50"
          >
            Trade Board (Buy/Sell Leads)
          </Link>
          <Link
            to="/guides"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-slate-50"
          >
            Step-by-Step EXIM Guide
          </Link>
          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-red-700 bg-red-50 font-bold"
            >
              👑 Admin Command Center (Owner Access)
            </Link>
          )}

          <div className="pt-2 border-t border-slate-200">
            {user ? (
              <div className="flex items-center justify-between pt-1">
                <span className="font-bold text-slate-800">{user.name}</span>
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
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2 border border-slate-300 rounded-lg font-bold text-slate-700"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2 bg-nature-700 text-white rounded-lg font-bold"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
