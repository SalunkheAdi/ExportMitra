import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  Search, 
  Ship, 
  Anchor, 
  FileText, 
  Lock, 
  Percent, 
  TrendingUp, 
  Compass, 
  Award,
  Sparkles,
  PackageCheck,
  ShoppingCart,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';
import { ACTIVE_CORRIDORS, ALL_ACTIVE_COUNTRIES } from '../data/countries';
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
  const navigate = useNavigate();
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
        console.warn('Backend offline, displaying verified baseline trades:', err);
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
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-maritime-950 via-nature-950 to-maritime-900 text-white overflow-hidden py-16 lg:py-24">
        {/* Subtle decorative mesh background */}
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#3aa970_1px,transparent_1px)] [background-size:24px_24px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Heading, Value Proposition & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-nature-900/80 border border-nature-600/50 text-nature-300 text-xs font-semibold backdrop-blur-sm shadow-inner">
                <Sparkles className="w-4 h-4 text-nature-400" />
                <span>Next-Gen Global Trade & Regulatory Screening Platform</span>
              </div>

              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.15]">
                Cross-Border Trade with <span className="text-nature-400 underline decoration-nature-600 underline-offset-8">Zero Compliance Risk</span> & Verified Counterparties.
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
                Verify destination country import rules, detect prohibited or restricted goods in real time, and connect with vetted global buyers and sellers through our secure admin-brokered trade desk.
              </p>

              {/* Key Highlights Pill Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs font-medium text-slate-300">
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 p-2.5 rounded-xl backdrop-blur-sm">
                  <ShieldCheck className="w-4 h-4 text-nature-400 flex-shrink-0" />
                  <span>Rule Pre-Check</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 p-2.5 rounded-xl backdrop-blur-sm">
                  <Lock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Protected Leads</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 p-2.5 rounded-xl backdrop-blur-sm col-span-2 sm:col-span-1">
                  <Percent className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <span>Brokerage Model</span>
                </div>
              </div>

              {/* Two Core Designed Trade Gateway Options: Post Import Trade & Post Export Trade */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <Link
                  to="/post-trade?type=import"
                  className="group relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-maritime-800/90 via-maritime-900/95 to-slate-900 border border-maritime-400/35 hover:border-maritime-300 shadow-xl hover:shadow-maritime-500/20 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-maritime-400/10 blur-xl group-hover:bg-maritime-400/20 transition"></div>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-maritime-500/20 border border-maritime-400/40 flex items-center justify-center text-maritime-300 group-hover:scale-105 transition-transform">
                        <ShoppingCart className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-maritime-500/20 text-maritime-200 border border-maritime-400/30">
                        <ArrowDownLeft className="w-3 h-3" /> Buyer Portal
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white group-hover:text-maritime-200 transition">
                      Post Import Trade
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Source commodities from verified international suppliers with customs rule screening.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-maritime-300 group-hover:text-white transition">
                    <span>Open Import Trade Form</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>

                <Link
                  to="/post-trade?type=export"
                  className="group relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-nature-800/90 via-emerald-900/95 to-slate-900 border border-nature-400/35 hover:border-nature-300 shadow-xl hover:shadow-nature-500/20 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-nature-400/10 blur-xl group-hover:bg-nature-400/20 transition"></div>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-nature-500/20 border border-nature-400/40 flex items-center justify-center text-nature-300 group-hover:scale-105 transition-transform">
                        <PackageCheck className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-nature-500/20 text-nature-200 border border-nature-400/30">
                        <ArrowUpRight className="w-3 h-3" /> Seller Portal
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white group-hover:text-nature-200 transition">
                      Post Export Trade
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      List Indian goods for export to USA, UAE, UK, Netherlands & 7 more corridors.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-nature-300 group-hover:text-white transition">
                    <span>Open Export Trade Form</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </div>
            </div>

            {/* Right Column: Live Interactive Compliance Checker Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-100 text-slate-800 relative">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-nature-100 text-nature-800 flex items-center justify-center font-bold">
                      <ShieldCheck className="w-5 h-5 text-nature-700" />
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-base text-slate-900 leading-tight">
                        Quick Country Rule Checker
                      </h2>
                      <p className="text-[11px] text-slate-500">Instant trade ban & tariff detection</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-nature-100 text-nature-800 px-2 py-0.5 rounded-full">
                    Live Engine
                  </span>
                </div>

                <form onSubmit={handleQuickCheck} className="space-y-3.5 text-xs">
                  {/* Origin & Destination */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Origin Country</label>
                      <select
                        value={originCountry}
                        onChange={(e) => setOriginCountry(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none bg-slate-50 font-bold text-slate-900"
                      >
                        {ACTIVE_CORRIDORS.origins.map(c => <option key={c} value={c}>{c}</option>)}
                        {ACTIVE_CORRIDORS.destinations.map(c => <option key={c} value={c}>{c} (Import)</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Destination Country</label>
                      <select
                        value={destinationCountry}
                        onChange={(e) => setDestinationCountry(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none bg-slate-50 font-bold text-slate-900"
                      >
                        {ACTIVE_CORRIDORS.destinations.map(c => <option key={c} value={c}>{c}</option>)}
                        <option value="India">India</option>
                      </select>
                    </div>
                  </div>

                  {/* Commodity & Category */}
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Commodity / Product Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Non-Basmati Rice, Red Sanders, Spices, Lithium Batteries..."
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Product Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none bg-slate-50 font-medium"
                    >
                      {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={checking}
                    className="w-full bg-nature-700 hover:bg-nature-800 text-white font-semibold py-2.5 rounded-xl transition flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 text-xs"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>{checking ? 'Analyzing Country Regulations...' : 'Check Export / Import Eligibility'}</span>
                  </button>
                </form>

                {/* Instant Analysis Output */}
                {quickResult && (
                  <div className={`mt-4 p-4 rounded-2xl border text-xs animate-fadeIn ${
                    quickResult.status === 'PROHIBITED'
                      ? 'bg-red-50 border-red-200 text-red-900'
                      : quickResult.status === 'RESTRICTED'
                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                      : 'bg-nature-50 border-nature-200 text-nature-900'
                  }`}>
                    <div className="flex items-center justify-between font-bold mb-1.5">
                      <span className="flex items-center gap-1.5">
                        {quickResult.status === 'PROHIBITED' ? <AlertOctagon className="w-4 h-4 text-red-600" /> : <ShieldCheck className="w-4 h-4 text-nature-700" />}
                        Status: {quickResult.status}
                      </span>
                      <span className="text-[10px] bg-white px-2 py-0.5 rounded-md border shadow-2xs font-semibold">
                        Duty: {quickResult.tariffRate || 'Standard MFN'}
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-700 mb-2">
                      {Array.isArray(quickResult.reasons) && quickResult.reasons.length > 0
                        ? quickResult.reasons[0]
                        : (quickResult.reason || 'Eligible under bilateral trade schedule.')}
                    </p>
                    <Link
                      to="/compliance-checker"
                      className="text-[11px] font-bold text-nature-800 hover:text-nature-900 underline flex items-center gap-1"
                    >
                      View full regulatory documents checklist &rarr;
                    </Link>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Check Already Exported & Imported Trades (Positioned right below Post Import/Export Hero) */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-5">
            <div>
              <span className="text-xs font-bold text-maritime-700 uppercase tracking-widest bg-maritime-50 px-3 py-1 rounded-full">
                Live Global Trade Registry
              </span>
              <h2 className="font-heading font-bold text-3xl text-slate-900 mt-2">
                Already Exported &amp; Imported Trades
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Inspect active verified export offers and import inquiries already cleared across our India corridors.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Interactive Export / Import Filter Tabs */}
              <div className="inline-flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setTradeTab('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    tradeTab === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All Trades ({featuredListings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTradeTab('export')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    tradeTab === 'export'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  📦 Exported Trades ({featuredListings.filter(l => l.type === 'export').length})
                </button>
                <button
                  type="button"
                  onClick={() => setTradeTab('import')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    tradeTab === 'import'
                      ? 'bg-maritime-800 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  🛒 Imported Trades ({featuredListings.filter(l => l.type === 'import').length})
                </button>
              </div>

              <Link
                to="/marketplace"
                className="text-xs font-bold text-nature-800 hover:text-nature-900 flex items-center gap-1 group px-3 py-2 rounded-xl hover:bg-nature-50 transition"
              >
                <span>Open Full Trade Board</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map(n => (
                <div key={n} className="h-64 bg-slate-100 rounded-3xl animate-pulse"></div>
              ))}
            </div>
          ) : displayedListings.length === 0 ? (
            <div className="bg-slate-50 rounded-3xl p-10 text-center border border-slate-200 space-y-3">
              <Globe2 className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-700">No {tradeTab} trades found right now.</p>
              <Link
                to={`/post-trade?type=${tradeTab === 'import' ? 'import' : 'export'}`}
                className="inline-flex items-center gap-1.5 bg-nature-700 text-white text-xs font-bold px-4 py-2 rounded-xl"
              >
                Post a {tradeTab === 'import' ? 'Import' : 'Export'} Trade &rarr;
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

          {/* Dual CTA Strip */}
          <div className="mt-10 p-6 rounded-3xl bg-nature-50 border border-nature-200 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-nature-700 text-white flex items-center justify-center font-bold">
                <Globe2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-slate-900">
                  Ready to Export Goods or Import from Verified Suppliers?
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Choose Import or Export to launch the dedicated trade posting form with instant bilateral compliance checks.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/post-trade?type=import"
                className="bg-maritime-800 hover:bg-maritime-900 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 whitespace-nowrap shadow-sm transition"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Post Import Trade</span>
              </Link>
              <Link
                to="/post-trade?type=export"
                className="bg-nature-700 hover:bg-nature-800 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 whitespace-nowrap shadow-sm transition"
              >
                <PackageCheck className="w-3.5 h-3.5" />
                <span>Post Export Trade</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Image Banner Strip - International Freight & Logistics */}
      <section className="bg-slate-50 border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="relative rounded-2xl overflow-hidden h-32 group shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80" 
                alt="Container ship at sea" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-3">
                <span className="text-white text-xs font-semibold">Ocean Container Lines</span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden h-32 group shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80" 
                alt="Seaport container terminal" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-3">
                <span className="text-white text-xs font-semibold">Port Customs Clearance</span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden h-32 group shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80" 
                alt="Air cargo logistics" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-3">
                <span className="text-white text-xs font-semibold">Airway Express Freight</span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden h-32 group shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80" 
                alt="Global agricultural and spice trade" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-3">
                <span className="text-white text-xs font-semibold">Agri & Commodity Exports</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Trade Lifecycle Architecture */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-nature-700 uppercase tracking-widest bg-nature-100 px-3 py-1 rounded-full">
              Proven Architecture
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 mt-3">
              How the NexTrade EXIM Platform Works
            </h2>
            <p className="text-slate-600 text-sm mt-3 leading-relaxed">
              Designed to solve the biggest challenges in foreign trade: compliance bans, customs delays, and unauthorized contact leakage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-nature-100 text-nature-800 font-bold flex items-center justify-center text-sm mb-4">
                01
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">
                Automated Rule Screening
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                When a seller or buyer posts a trade, our engine checks national lists (DGFT, US CBP, CITES). Prohibited commodities are stopped immediately.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-maritime-100 text-maritime-800 font-bold flex items-center justify-center text-sm mb-4">
                02
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">
                Protected Trade Board
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Approved listings are displayed on our global marketplace. Phone numbers and emails are masked to safeguard platform brokerage integrity.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-earth-100 text-earth-800 font-bold flex items-center justify-center text-sm mb-4">
                03
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">
                Admin Mediation Desk
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                When an importer or exporter wants to connect, their proposal is sent to the Admin. Admin verifies financial readiness & quotes standard commission.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm mb-4">
                04
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">
                Secure Contract Settlement
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Both parties execute contracts under Incoterms 2020 rules with Letter of Credit (LC) or escrow. Admin collects brokerage upon successful clearance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXIM Guides & Educational Highlight */}
      <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold text-nature-400 uppercase tracking-widest bg-nature-950/80 border border-nature-800 px-3 py-1 rounded-full">
                Knowledge Bank
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white">
                Learn the Complete Import & Export Roadmap
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                From obtaining your Import-Export Code (IEC), negotiating Letters of Credit (LC), and understanding Incoterms 2020, to filing Customs Bills of Entry and realizing foreign currency.
              </p>

              <div className="space-y-3 pt-2 text-xs">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-nature-400 flex-shrink-0" />
                  <span>10-Step Export Procedure with document checklists & timelines</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-nature-400 flex-shrink-0" />
                  <span>8-Step Import Procedure covering Bill of Entry & Customs Clearance</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-nature-400 flex-shrink-0" />
                  <span>Incoterms® 2020 Buyer & Seller Risk Responsibility Matrix</span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/guides"
                  className="inline-flex items-center gap-2 bg-white text-slate-900 font-semibold px-5 py-3 rounded-xl text-xs hover:bg-slate-100 transition shadow"
                >
                  <FileText className="w-4 h-4 text-nature-700" />
                  <span>Explore Interactive EXIM Guides</span>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-slate-800/80 rounded-3xl p-6 border border-slate-700 text-slate-200 space-y-4">
                <h4 className="font-heading font-bold text-lg text-white">
                  Essential Customs Rules & Regulations
                </h4>
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-700/80">
                    <p className="font-bold text-nature-400">DGFT & SCOMET Regulations (Dual-Use)</p>
                    <p className="text-slate-400 text-[11px] mt-1">Special Chemicals, Organisms, Materials, Equipment and Technologies require inter-ministerial SCOMET clearance.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-700/80">
                    <p className="font-bold text-amber-400">SPS & Phytosanitary Quarantine</p>
                    <p className="text-slate-400 text-[11px] mt-1">Agricultural commodities must carry NPPO phytosanitary certificates and comply with maximum residue limits (MRLs).</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-700/80">
                    <p className="font-bold text-red-400">CITES Wildlife & Flora Restrictions</p>
                    <p className="text-slate-400 text-[11px] mt-1">Rough timber (like Red Sanders / Sandalwood) and endangered animal products are globally banned from commercial export.</p>
                  </div>
                </div>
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
