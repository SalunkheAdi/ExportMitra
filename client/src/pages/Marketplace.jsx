import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import TradeCard from '../components/TradeCard';
import ConnectModal from '../components/ConnectModal';
import ComplianceModal from '../components/ComplianceModal';
import {
  Compass,
  Search,
  Filter,
  Lock,
  PlusCircle,
  PackageCheck,
  ShoppingCart
} from 'lucide-react';
import { ALL_ACTIVE_COUNTRIES } from '../data/countries';
import { SAMPLE_TRADES } from '../data/tradesData';

const CATEGORIES = [
  'All Categories',
  'Agriculture & Food',
  'Textiles & Apparel',
  'Electronics & Energy',
  'Pharmaceuticals & Healthcare',
  'Machinery & Engineering',
  'Forestry & Timber',
  'Scrap & Recyclables'
];

export default function Marketplace() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('all'); // 'all', 'export', 'import'
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('');

  // Modals state
  const [selectedTrade, setSelectedTrade] = useState(null);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [isComplianceOpen, setIsComplianceOpen] = useState(false);

  const filterBaseline = () =>
    SAMPLE_TRADES.filter((l) => {
      if (typeFilter !== 'all' && l.type !== typeFilter) return false;
      if (categoryFilter !== 'All Categories' && l.category !== categoryFilter) return false;
      if (countryFilter && l.originCountry !== countryFilter && l.destinationCountry !== countryFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          l.title.toLowerCase().includes(q) ||
          (l.hsCode || '').toLowerCase().includes(q) ||
          (l.description || '').toLowerCase().includes(q)
        );
      }
      return true;
    });

  const fetchListings = async () => {
    setLoading(true);
    try {
      const params = {};
      if (typeFilter !== 'all') params.type = typeFilter;
      if (categoryFilter !== 'All Categories') params.category = categoryFilter;
      if (searchQuery) params.search = searchQuery;
      if (countryFilter) params.country = countryFilter;

      const res = await api.getTrades(params);
      if (Array.isArray(res.listings)) {
        setListings(res.listings);
      } else {
        setListings(filterBaseline());
      }
    } catch (err) {
      console.warn('Backend offline, loading baseline trades:', err);
      setListings(filterBaseline());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, [typeFilter, categoryFilter, countryFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchListings();
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Dark Command Header */}
      <section className="bg-[#060f1e] text-white py-10 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-trade-grid pointer-events-none opacity-60" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 text-xs font-bold mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>Verified Global B2B Trade Board</span>
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-white tracking-tight">
              International Trade Opportunities
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-2xl">
              Browse compliance-cleared export offers and import inquiries across India and 11 global partner corridors.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/post-trade?type=import"
              className="bg-sky-600 hover:bg-sky-500 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Post Import</span>
            </Link>
            <Link
              to="/post-trade?type=export"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Post Export</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 space-y-6 relative z-20">
        {/* Privacy Notice Bar */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center flex-shrink-0 text-emerald-700">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Protected Trade Desk Policy</p>
              <p className="text-slate-500 text-[11px]">
                Direct party phone numbers and emails remain confidential until verified through our trade brokerage desk.
              </p>
            </div>
          </div>
          <Link
            to="/pricing"
            className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 whitespace-nowrap"
          >
            How Brokerage Works &rarr;
          </Link>
        </div>

        {/* Filter & Search Console */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex bg-slate-100 p-1 rounded-xl w-full lg:w-auto border border-slate-200/70">
              <button
                type="button"
                onClick={() => setTypeFilter('all')}
                className={`flex-1 lg:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition ${
                  typeFilter === 'all' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Leads
              </button>
              <button
                type="button"
                onClick={() => setTypeFilter('export')}
                className={`flex-1 lg:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  typeFilter === 'export' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <PackageCheck className="w-3.5 h-3.5" />
                <span>Export Offers</span>
              </button>
              <button
                type="button"
                onClick={() => setTypeFilter('import')}
                className={`flex-1 lg:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  typeFilter === 'import' ? 'bg-sky-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Import Requests</span>
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full lg:w-96">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search commodity, HS code, or spec..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50/70"
                />
              </div>
              <button
                type="submit"
                className="bg-slate-900 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
              >
                Search
              </button>
            </form>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100 text-xs">
            <span className="text-slate-500 font-semibold flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-emerald-600" /> Filters:
            </span>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none font-medium text-slate-700"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none font-medium text-slate-700"
            >
              <option value="">All Corridors (India &amp; 11 Partners)</option>
              {ALL_ACTIVE_COUNTRIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            {(categoryFilter !== 'All Categories' || countryFilter || searchQuery || typeFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('All Categories');
                  setCountryFilter('');
                  setSearchQuery('');
                  setTypeFilter('all');
                }}
                className="text-xs text-emerald-700 hover:underline font-semibold"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Listings Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-80 bg-slate-200/60 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
            <Compass className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="font-heading font-bold text-lg text-slate-900">No trade listings found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              There are currently no active requirements matching your filters. Try clearing your filters or posting a new trade.
            </p>
            <Link
              to="/post-trade"
              className="inline-block mt-2 bg-slate-900 hover:bg-emerald-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition"
            >
              Post a New Trade
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing) => (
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
