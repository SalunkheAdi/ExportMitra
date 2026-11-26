const express = require('express');
const router = express.Router();
const dbStore = require('../services/dbStore');
const { protect, adminOnly } = require('../middleware/auth');

// Interactive Trade Compliance & Eligibility Check
router.post('/check', async (req, res) => {
  try {
    const {
      productName = '',
      category = '',
      hsCode = '',
      originCountry = '',
      destinationCountry = '',
      tradeType = 'EXPORT'
    } = req.body;

    if (!originCountry || !destinationCountry) {
      return res.status(400).json({ 
        message: 'Origin Country and Destination Country are required for compliance checking.' 
      });
    }

    const result = dbStore.checkTradeCompliance({
      productName,
      category,
      hsCode,
      originCountry,
      destinationCountry,
      tradeType
    });

    res.json({
      success: true,
      query: {
        productName,
        category,
        hsCode,
        originCountry,
        destinationCountry,
        tradeType
      },
      compliance: result
    });
  } catch (error) {
    console.error('Compliance check error:', error);
    res.status(500).json({ message: 'Error running compliance check engine.' });
  }
});

// Get all trade rules
router.get('/rules', async (req, res) => {
  try {
    const rules = await dbStore.getAllRules();
    res.json({ success: true, count: rules.length, rules });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch trade rules.' });
  }
});

// Admin add new trade rule
router.post('/rules', protect, adminOnly, async (req, res) => {
  try {
    const {
      productName,
      category,
      hsCodePrefix,
      originCountry = 'ANY',
      destinationCountry = 'ANY',
      status,
      summaryReason,
      detailedRule,
      governingAuthority,
      mandatoryDocuments = [],
      estimatedTariffRate
    } = req.body;

    if (!productName || !category || !status || !summaryReason) {
      return res.status(400).json({ message: 'Product name, category, status, and summary reason are required.' });
    }

    const newRule = await dbStore.addRule({
      productName,
      category,
      hsCodePrefix: hsCodePrefix || '',
      originCountry,
      destinationCountry,
      status,
      summaryReason,
      detailedRule: detailedRule || summaryReason,
      governingAuthority: governingAuthority || 'National Trade Customs Authority',
      mandatoryDocuments: Array.isArray(mandatoryDocuments) ? mandatoryDocuments : [mandatoryDocuments],
      estimatedTariffRate: estimatedTariffRate || 'Standard Rate'
    });

    res.status(201).json({ success: true, message: 'Compliance rule added successfully', rule: newRule });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add compliance rule.' });
  }
});

module.exports = router;
