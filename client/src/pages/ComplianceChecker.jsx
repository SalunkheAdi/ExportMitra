import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { 
  ShieldCheck, 
  AlertTriangle, 
  XCircle, 
  Search, 
  FileText, 
  Landmark, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles
} from 'lucide-react';

const GLOBAL_COUNTRIES = [
  'India', 'USA', 'China', 'United Arab Emirates', 'Germany', 'United Kingdom',
  'Japan', 'Australia', 'Brazil', 'Canada', 'Singapore', 'France',
  'Italy', 'South Africa', 'Saudi Arabia', 'South Korea', 'Vietnam', 'Mexico',
  'Netherlands', 'Turkey', 'Indonesia', 'Spain', 'Switzerland', 'Poland', 'Egypt'
];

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

const PRESETS = [
  { name: 'Non-Basmati Broken Rice', cat: 'Agriculture & Food', origin: 'India', dest: 'United Arab Emirates', hs: '1006' },
  { name: 'Rough Sandalwood & Red Sanders Logs', cat: 'Forestry & Timber', origin: 'India', dest: 'USA', hs: '4403' },
  { name: 'Organic Spices & Herbs', cat: 'Agriculture & Food', origin: 'India', dest: 'USA', hs: '0910' },
  { name: 'Lithium-ion Batteries (UN 3480)', cat: 'Electronics & Energy', origin: 'China', dest: 'Germany', hs: '8507' },
  { name: 'Post-Consumer Mixed Plastic Waste', cat: 'Scrap & Recyclables', origin: 'USA', dest: 'China', hs: '3915' },
  { name: 'Readymade Cotton Apparel', cat: 'Textiles & Apparel', origin: 'India', dest: 'United Arab Emirates', hs: '6204' }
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

  useEffect(() => {
    const fetchRules = async () => {
      try {
        const res = await api.getRules();
        if (res.rules) setRulesCatalog(res.rules);
      } catch (err) {
        console.error('Failed to load rules', err);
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
      console.error('Check error', err);
    } finally {
      setLoading(false);
    }
  };

  const applyPreset = (p) => {
    setProductName(p.name);
    setCategory(p.cat);
    setOriginCountry(p.origin);
    setDestinationCountry(p.dest);
    setHsCode(p.hs);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-nature-100 text-nature-800 text-xs font-bold mb-3">
            <ShieldCheck className="w-4 h-4 text-nature-700" />
            <span>Worldwide Regulatory Screening</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            International Trade Rule & Eligibility Engine
          </h1>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Verify whether a product is <strong>Free, Restricted (Permits Required)</strong>, or <strong>Prohibited (Banned)</strong> between any two countries in the world.
          </p>
        </div>

        {/* Quick test buttons */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <p className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-nature-600" /> Test Regulated Products Across the World:
          </p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => applyPreset(p)}
                className="text-xs bg-slate-100 hover:bg-nature-50 hover:text-nature-900 hover:border-nature-300 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-xl transition font-medium"
              >
                {p.name} ({p.origin} &rarr; {p.dest})
              </button>
            ))}
          </div>
        </div>

        {/* Checker & Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Inputs Form (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-heading font-bold text-base text-slate-900 border-b border-slate-100 pb-2">
              Select Trade Parameters
            </h3>

            <form onSubmit={handleCheck} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Origin Country (Departure) *</label>
                  <select
                    value={originCountry}
                    onChange={(e) => setOriginCountry(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none bg-slate-50 font-medium"
                  >
                    {GLOBAL_COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Destination Country *</label>
                  <select
                    value={destinationCountry}
                    onChange={(e) => setDestinationCountry(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none bg-slate-50 font-medium"
                  >
                    {GLOBAL_COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Commodity / Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Non-Basmati Rice, Red Sanders, Spices..."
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
                  <label className="block font-semibold text-slate-700 mb-1">HS Code Prefix (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. 1006, 4403"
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
                <span>{loading ? 'Evaluating Rules...' : 'Check Trade Eligibility'}</span>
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
                      <span className="text-[10px] font-bold uppercase tracking-wider">Verdict</span>
                      <h3 className="font-heading font-extrabold text-xl leading-tight">
                        {result.status === 'PROHIBITED'
                          ? 'PROHIBITED COMMODITY'
                          : result.status === 'RESTRICTED'
                          ? 'RESTRICTED (PERMITS REQUIRED)'
                          : 'ELIGIBLE FOR TRADE'}
                      </h3>
                      <p className="text-xs opacity-75 mt-0.5">
                        {originCountry} &rarr; {destinationCountry}
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">Tariff Rate</span>
                    <span className="font-bold text-xs text-slate-900 bg-white px-2.5 py-1 rounded-lg border inline-block mt-0.5">
                      {result.tariffRate}
                    </span>
                  </div>
                </div>

                {/* Reason */}
                <div className="space-y-2 text-xs">
                  <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Landmark className="w-4 h-4 text-nature-700" />
                    Regulatory Assessment
                  </h4>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-slate-700 leading-relaxed">
                    <p className="font-bold text-slate-900 mb-1">Policy: {result.governingRule}</p>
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
                    <span className="text-slate-500">Ready to trade this product?</span>
                    <Link
                      to="/post-trade"
                      className="bg-nature-700 hover:bg-nature-800 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition"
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

      </div>
    </div>
  );
}
