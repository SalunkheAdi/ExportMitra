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
      {/* Light Clean Header */}
      <section className="bg-gradient-to-b from-emerald-50/70 to-white py-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Browse Import &amp; Export Trades
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
              Find verified buyers and sellers. Every listing is screened for country rules before appearing here.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/post-trade?type=import"
              className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-1.5 shadow-2xs transition"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Post Import</span>
            </Link>
            <Link
              to="/post-trade?type=export"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-1.5 shadow-2xs transition"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post Export</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {/* Filter & Search Bar */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex bg-slate-100 p-1 rounded-xl w-full lg:w-auto border border-slate-200">
              <button
                type="button"
                onClick={() => setTypeFilter('all')}
                className={`flex-1 lg:flex-initial px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  typeFilter === 'all' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Trades
              </button>
              <button
                type="button"
                onClick={() => setTypeFilter('export')}
                className={`flex-1 lg:flex-initial px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-1.5 ${
                  typeFilter === 'export' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <PackageCheck className="w-4 h-4" />
                <span>For Export</span>
              </button>
              <button
                type="button"
                onClick={() => setTypeFilter('import')}
                className={`flex-1 lg:flex-initial px-4 py-2 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-1.5 ${
                  typeFilter === 'import' ? 'bg-sky-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShoppingCart className="w-4 h-4" />
                <span>For Import</span>
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full lg:w-[26rem]">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search product (e.g. Rice, Spices, Solar)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
              >
                Search
              </button>
            </form>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100 text-sm">
            <span className="text-slate-500 font-medium flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-emerald-600" /> Filter by:
            </span>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none font-medium text-slate-700 text-sm"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none font-medium text-slate-700 text-sm"
            >
              <option value="">All Countries</option>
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
                className="text-sm text-emerald-700 hover:underline font-semibold"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Simple Privacy Note */}
        <div className="px-4 py-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm flex items-center justify-between gap-3 text-emerald-900">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Your contact details stay protected. Click <strong>Connect</strong> on any card to request a verified introduction.</span>
          </div>
          <Link to="/pricing" className="font-bold text-emerald-700 hover:underline whitespace-nowrap">
            Learn More &rarr;
          </Link>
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
            <h3 className="font-heading font-bold text-xl text-slate-900">No matching trades found</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Try clearing your filters or post your own import or export requirement.
            </p>
            <Link
              to="/post-trade"
              className="inline-block mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition"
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
