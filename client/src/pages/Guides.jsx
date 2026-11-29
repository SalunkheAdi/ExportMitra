import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { DEFAULT_GUIDES } from '../data/guidesData';
import { 
  BookOpen, 
  CheckCircle2, 
  FileText, 
  Clock, 
  AlertTriangle, 
  ShieldCheck, 
  Ship, 
  Layers, 
  HelpCircle,
  ArrowRight
} from 'lucide-react';

export default function Guides() {
  const [guides, setGuides] = useState(DEFAULT_GUIDES);
  const [activeTab, setActiveTab] = useState('export'); // 'export', 'import', 'incoterms', 'regulations'
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchGuides = async () => {
      try {
        const res = await api.getGuides();
        if (res.guides && res.guides.length > 0) {
          setGuides(res.guides);
        }
      } catch (err) {
        console.warn('Loaded master EXIM guides data from local catalog.');
      } finally {
        setLoading(false);
      }
    };
    fetchGuides();
  }, []);

  const exportGuide = guides.find(g => g.type === 'export_process');
  const importGuide = guides.find(g => g.type === 'import_process');
  const incotermsGuide = guides.find(g => g.type === 'incoterms');

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-earth-100 text-earth-800 text-xs font-bold mb-3">
            <BookOpen className="w-4 h-4 text-earth-700" />
            <span>Official Foreign Trade Operations Encyclopedia</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Import & Export Regulations & Master Guides
          </h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            Step-by-step statutory workflows, mandatory customs documentation, Incoterms® 2020 definitions, and major global trade compliance rules.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-slate-200/80 p-1.5 rounded-2xl max-w-2xl text-xs font-bold">
          <button
            onClick={() => setActiveTab('export')}
            className={`flex-1 py-2.5 rounded-xl transition ${
              activeTab === 'export'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            📦 10 Steps to Export
          </button>
          <button
            onClick={() => setActiveTab('import')}
            className={`flex-1 py-2.5 rounded-xl transition ${
              activeTab === 'import'
                ? 'bg-maritime-800 text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            🛒 8 Steps to Import
          </button>
          <button
            onClick={() => setActiveTab('incoterms')}
            className={`flex-1 py-2.5 rounded-xl transition ${
              activeTab === 'incoterms'
                ? 'bg-earth-700 text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            🌐 Incoterms® 2020
          </button>
          <button
            onClick={() => setActiveTab('regulations')}
            className={`flex-1 py-2.5 rounded-xl transition ${
              activeTab === 'regulations'
                ? 'bg-nature-700 text-white shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            ⚖️ Major Trade Rules
          </button>
        </div>

        {/* Tab 1: 10 Steps to Export */}
        {activeTab === 'export' && exportGuide && (
          <div className="space-y-6 animate-fadeIn">
            <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="font-heading font-bold text-2xl text-slate-900 mb-2">
                {exportGuide.title}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                {exportGuide.summary}
              </p>
            </div>

            <div className="space-y-4">
              {exportGuide.steps?.map((step) => (
                <div key={step.stepNumber} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 font-extrabold flex items-center justify-center text-lg flex-shrink-0">
                    {step.stepNumber}
                  </div>

                  <div className="space-y-3 flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h3 className="font-heading font-bold text-lg text-slate-900">
                        {step.title}
                      </h3>
                      {step.estimatedDays && (
                        <span className="text-[11px] font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full flex items-center gap-1 self-start">
                          <Clock className="w-3 h-3 text-slate-500" /> {step.estimatedDays}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {step.description}
                    </p>

                    {step.documentsRequired && step.documentsRequired.length > 0 && (
                      <div className="pt-2">
                        <p className="text-[11px] font-bold text-slate-700 mb-1 flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-nature-700" /> Mandatory Documents Required:
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {step.documentsRequired.map((doc, idx) => (
                            <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] font-medium px-2.5 py-1 rounded-lg">
                              {doc}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {step.keyRegulationNotice && (
                      <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-[11px] text-amber-900 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span><strong>Regulatory Notice:</strong> {step.keyRegulationNotice}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: 8 Steps to Import */}
        {activeTab === 'import' && importGuide && (
          <div className="space-y-6 animate-fadeIn">
            <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="font-heading font-bold text-2xl text-slate-900 mb-2">
                {importGuide.title}
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                {importGuide.summary}
              </p>
            </div>

            <div className="space-y-4">
              {importGuide.steps?.map((step) => (
                <div key={step.stepNumber} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-maritime-100 text-maritime-800 font-extrabold flex items-center justify-center text-lg flex-shrink-0">
                    {step.stepNumber}
                  </div>

                  <div className="space-y-3 flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h3 className="font-heading font-bold text-lg text-slate-900">
                        {step.title}
                      </h3>
                      {step.estimatedDays && (
                        <span className="text-[11px] font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full flex items-center gap-1 self-start">
                          <Clock className="w-3 h-3 text-slate-500" /> {step.estimatedDays}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {step.description}
                    </p>

                    {step.documentsRequired && step.documentsRequired.length > 0 && (
                      <div className="pt-2">
                        <p className="text-[11px] font-bold text-slate-700 mb-1 flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-maritime-700" /> Mandatory Documents Required:
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {step.documentsRequired.map((doc, idx) => (
                            <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] font-medium px-2.5 py-1 rounded-lg">
                              {doc}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {step.keyRegulationNotice && (
                      <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-[11px] text-amber-900 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span><strong>Customs Warning:</strong> {step.keyRegulationNotice}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Incoterms 2020 Matrix */}
        {activeTab === 'incoterms' && incotermsGuide && (
          <div className="space-y-6 animate-fadeIn">
            <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="font-heading font-bold text-2xl text-slate-900 mb-2">
                Incoterms® 2020: International Commercial Terms
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                Published by the International Chamber of Commerce (ICC), Incoterms define who arranges transportation, who bears transit risk, and who clears customs.
              </p>
            </div>

            {/* Incoterms Table Comparison */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden text-xs">
              <div className="p-4 bg-slate-50 font-bold border-b border-slate-200 text-slate-900 text-sm">
                Most Common Global Incoterms Comparison
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Term</th>
                      <th className="p-3">Full Meaning</th>
                      <th className="p-3">Export Clearance</th>
                      <th className="p-3">Freight & Insurance</th>
                      <th className="p-3">Risk Transfer Point</th>
                      <th className="p-3">Import Duties</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="p-3 font-bold text-emerald-800">EXW</td>
                      <td className="p-3">Ex Works</td>
                      <td className="p-3 text-red-600 font-semibold">Buyer</td>
                      <td className="p-3 text-red-600 font-semibold">Buyer</td>
                      <td className="p-3">Seller factory gate</td>
                      <td className="p-3 text-red-600 font-semibold">Buyer</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-emerald-800">FOB</td>
                      <td className="p-3">Free On Board</td>
                      <td className="p-3 text-emerald-700 font-semibold">Seller</td>
                      <td className="p-3 text-red-600 font-semibold">Buyer (Ocean)</td>
                      <td className="p-3">When loaded onboard ship</td>
                      <td className="p-3 text-red-600 font-semibold">Buyer</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-emerald-800">CFR</td>
                      <td className="p-3">Cost and Freight</td>
                      <td className="p-3 text-emerald-700 font-semibold">Seller</td>
                      <td className="p-3 text-emerald-700 font-semibold">Seller (Freight only)</td>
                      <td className="p-3">When loaded onboard ship</td>
                      <td className="p-3 text-red-600 font-semibold">Buyer</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-emerald-800">CIF</td>
                      <td className="p-3">Cost, Insurance & Freight</td>
                      <td className="p-3 text-emerald-700 font-semibold">Seller</td>
                      <td className="p-3 text-emerald-700 font-semibold">Seller (Freight + Ins.)</td>
                      <td className="p-3">When loaded onboard ship</td>
                      <td className="p-3 text-red-600 font-semibold">Buyer</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-emerald-800">DDP</td>
                      <td className="p-3">Delivered Duty Paid</td>
                      <td className="p-3 text-emerald-700 font-semibold">Seller</td>
                      <td className="p-3 text-emerald-700 font-semibold">Seller</td>
                      <td className="p-3">Buyer warehouse door</td>
                      <td className="p-3 text-emerald-700 font-semibold">Seller</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Major Trade Rules */}
        {activeTab === 'regulations' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="font-heading font-bold text-2xl text-slate-900 mb-2">
                Major International Trade Regulations & Restrictions
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                Complying with statutory customs rules prevents shipment confiscation, heavy demurrage, and corporate legal sanctions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-nature-100 text-nature-800 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-6 h-6 text-nature-700" />
                </div>
                <h3 className="font-heading font-bold text-base text-slate-900">
                  1. Directorate General of Foreign Trade (DGFT) & SCOMET
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  In India, the Foreign Trade Policy (FTP) classifies all commodities into <strong>Free, Restricted, State Trading Enterprises (STE)</strong>, and <strong>Prohibited</strong>. Special dual-use technology and aerospace items fall under SCOMET licensing.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-maritime-100 text-maritime-800 flex items-center justify-center font-bold">
                  <Ship className="w-6 h-6 text-maritime-700" />
                </div>
                <h3 className="font-heading font-bold text-base text-slate-900">
                  2. US Customs & Border Protection (CBP) and FDA Prior Notice
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Shipments entering the United States require mandatory ISF (10+2) electronic filing 24 hours prior to container loading at foreign origin ports. Food, drugs, and cosmetics require US FDA Prior Notice confirmation.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-800 flex items-center justify-center font-bold">
                  <AlertTriangle className="w-6 h-6 text-red-700" />
                </div>
                <h3 className="font-heading font-bold text-base text-slate-900">
                  3. CITES (Convention on International Trade in Endangered Species)
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Strictly regulates cross-border trade in rough timber (Red Sanders, Brazilian Rosewood), wild flora, ivory, and endangered fauna. Shipments without valid CITES permits face automatic seizure and criminal prosecution.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  <Layers className="w-6 h-6 text-amber-700" />
                </div>
                <h3 className="font-heading font-bold text-base text-slate-900">
                  4. Basel Convention on Transboundary Waste & Plastic Scrap
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Controls the maritime movement of hazardous waste and non-recyclable plastic scraps. Many countries, including China and Southeast Asian nations, have banned the entry of municipal scrap plastic.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
