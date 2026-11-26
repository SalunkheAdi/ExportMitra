const mongoose = require('mongoose');

const tradeListingSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['export', 'import'], 
    required: true 
  },
  title: { type: String, required: true },
  category: { type: String, required: true },
  hsCode: { type: String, required: true },
  originCountry: { type: String, required: true },
  destinationCountry: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, default: 'MT' },
  targetPriceUSD: { type: Number, required: true },
  incoterms: { 
    type: String, 
    enum: ['FOB', 'CIF', 'CFR', 'EXW', 'DDP', 'CIP', 'FAS', 'DAP'], 
    default: 'FOB' 
  },
  description: { type: String, default: '' },
  specifications: { type: String, default: '' },
  certifications: [{ type: String }],
  
  // Automated Rule & Regulation Engine Validation Output
  complianceCheck: {
    status: { 
      type: String, 
      enum: ['ELIGIBLE', 'RESTRICTED', 'PROHIBITED'], 
      default: 'ELIGIBLE' 
    },
    isEligible: { type: Boolean, default: true },
    reasons: [{ type: String }],
    requiredDocs: [{ type: String }],
    tariffRate: { type: String, default: '0%' },
    governingRule: { type: String, default: 'Standard Bilateral Free Trade Rules' }
  },

  // Private Contact Info: Admin sees this; public users see masked version
  contactDetails: {
    companyName: { type: String, required: true },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    country: { type: String, default: '' },
    taxOrIec: { type: String, default: '' }
  },

  // Admin moderation & monetization status
  approvalStatus: { 
    type: String, 
    enum: ['approved', 'pending', 'rejected'], 
    default: 'approved' 
  },
  rejectionReason: { type: String, default: '' },
  adminNotes: { type: String, default: '' },

  owner: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User',
    required: true 
  },
  inquiryCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TradeListing', tradeListingSchema);
