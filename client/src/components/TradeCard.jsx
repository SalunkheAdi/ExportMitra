import React from 'react';
import { 
  ArrowRight, 
  ShieldCheck, 
  AlertTriangle, 
  XCircle, 
  Lock, 
  Building2, 
  FileCheck2, 
  Tag
} from 'lucide-react';

export default function TradeCard({ listing, onConnect, onViewCompliance }) {
  const isExport = listing.type === 'export';
  const complianceStatus = listing.compliance_status || listing.complianceCheck?.status || 'ELIGIBLE';

  const getStatusBadge = () => {
    switch (complianceStatus) {
      case 'PROHIBITED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-200">
            <XCircle className="w-3.5 h-3.5 text-red-600" /> PROHIBITED
          </span>
        );
      case 'RESTRICTED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> RESTRICTED / PERMITS REQ
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-nature-100 text-nature-800 border border-nature-200">
            <ShieldCheck className="w-3.5 h-3.5 text-nature-600" /> ELIGIBLE
          </span>
        );
    }
  };

  const originCountry = listing.origin_country || listing.originCountry;
  const destinationCountry = listing.destination_country || listing.destinationCountry;
  const priceUSD = listing.price_usd || listing.targetPriceUSD;
  const ownerName = listing.owner_name || listing.contactDetails?.contactPerson;
  const ownerCompany = listing.owner_company || listing.contactDetails?.companyName;
  const isMasked = listing.isContactMasked !== false;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 hover:border-nature-300 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      <div>
        {/* Card Header */}
        <div className="p-5 pb-3 border-b border-slate-100">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
              isExport 
                ? 'bg-emerald-700 text-white' 
                : 'bg-maritime-800 text-white'
            }`}>
              {isExport ? '📦 EXPORT (Seller)' : '🛒 IMPORT (Buyer)'}
            </span>
            {getStatusBadge()}
          </div>

          <h3 className="font-heading font-bold text-base text-slate-900 group-hover:text-nature-800 transition line-clamp-2">
            {listing.title}
          </h3>

          <div className="mt-1.5 flex items-center gap-2 text-[11px] text-slate-500">
            <span className="bg-slate-100 px-2 py-0.5 rounded font-medium text-slate-700">
              {listing.category}
            </span>
            <span>&bull;</span>
            <span className="font-mono text-slate-600">
              HS: {listing.hs_code || listing.hsCode || 'Standard'}
            </span>
          </div>
        </div>

        {/* Route: Origin -> Destination */}
        <div className="px-5 py-2.5 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between text-xs font-medium text-slate-700">
          <div className="flex items-center gap-1">
            <span className="text-slate-400">From:</span>
            <span className="font-bold text-slate-900">{originCountry}</span>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-nature-600 flex-shrink-0" />
          <div className="flex items-center gap-1">
            <span className="text-slate-400">To:</span>
            <span className="font-bold text-slate-900">{destinationCountry}</span>
          </div>
        </div>

        {/* Trade Details */}
        <div className="p-5 space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2 bg-nature-50/50 p-3 rounded-2xl border border-nature-100">
            <div>
              <p className="text-[10px] text-slate-500 font-semibold uppercase">Volume / Quantity</p>
              <p className="font-extrabold text-slate-900 text-sm">
                {Number(listing.quantity)?.toLocaleString()} <span className="text-xs text-slate-600 font-medium">{listing.unit}</span>
              </p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 font-semibold uppercase">Price ({listing.incoterms})</p>
              <p className="font-extrabold text-nature-800 text-sm">
                ${Number(priceUSD)?.toLocaleString()} <span className="text-xs text-slate-600 font-medium">/ {listing.unit}</span>
              </p>
            </div>
          </div>

          <p className="text-slate-600 text-[11px] line-clamp-2 leading-relaxed">
            {listing.description || 'Verified cross-border trade requirement cleared through regulatory engine.'}
          </p>

          {/* Masked / Protected Contact Banner */}
          <div className="p-3 rounded-2xl bg-slate-100/90 border border-slate-200 text-[11px] space-y-1">
            <div className="flex items-center justify-between text-slate-700 font-semibold">
              <span className="flex items-center gap-1 text-slate-900">
                <Lock className="w-3.5 h-3.5 text-nature-700" />
                {isMasked ? 'Counterparty Contact Masked' : 'Unmasked Admin View'}
              </span>
              <span className="text-[9px] bg-nature-200 text-nature-900 px-1.5 py-0.5 rounded font-bold">
                Admin Mediated
              </span>
            </div>

            {isMasked ? (
              <p className="text-slate-500 text-[10px] leading-tight">
                Phone & Email protected. Inquire below to connect through verified Admin brokerage.
              </p>
            ) : (
              <div className="text-[10px] font-mono text-slate-700 space-y-0.5 pt-1">
                <p>👤 {ownerName} ({ownerCompany})</p>
                <p>📞 {listing.owner_phone} | ✉️ {listing.owner_email}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card Actions */}
      <div className="p-5 pt-0 grid grid-cols-2 gap-2">
        <button
          onClick={() => onViewCompliance(listing)}
          className="text-xs font-bold py-2.5 px-3 rounded-xl border border-slate-300 hover:border-nature-600 text-slate-700 hover:text-nature-800 hover:bg-nature-50/50 transition flex items-center justify-center gap-1"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-nature-600" /> Rules & Docs
        </button>

        <button
          onClick={() => onConnect(listing)}
          className="text-xs font-bold py-2.5 px-3 rounded-xl bg-nature-700 hover:bg-nature-800 text-white transition flex items-center justify-center gap-1 shadow-xs"
        >
          <span>Connect via Admin</span>
          <ArrowRight className="w-3.5 h-3.5 text-nature-200" />
        </button>
      </div>
    </div>
  );
}
