import React from 'react';
import { Link } from 'react-router-dom';
import { Globe2, ShieldCheck, Anchor, BookOpen, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050b16] text-slate-300 pt-14 pb-10 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-slate-800/80">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-sky-700 flex items-center justify-center text-white shadow-lg">
                <Globe2 className="w-5 h-5 text-emerald-100" />
              </div>
              <div>
                <span className="font-heading font-bold text-xl text-white tracking-tight">NexTrade</span>
                <span className="font-heading font-extrabold text-xl text-emerald-400"> EXIM</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Cross-border import-export compliance platform uniting statutory customs verification with verified B2B trade mediation across India&apos;s 11 primary corridors.
            </p>
            <div className="pt-1 flex items-start gap-3 text-xs text-emerald-200/90 bg-emerald-950/40 border border-emerald-800/40 p-3.5 rounded-xl max-w-md">
              <ShieldCheck className="w-4 h-4 flex-shrink-0 text-emerald-400 mt-0.5" />
              <span>
                <strong>Protected Trade Mediation:</strong> Counterparty phone numbers and emails remain masked until vetted by our brokerage desk.
              </span>
            </div>
          </div>

          {/* Trade Platform */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase font-heading">Trade Platform</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/compliance-checker" className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Rule &amp; Tariff Checker
                </Link>
              </li>
              <li>
                <Link to="/marketplace" className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <Anchor className="w-3.5 h-3.5 text-sky-400" /> Trade Board
                </Link>
              </li>
              <li>
                <Link to="/post-trade?type=import" className="hover:text-emerald-400 transition">Post Import Trade</Link>
              </li>
              <li>
                <Link to="/post-trade?type=export" className="hover:text-emerald-400 transition">Post Export Trade</Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-emerald-400 transition">Trader Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* EXIM Regulations */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase font-heading">EXIM Regulations</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/guides" className="hover:text-emerald-400 transition flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-amber-400" /> 10 Steps to Export
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-emerald-400 transition">8 Steps to Import</Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-emerald-400 transition">Incoterms® 2020 Matrix</Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-emerald-400 transition">Bill of Entry &amp; LEO</Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-emerald-400 transition">Commission &amp; Escrow</Link>
              </li>
            </ul>
          </div>

          {/* Trade Support Desk */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase font-heading">Brokerage Desk</h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Global Trade Tower, Level 14, Maritime Seaport Hub</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>desk@nextrade-exim.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {new Date().getFullYear()} NexTrade EXIM Global Compliance. All rights reserved.</p>
          <div className="flex items-center space-x-5 text-slate-400">
            <span>WTO &amp; DGFT Aligned</span>
            <span>&bull;</span>
            <span>CITES Screened</span>
            <span>&bull;</span>
            <span>Escrow Commission Model</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
