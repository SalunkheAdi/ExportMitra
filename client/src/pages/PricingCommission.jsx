import React from 'react';
import { Link } from 'react-router-dom';
import { 
  DollarSign, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Percent, 
  Building2, 
  Award,
  ArrowRight
} from 'lucide-react';

export default function PricingCommission() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-nature-100 text-nature-800 text-xs font-bold">
            <DollarSign className="w-4 h-4 text-nature-700" />
            <span>Monetization & Lead Protection Model</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Transparent Commission & Brokerage Structure
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            We operate an admin-mediated trade network. Direct buyer and seller contact info is kept confidential to protect transactions, prevent unauthorized bypassing, and ensure regulatory compliance.
          </p>
        </div>

        {/* Why Contacts Are Private Explanation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-nature-100 text-nature-800 flex items-center justify-center font-bold">
              <Lock className="w-5 h-5 text-nature-700" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900">
              1. Lead Privacy & Protection
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Counterparties cannot bypass the platform. Admin receives all contact details, conducts KYC, and facilitates verified introductions.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-maritime-100 text-maritime-800 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5 text-maritime-700" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900">
              2. Fraud Prevention & Due Diligence
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Admin screens Import-Export Codes (IEC), verifies physical company existence, and audits international trade references before connecting.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <Percent className="w-5 h-5 text-emerald-700" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900">
              3. Fair Commission on Deal Closure
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              A standard 1.5% - 2.5% success fee is charged upon Letter of Credit (LC) issuance or cargo customs clearance, guaranteeing aligned incentives.
            </p>
          </div>
        </div>

        {/* Subscription Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          
          {/* Free Trader */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Entry Level</span>
              <h3 className="font-heading font-bold text-2xl text-slate-900">Free Trader</h3>
              <div className="flex items-baseline gap-1">
                <span className="font-heading font-extrabold text-4xl text-slate-900">$0</span>
                <span className="text-xs text-slate-500">/ forever</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Ideal for individual traders and small businesses exploring international markets.
              </p>

              <div className="space-y-2.5 pt-4 text-xs border-t border-slate-100">
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-nature-600 flex-shrink-0" />
                  <span>Full access to Country Rule & Tariff Checker</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-nature-600 flex-shrink-0" />
                  <span>Browse all Trade Board Buy/Sell listings</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-nature-600 flex-shrink-0" />
                  <span>Up to 2 trade connection inquiries/month</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-nature-600 flex-shrink-0" />
                  <span>Standard 2.5% success fee on deals</span>
                </div>
              </div>
            </div>

            <Link
              to="/register"
              className="w-full text-center py-3 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 text-xs transition"
            >
              Get Started Free
            </Link>
          </div>

          {/* Verified Exporter (Popular) */}
          <div className="bg-gradient-to-b from-slate-900 to-maritime-950 text-white rounded-3xl border-2 border-nature-500 p-8 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-nature-500 text-slate-950 font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full">
              Recommended
            </div>

            <div className="space-y-4">
              <span className="text-xs font-bold text-nature-400 uppercase tracking-wider">Active Traders</span>
              <h3 className="font-heading font-bold text-2xl text-white">Verified Exporter</h3>
              <div className="flex items-baseline gap-1">
                <span className="font-heading font-extrabold text-4xl text-white">$99</span>
                <span className="text-xs text-slate-400">/ month</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                For verified manufacturing exporters and active commodity import houses.
              </p>

              <div className="space-y-2.5 pt-4 text-xs border-t border-slate-800 text-slate-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-nature-400 flex-shrink-0" />
                  <span><strong>Verified Exporter Badge</strong> on all listings</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-nature-400 flex-shrink-0" />
                  <span>Featured listing priority on Trade Board</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-nature-400 flex-shrink-0" />
                  <span>Up to 15 connection introductions/month</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-nature-400 flex-shrink-0" />
                  <span><strong>Reduced 1.8% commission</strong> on closed trades</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-nature-400 flex-shrink-0" />
                  <span>Direct WhatsApp & phone trade broker support</span>
                </div>
              </div>
            </div>

            <Link
              to="/register"
              className="w-full text-center py-3 rounded-xl bg-nature-600 hover:bg-nature-500 text-white font-semibold text-xs shadow-md transition"
            >
              Upgrade to Verified Pro
            </Link>
          </div>

          {/* Enterprise VIP Brokerage */}
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Institutions</span>
              <h3 className="font-heading font-bold text-2xl text-slate-900">VIP Brokerage</h3>
              <div className="flex items-baseline gap-1">
                <span className="font-heading font-extrabold text-4xl text-slate-900">$299</span>
                <span className="text-xs text-slate-500">/ month</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                End-to-end dedicated broker mediation, inspection oversight, and tailored deals.
              </p>

              <div className="space-y-2.5 pt-4 text-xs border-t border-slate-100">
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-nature-600 flex-shrink-0" />
                  <span>Dedicated EXIM Trade Broker assigned</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-nature-600 flex-shrink-0" />
                  <span>Unlimited verified connection introductions</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-nature-600 flex-shrink-0" />
                  <span>Lowest 1.2% - 1.5% institutional success fee</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-nature-600 flex-shrink-0" />
                  <span>Custom Letter of Credit (LC) & contract drafting</span>
                </div>
              </div>
            </div>

            <Link
              to="/register"
              className="w-full text-center py-3 rounded-xl border border-slate-300 font-semibold text-slate-700 hover:bg-slate-50 text-xs transition"
            >
              Contact Brokerage Desk
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
