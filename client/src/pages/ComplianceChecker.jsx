import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { 
  ACTIVE_CORRIDORS, 
  ALL_ACTIVE_COUNTRIES, 
  CORRIDOR_PRESETS 
} from '../data/countries';
import { STATUTORY_RULES, evaluateTradeCompliance } from '../data/rulesData';
import { 
  ShieldCheck, 
  AlertTriangle, 
  XCircle, 
  Search, 
  FileText, 
  Landmark, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  Globe2,
  Filter
} from 'lucide-react';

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

export default function ComplianceChecker() {
  const [originCountry, setOriginCountry] = useState('India');
  const [destinationCountry, setDestinationCountry] = useState('USA');
  const [productName, setProductName] = useState('Organic Spices & Herbs');
  const [category, setCategory] = useState('Agriculture & Food');
  const [hsCode, setHsCode] = useState('0910');
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rulesCatalog, setRulesCatalog] = useState([]);
  const [selectedCorridorFilter, setSelectedCorridorFilter] = useState('ALL');

  useEffect(() => {
    const fetchRules = async () => {
      try {
        const res = await api.getRules();
        if (res.rules && res.rules.length > 0) {
          setRulesCatalog(res.rules);
        } else {
          setRulesCatalog(STATUTORY_RULES);
        }
      } catch (err) {
        console.warn('Backend unavailable, loaded statutory offline catalog:', err);
        setRulesCatalog(STATUTORY_RULES);
      }
    };
    fetchRules();
    handleCheck();
  }, []);

  const handleCheck = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const res = await api.checkCompliance({
        productName,
        category,
        hsCode,
        originCountry,
        destinationCountry
      });
      setResult(res.compliance || res);
    } catch (err) {
      console.warn('Compliance check offline fallback:', err);
      const fallbackResult = evaluateTradeCompliance({
        productName,
        category,
        hsCode,
        originCountry,
        destinationCountry
      });
      setResult(fallbackResult);
    } finally {
      setLoading(false);
    }
  };

  const applyPreset = (p) => {
    setProductName(p.name.replace(/ \(.*\)/, ''));
    setCategory(p.cat);
    setOriginCountry(p.origin);
    setDestinationCountry(p.dest);
    setHsCode(p.hs);
  };

  const filteredRules = rulesCatalog.filter(r => {
    if (selectedCorridorFilter === 'ALL') return true;
    return r.destinationCountry === selectedCorridorFilter || r.destination_country === selectedCorridorFilter;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-nature-100 text-nature-800 text-xs font-bold mb-3">
            <ShieldCheck className="w-4 h-4 text-nature-700" />
            <span>Active Bilateral Trade Corridors: India to 11 Global Partners</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            India Bilateral Trade Compliance & Rule Engine
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
            Exclusively calibrated for trade between <strong>India</strong> and its 11 primary trade corridors: 
            <span className="font-semibold text-slate-800"> USA, UAE, UK, Netherlands, China, Bangladesh, Sri Lanka, Indonesia, Brazil, Malaysia & Argentina</span>.
          </p>
        </div>

        {/* Quick Corridor Presets */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2.5">
          <p className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-nature-600" /> 1-Click Test Active Bilateral Corridors:
          </p>
          <div className="flex flex-wrap gap-2">
            {CORRIDOR_PRESETS.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => applyPreset(p)}
                className={`text-xs px-3 py-1.5 rounded-xl transition font-medium border ${
                  destinationCountry === p.dest && productName.includes(p.name.slice(0, 10))
                    ? 'bg-nature-700 text-white border-nature-700 shadow-xs'
                    : 'bg-slate-50 hover:bg-nature-50 hover:text-nature-900 hover:border-nature-300 border-slate-200 text-slate-700'
                }`}
              >
                {p.name} <span className="opacity-75 font-mono">({p.origin} &rarr; {p.dest})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Checker & Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Inputs Form (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-heading font-bold text-base text-slate-900 border-b border-slate-100 pb-2 flex items-center justify-between">
              <span>Select Trade Parameters</span>
              <span className="text-[10px] bg-nature-50 text-nature-700 px-2 py-0.5 rounded font-bold">India Focused</span>
            </h3>

            <form onSubmit={handleCheck} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Origin Country *</label>
                  <select
                    value={originCountry}
                    onChange={(e) => setOriginCountry(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none bg-slate-50 font-bold text-slate-900"
                  >
                    {ACTIVE_CORRIDORS.origins.map(c => <option key={c} value={c}>{c}</option>)}
                    {ACTIVE_CORRIDORS.destinations.map(c => <option key={c} value={c}>{c} (Import to India)</option>)}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Destination Country *</label>
                  <select
                    value={destinationCountry}
                    onChange={(e) => setDestinationCountry(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none bg-slate-50 font-bold text-slate-900"
                  >
                    {ACTIVE_CORRIDORS.destinations.map(c => <option key={c} value={c}>{c}</option>)}
                    <option value="India">India</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Commodity / Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Organic Spices, Basmati Rice, Cotton Apparel..."
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none bg-slate-50 font-medium"
                  >
                    {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">HS Code Prefix</label>
                  <input
                    type="text"
                    placeholder="e.g. 0910, 1006, 6204"
                    value={hsCode}
                    onChange={(e) => setHsCode(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-nature-700 hover:bg-nature-800 text-white font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-2 shadow-xs text-xs mt-2"
              >
                <Search className="w-3.5 h-3.5" />
                <span>{loading ? 'Evaluating Corridor Rules...' : `Check Eligibility (${originCountry} → ${destinationCountry})`}</span>
              </button>
            </form>
          </div>

          {/* Results Analysis (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {result ? (
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs space-y-5 animate-fadeIn">
                
                {/* Result Status Banner */}
                <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  result.status === 'PROHIBITED'
                    ? 'bg-red-50 border-red-200 text-red-950'
                    : result.status === 'RESTRICTED'
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : 'bg-nature-50 border-nature-200 text-nature-950'
                }`}>
                  <div className="flex items-center gap-3.5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white flex-shrink-0 ${
                      result.status === 'PROHIBITED'
                        ? 'bg-red-600'
                        : result.status === 'RESTRICTED'
                        ? 'bg-amber-600'
                        : 'bg-nature-700'
                    }`}>
                      {result.status === 'PROHIBITED' ? (
                        <XCircle className="w-7 h-7" />
                      ) : result.status === 'RESTRICTED' ? (
                        <AlertTriangle className="w-7 h-7" />
                      ) : (
                        <ShieldCheck className="w-7 h-7" />
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider">Statutory Verdict</span>
                      <h3 className="font-heading font-extrabold text-xl leading-tight">
                        {result.status === 'PROHIBITED'
                          ? 'PROHIBITED / BANNED'
                          : result.status === 'RESTRICTED'
                          ? 'RESTRICTED (PERMITS REQUIRED)'
                          : 'ELIGIBLE FOR BILATERAL TRADE'}
                      </h3>
                      <p className="text-xs opacity-75 mt-0.5 font-medium">
                        Corridor: {originCountry} &rarr; {destinationCountry}
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">Tariff / FTA Benefit</span>
                    <span className="font-bold text-xs text-slate-900 bg-white px-2.5 py-1 rounded-lg border inline-block mt-0.5 shadow-2xs">
                      {result.tariffRate}
                    </span>
                  </div>
                </div>

                {/* Reason */}
                <div className="space-y-2 text-xs">
                  <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Landmark className="w-4 h-4 text-nature-700" />
                    Regulatory Assessment & Policy Framework
                  </h4>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-slate-700 leading-relaxed">
                    <p className="font-bold text-slate-900 mb-1">Governing Authority / FTA: {result.governingRule}</p>
                    <p>{result.reason}</p>
                  </div>
                </div>

                {/* Mandatory Documents */}
                <div className="space-y-2 text-xs">
                  <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-nature-700" />
                    Mandatory Customs Clearance Documents
                  </h4>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-slate-700">
                    <p className="font-medium flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-nature-600 flex-shrink-0" />
                      <span>{result.mandatoryDocs}</span>
                    </p>
                  </div>
                </div>

                {/* CTA */}
                {result.status !== 'PROHIBITED' && (
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Ready to post requirement or offer on this corridor?</span>
                    <Link
                      to="/post-trade"
                      className="bg-nature-700 hover:bg-nature-800 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition shadow-xs"
                    >
                      <span>Post This Trade</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center text-slate-400 space-y-2">
                <ShieldCheck className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-xs font-bold text-slate-600">Select countries and product to test compliance</p>
              </div>
            )}
          </div>

        </div>

        {/* Section: Comprehensive Corridor Rules Catalog */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-heading font-extrabold text-xl text-slate-900 flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-nature-700" />
                Official Statutory Rules Catalog ({filteredRules.length} Active Rules)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Full legal, customs, and duty schedule for India exports to the 11 active partner countries.
              </p>
            </div>

            {/* Filter by destination country */}
            <div className="flex items-center gap-2 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-semibold text-slate-600">Filter Destination:</span>
              <select
                value={selectedCorridorFilter}
                onChange={(e) => setSelectedCorridorFilter(e.target.value)}
                className="px-3 py-1.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-nature-500 bg-slate-50 font-bold text-xs"
              >
                <option value="ALL">All 11 Destinations ({rulesCatalog.length})</option>
                {ACTIVE_CORRIDORS.destinations.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRules.map((r, idx) => (
              <div 
                key={r._id || r.id || idx}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:shadow-md transition space-y-3 text-xs flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-nature-800 bg-nature-100 px-2.5 py-0.5 rounded-full text-[11px] font-mono">
                      India &rarr; {r.destinationCountry || r.destination_country}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      r.status === 'PROHIBITED' 
                        ? 'bg-red-100 text-red-800'
                        : r.status === 'RESTRICTED'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {r.status}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-sm text-slate-900 leading-snug">
                    {r.productName || r.product_name}
                  </h3>

                  <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-3">
                    {r.summaryReason || r.detailedRule || r.reason}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/80 space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between text-slate-500">
                    <span>Authority:</span>
                    <span className="font-semibold text-slate-800 truncate max-w-[180px]" title={r.governingAuthority || r.governing_rule}>
                      {r.governingAuthority || r.governing_rule || 'Statutory Customs'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-500">
                    <span>Tariff:</span>
                    <span className="font-bold text-nature-900 bg-white px-2 py-0.5 rounded border border-slate-200">
                      {r.estimatedTariffRate || r.tariff_rate || 'Standard MFN'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
