const mongoose = require('mongoose');

const connectionRequestSchema = new mongoose.Schema({
  listingId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'TradeListing', 
    required: true 
  },
  listingTitle: { type: String, required: true },
  listingType: { type: String, enum: ['export', 'import'], required: true },
  
  // Requester (Buyer or Seller wanting to connect)
  requesterUser: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  requesterName: { type: String, required: true },
  requesterEmail: { type: String, required: true },
  requesterPhone: { type: String, required: true },
  requesterCompany: { type: String, required: true },
  requesterCountry: { type: String, default: '' },
  
  // Proposed terms & message
  proposedVolume: { type: String, required: true },
  offeredPriceUSD: { type: Number, required: true },
  message: { type: String, required: true },

  // Admin Brokerage & Commission Model
  status: { 
    type: String, 
    enum: ['submitted', 'under_admin_review', 'verified_by_admin', 'introduction_sent', 'commission_agreed', 'completed', 'rejected'], 
    default: 'submitted' 
  },
  adminCommissionPercent: { type: Number, default: 2.5 },
  estimatedDealValueUSD: { type: Number, default: 0 },
  adminCommissionUSD: { type: Number, default: 0 },
  adminNotes: { type: String, default: '' },
  introducedAt: { type: Date },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ConnectionRequest', connectionRequestSchema);
