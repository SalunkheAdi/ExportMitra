import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import {
  ShieldCheck,
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Lock,
  PackageCheck,
  ShoppingCart,
  ArrowRight
} from 'lucide-react';
import { ALL_ACTIVE_COUNTRIES } from '../data/countries';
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
  useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlType = searchParams.get('type');
  const resolvedType =
    urlType === 'import' || urlType === 'export'
      ? urlType
      : initialType === 'import' || initialType === 'export'
      ? initialType
      : 'export';

  const [type, setType] = useState(resolvedType);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Agriculture & Food');
  const [hsCode, setHsCode] = useState('');
  const [originCountry, setOriginCountry] = useState(resolvedType === 'import' ? 'USA' : 'India');
  const [destinationCountry, setDestinationCountry] = useState(resolvedType === 'import' ? 'India' : 'USA');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('MT');
  const [priceUSD, setPriceUSD] = useState('');
  const [incoterms, setIncoterms] = useState('FOB');
  const [description, setDescription] = useState('');
  const [specifications, setSpecifications] = useState('');

  const [complianceResult, setComplianceResult] = useState(null);
  const [checkingCompliance, setCheckingCompliance] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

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
        setComplianceResult(res.compliance || res);
      } catch (err) {
        console.warn('API check offline, applying local rule check:', err);
        setComplianceResult(
          evaluateTradeCompliance({
            productName: title,
            category,
            hsCode,
            originCountry,
            destinationCountry
          })
        );
      } finally {
        setCheckingCompliance(false);
      }
    }, 350);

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

      setSuccessMsg(res.message || 'Trade posted successfully!');
      setTimeout(() => {
        navigate('/marketplace');
      }, 1500);
    } catch (err) {
      setError(err.message || 'Failed to submit trade.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Clear Friendly Header */}
        <div className="space-y-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
              type === 'import'
                ? 'bg-sky-100 text-sky-800'
                : 'bg-emerald-100 text-emerald-800'
            }`}
          >
            {type === 'import' ? <ShoppingCart className="w-3.5 h-3.5" /> : <PackageCheck className="w-3.5 h-3.5" />}
            <span>{type === 'import' ? 'Import Requirement (Buyer)' : 'Export Offer (Seller)'}</span>
          </span>
          <h1 className="font-heading font-bold text-3xl text-slate-900">
            {type === 'import' ? 'Post Import Trade' : 'Post Export Trade'}
          </h1>
          <p className="text-sm text-slate-600">
            Fill out the simple details below. We automatically check country rules as you type.
          </p>
        </div>

        {/* Live Compliance Feedback Banner */}
        {checkingCompliance ? (
          <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-center gap-3 text-sm text-slate-600">
            <ShieldCheck className="w-5 h-5 text-emerald-600 animate-spin" />
            <span>Checking country rules for &ldquo;{title}&rdquo;...</span>
          </div>
        ) : complianceResult ? (
          <div
            className={`p-4 rounded-2xl border text-sm shadow-2xs ${
              complianceResult.status === 'PROHIBITED'
                ? 'bg-red-50 border-red-300 text-red-950'
                : complianceResult.status === 'RESTRICTED'
                ? 'bg-amber-50 border-amber-300 text-amber-950'
                : 'bg-emerald-50 border-emerald-300 text-emerald-950'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`p-2 rounded-xl text-white flex-shrink-0 ${
                  complianceResult.status === 'PROHIBITED'
                    ? 'bg-red-600'
                    : complianceResult.status === 'RESTRICTED'
                    ? 'bg-amber-600'
                    : 'bg-emerald-600'
                }`}
              >
                {complianceResult.status === 'PROHIBITED' ? (
                  <AlertOctagon className="w-5 h-5" />
                ) : complianceResult.status === 'RESTRICTED' ? (
                  <AlertTriangle className="w-5 h-5" />
                ) : (
                  <CheckCircle2 className="w-5 h-5" />
                )}
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold">
                    {complianceResult.status === 'PROHIBITED'
                      ? `Not Allowed (${originCountry} → ${destinationCountry})`
                      : complianceResult.status === 'RESTRICTED'
                      ? `Special Permit Needed (${originCountry} → ${destinationCountry})`
                      : `Good news! Allowed (${originCountry} → ${destinationCountry})`}
                  </span>
                  <span className="text-xs font-semibold bg-white px-2.5 py-0.5 rounded-full border border-slate-200">
                    Duty: {complianceResult.tariffRate || 'Standard'}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {complianceResult.reason || complianceResult.reasons?.[0]}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {/* Form Container */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          {error && (
            <div className="p-4 rounded-xl bg-red-50 text-red-700 text-sm font-semibold border border-red-200">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 text-sm font-semibold border border-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6 text-sm">
            {/* Step 1: Trade Type */}
            <div>
              <label className="block font-bold text-slate-800 mb-2">
                1. What do you want to do? *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectType('export')}
                  className={`p-4 rounded-2xl border-2 text-left transition flex items-center gap-3 ${
                    type === 'export'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                    <PackageCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold">Export (I am Selling)</p>
                    <p className="text-xs text-slate-500">I want to sell products abroad</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectType('import')}
                  className={`p-4 rounded-2xl border-2 text-left transition flex items-center gap-3 ${
                    type === 'import'
                      ? 'border-sky-600 bg-sky-50 text-sky-950'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center flex-shrink-0">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold">Import (I am Buying)</p>
                    <p className="text-xs text-slate-500">I want to buy from suppliers</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Step 2: Product & Countries */}
            <div className="space-y-4">
              <p className="font-bold text-slate-800">2. Product &amp; Country Route</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Basmati Rice, Turmeric, Cotton Yarn..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">
                    Product Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50 font-medium"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">
                    From Country *
                  </label>
                  <select
                    value={originCountry}
                    onChange={(e) => setOriginCountry(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50 font-semibold"
                  >
                    {GLOBAL_COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">
                    To Country *
                  </label>
                  <select
                    value={destinationCountry}
                    onChange={(e) => setDestinationCountry(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-slate-50 font-semibold"
                  >
                    {GLOBAL_COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 3: Quantity & Price */}
            <div className="space-y-3">
              <p className="font-bold text-slate-800">3. Quantity &amp; Price</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">Quantity *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 500"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">Unit *</label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 bg-white font-medium"
                  >
                    {UNITS.map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">Price (USD/{unit}) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 1200"
                    value={priceUSD}
                    onChange={(e) => setPriceUSD(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">Delivery Term</label>
                  <select
                    value={incoterms}
                    onChange={(e) => setIncoterms(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 bg-white font-medium"
                  >
                    {INCOTERMS.map((inc) => (
                      <option key={inc} value={inc}>{inc}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 4: Optional Extra Info */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <p className="font-bold text-slate-800">
                4. Extra Details <span className="text-xs font-normal text-slate-400">(Optional)</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">
                    HS Code (leave blank if unsure)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1006.30"
                    value={hsCode}
                    onChange={(e) => setHsCode(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1 text-xs">
                    Quality / Grade
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Organic, Food Grade, ISO Certified"
                    value={specifications}
                    onChange={(e) => setSpecifications(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1 text-xs">
                  Notes or Packaging Details
                </label>
                <textarea
                  rows={2}
                  placeholder="Any helpful notes on packaging, delivery timeline, or inspection..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Privacy Reassurance */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Your privacy is safe:</strong> Your phone and email are hidden from public visitors. Only verified matches come through our desk.
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting || complianceResult?.status === 'PROHIBITED'}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2 text-sm shadow-sm disabled:opacity-50"
            >
              <span>
                {submitting
                  ? 'Posting Your Trade...'
                  : type === 'import'
                  ? 'Publish Import Requirement'
                  : 'Publish Export Offer'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
