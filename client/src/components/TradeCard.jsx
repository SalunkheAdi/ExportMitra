import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  XCircle,
  Lock,
  PackageCheck,
  ShoppingCart
} from 'lucide-react';

export default function TradeCard({ listing, onConnect, onViewCompliance }) {
  const isExport = listing.type === 'export';
  const complianceStatus = listing.compliance_status || listing.complianceCheck?.status || 'ELIGIBLE';

  const getStatusBadge = () => {
    switch (complianceStatus) {
      case 'PROHIBITED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
            <XCircle className="w-3.5 h-3.5 text-red-600" /> Not Allowed
          </span>
        );
      case 'RESTRICTED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Permit Needed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Allowed
          </span>
        );
    }
  };

  const originCountry = listing.origin_country || listing.originCountry || 'India';
  const destinationCountry = listing.destination_country || listing.destinationCountry || 'Global';
  const quantityNum = Number(listing.quantity ?? listing.volume ?? 0);
  const priceUSD = Number(listing.price_usd ?? listing.targetPriceUSD ?? listing.priceUSD ?? 0);
  const unit = listing.unit || listing.volumeUnit || 'MT';
  const incoterms = listing.incoterms || 'FOB';
  const isMasked = listing.isContactMasked !== false;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between p-5 sm:p-6 gap-4">
      <div className="space-y-4">
        {/* Top Row: Type & Status */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              isExport
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-sky-100 text-sky-800'
            }`}
          >
            {isExport ? (
              <>
                <PackageCheck className="w-3.5 h-3.5" />
                <span>For Export (Selling)</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>For Import (Buying)</span>
              </>
            )}
          </span>
          {getStatusBadge()}
        </div>

        {/* Title & Category */}
        <div>
          <h3 className="font-heading font-bold text-lg text-slate-900 leading-snug line-clamp-2">
            {listing.title}
          </h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            {listing.category || 'General Cargo'}
          </p>
        </div>

        {/* Route Bar */}
        <div className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-sm">
          <div>
            <p className="text-xs text-slate-500">From</p>
            <p className="font-bold text-slate-900">{originCountry}</p>
          </div>
          <ArrowRight className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <div className="text-right">
            <p className="text-xs text-slate-500">To</p>
            <p className="font-bold text-slate-900">{destinationCountry}</p>
          </div>
        </div>

        {/* Quantity & Price */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs text-slate-500">Quantity</p>
            <p className="font-bold text-slate-900 text-base mt-0.5">
              {Number.isFinite(quantityNum) ? quantityNum.toLocaleString() : '—'}{' '}
              <span className="text-xs font-medium text-slate-500">{unit}</span>
            </p>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100">
            <p className="text-xs text-slate-500">Price ({incoterms})</p>
            <p className="font-bold text-emerald-800 text-base mt-0.5">
              ${Number.isFinite(priceUSD) ? priceUSD.toLocaleString() : '—'}{' '}
              <span className="text-xs font-medium text-slate-500">/ {unit}</span>
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {listing.description || 'Verified cross-border trade requirement cleared for business.'}
        </p>

        {/* Contact Privacy Indicator */}
        {isMasked && (
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
            <Lock className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            <span>Verified member &bull; Connect safely via our desk</span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => onViewCompliance(listing)}
          className="text-sm font-semibold py-2.5 px-3 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50 transition flex items-center justify-center gap-1.5"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>View Rules</span>
        </button>

        <button
          type="button"
          onClick={() => onConnect(listing)}
          className="text-sm font-semibold py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition flex items-center justify-center gap-1.5 shadow-2xs"
        >
          <span>Connect</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
