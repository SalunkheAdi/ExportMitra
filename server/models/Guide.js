const mongoose = require('mongoose');

const guideSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  type: { 
    type: String, 
    enum: ['export_process', 'import_process', 'incoterms', 'regulations', 'documentation', 'customs_duty'], 
    required: true 
  },
  summary: { type: String, required: true },
  steps: [
    {
      stepNumber: { type: Number, required: true },
      title: { type: String, required: true },
      description: { type: String, required: true },
      documentsRequired: [{ type: String }],
      keyRegulationNotice: { type: String, default: '' },
      estimatedDays: { type: String, default: '' }
    }
  ],
  contentHtml: { type: String, default: '' },
  importantTips: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Guide', guideSchema);
