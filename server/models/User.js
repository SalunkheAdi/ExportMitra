const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['trader', 'admin'], default: 'trader' },
  companyName: { type: String, default: '' },
  country: { type: String, default: 'India' },
  phone: { type: String, default: '' },
  iecNumber: { type: String, default: '' }, // Import-Export Code / Tax registration
  subscriptionTier: { 
    type: String, 
    enum: ['free', 'verified_exporter', 'enterprise_brokerage'], 
    default: 'free' 
  },
  isVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
