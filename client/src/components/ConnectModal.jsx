import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { X, ShieldCheck, DollarSign, Send, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ConnectModal({ listing, isOpen, onClose }) {
  const { user } = useAuth();
  const [proposedVolume, setProposedVolume] = useState('');
  const [offeredPriceUSD, setOfferedPriceUSD] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !listing) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    setError('');
    setLoading(true);

    try {
      await api.inquireTrade(listing.id || listing._id, {
        volume: `${proposedVolume} ${listing.unit || 'MT'}`,
        offered_price: Number(offeredPriceUSD),
        message
      });
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Failed to submit trade inquiry.');
    } finally {
      setLoading(false);
    }
  };

  const tradeTitle = listing.title;
  const targetPrice = listing.price_usd || listing.targetPriceUSD;
  const origin = listing.origin_country || listing.originCountry;
  const destination = listing.destination_country || listing.destinationCountry;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-nature-100 text-nature-700 flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="font-heading font-extrabold text-2xl text-slate-900">Inquiry Transmitted to Admin!</h3>
            <p className="text-xs text-slate-600 leading-relaxed max-w-md mx-auto">
              Your trade intent for <strong>{tradeTitle}</strong> has been securely transmitted to our <strong>Brokerage Desk</strong> for verification and introduction.
            </p>
            <div className="bg-nature-50 border border-nature-200 rounded-2xl p-4 text-xs text-nature-950 text-left space-y-2">
              <p className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-nature-700" /> What happens next?
              </p>
              <ul className="list-disc pl-4 space-y-1 text-slate-700 text-[11px]">
                <li>Aditya reviews the proposal and checks buyer/seller legitimacy.</li>
                <li>Admin coordinates mutual introduction under our standard commission terms.</li>
                <li>Both parties execute contracts securely with Letter of Credit / escrow payment.</li>
              </ul>
            </div>
            <button
              onClick={onClose}
              className="w-full mt-4 bg-nature-700 hover:bg-nature-800 text-white font-bold py-3 rounded-xl transition text-xs"
            >
              Done & Return to Trade Board
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-nature-100 text-nature-700 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-slate-900">Request Trade Connection</h3>
                <p className="text-xs text-slate-500">Brokered via Verified Trade Desk</p>
              </div>
            </div>

            {/* Listing Summary Card */}
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs mb-4">
              <p className="font-bold text-slate-900">{tradeTitle}</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-slate-600 text-[11px]">
                <span>Route: <strong>{origin} &rarr; {destination}</strong></span>
                <span>Target: <strong>${targetPrice} / {listing.unit} ({listing.incoterms})</strong></span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {error && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold border border-red-200">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Proposed Volume ({listing.unit}) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder={`e.g. ${listing.quantity}`}
                    value={proposedVolume}
                    onChange={(e) => setProposedVolume(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Offered Price (USD/{listing.unit}) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder={`e.g. ${targetPrice}`}
                    value={offeredPriceUSD}
                    onChange={(e) => setOfferedPriceUSD(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Trade Proposal Message / LOI *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Detail payment term readiness (e.g. Irrevocable LC at sight), inspection preferences (SGS), and desired shipment delivery schedule..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-nature-500 focus:outline-none text-xs"
                ></textarea>
              </div>

              <div className="p-3 rounded-2xl bg-slate-100 text-slate-600 text-[11px] flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-nature-700 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Admin Brokerage Notice:</strong> Aditya (Head Admin) verifies both parties and facilitates the connection under our standard trade brokerage policy.
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-nature-700 hover:bg-nature-800 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-xs disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{loading ? 'Submitting to Admin...' : 'Transmit Proposal to Admin'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
