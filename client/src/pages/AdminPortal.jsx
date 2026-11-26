import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { 
  ShieldCheck, 
  Users, 
  Package, 
  MessageSquare, 
  Phone, 
  Mail, 
  Building2, 
  Globe2, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  Search,
  Key,
  DollarSign
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminPortal() {
  const { user, isAdmin } = useAuth();
  
  const [activeTab, setActiveTab] = useState('users'); // 'users', 'trades', 'inquiries', 'rules'
  const [usersList, setUsersList] = useState([]);
  const [tradesList, setTradesList] = useState([]);
  const [inquiriesList, setInquiriesList] = useState([]);
  const [rulesList, setRulesList] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [searchFilter, setSearchFilter] = useState('');

  const loadAllAdminData = async () => {
    setLoading(true);
    try {
      const [uRes, tRes, iRes, rRes] = await Promise.all([
        api.getAdminUsers(),
        api.getAdminTrades(),
        api.getAdminInquiries(),
        api.getRules()
      ]);

      if (uRes.users) setUsersList(uRes.users);
      if (tRes.trades) setTradesList(tRes.trades);
      if (iRes.inquiries) setInquiriesList(iRes.inquiries);
      if (rRes.rules) setRulesList(rRes.rules);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadAllAdminData();
    }
  }, [isAdmin]);

  const handleUpdateStatus = async (tradeId, newStatus) => {
    try {
      await api.updateTradeStatus(tradeId, newStatus);
      loadAllAdminData();
    } catch (err) {
      alert('Error updating status: ' + err.message);
    }
  };

  const handleInquiryStatus = async (inqId, newStatus) => {
    try {
      await api.updateInquiryStatus(inqId, newStatus);
      loadAllAdminData();
    } catch (err) {
      alert('Error updating inquiry: ' + err.message);
    }
  };

  // Filtered users
  const filteredUsers = usersList.filter(u => {
    const q = searchFilter.toLowerCase();
    return (
      u.name?.toLowerCase().includes(q) ||
      u.username?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.company_name?.toLowerCase().includes(q) ||
      u.country?.toLowerCase().includes(q) ||
      u.phone?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Header */}
        <div className="bg-gradient-to-r from-slate-900 via-maritime-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-red-600/20 border border-red-500/50 text-red-400 flex items-center justify-center font-bold text-2xl flex-shrink-0">
              👑
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest bg-red-950 border border-red-800 text-red-300 px-2.5 py-0.5 rounded-full">
                  Website Owner Command Center
                </span>
                <span className="text-xs text-slate-400 font-mono">Logged in as: <strong>Admin.adi</strong></span>
              </div>
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mt-1">
                Aditya's Admin Dashboard (PostgreSQL)
              </h1>
              <p className="text-xs text-slate-300 mt-0.5">
                Full unmasked access to all registered users, complete trade submissions, and buyer/seller broker leads.
              </p>
            </div>
          </div>

          <button
            onClick={loadAllAdminData}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl transition"
          >
            Refresh Database Records
          </button>
        </div>

        {/* Quick Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
            <p className="text-xs text-slate-500 font-semibold">Total Registered Users</p>
            <p className="font-heading font-extrabold text-2xl text-slate-900">{usersList.length}</p>
            <p className="text-[11px] text-slate-400">All member profiles</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
            <p className="text-xs text-slate-500 font-semibold">Total Trade Listings</p>
            <p className="font-heading font-extrabold text-2xl text-nature-800">{tradesList.length}</p>
            <p className="text-[11px] text-slate-400">Full details visible</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
            <p className="text-xs text-slate-500 font-semibold">Trade Inquiries / Leads</p>
            <p className="font-heading font-extrabold text-2xl text-maritime-800">{inquiriesList.length}</p>
            <p className="text-[11px] text-slate-400">Commission opportunities</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
            <p className="text-xs text-slate-500 font-semibold">Database Engine</p>
            <p className="font-heading font-extrabold text-2xl text-emerald-700">PostgreSQL 18</p>
            <p className="text-[11px] text-slate-400">Active & Connected</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-slate-200/90 p-1.5 rounded-2xl max-w-xl text-xs font-bold">
          <button
            onClick={() => setActiveTab('users')}
            className={`flex-1 py-2.5 rounded-xl transition ${
              activeTab === 'users' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            👥 All Users ({usersList.length})
          </button>
          <button
            onClick={() => setActiveTab('trades')}
            className={`flex-1 py-2.5 rounded-xl transition ${
              activeTab === 'trades' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            📦 All Trades ({tradesList.length})
          </button>
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`flex-1 py-2.5 rounded-xl transition ${
              activeTab === 'inquiries' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            💼 Trade Inquiries ({inquiriesList.length})
          </button>
          <button
            onClick={() => setActiveTab('rules')}
            className={`flex-1 py-2.5 rounded-xl transition ${
              activeTab === 'rules' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ⚖️ Rules ({rulesList.length})
          </button>
        </div>

        {/* TAB 1: ALL REGISTERED USERS */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden space-y-4">
            <div className="p-6 pb-2 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-bold text-lg text-slate-900">
                  All Registered Users Dossier
                </h3>
                <p className="text-xs text-slate-500">
                  Every user detail filled out during registration (name, username, phone, email, company, country, IEC code).
                </p>
              </div>

              {/* Search box */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search user by name, email, phone..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                  <tr>
                    <th className="p-4">User Details</th>
                    <th className="p-4">Contact Info</th>
                    <th className="p-4">Company & IEC</th>
                    <th className="p-4">Country & Role</th>
                    <th className="p-4">Trades Posted</th>
                    <th className="p-4">Registered Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/70 transition">
                      <td className="p-4">
                        <p className="font-bold text-slate-900 text-sm">{u.name}</p>
                        <p className="text-slate-500 text-[11px] font-mono">@{u.username}</p>
                      </td>

                      <td className="p-4 space-y-0.5">
                        <p className="font-semibold text-slate-900 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-nature-700" />
                          <span>{u.phone || 'Not provided'}</span>
                        </p>
                        <p className="text-slate-600 flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-maritime-700" />
                          <span>{u.email}</span>
                        </p>
                      </td>

                      <td className="p-4 space-y-0.5">
                        <p className="font-semibold text-slate-900">{u.company_name || 'Individual Trader'}</p>
                        <p className="text-slate-500 text-[11px] font-mono">IEC: {u.iec_number || 'N/A'}</p>
                      </td>

                      <td className="p-4">
                        <p className="font-bold text-slate-900">{u.country || 'Global'}</p>
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase mt-1 ${
                          u.role === 'admin' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {u.role}
                        </span>
                      </td>

                      <td className="p-4 font-bold text-nature-800 text-sm">
                        {u.total_trades_posted} listings
                      </td>

                      <td className="p-4 text-slate-500 text-[11px]">
                        {new Date(u.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ALL TRADE LISTINGS (UNMASKED) */}
        {activeTab === 'trades' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden space-y-4">
            <div className="p-6 pb-2 border-b border-slate-100">
              <h3 className="font-heading font-bold text-lg text-slate-900">
                All Trade Listings & Complete User Inputs
              </h3>
              <p className="text-xs text-slate-500">
                Full unmasked view: commodity specifications, target prices, and the direct phone and email of the creator.
              </p>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {tradesList.map((t) => (
                <div key={t.id} className="p-6 space-y-4 hover:bg-slate-50/50 transition">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <span className={`px-2.5 py-0.5 rounded-md font-bold text-[10px] uppercase tracking-wider ${
                        t.type === 'export' ? 'bg-emerald-100 text-emerald-800' : 'bg-maritime-100 text-maritime-800'
                      }`}>
                        {t.type === 'export' ? '📦 Export (Seller)' : '🛒 Import (Buyer)'}
                      </span>
                      <h4 className="font-heading font-bold text-base text-slate-900 mt-1">
                        {t.title}
                      </h4>
                      <p className="text-slate-500 text-[11px]">
                        Corridor: <strong>{t.origin_country} &rarr; {t.destination_country}</strong> &bull; Category: {t.category} &bull; HS Code: {t.hs_code || 'General'}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-slate-500">Target Volume & Price</p>
                      <p className="font-bold text-base text-slate-900">
                        {t.quantity?.toLocaleString()} {t.unit} @ ${t.price_usd} / {t.unit} ({t.incoterms})
                      </p>
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold mt-1 ${
                        t.compliance_status === 'PROHIBITED' 
                          ? 'bg-red-100 text-red-800' 
                          : t.compliance_status === 'RESTRICTED'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-nature-100 text-nature-800'
                      }`}>
                        Compliance: {t.compliance_status}
                      </span>
                    </div>
                  </div>

                  {/* UNMASKED USER CONTACT CARD */}
                  <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/80 text-amber-950">
                    <p className="font-bold text-xs flex items-center gap-1.5 mb-2 text-amber-900">
                      <ShieldCheck className="w-4 h-4 text-amber-700" /> Unmasked Creator Contact Details (Admin View Only):
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-[11px] font-medium">
                      <div>
                        <span className="text-amber-800 block text-[10px] uppercase font-bold">Contact Person</span>
                        <span className="font-bold text-slate-900">{t.owner_name} (@{t.owner_username})</span>
                      </div>
                      <div>
                        <span className="text-amber-800 block text-[10px] uppercase font-bold">Direct Phone</span>
                        <span className="font-mono font-bold text-slate-900">{t.owner_phone || 'None'}</span>
                      </div>
                      <div>
                        <span className="text-amber-800 block text-[10px] uppercase font-bold">Direct Email</span>
                        <span className="font-mono text-slate-900">{t.owner_email}</span>
                      </div>
                      <div>
                        <span className="text-amber-800 block text-[10px] uppercase font-bold">Company / IEC</span>
                        <span>{t.owner_company} ({t.owner_iec || 'N/A'})</span>
                      </div>
                    </div>
                  </div>

                  {/* Description & Specifications filled by user */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-[11px]">
                    <div>
                      <p className="font-bold text-slate-800">Description:</p>
                      <p className="text-slate-600 mt-0.5">{t.description || 'No description provided.'}</p>
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Specifications:</p>
                      <p className="text-slate-600 mt-0.5">{t.specifications || 'Standard specifications.'}</p>
                    </div>
                  </div>

                  {/* Action Controls */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-slate-500">
                      Current Status: <strong className="uppercase">{t.status}</strong>
                    </span>

                    <div className="flex items-center gap-2">
                      {t.status !== 'approved' && (
                        <button
                          onClick={() => handleUpdateStatus(t.id, 'approved')}
                          className="bg-nature-700 hover:bg-nature-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs"
                        >
                          Approve Trade
                        </button>
                      )}
                      {t.status !== 'rejected' && (
                        <button
                          onClick={() => handleUpdateStatus(t.id, 'rejected')}
                          className="bg-red-700 hover:bg-red-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs"
                        >
                          Reject Trade
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: TRADE INQUIRIES (BROKER LEADS) */}
        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden space-y-4">
            <div className="p-6 pb-2 border-b border-slate-100">
              <h3 className="font-heading font-bold text-lg text-slate-900">
                Trade Connection Proposals (Commission Opportunities)
              </h3>
              <p className="text-xs text-slate-500">
                Connect the Buyer and Seller directly, coordinate contracts, and earn the platform commission!
              </p>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {inquiriesList.map((inq) => (
                <div key={inq.id} className="p-6 space-y-4 hover:bg-slate-50/50 transition">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                        Trade #{inq.trade_id}: {inq.trade_title}
                      </span>
                      <p className="text-xs text-slate-500 mt-1">
                        Corridor: <strong>{inq.origin_country} &rarr; {inq.destination_country}</strong>
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-slate-500">Proposed Volume & Offer</p>
                      <p className="font-bold text-base text-slate-900">
                        {inq.volume} @ ${inq.offered_price} USD
                      </p>
                    </div>
                  </div>

                  {/* Requester Contact vs Seller Contact */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div>
                      <p className="font-bold text-nature-800 mb-1 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-nature-700" /> Interested Buyer / Requester:
                      </p>
                      <div className="space-y-1 text-slate-700 text-[11px]">
                        <p><strong>Name:</strong> {inq.requester_name}</p>
                        <p><strong>Company:</strong> {inq.requester_company}</p>
                        <p><strong>Phone:</strong> {inq.requester_phone}</p>
                        <p><strong>Email:</strong> {inq.requester_email}</p>
                      </div>
                    </div>

                    <div>
                      <p className="font-bold text-maritime-800 mb-1 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-maritime-700" /> Trade Owner (Counterparty):
                      </p>
                      <div className="space-y-1 text-slate-700 text-[11px]">
                        <p><strong>Name:</strong> {inq.seller_name}</p>
                        <p><strong>Company:</strong> {inq.seller_company}</p>
                        <p><strong>Phone:</strong> {inq.seller_phone}</p>
                        <p><strong>Email:</strong> {inq.seller_email}</p>
                      </div>
                    </div>
                  </div>

                  {/* Proposal Message */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200">
                    <p className="font-bold text-slate-700 text-[11px] mb-1">Intent Message / LOI:</p>
                    <p className="text-slate-600 italic text-[11px]">{inq.message}</p>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-slate-500">
                      Status: <strong className="uppercase">{inq.status}</strong>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleInquiryStatus(inq.id, 'contacted')}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs"
                      >
                        Mark Contacted
                      </button>
                      <button
                        onClick={() => handleInquiryStatus(inq.id, 'deal_closed')}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs"
                      >
                        Mark Deal Closed
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: COUNTRY RULES */}
        {activeTab === 'rules' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-4">
            <h3 className="font-heading font-bold text-lg text-slate-900">
              Active Country Rules Stored in PostgreSQL
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {rulesList.map((r) => (
                <div key={r.id} className="p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      r.status === 'PROHIBITED' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {r.status}
                    </span>
                    <span className="font-mono text-slate-400">Prefix: {r.hs_prefix}</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">{r.product_name}</h4>
                  <p className="text-slate-600 text-[11px]">{r.reason}</p>
                  <p className="text-[10px] text-slate-400">Authority: {r.governing_rule}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
