import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { 
  Building2, 
  Package, 
  ShieldCheck, 
  Clock, 
  PlusCircle, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const [myTrades, setMyTrades] = useState([]);
  const [myInquiries, setMyInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.getMyDashboard();
        if (res.myTrades) setMyTrades(res.myTrades);
        if (res.myInquiries) setMyInquiries(res.myInquiries);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* User Profile Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-nature-700 to-maritime-800 text-white font-extrabold text-2xl flex items-center justify-center shadow-md">
              {user.name ? user.name[0].toUpperCase() : 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-heading font-extrabold text-2xl text-slate-900">{user.name}</h1>
                <span className="text-[10px] font-bold uppercase bg-nature-100 text-nature-800 px-2.5 py-0.5 rounded-full">
                  @{user.username}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {user.company_name || 'Global Trader'} &bull; {user.country || 'Global'} &bull; Phone: {user.phone || 'N/A'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/post-trade"
              className="bg-nature-700 hover:bg-nature-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-xs"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post New Trade</span>
            </Link>
            <Link
              to="/compliance-checker"
              className="border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl transition"
            >
              Check Rules
            </Link>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* My Posted Listings (8 cols) */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-heading font-bold text-lg text-slate-900">
                My Posted Trade Requirements ({myTrades.length})
              </h3>
              <span className="text-xs text-slate-500">PostgreSQL Cloud Record</span>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[1, 2].map(n => <div key={n} className="h-20 bg-slate-100 rounded-2xl animate-pulse"></div>)}
              </div>
            ) : myTrades.length === 0 ? (
              <div className="text-center py-8 text-slate-400 space-y-2">
                <Package className="w-10 h-10 mx-auto text-slate-300" />
                <p className="text-xs text-slate-500">You haven't posted any trade requirements yet.</p>
                <Link to="/post-trade" className="inline-block text-xs text-nature-700 font-bold hover:underline">
                  Post your first trade requirement &rarr;
                </Link>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                {myTrades.map((t) => (
                  <div key={t.id} className="p-4 rounded-2xl border border-slate-200 hover:border-slate-300 transition space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          t.type === 'export' ? 'bg-emerald-100 text-emerald-800' : 'bg-maritime-100 text-maritime-800'
                        }`}>
                          {t.type}
                        </span>
                        <span className="font-bold text-slate-900 text-sm">{t.title}</span>
                      </div>

                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        t.compliance_status === 'PROHIBITED'
                          ? 'bg-red-100 text-red-800'
                          : t.compliance_status === 'RESTRICTED'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-nature-100 text-nature-800'
                      }`}>
                        {t.compliance_status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between text-slate-500 pt-1 text-[11px]">
                      <span>Route: <strong>{t.origin_country} &rarr; {t.destination_country}</strong></span>
                      <span>Target: <strong>${t.price_usd} / {t.unit} ({t.incoterms})</strong></span>
                      <span>Volume: <strong>{t.quantity} {t.unit}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* My Sent Inquiries / Leads (4 cols) */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-heading font-bold text-lg text-slate-900">
                My Trade Inquiries ({myInquiries.length})
              </h3>
            </div>

            {loading ? (
              <div className="space-y-3">
                <div className="h-16 bg-slate-100 rounded-2xl animate-pulse"></div>
              </div>
            ) : myInquiries.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-6">
                You haven't submitted any connection proposals to the Admin Desk yet.
              </p>
            ) : (
              <div className="space-y-3 text-xs">
                {myInquiries.map((inq) => (
                  <div key={inq.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 truncate max-w-[170px]">{inq.trade_title}</span>
                      <span className="text-[10px] font-semibold bg-white px-2 py-0.5 rounded border capitalize">
                        {inq.status}
                      </span>
                    </div>
                    <p className="text-slate-500 text-[11px]">
                      Offered: {inq.volume} @ ${inq.offered_price} USD
                    </p>
                    <div className="pt-1 border-t border-slate-200/60 text-[10px] text-nature-800 font-semibold">
                      Aditya (Admin) mediating proposal
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
