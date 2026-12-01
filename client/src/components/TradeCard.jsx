import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  XCircle,
  Lock,
  PackageCheck,
  ShoppingCart,
  Ship
} from 'lucide-react';

export default function TradeCard({ listing, onConnect, onViewCompliance }) {
  const isExport = listing.type === 'export';
  const complianceStatus = listing.compliance_status || listing.complianceCheck?.status || 'ELIGIBLE';

  const getStatusBadge = () => {
    switch (complianceStatus) {
      case 'PROHIBITED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200">
            <XCircle className="w-3 h-3 text-red-600" /> Prohibited
          </span>
        );
      case 'RESTRICTED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
            <AlertTriangle className="w-3 h-3 text-amber-600" /> Permits Req
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <ShieldCheck className="w-3 h-3 text-emerald-600" /> Eligible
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
  const hsCode = listing.hs_code || listing.hsCode || 'Standard';
  const ownerName = listing.owner_name || listing.contactDetails?.contactPerson;
  const ownerCompany = listing.owner_company || listing.contactDetails?.companyName;
  const isMasked = listing.isContactMasked !== false;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      {/* Subtle Top Corridor Accent */}
      <div
        className={`h-1 w-full ${
          isExport
            ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
            : 'bg-gradient-to-r from-sky-600 to-indigo-600'
        }`}
      />

      <div className="flex-1 flex flex-col">
        {/* Card Header */}
        <div className="p-5 pb-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                isExport
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-sky-50 text-sky-800 border border-sky-200'
              }`}
            >
              {isExport ? (
                <>
                  <PackageCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Export Offer</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3.5 h-3.5 text-sky-600" />
                  <span>Import Inquiry</span>
                </>
              )}
            </span>
            {getStatusBadge()}
          </div>

          <h3 className="font-heading font-bold text-base text-slate-900 group-hover:text-emerald-700 transition line-clamp-2 leading-snug">
            {listing.title}
          </h3>

          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
            <span className="bg-slate-100 px-2.5 py-0.5 rounded-md font-medium text-slate-700">
              {listing.category || 'General Cargo'}
            </span>
            <span className="font-mono text-[10px] bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-md text-slate-600">
              HS {hsCode}
            </span>
          </div>
        </div>

        {/* Route Visualization Strip */}
        <div className="mx-5 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
          <div>
            <p className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Origin</p>
            <p className="font-bold text-slate-900">{originCountry}</p>
          </div>
          <div className="flex-1 flex items-center justify-center px-3">
            <div className="h-[1px] flex-1 border-t border-dashed border-slate-300" />
            <div className="mx-2 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-2xs">
              <Ship className="w-3 h-3 text-slate-600" />
            </div>
            <div className="h-[1px] flex-1 border-t border-dashed border-slate-300" />
          </div>
          <div className="text-right">
            <p className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Destination</p>
            <p className="font-bold text-slate-900">{destinationCountry}</p>
          </div>
        </div>

        {/* Trade Metrics & Details */}
        <div className="p-5 space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-50/70 border border-slate-200/70">
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wide">Volume</p>
              <p className="font-heading font-bold text-slate-900 text-sm mt-0.5">
                {Number.isFinite(quantityNum) ? quantityNum.toLocaleString() : '—'}{' '}
                <span className="text-[11px] text-slate-500 font-medium">{unit}</span>
              </p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50/40 border border-emerald-200/60">
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wide">
                Target ({incoterms})
              </p>
              <p className="font-heading font-bold text-emerald-800 text-sm mt-0.5">
                ${Number.isFinite(priceUSD) ? priceUSD.toLocaleString() : '—'}{' '}
                <span className="text-[11px] text-slate-500 font-medium">/ {unit}</span>
              </p>
            </div>
          </div>

          <p className="text-slate-600 text-[11px] line-clamp-2 leading-relaxed">
            {listing.description || 'Verified cross-border trade requirement cleared through regulatory screening.'}
          </p>

          {/* Masked / Protected Contact Pill */}
          <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px]">
            <div className="flex items-center justify-between text-slate-700 font-semibold">
              <span className="flex items-center gap-1.5 text-slate-800">
                <Lock className="w-3 h-3 text-emerald-600" />
                {isMasked ? 'Verified Protected Lead' : 'Direct Admin View'}
              </span>
              <span className="text-[9px] bg-slate-200/70 text-slate-700 px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">
                Escrow Ready
              </span>
            </div>
            {!isMasked && (
              <div className="text-[10px] font-mono text-slate-600 space-y-0.5 pt-1 mt-1 border-t border-slate-200">
                <p>{ownerName} {ownerCompany ? `(${ownerCompany})` : ''}</p>
                <p>{listing.owner_phone} | {listing.owner_email}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card Actions */}
      <div className="px-5 pb-5 pt-0 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onViewCompliance(listing)}
          className="text-xs font-semibold py-2.5 px-3 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition flex items-center justify-center gap-1.5"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Rules &amp; Docs</span>
        </button>

        <button
          type="button"
          onClick={() => onConnect(listing)}
          className="text-xs font-semibold py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-emerald-700 text-white transition flex items-center justify-center gap-1.5 shadow-2xs"
        >
          <span>Connect Desk</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
