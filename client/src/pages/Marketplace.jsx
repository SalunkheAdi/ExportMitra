import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import TradeCard from '../components/TradeCard';
import ConnectModal from '../components/ConnectModal';
import ComplianceModal from '../components/ComplianceModal';
import { 
  Compass, 
  Search, 
  Filter, 
  ShieldCheck, 
  Lock, 
  PlusCircle, 
  Globe, 
  Tag, 
  ArrowUpDown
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

  const fetchListings = async () => {
    setLoading(true);
    try {
      const params = {};
      if (typeFilter !== 'all') params.type = typeFilter;
      if (categoryFilter !== 'All Categories') params.category = categoryFilter;
      if (searchQuery) params.search = searchQuery;
      if (countryFilter) params.country = countryFilter;

      const res = await api.getTrades(params);
      if (res.listings) {
        setListings(res.listings);
      }
    } catch (err) {
      console.warn('Backend offline, loading baseline trades:', err);
      const filtered = SAMPLE_TRADES.filter((l) => {
        if (typeFilter !== 'all' && l.type !== typeFilter) return false;
        if (categoryFilter !== 'All Categories' && l.category !== categoryFilter) return false;
        if (countryFilter && l.originCountry !== countryFilter && l.destinationCountry !== countryFilter) return false;
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          return (
            l.title.toLowerCase().includes(q) ||
            (l.hsCode || '').toLowerCase().includes(q) ||
            l.description.toLowerCase().includes(q)
          );
        }
        return true;
      });
      setListings(filtered);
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
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maritime-100 text-maritime-800 text-xs font-bold mb-3">
              <Compass className="w-4 h-4 text-maritime-700" />
              <span>Verified Global B2B Marketplace</span>
            </div>
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              International Trade Board
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Browse cleared export offers and import buy requirements. Counterparty contacts remain securely protected under our admin brokerage & commission model.
            </p>
          </div>

          <Link
            to="/post-trade"
            className="bg-nature-700 hover:bg-nature-800 text-white font-semibold px-5 py-3 rounded-xl text-xs flex items-center gap-2 self-start md:self-auto shadow-sm transition active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Post Trade Requirement</span>
          </Link>
        </div>

        {/* Confidentiality & Commission Advisory Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-maritime-950 text-white text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-nature-600 flex items-center justify-center flex-shrink-0 text-white font-bold">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-slate-100">Trade Lead Privacy & Admin Brokerage Policy</p>
              <p className="text-slate-400 text-[11px] mt-0.5">
                Exporter and importer direct phone numbers and emails are hidden to prevent disintermediation. Submit an inquiry to request verified introduction from the Admin Desk.
              </p>
            </div>
          </div>
          <Link
            to="/pricing"
            className="text-[11px] font-bold text-nature-300 hover:text-nature-200 underline whitespace-nowrap"
          >
            How our Commission works &rarr;
          </Link>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            
            {/* Type Switcher */}
            <div className="flex bg-slate-100 p-1 rounded-2xl w-full lg:w-auto">
              <button
                onClick={() => setTypeFilter('all')}
                className={`flex-1 lg:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition ${
                  typeFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Opportunities
              </button>
              <button
                onClick={() => setTypeFilter('export')}
                className={`flex-1 lg:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition ${
                  typeFilter === 'export'
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                📦 Export Offers (Sellers)
              </button>
              <button
                onClick={() => setTypeFilter('import')}
                className={`flex-1 lg:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition ${
                  typeFilter === 'import'
                    ? 'bg-maritime-800 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                🛒 Import Requests (Buyers)
              </button>
            </div>

            {/* Keyword Search */}
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full lg:w-96">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search by commodity, HS code, or spec..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
              >
                Search
              </button>
            </form>
          </div>

          {/* Sub Filters: Category & Country */}
          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100 text-xs">
            <span className="text-slate-500 font-semibold flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-nature-700" /> Filters:
            </span>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none font-medium text-slate-700"
            >
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>

            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none font-medium text-slate-700"
            >
              <option value="">All Corridors (India & 11 Partners)</option>
              {ALL_ACTIVE_COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            {(categoryFilter !== 'All Categories' || countryFilter || searchQuery) && (
              <button
                onClick={() => {
                  setCategoryFilter('All Categories');
                  setCountryFilter('');
                  setSearchQuery('');
                  setTypeFilter('all');
                }}
                className="text-xs text-nature-700 hover:underline font-semibold"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Listings Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="h-80 bg-slate-200/60 rounded-3xl animate-pulse"></div>
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
            <Compass className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="font-heading font-bold text-lg text-slate-900">No trade listings found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              There are currently no active requirements matching your filters. Try clearing your filters or post your own trade.
            </p>
            <Link
              to="/post-trade"
              className="inline-block mt-2 bg-nature-700 hover:bg-nature-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition"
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
