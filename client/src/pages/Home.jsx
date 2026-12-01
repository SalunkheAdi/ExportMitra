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
  PackageCheck,
  ShoppingCart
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

const QUICK_TEST_ITEMS = [
  { label: 'Organic Spices', product: 'Organic Spices', category: 'Agriculture & Food', dest: 'USA' },
  { label: 'Basmati Rice', product: 'Basmati Rice', category: 'Agriculture & Food', dest: 'UAE' },
  { label: 'Cotton Fabrics', product: 'Raw Cotton & Fabrics', category: 'Textiles & Apparel', dest: 'Bangladesh' },
  { label: 'Red Sanders (Banned)', product: 'Red Sanders Logs', category: 'Forestry & Timber', dest: 'USA' }
];

export default function Home() {
  const [featuredListings, setFeaturedListings] = useState([]);
  const [tradeTab, setTradeTab] = useState('all'); // 'all' | 'export' | 'import'
  const [loading, setLoading] = useState(true);

  // Quick Checker State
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

  const runCheck = async (params) => {
    setChecking(true);
    try {
      const res = await api.checkCompliance({
        ...params,
        tradeType: 'EXPORT'
      });
      setQuickResult(res.compliance || res);
    } catch (err) {
      console.warn('API check offline, applying local rule check:', err);
      setQuickResult(evaluateTradeCompliance({ ...params, tradeType: 'EXPORT' }));
    } finally {
      setChecking(false);
    }
  };

  const handleQuickCheck = async (e) => {
    e.preventDefault();
    runCheck({ productName, category, originCountry, destinationCountry });
  };

  const handleQuickExample = (item) => {
    setOriginCountry('India');
    setDestinationCountry(item.dest);
    setProductName(item.product);
    setCategory(item.category);
    runCheck({
      productName: item.product,
      category: item.category,
      originCountry: 'India',
      destinationCountry: item.dest
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Bright, Clean, Client-Friendly Hero */}
      <section className="bg-gradient-to-b from-emerald-50/70 via-sky-50/40 to-white py-12 lg:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Simple Welcome + Two Clear Import / Export Options */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-800 text-xs font-semibold shadow-2xs">
                <Globe2 className="w-4 h-4 text-emerald-600" />
                <span>Serving India &amp; 11 Global Partner Countries</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-heading font-bold text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight">
                  Import &amp; Export Made Simple.
                </h1>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                  Select whether you want to buy from abroad or sell globally. Everything is guided step by step for you.
                </p>
              </div>

              {/* Two Easy-to-Understand Client Action Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {/* Post Import Trade */}
                <Link
                  to="/post-trade?type=import"
                  className="group bg-white rounded-2xl p-6 border-2 border-sky-200 hover:border-sky-500 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
                        <ShoppingCart className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
                        I Want to Buy
                      </span>
                    </div>
                    <h2 className="font-heading font-bold text-xl text-slate-900 group-hover:text-sky-700 transition">
                      Post Import Trade
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      Tell us what product you want to import and we help you find trusted overseas suppliers.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-sky-700">
                    <span>Open Import Form</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>

                {/* Post Export Trade */}
                <Link
                  to="/post-trade?type=export"
                  className="group bg-white rounded-2xl p-6 border-2 border-emerald-200 hover:border-emerald-500 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                        <PackageCheck className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        I Want to Sell
                      </span>
                    </div>
                    <h2 className="font-heading font-bold text-xl text-slate-900 group-hover:text-emerald-700 transition">
                      Post Export Trade
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      List products you want to export from India to USA, UAE, UK, Europe &amp; partner nations.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-emerald-700">
                    <span>Open Export Form</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </div>
            </div>

            {/* Right Column: Easy Rule Search Engine */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-lg border border-slate-200 text-slate-800">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-heading font-bold text-lg text-slate-900 leading-tight">
                        Quick Country Rule Checker
                      </h2>
                      <p className="text-xs text-slate-500">Check if your product is allowed before shipping</p>
                    </div>
                  </div>
                </div>

                {/* 1-Click Examples for Clients */}
                <div className="mb-4">
                  <p className="text-xs font-semibold text-slate-500 mb-2">Try a quick example:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_TEST_ITEMS.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleQuickExample(item)}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 transition font-medium"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleQuickCheck} className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1 text-xs">From Country</label>
                      <select
                        value={originCountry}
                        onChange={(e) => setOriginCountry(e.target.value)}
                        className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50 font-semibold text-slate-900 text-sm"
                      >
                        {ACTIVE_CORRIDORS.origins.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                        {ACTIVE_CORRIDORS.destinations.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1 text-xs">To Country</label>
                      <select
                        value={destinationCountry}
                        onChange={(e) => setDestinationCountry(e.target.value)}
                        className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50 font-semibold text-slate-900 text-sm"
                      >
                        {ACTIVE_CORRIDORS.destinations.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                        <option value="India">India</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1 text-xs">What Product Are You Trading?</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Organic Spices, Rice, T-Shirts..."
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1 text-xs">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50 font-medium text-slate-800 text-sm"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={checking}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 text-sm"
                  >
                    <Search className="w-4 h-4" />
                    <span>{checking ? 'Checking Rules...' : 'Check Eligibility Now'}</span>
                  </button>
                </form>

                {/* Instant Result Box */}
                {quickResult && (
                  <div
                    className={`mt-4 p-4 rounded-2xl border text-sm animate-fadeIn ${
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
                        {quickResult.status === 'PROHIBITED'
                          ? 'Not Allowed'
                          : quickResult.status === 'RESTRICTED'
                          ? 'Permit Required'
                          : 'Allowed to Trade'}
                      </span>
                      <span className="text-xs bg-white px-2.5 py-0.5 rounded-full border border-slate-200 font-semibold text-slate-700">
                        Duty: {quickResult.tariffRate || 'Standard'}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-700 mb-2">
                      {Array.isArray(quickResult.reasons) && quickResult.reasons.length > 0
                        ? quickResult.reasons[0]
                        : quickResult.reason || 'Permitted under bilateral trade schedule.'}
                    </p>
                    <Link
                      to="/compliance-checker"
                      className="text-xs font-bold text-emerald-800 hover:underline inline-flex items-center gap-1"
                    >
                      <span>See required documents</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Already Exported & Imported Trades Showcase */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-5">
            <div>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900">
                Already Exported &amp; Imported Trades
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-1">
                See real buy and sell listings from verified clients ready for connection.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setTradeTab('all')}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    tradeTab === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All ({featuredListings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTradeTab('export')}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    tradeTab === 'export'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  For Export ({featuredListings.filter((l) => l.type === 'export').length})
                </button>
                <button
                  type="button"
                  onClick={() => setTradeTab('import')}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                    tradeTab === 'import'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  For Import ({featuredListings.filter((l) => l.type === 'import').length})
                </button>
              </div>

              <Link
                to="/marketplace"
                className="text-sm font-bold text-emerald-700 hover:text-emerald-800 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 transition flex items-center gap-1"
              >
                <span>See All Trades</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-72 bg-slate-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : displayedListings.length === 0 ? (
            <div className="bg-slate-50 rounded-2xl p-10 text-center border border-slate-200 space-y-3">
              <p className="text-base font-bold text-slate-700">No {tradeTab} trades found yet.</p>
              <Link
                to={`/post-trade?type=${tradeTab === 'import' ? 'import' : 'export'}`}
                className="inline-flex items-center gap-1.5 bg-emerald-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl"
              >
                Post Your {tradeTab === 'import' ? 'Import' : 'Export'} Trade &rarr;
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
        </div>
      </section>

      {/* Simple 3-Step "How It Works" for Clients */}
      <section className="py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900">
              How It Works in 3 Easy Steps
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              No complicated paperwork confusion—we guide you from product check to final deal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-sm">
                1
              </span>
              <h3 className="font-heading font-bold text-lg text-slate-900">
                Choose Import or Export
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Post what you want to buy or sell. Our system instantly tells you if your product is allowed and what documents are needed.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-sky-100 text-sky-800 font-bold text-sm">
                2
              </span>
              <h3 className="font-heading font-bold text-lg text-slate-900">
                Get Matched Safely
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your phone and email stay private. Our team verifies interested buyers or sellers before introducing you.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-amber-100 text-amber-800 font-bold text-sm">
                3
              </span>
              <h3 className="font-heading font-bold text-lg text-slate-900">
                Close Your Shipment Deal
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Follow our step-by-step shipping guide and complete contracts safely using Letters of Credit or escrow.
              </p>
            </div>
          </div>

          {/* Helpful Guide Banner */}
          <div className="mt-10 p-6 rounded-2xl bg-emerald-700 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
            <div className="space-y-1 text-center md:text-left">
              <h3 className="font-heading font-bold text-xl">
                New to Importing or Exporting?
              </h3>
              <p className="text-sm text-emerald-100">
                Read our easy 10-Step Export Guide, 8-Step Import Guide, and document checklists.
              </p>
            </div>
            <Link
              to="/guides"
              className="bg-white text-emerald-800 hover:bg-emerald-50 font-bold px-5 py-3 rounded-xl text-sm flex items-center gap-2 whitespace-nowrap shadow-sm transition"
            >
              <FileText className="w-4 h-4" />
              <span>Read Step-by-Step Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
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
