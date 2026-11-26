const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

class DBStore {
  constructor() {
    this.data = {
      users: [],
      listings: [],
      rules: [],
      connections: [],
      guides: []
    };
    this.isMongoConnected = false;
    this.loadFromFile();
  }

  loadFromFile() {
    try {
      if (fs.existsSync(DATA_FILE)) {
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        this.data = JSON.parse(raw);
      }
    } catch (err) {
      console.warn('Could not read existing store.json, using fresh store.', err.message);
    }
  }

  saveToFile() {
    try {
      fs.writeFileSync(DATA_FILE, JSON.stringify(this.data, null, 2), 'utf8');
    } catch (err) {
      console.error('Failed to write store.json:', err);
    }
  }

  setMongoStatus(status) {
    this.isMongoConnected = status;
  }

  generateId() {
    return crypto.randomBytes(12).toString('hex');
  }

  // User Methods
  async findUserByEmail(identifier) {
    if (!identifier) return null;
    const q = identifier.toLowerCase().trim();
    return this.data.users.find(u => 
      (u.email && u.email.toLowerCase() === q) || 
      (u.username && u.username.toLowerCase() === q)
    );
  }

  async findUserById(id) {
    return this.data.users.find(u => u._id === id || u.id === id);
  }

  async createUser(userData) {
    const _id = this.generateId();
    const newUser = {
      _id,
      id: _id,
      ...userData,
      subscriptionTier: userData.subscriptionTier || 'free',
      isVerified: userData.isVerified || false,
      createdAt: new Date().toISOString()
    };
    this.data.users.push(newUser);
    this.saveToFile();
    return newUser;
  }

  // Compliance Rule Check Engine
  checkTradeCompliance({ productName = '', category = '', hsCode = '', originCountry = '', destinationCountry = '', tradeType = 'EXPORT' }) {
    const pName = (productName || '').toLowerCase();
    const cat = (category || '').toLowerCase();
    const hs = (hsCode || '').trim();
    const origin = (originCountry || '').toLowerCase();
    const dest = (destinationCountry || '').toLowerCase();

    // Check specific prohibited conditions across global trade rules
    const matchedRules = this.data.rules.filter(rule => {
      const ruleOrigin = (rule.originCountry || 'ANY').toLowerCase();
      const ruleDest = (rule.destinationCountry || 'ANY').toLowerCase();
      const ruleCat = (rule.category || '').toLowerCase();
      const ruleProduct = (rule.productName || '').toLowerCase();
      const rulePrefix = (rule.hsCodePrefix || '').trim();

      const originMatch = ruleOrigin === 'any' || ruleOrigin === origin;
      const destMatch = ruleDest === 'any' || ruleDest === dest;
      const catMatch = !ruleCat || cat.includes(ruleCat) || ruleCat.includes(cat);
      const productMatch = !ruleProduct || pName.includes(ruleProduct) || ruleProduct.includes(pName);
      const hsMatch = !rulePrefix || (hs && hs.startsWith(rulePrefix));

      return (originMatch && destMatch) && (catMatch || productMatch || hsMatch);
    });

    // Check if any rule prohibits this trade
    const prohibited = matchedRules.find(r => r.status === 'PROHIBITED');
    if (prohibited) {
      return {
        status: 'PROHIBITED',
        isEligible: false,
        reasons: [
          prohibited.summaryReason,
          prohibited.detailedRule
        ],
        requiredDocs: prohibited.mandatoryDocuments || [],
        tariffRate: prohibited.estimatedTariffRate || 'Banned / Non-importable',
        governingRule: prohibited.governingAuthority || 'International Trade Sanctions / Customs Prohibitions'
      };
    }

    // Check if restricted
    const restricted = matchedRules.find(r => r.status === 'RESTRICTED');
    if (restricted) {
      return {
        status: 'RESTRICTED',
        isEligible: true, // eligible conditionally with permits
        reasons: [
          restricted.summaryReason,
          restricted.detailedRule
        ],
        requiredDocs: restricted.mandatoryDocuments || ['Certificate of Origin', 'Special Export/Import License', 'Bill of Lading / Airway Bill'],
        tariffRate: restricted.estimatedTariffRate || '5% - 15% Standard MFN Duty',
        governingRule: restricted.governingAuthority || 'Restricted Foreign Trade Policy (DGFT / US CBP / EU SPS)'
      };
    }

    // Default to ELIGIBLE
    return {
      status: 'ELIGIBLE',
      isEligible: true,
      reasons: [
        `Standard export/import allowed between ${originCountry || 'Origin'} and ${destinationCountry || 'Destination'}.`,
        'No active general trade ban or sanitary embargo found for this commodity specification.'
      ],
      requiredDocs: [
        'Commercial Invoice',
        'Packing List',
        'Bill of Lading / Airway Bill (BL/AWB)',
        'Certificate of Origin (Preferential / Non-Preferential)',
        'Shipping Bill / Bill of Entry'
      ],
      tariffRate: 'Free to 5% (Check local destination customs schedule)',
      governingRule: 'Standard Bilateral Free Trade Rules (WTO / National Customs Schedule)'
    };
  }

  // Listings Methods
  async getListings(filter = {}) {
    let results = [...this.data.listings];

    if (filter.type) {
      results = results.filter(l => l.type === filter.type);
    }
    if (filter.category) {
      results = results.filter(l => l.category.toLowerCase().includes(filter.category.toLowerCase()));
    }
    if (filter.country) {
      const c = filter.country.toLowerCase();
      results = results.filter(l => 
        (l.originCountry && l.originCountry.toLowerCase().includes(c)) ||
        (l.destinationCountry && l.destinationCountry.toLowerCase().includes(c))
      );
    }
    if (filter.search) {
      const q = filter.search.toLowerCase();
      results = results.filter(l => 
        l.title.toLowerCase().includes(q) ||
        l.category.toLowerCase().includes(q) ||
        (l.hsCode && l.hsCode.toLowerCase().includes(q))
      );
    }
    if (filter.approvalStatus) {
      results = results.filter(l => l.approvalStatus === filter.approvalStatus);
    }

    // Sort newest first
    results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return results;
  }

  async getListingById(id) {
    return this.data.listings.find(l => l._id === id || l.id === id);
  }

  async createListing(listingData) {
    const _id = this.generateId();

    // Run compliance check automatically
    const compliance = this.checkTradeCompliance({
      productName: listingData.title,
      category: listingData.category,
      hsCode: listingData.hsCode,
      originCountry: listingData.originCountry,
      destinationCountry: listingData.destinationCountry,
      tradeType: listingData.type.toUpperCase()
    });

    const newListing = {
      _id,
      id: _id,
      ...listingData,
      complianceCheck: compliance,
      approvalStatus: compliance.status === 'PROHIBITED' ? 'rejected' : 'approved',
      rejectionReason: compliance.status === 'PROHIBITED' ? compliance.reasons[0] : '',
      inquiryCount: 0,
      createdAt: new Date().toISOString()
    };

    this.data.listings.unshift(newListing);
    this.saveToFile();
    return newListing;
  }

  async updateListing(id, updates) {
    const idx = this.data.listings.findIndex(l => l._id === id || l.id === id);
    if (idx === -1) return null;
    this.data.listings[idx] = { ...this.data.listings[idx], ...updates };
    this.saveToFile();
    return this.data.listings[idx];
  }

  async deleteListing(id) {
    const initialLen = this.data.listings.length;
    this.data.listings = this.data.listings.filter(l => l._id !== id && l.id !== id);
    const deleted = this.data.listings.length !== initialLen;
    if (deleted) this.saveToFile();
    return deleted;
  }

  // Connection Requests (Admin Mediation & Lead Monetization)
  async createConnectionRequest(data) {
    const _id = this.generateId();
    const dealValue = (Number(data.offeredPriceUSD) || 0) * (Number(data.proposedVolume) || 1);
    const commPercent = 2.5;
    const commUSD = (dealValue * commPercent) / 100;

    const newReq = {
      _id,
      id: _id,
      ...data,
      status: 'submitted',
      adminCommissionPercent: commPercent,
      estimatedDealValueUSD: dealValue,
      adminCommissionUSD: commUSD,
      adminNotes: 'New connection request received. Awaiting admin review to broker trade.',
      createdAt: new Date().toISOString()
    };

    this.data.connections.unshift(newReq);
    
    // Increment listing inquiries
    const listing = await this.getListingById(data.listingId);
    if (listing) {
      listing.inquiryCount = (listing.inquiryCount || 0) + 1;
    }
    
    this.saveToFile();
    return newReq;
  }

  async getConnections(filter = {}) {
    let results = [...this.data.connections];
    if (filter.requesterUser) {
      results = results.filter(c => c.requesterUser === filter.requesterUser);
    }
    if (filter.listingId) {
      results = results.filter(c => c.listingId === filter.listingId);
    }
    results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return results;
  }

  async updateConnection(id, updates) {
    const idx = this.data.connections.findIndex(c => c._id === id || c.id === id);
    if (idx === -1) return null;
    this.data.connections[idx] = { ...this.data.connections[idx], ...updates };
    this.saveToFile();
    return this.data.connections[idx];
  }

  // Compliance Rules
  async getAllRules() {
    return this.data.rules;
  }

  async addRule(ruleData) {
    const _id = this.generateId();
    const newRule = {
      _id,
      id: _id,
      ...ruleData,
      updatedAt: new Date().toISOString()
    };
    this.data.rules.push(newRule);
    this.saveToFile();
    return newRule;
  }

  // Guides
  async getAllGuides() {
    return this.data.guides;
  }

  async getGuideBySlug(slug) {
    return this.data.guides.find(g => g.slug === slug);
  }
}

const dbStore = new DBStore();
module.exports = dbStore;
