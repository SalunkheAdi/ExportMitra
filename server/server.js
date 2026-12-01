const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const { query, initDB } = require('./db');
const dbStore = require('./services/dbStore');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'exim_aditya_secret_key_2026';

app.use(cors());
app.use(express.json());

// Normalize Vercel Serverless Function rewrites (ensures URLs start with /api)
app.use((req, res, next) => {
  if (!req.url.startsWith('/api')) {
    req.url = '/api' + (req.url.startsWith('/') ? req.url : '/' + req.url);
  }
  next();
});

// Lazy DB initialization for serverless environments (e.g. Vercel)
let dbInitPromise = null;
app.use(async (req, res, next) => {
  try {
    if (!dbInitPromise) {
      dbInitPromise = initDB().catch(err => {
        console.error('[DB] Initialization error:', err.message);
        dbInitPromise = null; // retry on next call if it failed
      });
    }
    await dbInitPromise;
  } catch (err) {
    // continue, query errors will be handled in route handlers
  }
  next();
});

// ==========================================
// 1. AUTHENTICATION MIDDLEWARE
// ==========================================

// Verify if user is logged in
const requireAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Please log in to access this feature.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.id === 1 || decoded.role === 'admin' || decoded.username === 'Admin.adi') {
      req.user = {
        id: 1,
        username: 'Admin.adi',
        name: 'Aditya (Platform Owner)',
        email: 'admin@nextrade.com',
        role: 'admin',
        company_name: 'NexTrade EXIM Headquarters',
        country: 'India',
        phone: '+91 98765 43210',
        iec_number: 'IEC-ADMIN-001'
      };
      return next();
    }

    try {
      const userResult = await query('SELECT id, username, name, email, role, company_name, country, phone, iec_number FROM users WHERE id = $1', [decoded.id]);
      if (userResult.rows && userResult.rows.length > 0) {
        req.user = userResult.rows[0];
        return next();
      }
    } catch (dbErr) {
      // PostgreSQL query error - fallback to dbStore
    }

    const storeUser = await dbStore.findUserById(decoded.id);
    if (storeUser) {
      req.user = {
        id: storeUser.id,
        username: storeUser.username || storeUser.email,
        name: storeUser.name,
        email: storeUser.email,
        role: storeUser.role || 'trader',
        company_name: storeUser.companyName || '',
        country: storeUser.country || 'India',
        phone: storeUser.phone || '',
        iec_number: storeUser.iecNumber || ''
      };
      return next();
    }

    return res.status(401).json({ message: 'User account not found.' });
  } catch (err) {
    return res.status(401).json({ message: 'Session expired or invalid. Please log in again.' });
  }
};

// Optional auth (populates req.user if logged in, otherwise proceeds anonymously with masked contacts)
const optionalAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next();
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = {
      id: decoded.id,
      role: decoded.role || 'trader',
      username: decoded.username || ''
    };
  } catch (err) {
    // Proceed unauthenticated
  }
  next();
};

// Verify if logged-in user is the Admin (Aditya)
const requireAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({ message: 'Access denied: Admin privileges required.' });
  }
};

// ==========================================
// 2. AUTHENTICATION ROUTES (Register & Login)
// ==========================================

// Register New Member
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, name, email, password, company_name, country, phone, iec_number } = req.body;

    if (!username || !name || !email || !password) {
      return res.status(400).json({ message: 'Please provide username, full name, email, and password.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    let user = null;

    // Try PostgreSQL
    try {
      const existing = await query('SELECT id FROM users WHERE username = $1 OR email = $2', [username, email]);
      if (existing.rows.length > 0) {
        return res.status(400).json({ message: 'Username or email is already registered.' });
      }

      const newUser = await query(`
        INSERT INTO users (username, name, email, password, role, company_name, country, phone, iec_number)
        VALUES ($1, $2, $3, $4, 'trader', $5, $6, $7, $8)
        RETURNING id, username, name, email, role, company_name, country, phone, iec_number, created_at
      `, [username, name, email, hashedPassword, company_name || '', country || 'India', phone || '', iec_number || '']);

      user = newUser.rows[0];
    } catch (dbErr) {
      console.warn('[PostgreSQL] Registration falling back to dbStore:', dbErr.message);
    }

    // Mirror to dbStore for high availability
    const existingStore = await dbStore.findUserByEmail(email) || await dbStore.findUserByEmail(username);
    if (existingStore && !user) {
      return res.status(400).json({ message: 'Username or email is already registered.' });
    }

    const storeUser = await dbStore.createUser({
      username,
      name,
      email,
      password: hashedPassword,
      role: 'trader',
      companyName: company_name || '',
      country: country || 'India',
      phone: phone || '',
      iecNumber: iec_number || ''
    });

    if (!user) {
      user = {
        id: storeUser.id,
        username: storeUser.username,
        name: storeUser.name,
        email: storeUser.email,
        role: storeUser.role,
        company_name: storeUser.companyName,
        country: storeUser.country,
        phone: storeUser.phone,
        iec_number: storeUser.iecNumber
      };
    }

    const token = jwt.sign({ id: user.id, role: user.role, username: user.username }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Registration successful! Welcome to NexTrade EXIM.',
      token,
      user
    });
  } catch (err) {
    console.error('Registration Error:', err);
    res.status(500).json({ message: 'Error registering user: ' + err.message });
  }
});

// Login (Supports both regular traders and Admin: Admin.adi / Aditya@1138)
app.post('/api/auth/login', async (req, res) => {
  try {
    const rawLogin = req.body.userId || req.body.username || req.body.loginId || req.body.email || '';
    const rawPass = req.body.password || '';

    const loginId = rawLogin.trim().toLowerCase();
    const password = rawPass.trim();

    if (!loginId || !password) {
      return res.status(400).json({ message: 'Please provide User ID and Password.' });
    }

    // Direct Instant Verification for Platform Owner / Admin (Aditya)
    if ((loginId === 'admin.adi' || loginId === 'admin@nextrade.com') && password === 'Aditya@1138') {
      const adminUser = {
        id: 1,
        username: 'Admin.adi',
        name: 'Aditya (Platform Owner)',
        email: 'admin@nextrade.com',
        role: 'admin',
        company_name: 'NexTrade EXIM Headquarters',
        country: 'India',
        phone: '+91 98765 43210',
        iec_number: 'IEC-ADMIN-001'
      };
      const token = jwt.sign({ id: adminUser.id, role: adminUser.role, username: adminUser.username }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({
        message: 'Welcome back, Admin Aditya!',
        token,
        user: adminUser
      });
    }

    // Direct Quick Demo Profile
    if (loginId === 'rajesh.export' && password === 'Trader@123') {
      const traderUser = {
        id: 'usr_trader_rajesh',
        username: 'rajesh.export',
        name: 'Rajesh Sharma',
        email: 'rajesh@bharatagri.in',
        role: 'trader',
        company_name: 'Bharat Agri Export Ltd',
        country: 'India',
        phone: '+91 91234 56789',
        iec_number: '0512894561'
      };
      const token = jwt.sign({ id: traderUser.id, role: traderUser.role, username: traderUser.username }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({
        message: 'Welcome back, Rajesh Sharma!',
        token,
        user: traderUser
      });
    }

    // Try PostgreSQL
    let user = null;
    try {
      const result = await query(
        'SELECT * FROM users WHERE LOWER(username) = LOWER($1) OR LOWER(email) = LOWER($1)',
        [loginId]
      );

      if (result.rows && result.rows.length > 0) {
        const dbUser = result.rows[0];
        const isPasswordValid = await bcrypt.compare(password, dbUser.password);
        if (isPasswordValid) {
          user = dbUser;
          delete user.password;
        }
      }
    } catch (dbErr) {
      console.warn('[PostgreSQL] Login query failed, checking dbStore:', dbErr.message);
    }

    // Fallback to dbStore if PG failed or user was registered in store
    if (!user) {
      const storeUser = await dbStore.findUserByEmail(loginId);
      if (storeUser) {
        const isPasswordValid = await bcrypt.compare(password, storeUser.password);
        if (isPasswordValid) {
          user = {
            id: storeUser.id,
            username: storeUser.username || storeUser.email,
            name: storeUser.name,
            email: storeUser.email,
            role: storeUser.role || 'trader',
            company_name: storeUser.companyName || '',
            country: storeUser.country || 'India',
            phone: storeUser.phone || '',
            iec_number: storeUser.iecNumber || ''
          };
        }
      }
    }

    if (!user) {
      return res.status(401).json({ message: 'Invalid User ID or Password.' });
    }

    const token = jwt.sign({ id: user.id, role: user.role, username: user.username }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: `Welcome back, ${user.name}!`,
      token,
      user
    });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ message: 'Error logging in: ' + err.message });
  }
});

// Get Current User Profile
app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

// ==========================================
// 3. TRADE COMPLIANCE & ELIGIBILITY CHECKER
// ==========================================

// Check if a product is allowed for import/export between countries (Publicly accessible)
app.post('/api/compliance/check', async (req, res) => {
  try {
    const { productName = '', category = '', hsCode = '', originCountry = '', destinationCountry = '', tradeType = 'EXPORT' } = req.body;

    let compliance = null;

    try {
      const pName = (productName || '').toLowerCase();
      const cat = (category || '').toLowerCase();
      const hs = (hsCode || '').trim();
      const origin = (originCountry || '').toLowerCase();
      const dest = (destinationCountry || '').toLowerCase();

      // Fetch all rules from PostgreSQL
      const rulesResult = await query('SELECT * FROM country_rules');
      if (rulesResult.rows && rulesResult.rows.length > 0) {
        const rules = rulesResult.rows;

        // Match rules against origin, destination, and product keyword/hs code
        const matchedRules = rules.filter(r => {
          const rOrigin = (r.origin_country || '').toLowerCase();
          const rDest = (r.destination_country || '').toLowerCase();
          const rProduct = (r.product_name || '').toLowerCase();
          const rCat = (r.category || '').toLowerCase();
          const rPrefix = (r.hs_prefix || '').trim();

          const originMatches = rOrigin === 'any' || rOrigin === origin || origin.includes(rOrigin) || rOrigin.includes(origin);
          const destMatches = rDest === 'any' || rDest === dest || dest.includes(rDest) || rDest.includes(dest);
          const words = pName.split(/[\s,.-]+/).filter(w => w.length > 2);
          const wordMatch = words.some(w => rProduct.includes(w));
          const productMatches = pName.includes(rProduct) || rProduct.includes(pName) || wordMatch;
          const catMatches = cat && rCat.includes(cat);
          const hsMatches = rPrefix && hs.startsWith(rPrefix);

          return (originMatches && destMatches) && (productMatches || catMatches || hsMatches);
        });

        // Check if any rule marks it as PROHIBITED
        const prohibited = matchedRules.find(r => r.status === 'PROHIBITED');
        if (prohibited) {
          compliance = {
            status: 'PROHIBITED',
            isEligible: false,
            reason: prohibited.reason,
            governingRule: prohibited.governing_rule || 'International Trade Sanctions / Customs Prohibition',
            mandatoryDocs: prohibited.mandatory_docs || 'Trade Banned - No export/import clearance granted',
            tariffRate: prohibited.tariff_rate || 'Banned'
          };
        } else {
          // Check if RESTRICTED
          const restricted = matchedRules.find(r => r.status === 'RESTRICTED');
          if (restricted) {
            compliance = {
              status: 'RESTRICTED',
              isEligible: true,
              reason: restricted.reason,
              governingRule: restricted.governing_rule || 'Foreign Trade Regulatory Policy',
              mandatoryDocs: restricted.mandatory_docs || 'Commercial Invoice, Packing List, Bill of Lading, Special Government Permit',
              tariffRate: restricted.tariff_rate || '5% - 15% Standard Duty'
            };
          }
        }
      }
    } catch (dbErr) {
      console.warn('[PostgreSQL] Rules query failed, using local compliance engine:', dbErr.message);
    }

    // Fallback to dbStore compliance engine
    if (!compliance) {
      const storeRes = dbStore.checkTradeCompliance({
        productName,
        category,
        hsCode,
        originCountry,
        destinationCountry,
        tradeType
      });
      compliance = {
        status: storeRes.status,
        isEligible: storeRes.isEligible,
        reason: Array.isArray(storeRes.reasons) ? storeRes.reasons.join(' ') : (storeRes.reasons || storeRes.reason),
        governingRule: storeRes.governingRule || 'Standard Bilateral Free Trade Framework (WTO Aligned)',
        mandatoryDocs: Array.isArray(storeRes.requiredDocs) ? storeRes.requiredDocs.join(', ') : (storeRes.requiredDocs || storeRes.mandatoryDocs || 'Commercial Invoice, Packing List, Bill of Lading'),
        tariffRate: storeRes.tariffRate || 'Standard 0% - 7.5% MFN Customs Duty'
      };
    }

    // Ensure both reason and reasons are always populated
    if (compliance) {
      if (!compliance.reasons) {
        compliance.reasons = [compliance.reason || 'Eligible under bilateral trade schedule.'];
      }
      if (!compliance.reason && compliance.reasons.length > 0) {
        compliance.reason = compliance.reasons[0];
      }
    }

    // Return both flat object and nested compliance object so all client callers succeed!
    res.json({
      ...compliance,
      compliance
    });
  } catch (err) {
    console.error('Compliance check error:', err);
    res.status(500).json({ message: 'Error checking compliance: ' + err.message });
  }
});

// Get all rules list (Publicly accessible)
app.get('/api/compliance/rules', async (req, res) => {
  try {
    try {
      const result = await query('SELECT * FROM country_rules ORDER BY id ASC');
      if (result.rows && result.rows.length > 0) {
        return res.json({ rules: result.rows });
      }
    } catch (dbErr) {
      console.warn('[PostgreSQL] Country rules query failed, fallback to dbStore:', dbErr.message);
    }

    const rules = await dbStore.getAllRules();
    res.json({ rules });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==========================================
// 4. EXIM MASTER OPERATIONAL GUIDES
// ==========================================

// Get all guides (10 Steps to Export, 8 Steps to Import, Incoterms, Major Rules)
app.get('/api/guides', async (req, res) => {
  try {
    const guides = await dbStore.getAllGuides();
    res.json({
      success: true,
      count: guides.length,
      guides
    });
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving EXIM guides: ' + err.message });
  }
});

// Get single guide by slug
app.get('/api/guides/:slug', async (req, res) => {
  try {
    const guide = await dbStore.getGuideBySlug(req.params.slug);
    if (!guide) {
      return res.status(404).json({ message: 'Guide not found.' });
    }
    res.json({
      success: true,
      guide
    });
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving guide: ' + err.message });
  }
});

// ==========================================
// 5. TRADE LISTINGS (BUY & SELL BOARD)
// ==========================================

// Get all active trades (with contact details masked for regular users to protect Admin's commission!)
app.get('/api/trades', optionalAuth, async (req, res) => {
  try {
    const { type, search, country } = req.query;

    let sql = `
      SELECT t.*, u.name as owner_name, u.company_name as owner_company, u.email as owner_email, u.phone as owner_phone, u.country as owner_country, u.iec_number as owner_iec
      FROM trades t
      JOIN users u ON t.user_id = u.id
      WHERE t.status = 'approved'
    `;
    const params = [];

    if (type && type !== 'all') {
      params.push(type);
      sql += ` AND t.type = $${params.length}`;
    }

    if (search) {
      params.push(`%${search}%`);
      sql += ` AND (LOWER(t.title) LIKE LOWER($${params.length}) OR LOWER(t.category) LIKE LOWER($${params.length}) OR LOWER(t.hs_code) LIKE LOWER($${params.length}))`;
    }

    if (country) {
      params.push(`%${country}%`);
      sql += ` AND (LOWER(t.origin_country) LIKE LOWER($${params.length}) OR LOWER(t.destination_country) LIKE LOWER($${params.length}))`;
    }

    sql += ` ORDER BY t.created_at DESC`;

    let formattedTrades = [];

    try {
      const result = await query(sql, params);
      const isAdmin = req.user && (req.user.role === 'admin' || req.user.username === 'Admin.adi');

      if (result.rows && result.rows.length > 0) {
        // Mask contacts for non-admins so admin can manage introductions and earn commission
        formattedTrades = result.rows.map(t => {
          const isOwner = req.user && t.user_id === req.user.id;
          if (isAdmin || isOwner) {
            return {
              ...t,
              isContactMasked: false
            };
          } else {
            const rawPhone = t.owner_phone || '';
            const maskedPhone = rawPhone.length > 4 ? `+•• •••• ${rawPhone.slice(-4)}` : '+•• •••• ••••';
            const maskedEmail = t.owner_email ? `${t.owner_email.slice(0, 2)}••••@••••.com` : 'Protected by Admin';

            return {
              ...t,
              isContactMasked: true,
              owner_phone: maskedPhone,
              owner_email: maskedEmail,
              owner_name: 'Verified Trade Member (Contact via Admin)',
              owner_company: t.type === 'export' ? `Verified Exporter (${t.origin_country})` : `Verified Buyer (${t.destination_country})`
            };
          }
        });
      }
    } catch (dbErr) {
      console.warn('[PostgreSQL] Trades query failed, fallback to dbStore:', dbErr.message);
    }

    // Fallback to dbStore if PG yielded 0 results or had an error
    if (formattedTrades.length === 0) {
      const filter = { approvalStatus: 'approved' };
      if (type && type !== 'all') filter.type = type;
      if (search) filter.search = search;
      if (country) filter.country = country;

      const storeListings = await dbStore.getListings(filter);
      const isAdmin = req.user && (req.user.role === 'admin' || req.user.username === 'Admin.adi');

      formattedTrades = storeListings.map(l => {
        const isOwner = req.user && (l.owner === req.user.id || l.creatorUser === req.user.id || l.creatorUser === req.user.username);
        return {
          id: l._id || l.id,
          title: l.title,
          type: l.type,
          category: l.category,
          hs_code: l.hsCode || l.hs_code || '',
          origin_country: l.originCountry || l.origin_country,
          destination_country: l.destinationCountry || l.destination_country,
          quantity: l.quantity ?? l.volume ?? 0,
          unit: l.unit || l.volumeUnit || 'MT',
          price_usd: l.targetPriceUSD ?? l.price_usd ?? l.priceUSD ?? 0,
          incoterms: l.incoterms || 'FOB',
          description: l.description,
          specifications: l.specifications,
          complianceCheck: l.complianceCheck,
          compliance_status: l.complianceCheck?.status || 'ELIGIBLE',
          compliance_reason: l.complianceCheck?.reasons?.[0] || 'Eligible for trade',
          required_docs: Array.isArray(l.complianceCheck?.requiredDocs) ? l.complianceCheck.requiredDocs.join(', ') : (l.complianceCheck?.requiredDocs || 'Standard trade docs'),
          owner_name: (isAdmin || isOwner) ? (l.contactDetails?.contactPerson || l.creatorName || 'Trader') : 'Verified Trade Member (Contact via Admin)',
          owner_company: (isAdmin || isOwner) ? (l.contactDetails?.companyName || l.creatorCompany || '') : (l.type === 'export' ? `Verified Exporter (${l.originCountry})` : `Verified Buyer (${l.destinationCountry})`),
          owner_email: (isAdmin || isOwner) ? (l.contactDetails?.email || l.creatorEmail || '') : 'Protected by Admin',
          owner_phone: (isAdmin || isOwner) ? (l.contactDetails?.phone || l.creatorPhone || '') : '+•• •••• ••••',
          isContactMasked: !(isAdmin || isOwner),
          created_at: l.createdAt
        };
      });
    }

    res.json({
      trades: formattedTrades,
      listings: formattedTrades
    });
  } catch (err) {
    console.error('Fetch trades error:', err);
    res.status(500).json({ message: 'Error retrieving trades: ' + err.message });
  }
});

// Post a new Trade Requirement (Runs compliance rule check first!)
app.post('/api/trades', requireAuth, async (req, res) => {
  try {
    const {
      type, // 'export' or 'import'
      title,
      category,
      hs_code,
      origin_country,
      destination_country,
      quantity,
      unit,
      price_usd,
      incoterms,
      description,
      specifications
    } = req.body;

    if (!type || !title || !category || !origin_country || !destination_country || !quantity || !price_usd) {
      return res.status(400).json({ message: 'Please fill in all required trade fields.' });
    }

    // 1. Run rule check on the product
    const rulesResult = await query('SELECT * FROM country_rules');
    const rules = rulesResult.rows;
    const pName = title.toLowerCase();
    const orig = origin_country.toLowerCase();
    const dest = destination_country.toLowerCase();

    const matchedProhibited = rules.find(r => {
      const rOrigin = r.origin_country.toLowerCase();
      const rDest = r.destination_country.toLowerCase();
      const rProduct = r.product_name.toLowerCase();
      return (rOrigin === 'any' || rOrigin === orig) &&
             (rDest === 'any' || rDest === dest) &&
             (pName.includes(rProduct) || rProduct.includes(pName)) &&
             r.status === 'PROHIBITED';
    });

    let compliance_status = 'ELIGIBLE';
    let compliance_reason = `Compliant with standard trade rules between ${origin_country} and ${destination_country}.`;
    let required_docs = 'Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin';

    if (matchedProhibited) {
      compliance_status = 'PROHIBITED';
      compliance_reason = matchedProhibited.reason;
      required_docs = 'Banned by trade regulations';
    } else {
      const matchedRestricted = rules.find(r => {
        const rOrigin = r.origin_country.toLowerCase();
        const rDest = r.destination_country.toLowerCase();
        const rProduct = r.product_name.toLowerCase();
        return (rOrigin === 'any' || rOrigin === orig) &&
               (rDest === 'any' || rDest === dest) &&
               (pName.includes(rProduct) || rProduct.includes(pName)) &&
               r.status === 'RESTRICTED';
      });

      if (matchedRestricted) {
        compliance_status = 'RESTRICTED';
        compliance_reason = matchedRestricted.reason;
        required_docs = matchedRestricted.mandatory_docs;
      }
    }

    // 2. Insert into PostgreSQL trades table
    const result = await query(`
      INSERT INTO trades (
        user_id, type, title, category, hs_code, origin_country, destination_country,
        quantity, unit, price_usd, incoterms, description, specifications,
        compliance_status, compliance_reason, required_docs, status
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
      RETURNING *
    `, [
      req.user.id,
      type,
      title,
      category,
      hs_code || '',
      origin_country,
      destination_country,
      Number(quantity),
      unit || 'MT',
      Number(price_usd),
      incoterms || 'FOB',
      description || '',
      specifications || '',
      compliance_status,
      compliance_reason,
      required_docs,
      compliance_status === 'PROHIBITED' ? 'rejected' : 'approved'
    ]);

    const createdTrade = result.rows[0];

    res.status(201).json({
      message: compliance_status === 'PROHIBITED'
        ? 'Trade listing saved but flagged as PROHIBITED under country regulations. Admin review required.'
        : 'Trade listing published successfully with automated regulatory clearance!',
      trade: createdTrade
    });
  } catch (err) {
    console.error('Create trade error:', err);
    res.status(500).json({ message: 'Error posting trade: ' + err.message });
  }
});

// Submit a connection inquiry (Sent to Admin to broker deal)
app.post('/api/trades/:id/inquire', requireAuth, async (req, res) => {
  try {
    const tradeId = req.params.id;
    const { volume, offered_price, message } = req.body;

    if (!volume || !offered_price || !message) {
      return res.status(400).json({ message: 'Please provide volume, price, and your message.' });
    }

    const tradeRes = await query('SELECT * FROM trades WHERE id = $1', [tradeId]);
    if (tradeRes.rows.length === 0) {
      return res.status(404).json({ message: 'Trade not found.' });
    }

    const newInquiry = await query(`
      INSERT INTO inquiries (trade_id, requester_id, requester_name, requester_email, requester_phone, requester_company, volume, offered_price, message, status)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'pending')
      RETURNING *
    `, [
      tradeId,
      req.user.id,
      req.user.name,
      req.user.email,
      req.user.phone || '',
      req.user.company_name || '',
      volume,
      Number(offered_price),
      message
    ]);

    res.status(201).json({
      message: 'Inquiry submitted to Admin Desk! The Admin will review compliance, contact both parties, and broker the trade.',
      inquiry: newInquiry.rows[0]
    });
  } catch (err) {
    console.error('Inquiry error:', err);
    res.status(500).json({ message: 'Error submitting inquiry: ' + err.message });
  }
});

// Get My Trades and Inquiries for User Dashboard
app.get('/api/trades/my/dashboard', requireAuth, async (req, res) => {
  try {
    const tradesRes = await query('SELECT * FROM trades WHERE user_id = $1 ORDER BY created_at DESC', [req.user.id]);
    const inqRes = await query(`
      SELECT i.*, t.title as trade_title, t.type as trade_type
      FROM inquiries i
      JOIN trades t ON i.trade_id = t.id
      WHERE i.requester_id = $1
      ORDER BY i.created_at DESC
    `, [req.user.id]);

    res.json({
      myTrades: tradesRes.rows,
      myInquiries: inqRes.rows
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==========================================
// 5. ADMIN CONTROL DESK (EXCLUSIVE FOR ADITYA)
// ==========================================

// Admin: View ALL Users and all details that users filled out!
app.get('/api/admin/users', requireAuth, requireAdmin, async (req, res) => {
  try {
    const usersResult = await query(`
      SELECT u.id, u.username, u.name, u.email, u.role, u.company_name, u.country, u.phone, u.iec_number, u.created_at,
             COUNT(t.id) as total_trades_posted
      FROM users u
      LEFT JOIN trades t ON u.id = t.user_id
      GROUP BY u.id
      ORDER BY u.created_at DESC
    `);

    res.json({ users: usersResult.rows });
  } catch (err) {
    console.error('Admin users error:', err);
    res.status(500).json({ message: err.message });
  }
});

// Admin: View ALL Trade Listings with FULL UNMASKED details (phone, email, IEC)
app.get('/api/admin/trades', requireAuth, requireAdmin, async (req, res) => {
  try {
    const result = await query(`
      SELECT t.*, u.name as owner_name, u.username as owner_username, u.email as owner_email, u.phone as owner_phone, u.company_name as owner_company, u.country as owner_country, u.iec_number as owner_iec
      FROM trades t
      JOIN users u ON t.user_id = u.id
      ORDER BY t.created_at DESC
    `);

    res.json({ trades: result.rows });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: View ALL Inquiries / Leads (Full Buyer and Seller dossier for commission)
app.get('/api/admin/inquiries', requireAuth, requireAdmin, async (req, res) => {
  try {
    const result = await query(`
      SELECT i.*, 
             t.title as trade_title, t.type as trade_type, t.price_usd as target_price, t.origin_country, t.destination_country,
             seller.name as seller_name, seller.email as seller_email, seller.phone as seller_phone, seller.company_name as seller_company, seller.iec_number as seller_iec
      FROM inquiries i
      JOIN trades t ON i.trade_id = t.id
      JOIN users seller ON t.user_id = seller.id
      ORDER BY i.created_at DESC
    `);

    res.json({ inquiries: result.rows });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Update Trade Approval (Approve / Reject)
app.put('/api/admin/trades/:id/status', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    await query('UPDATE trades SET status = $1 WHERE id = $2', [status, req.params.id]);
    res.json({ message: `Trade status updated to ${status}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: Update Inquiry Status (e.g., deal closed, commission collected)
app.put('/api/admin/inquiries/:id/status', requireAuth, requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    await query('UPDATE inquiries SET status = $1 WHERE id = $2', [status, req.params.id]);
    res.json({ message: `Inquiry status updated to ${status}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    database: 'PostgreSQL 18',
    platform: 'NexTrade EXIM Global Compliance Platform',
    adminShortcut: 'Ctrl + Shift + 1'
  });
});

// Start Server if executed directly (e.g. node server/server.js)
if (require.main === module) {
  const start = async () => {
    await initDB();
    app.listen(PORT, () => {
      console.log(`=======================================================`);
      console.log(`🌍 NexTrade EXIM Server running on port ${PORT}`);
      console.log(`🐘 Connected to PostgreSQL Database: exim_db`);
      console.log(`🔑 Admin Shortcut: Press Ctrl + Shift + 1 on frontend`);
      console.log(`🔐 Admin Credentials: Username: Admin.adi | Pass: Aditya@1138`);
      console.log(`=======================================================`);
    });
  };
  start();
}

module.exports = app;
