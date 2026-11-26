const mongoose = require('mongoose');

const complianceRuleSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  category: { type: String, required: true },
  hsCodePrefix: { type: String, default: '' }, // e.g., '1006' for Rice, '3004' for Medicaments
  originCountry: { type: String, default: 'ANY' }, // 'ANY' or specific country like 'India'
  destinationCountry: { type: String, default: 'ANY' }, // 'ANY' or specific country like 'USA'
  tradeType: { type: String, enum: ['BOTH', 'EXPORT', 'IMPORT'], default: 'BOTH' },
  
  status: { 
    type: String, 
    enum: ['ELIGIBLE', 'RESTRICTED', 'PROHIBITED'], 
    required: true 
  },
  
  summaryReason: { type: String, required: true },
  detailedRule: { type: String, required: true },
  governingAuthority: { type: String, default: 'Customs & Foreign Trade Directorate' },
  mandatoryDocuments: [{ type: String }],
  quarantineSafetyChecks: [{ type: String }],
  estimatedTariffRate: { type: String, default: 'Standard 0% - 7.5%' },
  specialConditions: { type: String, default: '' },
  
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ComplianceRule', complianceRuleSchema);
