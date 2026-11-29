const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const pgCtlExe = "C:\\Program Files\\PostgreSQL\\18\\bin\\pg_ctl.exe";
const pgDataDir = path.join(__dirname, 'pgdata');
const pgLogPath = path.join(__dirname, 'pg.log');

// Helper to ensure postgres is running in the background silently (NO popup console windows)
function ensurePostgresRunning() {
  const isCloud = !!(process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL || process.env.VERCEL || process.env.NODE_ENV === 'production');
  if (isCloud) return;

  try {
    const isWindows = process.platform === 'win32';
    if (isWindows && fs.existsSync(pgCtlExe) && fs.existsSync(pgDataDir)) {
      const pidFile = path.join(pgDataDir, 'postmaster.pid');
      if (fs.existsSync(pidFile)) {
        return; // Already running, do NOT launch another process or window!
      }

      // Start silently using pg_ctl in background with windowsHide: true
      const { spawnSync } = require('child_process');
      spawnSync(pgCtlExe, ['start', '-D', pgDataDir, '-l', pgLogPath, '-o', '-p 5434'], {
        windowsHide: true,
        stdio: 'ignore'
      });
      console.log('[PostgreSQL] Database engine running silently on port 5434');
    }
  } catch (err) {
    console.log('[PostgreSQL] Database process check:', err.message);
  }
}

ensurePostgresRunning();

// Connection configuration: supports Vercel Postgres / Neon / Supabase / Railway via DATABASE_URL or POSTGRES_URL
const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL;

const poolConfig = connectionString
  ? {
      connectionString,
      ssl: process.env.PGSSLMODE === 'disable' ? false : { rejectUnauthorized: false },
      connectionTimeoutMillis: 5000
    }
  : {
      host: process.env.PGHOST || 'localhost',
      port: process.env.PGPORT || 5434,
      database: process.env.PGDATABASE || 'exim_db',
      user: process.env.PGUSER || 'postgres',
      password: process.env.PGPASSWORD || '',
      connectionTimeoutMillis: 3000
    };

const pool = new Pool(poolConfig);

// Helper function to run SQL queries cleanly
const query = (text, params) => pool.query(text, params);

let isDbInitialized = false;

// Initialize PostgreSQL Tables
async function initDB() {
  if (isDbInitialized) return;
  try {
    console.log('[PostgreSQL] Connecting and initializing tables...');

    // 1. Users Table
    await query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        name VARCHAR(150) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'trader',
        company_name VARCHAR(200) DEFAULT '',
        country VARCHAR(100) DEFAULT 'India',
        phone VARCHAR(50) DEFAULT '',
        iec_number VARCHAR(100) DEFAULT '',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 2. Trades Table
    await query(`
      CREATE TABLE IF NOT EXISTS trades (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        type VARCHAR(20) NOT NULL,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        hs_code VARCHAR(50) DEFAULT '',
        origin_country VARCHAR(100) NOT NULL,
        destination_country VARCHAR(100) NOT NULL,
        quantity NUMERIC NOT NULL,
        unit VARCHAR(50) DEFAULT 'MT',
        price_usd NUMERIC NOT NULL,
        incoterms VARCHAR(20) DEFAULT 'FOB',
        description TEXT DEFAULT '',
        specifications TEXT DEFAULT '',
        compliance_status VARCHAR(50) DEFAULT 'ELIGIBLE',
        compliance_reason TEXT DEFAULT '',
        required_docs TEXT DEFAULT '',
        status VARCHAR(50) DEFAULT 'approved',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 3. Inquiries Table
    await query(`
      CREATE TABLE IF NOT EXISTS inquiries (
        id SERIAL PRIMARY KEY,
        trade_id INTEGER REFERENCES trades(id) ON DELETE CASCADE,
        requester_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        requester_name VARCHAR(150) NOT NULL,
        requester_email VARCHAR(150) NOT NULL,
        requester_phone VARCHAR(50) DEFAULT '',
        requester_company VARCHAR(200) DEFAULT '',
        volume VARCHAR(100) NOT NULL,
        offered_price NUMERIC NOT NULL,
        message TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 4. Country Rules Table
    await query(`
      CREATE TABLE IF NOT EXISTS country_rules (
        id SERIAL PRIMARY KEY,
        product_name VARCHAR(200) NOT NULL,
        category VARCHAR(100) NOT NULL,
        hs_prefix VARCHAR(50) DEFAULT '',
        origin_country VARCHAR(100) DEFAULT 'ANY',
        destination_country VARCHAR(100) DEFAULT 'ANY',
        status VARCHAR(50) NOT NULL,
        reason TEXT NOT NULL,
        governing_rule VARCHAR(255) DEFAULT '',
        mandatory_docs TEXT DEFAULT '',
        tariff_rate VARCHAR(100) DEFAULT 'Standard MFN Duty'
      );
    `);

    // 5. Seed Admin User: Username: Admin.adi | Password: Aditya@1138
    const adminPasswordHash = await bcrypt.hash('Aditya@1138', 10);
    const adminCheck = await query(`SELECT * FROM users WHERE LOWER(username) = 'admin.adi'`);

    if (adminCheck.rows.length === 0) {
      await query(`
        INSERT INTO users (username, name, email, password, role, company_name, country, phone, iec_number)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      `, [
        'Admin.adi',
        'Aditya (Platform Owner)',
        'admin@nextrade.com',
        adminPasswordHash,
        'admin',
        'NexTrade EXIM Headquarters',
        'India',
        '+91 98765 43210',
        'IEC-ADMIN-001'
      ]);
      console.log('[PostgreSQL] Admin account created: Admin.adi / Aditya@1138');
    } else {
      await query(`UPDATE users SET password = $1, role = 'admin' WHERE LOWER(username) = 'admin.adi'`, [adminPasswordHash]);
      console.log('[PostgreSQL] Admin account synchronized: Admin.adi / Aditya@1138');
    }

    // 6. Seed Sample Global Traders if empty
    const sampleTradersCount = await query(`SELECT COUNT(*) FROM users WHERE role = 'trader'`);
    if (parseInt(sampleTradersCount.rows[0].count, 10) === 0) {
      const traderPassHash = await bcrypt.hash('Trader@123', 10);
      
      const t1 = await query(`
        INSERT INTO users (username, name, email, password, role, company_name, country, phone, iec_number)
        VALUES ('rajesh.export', 'Rajesh Sharma', 'rajesh@bharatagri.in', $1, 'trader', 'Bharat Agri Export Ltd', 'India', '+91 91234 56789', '0512894561')
        RETURNING id
      `, [traderPassHash]);

      const t2 = await query(`
        INSERT INTO users (username, name, email, password, role, company_name, country, phone, iec_number)
        VALUES ('john.import', 'Johnathan Miller', 'john@atlanticfoods.us', $1, 'trader', 'Atlantic Foods LLC', 'USA', '+1 212 555 0199', 'EIN-84-992102')
        RETURNING id
      `, [traderPassHash]);

      const t3 = await query(`
        INSERT INTO users (username, name, email, password, role, company_name, country, phone, iec_number)
        VALUES ('hans.germany', 'Hans Becker', 'hans@bavariaauto.de', $1, 'trader', 'Bavaria Green Tech GmbH', 'Germany', '+49 30 901820', 'DE-VAT-90214')
        RETURNING id
      `, [traderPassHash]);

      await query(`
        INSERT INTO trades (user_id, type, title, category, hs_code, origin_country, destination_country, quantity, unit, price_usd, incoterms, description, specifications, compliance_status, compliance_reason, required_docs)
        VALUES 
        ($1, 'export', 'Premium 1121 Steam Basmati Rice (Extra Long Grain)', 'Agriculture & Food', '1006.30', 'India', 'UAE', 500, 'MT', 1150, 'CIF', 'High quality long grain steam basmati rice packed in 25kg PP bags.', 'Moisture <12.5%, Purity 95%, Broken <1%', 'ELIGIBLE', 'Eligible for export under DGFT foreign trade policy.', 'Certificate of Origin, Phytosanitary, Bill of Lading, Invoice'),
        ($2, 'import', 'Looking to Import Certified Organic Turmeric Powder', 'Agriculture & Food', '0910.30', 'India', 'USA', 40, 'MT', 2400, 'FOB', 'Seeking USDA organic certified turmeric powder with curcumin content >5%.', 'Curcumin >5%, Heavy metals compliant with FDA', 'ELIGIBLE', 'Compliant with US FDA Prior Notice & USDA Organic.', 'FDA Prior Notice, Phytosanitary Certificate, COA'),
        ($3, 'export', 'Precision CNC Machined Automotive Gears & Shafts', 'Machinery & Engineering', '8708.40', 'Germany', 'USA', 15000, 'Pieces', 85, 'DDP', 'Case hardened transmission gears for heavy commercial trucks and EVs.', 'Hardness 58-62 HRC, Tolerance +/-0.005mm', 'ELIGIBLE', 'Standard manufacturing industrial equipment export.', 'EUR.1 Certificate, Mill Test Report, Bill of Lading')
      `, [t1.rows[0].id, t2.rows[0].id, t3.rows[0].id]);
    }

    // 7. Seed Country Rules if empty
    const rulesCount = await query(`SELECT COUNT(*) FROM country_rules`);
    if (parseInt(rulesCount.rows[0].count, 10) === 0) {
      await query(`
        INSERT INTO country_rules (product_name, category, hs_prefix, origin_country, destination_country, status, reason, governing_rule, mandatory_docs, tariff_rate)
        VALUES 
        ('Rough Sandalwood & Red Sanders Logs', 'Forestry & Timber', '4403', 'India', 'ANY', 'PROHIBITED', 'Absolute export ban on raw sandalwood and red sanders logs to protect endangered wild flora.', 'CITES Appendix II / Wildlife Protection Act', 'Banned - No permits issued for commercial export', 'Prohibited'),
        ('Post-Consumer Mixed Plastic Waste', 'Scrap & Recyclables', '3915', 'ANY', 'China', 'PROHIBITED', 'Total ban on the import of mixed unsorted municipal solid plastic waste.', 'China National Sword Policy / Ministry of Ecology', 'Import Prohibited by Law', 'Prohibited'),
        ('Non-Basmati Broken Rice', 'Agriculture & Food', '1006', 'India', 'ANY', 'RESTRICTED', 'Export permitted only through government-to-government quota (NCEL) to protect domestic food security.', 'DGFT Foreign Trade Policy', 'APEDA RCAC, Certificate of Origin, Phytosanitary', '20% Export Duty'),
        ('Lithium-ion Batteries (UN 3480)', 'Electronics & Energy', '8507', 'ANY', 'ANY', 'RESTRICTED', 'Class 9 Dangerous Goods. Mandatory UN 38.3 testing report and hazardous packaging required.', 'IATA DGR / IMDG Maritime Code', 'UN 38.3 Test Report, MSDS, Dangerous Goods Declaration', '2.5% - 5.0% Tariff'),
        ('Military / Dual-Use Surveillance Drones', 'Aerospace & Defense', '8806', 'USA', 'Russia', 'PROHIBITED', 'Strict export embargo under EAR and OFAC trade sanctions.', 'US BIS / Export Control Reform Act', 'Prohibited - Sanctioned corridor', 'Prohibited'),
        ('Pharmaceutical Formulations & Medicaments', 'Pharmaceuticals & Healthcare', '3004', 'India', 'Germany', 'RESTRICTED', 'Requires valid EU-GMP certification and BfArM / EMA market authorization.', 'European Medicines Agency (EMA) / CDSCO', 'EU-GMP Certificate, Batch Release (COA), WHO-COPP', '0% Preferential Duty'),
        ('Organic Spices & Herbs', 'Agriculture & Food', '0910', 'India', 'USA', 'ELIGIBLE', 'Standard export allowed. Must comply with US FDA Prior Notice and Spices Board sampling.', 'US FDA FSMA / Spices Board of India', 'Phytosanitary Certificate, FDA Prior Notice, COA, BL', '0% MFN Tariff'),
        ('Readymade Cotton Apparel', 'Textiles & Apparel', '6204', 'India', 'UAE', 'ELIGIBLE', '0% Duty under India-UAE Comprehensive Economic Partnership Agreement (CEPA).', 'India-UAE CEPA Free Trade Agreement', 'CEPA Preferential Certificate of Origin, Invoice, BL', '0% Preferential Tariff')
      `);
      console.log('[PostgreSQL] Country rules seeded successfully.');
    }

    isDbInitialized = true;
    console.log('[PostgreSQL] Database ready!');
  } catch (err) {
    console.error('[PostgreSQL] Initialization Warning:', err.message);
  }
}

module.exports = { query, pool, initDB };
