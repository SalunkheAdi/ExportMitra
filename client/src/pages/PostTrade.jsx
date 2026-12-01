import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { 
  ShieldCheck, 
  AlertOctagon, 
  AlertTriangle, 
  CheckCircle2, 
  Lock, 
  ArrowRight, 
  Package,
  ShoppingCart,
  PackageCheck
} from 'lucide-react';

import { ACTIVE_CORRIDORS, ALL_ACTIVE_COUNTRIES } from '../data/countries';
import { evaluateTradeCompliance } from '../data/rulesData';

const GLOBAL_COUNTRIES = ALL_ACTIVE_COUNTRIES;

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

const INCOTERMS = ['FOB', 'CIF', 'CFR', 'EXW', 'DDP', 'CIP', 'DAP'];
const UNITS = ['MT', 'KG', 'Pieces', 'Containers (TEU)', 'Liters', 'Barrels', 'Bales'];

export default function PostTrade({ initialType }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlType = searchParams.get('type');
  const resolvedType = (urlType === 'import' || urlType === 'export')
    ? urlType
    : (initialType === 'import' || initialType === 'export' ? initialType : 'export');

  const [type, setType] = useState(resolvedType); // 'export' or 'import'
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Agriculture & Food');
  const [hsCode, setHsCode] = useState('');
  const [originCountry, setOriginCountry] = useState(resolvedType === 'import' ? 'USA' : 'India');
  const [destinationCountry, setDestinationCountry] = useState(resolvedType === 'import' ? 'India' : 'USA');

  useEffect(() => {
    setType(resolvedType);
    if (resolvedType === 'import') {
      setOriginCountry((prev) => (prev === 'India' ? 'USA' : prev));
      setDestinationCountry('India');
    } else {
      setOriginCountry('India');
      setDestinationCountry((prev) => (prev === 'India' ? 'USA' : prev));
    }
  }, [resolvedType]);

  const handleSelectType = (selectedType) => {
    setType(selectedType);
    if (selectedType === 'import') {
      setOriginCountry('USA');
      setDestinationCountry('India');
    } else {
      setOriginCountry('India');
      setDestinationCountry('USA');
    }
  };
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('MT');
  const [priceUSD, setPriceUSD] = useState('');
  const [incoterms, setIncoterms] = useState('FOB');
  const [description, setDescription] = useState('');
  const [specifications, setSpecifications] = useState('');

  // Live Rule Screening State
  const [complianceResult, setComplianceResult] = useState(null);
  const [checkingCompliance, setCheckingCompliance] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Check rules live as user types commodity name or selects countries
  useEffect(() => {
    if (!title || title.length < 3) {
      setComplianceResult(null);
      return;
    }

    const timer = setTimeout(async () => {
      setCheckingCompliance(true);
      try {
        const res = await api.checkCompliance({
          productName: title,
          category,
          hsCode,
          originCountry,
          destinationCountry
        });
        setComplianceResult(res);
      } catch (err) {
        console.warn('API check offline, applying local statutory rule evaluation:', err);
        const fallbackRes = evaluateTradeCompliance({
          productName: title,
          category,
          hsCode,
          originCountry,
          destinationCountry
        });
        setComplianceResult(fallbackRes);
      } finally {
        setCheckingCompliance(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [title, category, hsCode, originCountry, destinationCountry]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitting(true);

    try {
      const res = await api.createTrade({
        type,
        title,
        category,
        hs_code: hsCode,
        origin_country: originCountry,
        destination_country: destinationCountry,
        quantity: Number(quantity),
        unit,
        price_usd: Number(priceUSD),
        incoterms,
        description,
        specifications
      });

      setSuccessMsg(res.message);
      setTimeout(() => {
        navigate('/marketplace');
      }, 1800);
    } catch (err) {
      setError(err.message || 'Failed to submit trade.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div>
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-3 ${
            type === 'import'
              ? 'bg-maritime-100 text-maritime-900'
              : 'bg-nature-100 text-nature-800'
          }`}>
            {type === 'import' ? <ShoppingCart className="w-4 h-4 text-maritime-700" /> : <PackageCheck className="w-4 h-4 text-nature-700" />}
            <span>{type === 'import' ? 'Import Buyer Trade Portal' : 'Export Seller Trade Portal'}</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl text-slate-900 tracking-tight">
            {type === 'import' ? 'Post Import Trade Requirement' : 'Post Export Trade Offer'}
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Our real-time compliance engine verifies destination country laws before listing. Direct phone and email are protected and sent exclusively to the Admin Desk.
          </p>
        </div>

        {/* Live Rule Screening Card */}
        {checkingCompliance ? (
          <div className="p-4 rounded-2xl bg-slate-100 border border-slate-300 flex items-center gap-3 text-xs text-slate-600 animate-pulse">
            <ShieldCheck className="w-5 h-5 text-nature-700 animate-spin" />
            <span>Scanning country import/export rules & sanctions...</span>
          </div>
        ) : complianceResult ? (
          <div className={`p-5 rounded-2xl border text-xs shadow-xs transition-all ${
            complianceResult.status === 'PROHIBITED'
              ? 'bg-red-50 border-red-300 text-red-950'
              : complianceResult.status === 'RESTRICTED'
              ? 'bg-amber-50 border-amber-300 text-amber-950'
              : 'bg-nature-50 border-nature-300 text-nature-950'
          }`}>
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-xl text-white flex-shrink-0 ${
                complianceResult.status === 'PROHIBITED'
                  ? 'bg-red-600'
                  : complianceResult.status === 'RESTRICTED'
                  ? 'bg-amber-600'
                  : 'bg-nature-700'
              }`}>
                {complianceResult.status === 'PROHIBITED' ? (
                  <AlertOctagon className="w-6 h-6" />
                ) : complianceResult.status === 'RESTRICTED' ? (
                  <AlertTriangle className="w-6 h-6" />
                ) : (
                  <CheckCircle2 className="w-6 h-6" />
                )}
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm uppercase">
                    Country Verdict: {complianceResult.status} ({originCountry} &rarr; {destinationCountry})
                  </span>
                  <span className="text-[10px] font-bold bg-white px-2 py-0.5 rounded border">
                    Duty: {complianceResult.tariffRate}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {complianceResult.reason}
                </p>
                {complianceResult.status === 'PROHIBITED' && (
                  <p className="font-bold text-red-700 text-[11px] pt-1">
                    ⚠️ Notice: This trade is prohibited by country trade law. The listing will be blocked or sent for admin review.
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : null}

        {/* Form Container */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          
          {error && (
            <div className="p-4 rounded-xl bg-red-50 text-red-700 text-xs font-semibold border border-red-200">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="p-4 rounded-xl bg-nature-50 text-nature-800 text-xs font-semibold border border-nature-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-nature-700" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 text-xs">
            {/* 1. Operation Type */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Are you Selling or Buying? *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectType('export')}
                  className={`p-3.5 rounded-2xl border-2 text-left transition flex items-center gap-3 ${
                    type === 'export'
                      ? 'border-emerald-700 bg-emerald-50/60 text-emerald-950 font-bold'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span className="text-xl">📦</span>
                  <div>
                    <p className="text-xs font-bold">Export Offer (I am Seller)</p>
                    <p className="text-[10px] opacity-75 font-normal">I have stock or production to export</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectType('import')}
                  className={`p-3.5 rounded-2xl border-2 text-left transition flex items-center gap-3 ${
                    type === 'import'
                      ? 'border-maritime-800 bg-maritime-50/60 text-maritime-950 font-bold'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span className="text-xl">🛒</span>
                  <div>
                    <p className="text-xs font-bold">Import Requirement (I am Buyer)</p>
                    <p className="text-[10px] opacity-75 font-normal">I am looking for international suppliers</p>
                  </div>
                </button>
              </div>
            </div>

            {/* 2. Commodity Title & HS Code */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  Commodity / Product Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 1121 Steam Basmati Rice, Organic Turmeric, Solar Modules..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  HS Code (Harmonized System)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1006.30, 0910.30"
                  value={hsCode}
                  onChange={(e) => setHsCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none font-mono"
                />
              </div>
            </div>

            {/* 3. Category & Country Route */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none bg-slate-50 font-medium"
                >
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Origin Country (Departure) *
                </label>
                <select
                  value={originCountry}
                  onChange={(e) => setOriginCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none bg-slate-50 font-medium"
                >
                  {GLOBAL_COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Destination Country (Port of Entry) *
                </label>
                <select
                  value={destinationCountry}
                  onChange={(e) => setDestinationCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none bg-slate-50 font-medium"
                >
                  {GLOBAL_COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            {/* 4. Commercial Terms: Quantity, Price, Incoterms */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Quantity *</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 500"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Unit *</label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 bg-white font-medium"
                >
                  {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Price (USD/{unit}) *</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 1200"
                  value={priceUSD}
                  onChange={(e) => setPriceUSD(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Incoterms® *</label>
                <select
                  value={incoterms}
                  onChange={(e) => setIncoterms(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 bg-white font-medium"
                >
                  {INCOTERMS.map(inc => <option key={inc} value={inc}>{inc}</option>)}
                </select>
              </div>
            </div>

            {/* 5. Description & Specifications */}
            <div className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Product Description & Packaging
                </label>
                <textarea
                  rows={2}
                  placeholder="Mention packaging type (25kg bags, drums, pallets), delivery schedule, inspection readiness..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Technical Specifications (Purity, Grade, Moisture, Tolerance)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Moisture <12%, Purity 99%, Food Grade, ISO 9001"
                  value={specifications}
                  onChange={(e) => setSpecifications(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Privacy Notice */}
            <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-200 text-[11px] text-slate-600 flex items-start gap-2">
              <Lock className="w-4 h-4 text-nature-700 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Confidential Trade Protection:</strong> Your phone number and email are not shown to public visitors. Only the platform Admin (Aditya) can access your full details to connect you with verified counterparties under our commission structure.
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting || complianceResult?.status === 'PROHIBITED'}
              className="w-full bg-nature-700 hover:bg-nature-800 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 text-xs shadow-md disabled:opacity-50"
            >
              <Package className="w-4 h-4" />
              <span>{submitting ? 'Screening & Publishing...' : 'Publish Trade to Global Board'}</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
