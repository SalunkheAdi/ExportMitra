import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import TradeCard from '../components/TradeCard';
import ConnectModal from '../components/ConnectModal';
import ComplianceModal from '../components/ComplianceModal';
import {
  Globe2,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  AlertOctagon,
  AlertTriangle,
  Search,
  FileText,
  Lock,
  Sparkles,
  PackageCheck,
  ShoppingCart,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowLeftRight,
  Layers
} from 'lucide-react';
import { ACTIVE_CORRIDORS } from '../data/countries';
import { evaluateTradeCompliance } from '../data/rulesData';
import { SAMPLE_TRADES } from '../data/tradesData';

const CATEGORIES = [
  'Agriculture & Food',
  'Textiles & Apparel',
  'Electronics & Energy',
  'Pharmaceuticals & Healthcare',
  'Machinery & Engineering',
  'Forestry & Timber',
  'Scrap & Recyclables',
  'Aerospace & Defense'
];

export default function Home() {
  const [featuredListings, setFeaturedListings] = useState([]);
  const [tradeTab, setTradeTab] = useState('all'); // 'all' | 'export' | 'import'
  const [loading, setLoading] = useState(true);

  // Quick Checker Widget State
  const [originCountry, setOriginCountry] = useState('India');
  const [destinationCountry, setDestinationCountry] = useState('USA');
  const [productName, setProductName] = useState('Organic Spices');
  const [category, setCategory] = useState('Agriculture & Food');
  const [quickResult, setQuickResult] = useState(null);
  const [checking, setChecking] = useState(false);

  // Modals state
  const [selectedTrade, setSelectedTrade] = useState(null);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [isComplianceOpen, setIsComplianceOpen] = useState(false);

  useEffect(() => {
    const fetchTrades = async () => {
      try {
        const res = await api.getTrades({});
        if (res.listings && res.listings.length > 0) {
          setFeaturedListings(res.listings);
        } else {
          setFeaturedListings(SAMPLE_TRADES);
        }
      } catch (err) {
        console.warn('Backend offline, displaying baseline trades:', err);
        setFeaturedListings(SAMPLE_TRADES);
      } finally {
        setLoading(false);
      }
    };
    fetchTrades();
  }, []);

  const displayedListings = featuredListings
    .filter((l) => (tradeTab === 'all' ? true : l.type === tradeTab))
    .slice(0, 6);

  const handleQuickCheck = async (e) => {
    e.preventDefault();
    setChecking(true);
    try {
      const res = await api.checkCompliance({
        productName,
        category,
        originCountry,
        destinationCountry,
        tradeType: 'EXPORT'
      });
      const data = res.compliance || res;
      setQuickResult(data);
    } catch (err) {
      console.warn('API check offline, applying local statutory rule evaluation:', err);
      const fallbackData = evaluateTradeCompliance({
        productName,
        category,
        originCountry,
        destinationCountry,
        tradeType: 'EXPORT'
      });
      setQuickResult(fallbackData);
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Executive Midnight Hero */}
      <section className="relative bg-[#060f1e] text-white overflow-hidden py-14 lg:py-20 border-b border-slate-800/80">
        {/* Subtle Architectural Grid & Ambient Radial Glows */}
        <div className="absolute inset-0 bg-trade-grid pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-[30rem] h-[30rem] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Brand Value + Two Designed Trade Gateway Options */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-emerald-300 text-xs font-semibold backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>India Bilateral Trade &bull; 11 Active Global Corridors</span>
              </div>

              <div className="space-y-4">
                <h1 className="font-heading font-bold text-3xl sm:text-5xl text-white tracking-tight leading-[1.1]">
                  Cross-Border Import &amp; Export,{' '}
                  <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
                    Zero Compliance Risk.
                  </span>
                </h1>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                  Start by choosing your trade direction below. Post verified import inquiries or export offers screened against statutory customs laws in real time.
                </p>
              </div>

              {/* ONLY TWO DESIGNED OPTIONS ON HOME: POST IMPORT TRADE & POST EXPORT TRADE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {/* Post Import Trade */}
                <Link
                  to="/post-trade?type=import"
                  className="group relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-sky-950/90 via-slate-900/95 to-slate-950 border border-sky-400/30 hover:border-sky-400/80 shadow-xl hover:shadow-sky-500/15 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-sky-500/15 blur-2xl group-hover:bg-sky-400/25 transition" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300 group-hover:scale-105 transition-transform">
                        <ShoppingCart className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-200 border border-sky-400/25">
                        <ArrowDownLeft className="w-3 h-3" /> Import Buyer
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white group-hover:text-sky-200 transition">
                      Post Import Trade
                    </h3>
                    <p className="text-xs text-slate-300/90 mt-1.5 leading-relaxed">
                      Source goods from verified overseas exporters with live tariff &amp; permit verification.
                    </p>
                  </div>
                  <div className="relative z-10 mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-sky-300 group-hover:text-white transition">
                    <span>Open Import Form</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>

                {/* Post Export Trade */}
                <Link
                  to="/post-trade?type=export"
                  className="group relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-emerald-950/90 via-slate-900/95 to-slate-950 border border-emerald-400/30 hover:border-emerald-400/80 shadow-xl hover:shadow-emerald-500/15 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-emerald-500/15 blur-2xl group-hover:bg-emerald-400/25 transition" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 group-hover:scale-105 transition-transform">
                        <PackageCheck className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-200 border border-emerald-400/25">
                        <ArrowUpRight className="w-3 h-3" /> Export Seller
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white group-hover:text-emerald-200 transition">
                      Post Export Trade
                    </h3>
                    <p className="text-xs text-slate-300/90 mt-1.5 leading-relaxed">
                      Offer commodities for export to USA, UAE, UK, Netherlands &amp; 7 key partners.
                    </p>
                  </div>
                  <div className="relative z-10 mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-emerald-300 group-hover:text-white transition">
                    <span>Open Export Form</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </div>
            </div>

            {/* Right Column: Live Compliance Rule Search Engine */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200/80 text-slate-800 relative">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-base text-slate-900 leading-tight">
                        Quick Country Rule Checker
                      </h2>
                      <p className="text-[11px] text-slate-500">Instant ban, restriction &amp; tariff engine</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live
                  </span>
                </div>

                <form onSubmit={handleQuickCheck} className="space-y-3.5 text-xs">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Origin Country</label>
                      <select
                        value={originCountry}
                        onChange={(e) => setOriginCountry(e.target.value)}
                        className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50 font-semibold text-slate-900"
                      >
                        {ACTIVE_CORRIDORS.origins.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                        {ACTIVE_CORRIDORS.destinations.map((c) => (
                          <option key={c} value={c}>{c} (Import)</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Destination Country</label>
                      <select
                        value={destinationCountry}
                        onChange={(e) => setDestinationCountry(e.target.value)}
                        className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50 font-semibold text-slate-900"
                      >
                        {ACTIVE_CORRIDORS.destinations.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                        <option value="India">India</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Commodity / Product Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Organic Spices, Basmati Rice, Red Sanders..."
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Product Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50 font-medium text-slate-800"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={checking}
                    className="w-full bg-slate-900 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 text-xs"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>{checking ? 'Analyzing Bilateral Rules...' : 'Check Export / Import Eligibility'}</span>
                  </button>
                </form>

                {/* Instant Verdict Output */}
                {quickResult && (
                  <div
                    className={`mt-4 p-4 rounded-2xl border text-xs animate-fadeIn ${
                      quickResult.status === 'PROHIBITED'
                        ? 'bg-red-50 border-red-200 text-red-950'
                        : quickResult.status === 'RESTRICTED'
                        ? 'bg-amber-50 border-amber-200 text-amber-950'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold mb-1.5">
                      <span className="flex items-center gap-1.5">
                        {quickResult.status === 'PROHIBITED' ? (
                          <AlertOctagon className="w-4 h-4 text-red-600" />
                        ) : quickResult.status === 'RESTRICTED' ? (
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                        ) : (
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        )}
                        Status: {quickResult.status}
                      </span>
                      <span className="text-[10px] bg-white px-2.5 py-0.5 rounded-full border border-slate-200 font-semibold text-slate-700">
                        Duty: {quickResult.tariffRate || 'Standard MFN'}
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-700 mb-2">
                      {Array.isArray(quickResult.reasons) && quickResult.reasons.length > 0
                        ? quickResult.reasons[0]
                        : quickResult.reason || 'Eligible under bilateral trade schedule.'}
                    </p>
                    <Link
                      to="/compliance-checker"
                      className="text-[11px] font-bold text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-1"
                    >
                      <span>View full regulatory documents checklist</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Corridors Strip */}
      <section className="bg-white border-b border-slate-200/80 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <ArrowLeftRight className="w-4 h-4 text-emerald-600" />
            <span>Active India Corridors:</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {ACTIVE_CORRIDORS.destinations.map((country) => (
              <span
                key={country}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200/70 text-[11px] font-semibold transition"
              >
                {country}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Already Exported & Imported Trades Registry */}
      <section className="py-14 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                <Layers className="w-3.5 h-3.5" /> Verified Trade Registry
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900 mt-2.5">
                Already Exported &amp; Imported Trades
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Browse active cleared export offers and import inquiries already posted across our trade network.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex bg-white p-1 rounded-2xl border border-slate-200 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setTradeTab('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                    tradeTab === 'all'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All ({featuredListings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTradeTab('export')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
                    tradeTab === 'export'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <PackageCheck className="w-3.5 h-3.5" />
                  <span>Exported ({featuredListings.filter((l) => l.type === 'export').length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTradeTab('import')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
                    tradeTab === 'import'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Imported ({featuredListings.filter((l) => l.type === 'import').length})</span>
                </button>
              </div>

              <Link
                to="/marketplace"
                className="text-xs font-bold text-slate-800 hover:text-emerald-700 flex items-center gap-1 group px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 transition shadow-2xs"
              >
                <span>View Full Board</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-72 bg-slate-200/60 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : displayedListings.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 space-y-3">
              <Globe2 className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-700">No {tradeTab} trades posted yet.</p>
              <Link
                to={`/post-trade?type=${tradeTab === 'import' ? 'import' : 'export'}`}
                className="inline-flex items-center gap-1.5 bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl"
              >
                Post a {tradeTab === 'import' ? 'Import' : 'Export'} Trade &rarr;
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedListings.map((listing) => (
                <TradeCard
                  key={listing._id || listing.id}
                  listing={listing}
                  onConnect={(l) => {
                    setSelectedTrade(l);
                    setIsConnectOpen(true);
                  }}
                  onViewCompliance={(l) => {
                    setSelectedTrade(l);
                    setIsComplianceOpen(true);
                  }}
                />
              ))}
            </div>
          )}

          {/* Bottom Dual CTA Strip */}
          <div className="mt-10 p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 text-emerald-400 flex items-center justify-center flex-shrink-0">
                <Globe2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-slate-900">
                  Launch Your Next International Shipment
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Select Import or Export to open a pre-configured listing form with automatic HS &amp; country screening.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/post-trade?type=import"
                className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 whitespace-nowrap shadow-xs transition"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Post Import Trade</span>
              </Link>
              <Link
                to="/post-trade?type=export"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 whitespace-nowrap shadow-xs transition"
              >
                <PackageCheck className="w-3.5 h-3.5" />
                <span>Post Export Trade</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Trade Architecture */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Platform Workflow
            </span>
            <h2 className="font-heading font-bold text-3xl text-slate-900 mt-3">
              How NexTrade EXIM Protects Every Deal
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              End-to-end compliance checks, masked counterparty privacy, and escrow-backed settlement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: '01',
                title: 'Automated Screening',
                desc: 'Every commodity is checked against DGFT, US CBP, CITES, and partner customs prohibitions before listing.',
                accent: 'bg-emerald-50 text-emerald-700 border-emerald-200'
              },
              {
                num: '02',
                title: 'Protected Trade Board',
                desc: 'Approved listings publish globally with phone numbers and emails masked to prevent unauthorized bypass.',
                accent: 'bg-sky-50 text-sky-700 border-sky-200'
              },
              {
                num: '03',
                title: 'Brokerage Mediation',
                desc: 'Interested buyers or sellers submit verified deal terms through our secure mediation desk.',
                accent: 'bg-amber-50 text-amber-700 border-amber-200'
              },
              {
                num: '04',
                title: 'Incoterms Settlement',
                desc: 'Execute contracts under Incoterms 2020 rules backed by Letter of Credit (LC) or escrow milestones.',
                accent: 'bg-slate-100 text-slate-800 border-slate-200'
              }
            ].map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-2xl bg-slate-50/60 border border-slate-200/80 hover:border-slate-300 hover:bg-white transition"
              >
                <span className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border font-heading font-bold text-xs mb-4 ${step.accent}`}>
                  {step.num}
                </span>
                <h3 className="font-heading font-bold text-base text-slate-900 mb-2">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXIM Knowledge Bank Section */}
      <section className="py-16 bg-[#060f1e] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-trade-grid pointer-events-none opacity-60" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-widest bg-emerald-500/10 border border-emerald-400/25 px-3 py-1 rounded-full">
                EXIM Knowledge Bank
              </span>
              <h2 className="font-heading font-bold text-3xl text-white">
                Complete Import &amp; Export Playbooks
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Step-by-step procedures covering IEC registration, Incoterms® 2020 obligations, Letters of Credit, and customs clearance documentation.
              </p>

              <div className="space-y-2.5 pt-2 text-xs text-slate-200">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>10-Step Export Procedure &amp; DGFT documentation checklist</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>8-Step Import Customs Bill of Entry &amp; duty workflow</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Incoterms® 2020 Buyer vs Seller risk matrix</span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/guides"
                  className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold px-5 py-3 rounded-xl text-xs hover:bg-emerald-50 transition shadow"
                >
                  <FileText className="w-4 h-4 text-emerald-600" />
                  <span>Explore Interactive EXIM Guides</span>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-3">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="font-bold text-emerald-300 text-xs">DGFT &amp; SCOMET Dual-Use Controls</p>
                <p className="text-slate-300 text-[11px] mt-1 leading-relaxed">
                  Special Chemicals, Organisms, Materials, Equipment and Technologies require inter-ministerial authorization prior to shipment.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="font-bold text-amber-300 text-xs">SPS &amp; Phytosanitary Quarantine</p>
                <p className="text-slate-300 text-[11px] mt-1 leading-relaxed">
                  Agricultural shipments require NPPO phytosanitary certification and strict adherence to destination MRL thresholds.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="font-bold text-rose-300 text-xs">CITES Flora &amp; Wildlife Prohibitions</p>
                <p className="text-slate-300 text-[11px] mt-1 leading-relaxed">
                  Raw Red Sanders, Sandalwood logs, and protected species are strictly prohibited from commercial cross-border export.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <ConnectModal
        listing={selectedTrade}
        isOpen={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
      />

      <ComplianceModal
        listing={selectedTrade}
        isOpen={isComplianceOpen}
        onClose={() => setIsComplianceOpen(false)}
      />
    </div>
  );
}
