import React from 'react';
import { Link } from 'react-router-dom';
import { Globe2, ShieldCheck, Anchor, BookOpen, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-maritime-950 via-slate-950 to-black text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nature-600 to-maritime-700 flex items-center justify-center text-white shadow-lg">
                <Globe2 className="w-6 h-6 text-nature-200" />
              </div>
              <div>
                <span className="font-heading font-bold text-2xl text-white tracking-tight">NexTrade</span>
                <span className="font-heading font-extrabold text-2xl text-nature-400"> EXIM</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              The premier cross-border import-export platform combining real-time international trade compliance, prohibited commodity detection, and admin-mediated B2B trade brokerage.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-nature-300 bg-nature-950/60 border border-nature-800/50 p-3 rounded-xl max-w-md">
              <ShieldCheck className="w-5 h-5 flex-shrink-0 text-nature-400" />
              <span>
                <strong>Confidential Trade Mediation:</strong> Direct exporter & importer contacts remain encrypted. Deals are safely brokered through Admin to ensure trade compliance and quality assurance.
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase font-heading">Trade Platform</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/compliance-checker" className="hover:text-nature-400 transition flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-nature-500" /> Rule & Tariff Checker
                </Link>
              </li>
              <li>
                <Link to="/marketplace" className="hover:text-nature-400 transition flex items-center gap-1.5">
                  <Anchor className="w-3.5 h-3.5 text-maritime-400" /> Trade Opportunities
                </Link>
              </li>
              <li>
                <Link to="/post-trade" className="hover:text-nature-400 transition">Post Buy / Sell Listing</Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-nature-400 transition">Commission & Brokerage</Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-nature-400 transition">Trader Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* EXIM Guides & Rules */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase font-heading">EXIM Regulations</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/guides" className="hover:text-nature-400 transition flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-earth-400" /> 10 Steps to Export
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-nature-400 transition">8 Steps to Import</Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-nature-400 transition">Incoterms® 2020 Matrix</Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-nature-400 transition">Customs Bill of Entry & LEO</Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-nature-400 transition">Dangerous & Prohibited Goods</Link>
              </li>
            </ul>
          </div>

          {/* Admin & Support Desk */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase font-heading">Brokerage Desk</h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-nature-400" />
                <span>Global Trade Tower, Level 14, Commercial Seaport Hub</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-nature-400" />
                <span>admin@nextrade.com (Admin Mediation)</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-nature-400" />
                <span>+91 98765 43210 / +1 (800) EXIM-DEAL</span>
              </div>
              <div className="pt-2">
                <Link 
                  to="/admin" 
                  className="inline-block text-xs text-red-300 bg-red-950/80 border border-red-800 px-3 py-1.5 rounded-lg hover:bg-red-900 transition"
                >
                  Admin Secure Portal Login &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} NexTrade EXIM Global Compliance Inc. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-slate-400">
            <span>WTO & DGFT Aligned</span>
            <span>&bull;</span>
            <span>CITES & Basel Protocol Compliant</span>
            <span>&bull;</span>
            <span>Secured Escrow Commission</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
