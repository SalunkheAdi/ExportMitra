import React from 'react';
import { 
  X, 
  ShieldCheck, 
  AlertTriangle, 
  XCircle, 
  FileText, 
  Landmark, 
  CheckCircle,
  Percent
} from 'lucide-react';

export default function ComplianceModal({ listing, isOpen, onClose }) {
  if (!isOpen || !listing) return null;

  const compliance = listing.complianceCheck || {
    status: 'ELIGIBLE',
    reasons: ['Standard cross-border trade allowed under WTO bilateral customs agreements.'],
    requiredDocs: ['Commercial Invoice', 'Packing List', 'Bill of Lading', 'Certificate of Origin'],
    tariffRate: 'Standard 0% - 7.5%',
    governingRule: 'Bilateral Free Trade Rules'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${
            compliance.status === 'PROHIBITED'
              ? 'bg-red-600'
              : compliance.status === 'RESTRICTED'
              ? 'bg-amber-600'
              : 'bg-nature-700'
          }`}>
            {compliance.status === 'PROHIBITED' ? (
              <XCircle className="w-7 h-7" />
            ) : compliance.status === 'RESTRICTED' ? (
              <AlertTriangle className="w-7 h-7" />
            ) : (
              <ShieldCheck className="w-7 h-7" />
            )}
          </div>
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
              compliance.status === 'PROHIBITED'
                ? 'bg-red-100 text-red-800'
                : compliance.status === 'RESTRICTED'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-nature-100 text-nature-800'
            }`}>
              {compliance.status} TRADE STATUS
            </span>
            <h3 className="font-heading font-bold text-xl text-slate-900 mt-1">
              Regulatory Compliance Dossier
            </h3>
          </div>
        </div>

        {/* Product & Route details */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2 mb-6">
          <div className="flex justify-between">
            <span className="text-slate-500 font-medium">Commodity:</span>
            <span className="font-bold text-slate-900">{listing.title}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 font-medium">HS Code Classification:</span>
            <span className="font-mono font-semibold text-slate-800">{listing.hsCode}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 font-medium">Trade Corridor:</span>
            <span className="font-semibold text-slate-900">{listing.originCountry} &rarr; {listing.destinationCountry}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 font-medium">Governing Authority / Policy:</span>
            <span className="font-semibold text-nature-800">{compliance.governingRule || 'DGFT & Destination Customs'}</span>
          </div>
        </div>

        {/* Reasons & Regulation Breakdown */}
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-bold text-slate-900 flex items-center gap-2 text-xs uppercase tracking-wider text-slate-500 mb-2">
              <Landmark className="w-4 h-4 text-slate-600" /> Regulatory Assessment & Restrictions
            </h4>
            <div className={`p-4 rounded-2xl border ${
              compliance.status === 'PROHIBITED' 
                ? 'bg-red-50 border-red-200 text-red-900' 
                : compliance.status === 'RESTRICTED'
                ? 'bg-amber-50 border-amber-200 text-amber-900'
                : 'bg-nature-50 border-nature-200 text-nature-900'
            }`}>
              {compliance.reasons && compliance.reasons.length > 0 ? (
                <ul className="space-y-2 text-xs leading-relaxed">
                  {compliance.reasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-bold">&bull;</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs">No active prohibitions or embargoes detected on this commodity trade corridor.</p>
              )}
            </div>
          </div>

          {/* Mandatory Documents Checklist */}
          <div>
            <h4 className="font-bold text-slate-900 flex items-center gap-2 text-xs uppercase tracking-wider text-slate-500 mb-2">
              <FileText className="w-4 h-4 text-slate-600" /> Mandatory Customs Documents for Clearance
            </h4>
            <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
              {compliance.requiredDocs && compliance.requiredDocs.length > 0 ? (
                compliance.requiredDocs.map((doc, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle className="w-4 h-4 text-nature-600 flex-shrink-0" />
                    <span>{doc}</span>
                  </div>
                ))
              ) : (
                <p className="text-slate-500">Standard shipping invoice and bill of lading required.</p>
              )}
            </div>
          </div>

          {/* Estimated Tariff / Duty */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-100 border border-slate-200 text-xs">
            <div className="flex items-center gap-2">
              <Percent className="w-4 h-4 text-maritime-700" />
              <span className="font-bold text-slate-800">Estimated Customs Duty / Tariff Rate:</span>
            </div>
            <span className="font-bold text-maritime-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
              {compliance.tariffRate || '0% - 5% MFN'}
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 rounded-xl transition text-sm"
        >
          Close Compliance Dossier
        </button>
      </div>
    </div>
  );
}
