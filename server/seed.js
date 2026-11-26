const bcrypt = require('bcryptjs');
const dbStore = require('./services/dbStore');

async function seedData() {
  console.log('[Seed] Initializing EXIM seed data...');

  const passwordHash = await bcrypt.hash('Aditya@1138', 10);
  const traderHash = await bcrypt.hash('Trader@123', 10);

  // 1. Seed Users
  dbStore.data.users = [
    {
      _id: 'usr_admin_aditya',
      id: 'usr_admin_aditya',
      username: 'Admin.adi',
      name: 'Aditya (Platform Owner & Head Admin)',
      email: 'Admin.adi',
      password: passwordHash,
      role: 'admin',
      companyName: 'NexTrade EXIM Headquarters',
      country: 'India',
      phone: '+91 98765 43210',
      iecNumber: 'IEC-ADMIN-001',
      subscriptionTier: 'enterprise_brokerage',
      isVerified: true,
      createdAt: new Date().toISOString()
    },
    {
      _id: 'usr_admin_001',
      id: 'usr_admin_001',
      username: 'Admin.adi',
      name: 'EXIM Platform Admin',
      email: 'admin@nextrade.com',
      password: passwordHash,
      role: 'admin',
      companyName: 'NexTrade EXIM Global Headquarters',
      country: 'India',
      phone: '+91 98765 43210',
      iecNumber: '0321998822',
      subscriptionTier: 'enterprise_brokerage',
      isVerified: true,
      createdAt: new Date().toISOString()
    },
    {
      _id: 'usr_trader_001',
      id: 'usr_trader_001',
      name: 'Rajesh Sharma',
      email: 'trader@globaltrade.com',
      password: traderHash,
      role: 'trader',
      companyName: 'Bharat Agri Export Ltd.',
      country: 'India',
      phone: '+91 91234 56789',
      iecNumber: '0512894561',
      subscriptionTier: 'verified_exporter',
      isVerified: true,
      createdAt: new Date().toISOString()
    },
    {
      _id: 'usr_trader_002',
      id: 'usr_trader_002',
      name: 'Johnathan Miller',
      email: 'buyer@usaglobal.com',
      password: traderHash,
      role: 'trader',
      companyName: 'Atlantic Foods & Spices LLC',
      country: 'USA',
      phone: '+1 212 555 0199',
      iecNumber: 'EIN-84-992102',
      subscriptionTier: 'free',
      isVerified: true,
      createdAt: new Date().toISOString()
    },
    {
      _id: 'usr_trader_003',
      id: 'usr_trader_003',
      name: 'Hans Becker',
      email: 'eurotrade@berlin.de',
      password: traderHash,
      role: 'trader',
      companyName: 'Bavaria Green Tech GmbH',
      country: 'Germany',
      phone: '+49 30 901820',
      iecNumber: 'DE-VAT-90214',
      subscriptionTier: 'verified_exporter',
      isVerified: true,
      createdAt: new Date().toISOString()
    }
  ];

  // 2. Seed Compliance Rules
  dbStore.data.rules = [
    {
      _id: 'rule_001',
      productName: 'Non-Basmati White Rice',
      category: 'Agriculture & Food',
      hsCodePrefix: '1006',
      originCountry: 'India',
      destinationCountry: 'ANY',
      status: 'RESTRICTED',
      summaryReason: 'Export permitted only through National Cooperative Exports Limited (NCEL) or government-to-government quota.',
      detailedRule: 'Under Directorate General of Foreign Trade (DGFT) Notification, commercial open export of broken and non-basmati white rice is restricted to safeguard domestic food security. Only authorized G2G allocations or specified minimum export price (MEP) registrations are cleared.',
      governingAuthority: 'DGFT / APEDA (Ministry of Commerce, India)',
      mandatoryDocuments: [
        'Certificate of Origin',
        'APEDA Registration-cum-Allocation Certificate (RCAC)',
        'Phytosanitary Certificate',
        'Fumigation Certificate',
        'Commercial Invoice & Packing List'
      ],
      estimatedTariffRate: '0% Export Duty on eligible Basmati / 20% on Parboiled'
    },
    {
      _id: 'rule_002',
      productName: 'Rough Sandalwood & Red Sanders Logs',
      category: 'Forestry & Timber',
      hsCodePrefix: '4403',
      originCountry: 'India',
      destinationCountry: 'ANY',
      status: 'PROHIBITED',
      summaryReason: 'Absolute ban on the export of raw/unprocessed red sanders wood logs under CITES and Wildlife Protection Act.',
      detailedRule: 'Export of Red Sanders (Pterocarpus santalinus) in log or rough wood form is prohibited under CITES Appendix II and DGFT policy, except for confiscated stockpiles auctioned by designated state forest corporations under strict quotas.',
      governingAuthority: 'CITES / Ministry of Environment & Forests / DGFT',
      mandatoryDocuments: [
        'CITES Export Permit (Special State Auction only)',
        'Legal Procurement Certificate (LPC)'
      ],
      estimatedTariffRate: 'Prohibited / Non-exportable'
    },
    {
      _id: 'rule_003',
      productName: 'Organic Spices (Turmeric, Black Pepper, Cumin)',
      category: 'Agriculture & Food',
      hsCodePrefix: '0910',
      originCountry: 'India',
      destinationCountry: 'USA',
      status: 'ELIGIBLE',
      summaryReason: 'Standard export compliant with US FDA FSMA rules and Spices Board of India testing.',
      detailedRule: 'Eligible for export subject to compliance with US FDA prior notice, Spices Board of India mandatory sampling for aflatoxin, pesticide residues (MRLs), and salmonella testing.',
      governingAuthority: 'Spices Board of India / US FDA / US CBP',
      mandatoryDocuments: [
        'Spices Board Quality Certificate',
        'Phytosanitary Certificate (NPPO)',
        'US FDA Prior Notice Confirmation',
        'Certificate of Analysis (COA)',
        'Bill of Lading'
      ],
      estimatedTariffRate: '0% MFN Duty into USA'
    },
    {
      _id: 'rule_004',
      productName: 'Lithium-ion Batteries (UN 3480 / UN 3481)',
      category: 'Electronics & Energy',
      hsCodePrefix: '8507',
      originCountry: 'ANY',
      destinationCountry: 'ANY',
      status: 'RESTRICTED',
      summaryReason: 'Class 9 Dangerous Goods regulations apply for multimodal ocean and air freight.',
      detailedRule: 'Subject to IATA Dangerous Goods Regulations (DGR) for air cargo and IMDG Code for maritime freight. Shipper must provide UN 38.3 Test Summary Report and compliant UN-specification hazardous packaging.',
      governingAuthority: 'IATA / IMO / National Hazardous Cargo Authorities',
      mandatoryDocuments: [
        'UN 38.3 Lithium Battery Test Summary Report',
        'Material Safety Data Sheet (MSDS / SDS)',
        'Shipper Declaration for Dangerous Goods (DGD)',
        'UN Specification Packaging Certificate'
      ],
      estimatedTariffRate: '2.5% to 5.0% standard tariff'
    },
    {
      _id: 'rule_005',
      productName: 'Post-Consumer Mixed Plastic Waste',
      category: 'Scrap & Recyclables',
      hsCodePrefix: '3915',
      originCountry: 'ANY',
      destinationCountry: 'China',
      status: 'PROHIBITED',
      summaryReason: 'Total national ban on import of solid municipal waste and mixed scrap plastics into China.',
      detailedRule: 'Under the National Sword policy and Ministry of Ecology and Environment guidelines, importation of all unsorted or mixed solid waste and non-industrial recycled plastic scrap into the PRC is banned.',
      governingAuthority: 'General Administration of Customs China (GACC)',
      mandatoryDocuments: [],
      estimatedTariffRate: 'Import Banned by Law'
    },
    {
      _id: 'rule_006',
      productName: 'Military / Dual-Use Surveillance Drones & Sensors',
      category: 'Aerospace & Defense',
      hsCodePrefix: '8806',
      originCountry: 'USA',
      destinationCountry: 'Russia',
      status: 'PROHIBITED',
      summaryReason: 'Strict export embargo under EAR (Export Administration Regulations) and OFAC sanctions.',
      detailedRule: 'Export, re-export, or transfer of advanced avionics, UAVs, and dual-use sensor platforms to embargoed entities or destinations is strictly prohibited by BIS under the Export Control Reform Act.',
      governingAuthority: 'US Department of Commerce (BIS) / OFAC',
      mandatoryDocuments: [],
      estimatedTariffRate: 'Prohibited / Subject to Federal Prosecution'
    },
    {
      _id: 'rule_007',
      productName: 'Pharmaceutical Formulations & Active Ingredients',
      category: 'Pharmaceuticals & Healthcare',
      hsCodePrefix: '3004',
      originCountry: 'India',
      destinationCountry: 'Germany',
      status: 'RESTRICTED',
      summaryReason: 'Requires EU GMP certificate and BfArM / EMA marketing authorization.',
      detailedRule: 'Export is allowed if the manufacturing plant holds a valid EU-GMP certification issued by an EEA competent authority, and products have an active Qualified Person (QP) release for customs clearance.',
      governingAuthority: 'EMA (European Medicines Agency) / CDSCO India',
      mandatoryDocuments: [
        'EU-GMP Compliance Certificate',
        'Certificate of Pharmaceutical Product (COPP / WHO Format)',
        'Batch Certificate & Certificate of Analysis (COA)',
        'Non-Detention / Free Sale Certificate',
        'Airway Bill with Cold-Chain Temperature Logs'
      ],
      estimatedTariffRate: '0% preferential duty for active medicaments'
    },
    {
      _id: 'rule_008',
      productName: 'Readymade Cotton Garments & Apparels',
      category: 'Textiles & Apparel',
      hsCodePrefix: '6204',
      originCountry: 'India',
      destinationCountry: 'UAE',
      status: 'ELIGIBLE',
      summaryReason: 'Free trade eligible under India-UAE Comprehensive Economic Partnership Agreement (CEPA).',
      detailedRule: 'Eligible for 0% preferential customs tariff under India-UAE CEPA with valid Preferential Certificate of Origin issued by authorized agencies in India.',
      governingAuthority: 'Ministry of Economy UAE / DGFT India',
      mandatoryDocuments: [
        'India-UAE CEPA Preferential Certificate of Origin',
        'Commercial Invoice & Detailed Packing List',
        'Customs Bill of Lading',
        'Textile Composition & Washing Instruction Declaration'
      ],
      estimatedTariffRate: '0% Tariff under CEPA (Normal rate 5%)'
    }
  ];

  // 3. Seed Trade Listings (Buy requirements & Sell offers)
  dbStore.data.listings = [
    {
      _id: 'trade_exp_001',
      id: 'trade_exp_001',
      type: 'export',
      title: 'Premium Indian 1121 Steam Basmati Rice (Extra Long Grain)',
      category: 'Agriculture & Food',
      hsCode: '10063020',
      originCountry: 'India',
      destinationCountry: 'UAE',
      quantity: 500,
      unit: 'MT',
      targetPriceUSD: 1150,
      incoterms: 'CIF',
      description: 'Export of freshly milled 1121 Steam Basmati Rice. Average grain length 8.35mm, moisture below 12.5%, purity 95%. Packed in 25kg PP bags or customized branding for Middle East markets.',
      specifications: 'Moisture: <12.5% | Purity: 95% | Broken: <1% | Color: Natural Creamy White',
      certifications: ['FSSAI', 'APEDA Registered', 'ISO 22000', 'Halal Certified'],
      complianceCheck: {
        status: 'ELIGIBLE',
        isEligible: true,
        reasons: [
          'Complies with India DGFT Basmati minimum export registration norms.',
          'Meets UAE ESMA standards for grain imports.'
        ],
        requiredDocs: [
          'APEDA Certificate of Origin',
          'Phytosanitary Certificate',
          'Fumigation Certificate',
          'Certificate of Analysis (Purity & Length)',
          'Bill of Lading'
        ],
        tariffRate: '0% preferential under CEPA',
        governingRule: 'India-UAE CEPA / APEDA Regulations'
      },
      contactDetails: {
        companyName: 'Bharat Agri Export Ltd.',
        contactPerson: 'Rajesh Sharma',
        email: 'trader@globaltrade.com',
        phone: '+91 91234 56789',
        country: 'India',
        taxOrIec: 'IEC-0512894561'
      },
      approvalStatus: 'approved',
      rejectionReason: '',
      adminNotes: 'Verified agricultural exporter with 8 years track record. High reliability score.',
      owner: 'usr_trader_001',
      inquiryCount: 4,
      createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString()
    },
    {
      _id: 'trade_imp_001',
      id: 'trade_imp_001',
      type: 'import',
      title: 'Looking to Import Certified Organic Turmeric Powder (Curcumin >5%)',
      category: 'Agriculture & Food',
      hsCode: '09103030',
      originCountry: 'India',
      destinationCountry: 'USA',
      quantity: 40,
      unit: 'MT',
      targetPriceUSD: 2400,
      incoterms: 'FOB',
      description: 'Major US spice distributor seeking regular container loads of Organic Salem / Nizamabad Turmeric Powder. Must pass US FDA pesticide screening and steam sterilization.',
      specifications: 'Curcumin Content: >5.0% | Heavy Metals: Compliant with CA Prop 65 | Moisture: <10%',
      certifications: ['USDA Organic', 'US FDA Registered Facility', 'BRC / FSSC 22000'],
      complianceCheck: {
        status: 'ELIGIBLE',
        isEligible: true,
        reasons: [
          'Export permitted with NPPO Phytosanitary and US FDA Prior Notice.',
          'Zero tariff under US Harmonized Tariff Schedule for unground spices.'
        ],
        requiredDocs: [
          'US FDA Prior Notice',
          'USDA Organic Transaction Certificate',
          'NPPO Phytosanitary Inspection',
          'Heavy Metal & Microbiological Lab Report'
        ],
        tariffRate: '0% Tariff',
        governingRule: 'US FDA FSMA / Spices Board India'
      },
      contactDetails: {
        companyName: 'Atlantic Foods & Spices LLC',
        contactPerson: 'Johnathan Miller',
        email: 'buyer@usaglobal.com',
        phone: '+1 212 555 0199',
        country: 'USA',
        taxOrIec: 'EIN-84-992102'
      },
      approvalStatus: 'approved',
      rejectionReason: '',
      adminNotes: 'Verified US buyer with confirmed letter of credit (LC at sight) facility.',
      owner: 'usr_trader_002',
      inquiryCount: 7,
      createdAt: new Date(Date.now() - 3600000 * 24 * 4).toISOString()
    },
    {
      _id: 'trade_exp_002',
      id: 'trade_exp_002',
      type: 'export',
      title: 'Precision CNC Machined Automotive Gears & Transmission Shafts',
      category: 'Machinery & Engineering',
      hsCode: '87084000',
      originCountry: 'Germany',
      destinationCountry: 'USA',
      quantity: 15000,
      unit: 'Pieces',
      targetPriceUSD: 85,
      incoterms: 'DDP',
      description: 'German engineered high-tensile transmission gears for heavy commercial vehicles and EV drive trains. Case-hardened alloy steel with micro-finish.',
      specifications: 'Material: 20MnCr5 Alloy Steel | Hardness: 58-62 HRC | Tolerance: +/-0.005mm',
      certifications: ['IATF 16949', 'ISO 9001:2015', 'RoHS Compliant'],
      complianceCheck: {
        status: 'ELIGIBLE',
        isEligible: true,
        reasons: [
          'Standard industrial manufacturing trade between EU and US.',
          'Compliant with US automotive safety standards.'
        ],
        requiredDocs: [
          'EUR.1 Movement Certificate',
          'Dimensional Inspection Report (CMM)',
          'Mill Test Certificate (EN 10204 3.1)',
          'Ocean Bill of Lading'
        ],
        tariffRate: '2.5% standard ad-valorem duty',
        governingRule: 'US CBP Harmonized Tariff Schedule Chapter 87'
      },
      contactDetails: {
        companyName: 'Bavaria Green Tech GmbH',
        contactPerson: 'Hans Becker',
        email: 'eurotrade@berlin.de',
        phone: '+49 30 901820',
        country: 'Germany',
        taxOrIec: 'DE-VAT-90214'
      },
      approvalStatus: 'approved',
      rejectionReason: '',
      adminNotes: 'Verified German Tier-2 automotive supplier.',
      owner: 'usr_trader_003',
      inquiryCount: 2,
      createdAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString()
    },
    {
      _id: 'trade_imp_002',
      id: 'trade_imp_002',
      type: 'import',
      title: 'Solar PV Modules (Monocrystalline PERC 550W+ Bifacial)',
      category: 'Electronics & Energy',
      hsCode: '85414300',
      originCountry: 'Vietnam',
      destinationCountry: 'India',
      quantity: 25,
      unit: 'Containers',
      targetPriceUSD: 38000,
      incoterms: 'CIF',
      description: 'Requirement for utility-scale solar project in Gujarat, India. Seeking Tier-1 ALMM approved bifacial panels with 25-year performance warranty.',
      specifications: 'Wattage: >550Wp | Efficiency: >21.3% | Bifaciality: >70% | Frame: Anodized Aluminium',
      certifications: ['BIS CRS Registration (Compulsory)', 'IEC 61215 / 61730', 'ALMM Enlisted'],
      complianceCheck: {
        status: 'RESTRICTED',
        isEligible: true,
        reasons: [
          'India requires mandatory BIS CRS certification and ALMM (Approved List of Models and Manufacturers) compliance.',
          'Basic Customs Duty (BCD) of 40% on solar modules unless imported under specific government exemption schemes.'
        ],
        requiredDocs: [
          'BIS Registration Certificate',
          'ALMM Enlistment Proof',
          'Bill of Entry with Customs Duty Payment',
          'Certificate of Origin (AIFTA if claiming ASEAN concession)'
        ],
        tariffRate: '40% Basic Customs Duty + 12% IGST',
        governingRule: 'Ministry of New and Renewable Energy (MNRE) / Indian Customs'
      },
      contactDetails: {
        companyName: 'Surya Green Power Infrastructure',
        contactPerson: 'Arun Patel',
        email: 'procurement@suryagreen.in',
        phone: '+91 99887 76655',
        country: 'India',
        taxOrIec: '0819003311'
      },
      approvalStatus: 'approved',
      rejectionReason: '',
      adminNotes: 'Large institutional buyer. High commission potential on multi-container shipments.',
      owner: 'usr_trader_001',
      inquiryCount: 5,
      createdAt: new Date(Date.now() - 3600000 * 18).toISOString()
    }
  ];

  // 4. Seed Connection Requests (Admin Commission Brokerage pipeline)
  dbStore.data.connections = [
    {
      _id: 'conn_001',
      id: 'conn_001',
      listingId: 'trade_exp_001',
      listingTitle: 'Premium Indian 1121 Steam Basmati Rice (Extra Long Grain)',
      listingType: 'export',
      requesterUser: 'usr_trader_002',
      requesterName: 'Johnathan Miller',
      requesterEmail: 'buyer@usaglobal.com',
      requesterPhone: '+1 212 555 0199',
      requesterCompany: 'Atlantic Foods & Spices LLC',
      requesterCountry: 'USA',
      proposedVolume: '200 MT',
      offeredPriceUSD: 1120,
      message: 'We are interested in contracting 200 MT for our Dubai subsidiary distribution hub. We have an active LC with Standard Chartered bank and require pre-shipment SGS inspection.',
      status: 'under_admin_review',
      adminCommissionPercent: 2.5,
      estimatedDealValueUSD: 224000,
      adminCommissionUSD: 5600,
      adminNotes: 'Contacted buyer on phone. Buyer agreed to standard 2.5% platform commission on LC confirmation. Preparing mutual introduction NDA.',
      createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
    },
    {
      _id: 'conn_002',
      id: 'conn_002',
      listingId: 'trade_imp_001',
      listingTitle: 'Looking to Import Certified Organic Turmeric Powder (Curcumin >5%)',
      listingType: 'import',
      requesterUser: 'usr_trader_001',
      requesterName: 'Rajesh Sharma',
      requesterEmail: 'trader@globaltrade.com',
      requesterPhone: '+91 91234 56789',
      requesterCompany: 'Bharat Agri Export Ltd.',
      requesterCountry: 'India',
      proposedVolume: '40 MT',
      offeredPriceUSD: 2350,
      message: 'We hold ready stock of USDA Organic certified turmeric powder with 5.4% curcumin content from our Erode facility. COA and lab reports ready for verification.',
      status: 'introduction_sent',
      adminCommissionPercent: 2.0,
      estimatedDealValueUSD: 94000,
      adminCommissionUSD: 1880,
      adminNotes: 'Formal introduction agreement signed. Exchanged verified trade specs with buyer under NexTrade mediation.',
      introducedAt: new Date(Date.now() - 3600000 * 6).toISOString(),
      createdAt: new Date(Date.now() - 3600000 * 20).toISOString()
    }
  ];

  // 5. Seed Comprehensive EXIM Step-by-Step Guides & Knowledge Base
  dbStore.data.guides = [
    {
      _id: 'guide_export_steps',
      id: 'guide_export_steps',
      slug: 'step-by-step-export-procedure',
      title: 'Complete 10-Step Roadmap to Exporting Goods Globally',
      type: 'export_process',
      summary: 'A definitive, actionable guide from registering your export entity to realizing foreign currency payments in your bank account.',
      steps: [
        {
          stepNumber: 1,
          title: 'Entity Setup & Regulatory Registration (IEC / Tax ID)',
          description: 'Establish a formal business entity (Proprietorship, LLP, or Pvt Ltd). Obtain your 10-digit Import Export Code (IEC) from DGFT or national customs portal. Register with GST/VAT authorities and open an authorized dealer (AD) current bank account enabled for foreign exchange.',
          documentsRequired: ['Company PAN/Tax Card', 'Bank Certificate (AD Code)', 'Business Incorporation Certificate', 'IEC Allotment Letter'],
          keyRegulationNotice: 'Exporting commercial goods without an active IEC/Tax ID is strictly prohibited under foreign trade laws.',
          estimatedDays: '3 - 5 Days'
        },
        {
          stepNumber: 2,
          title: 'RCMC & Export Promotion Council Registration',
          description: 'Register with the relevant Export Promotion Council (EPC) or Commodity Board (e.g. APEDA, FIEO, EEPC, Spices Board) to obtain your Registration-cum-Membership Certificate (RCMC).',
          documentsRequired: ['RCMC Application', 'IEC Copy', 'Audited Financials / Undertaking'],
          keyRegulationNotice: 'Mandatory to claim duty drawback, RoDTEP, or FTA preferential tariff benefits.',
          estimatedDays: '4 - 7 Days'
        },
        {
          stepNumber: 3,
          title: 'Product Compliance, HS Code Classification & Standards',
          description: 'Identify the exact 6-8 digit Harmonized System (HS) code. Determine if the destination country requires mandatory conformity assessments, phytosanitary checks, CE marking, FDA registration, or REACH compliance.',
          documentsRequired: ['Product Technical Spec Sheet', 'Lab Test Reports', 'Certificate of Analysis (COA)'],
          keyRegulationNotice: 'Incorrect HS code classification can lead to customs detention, penalties, and seizure at the destination port.',
          estimatedDays: '2 - 7 Days'
        },
        {
          stepNumber: 4,
          title: 'Quotation, Incoterms Selection & Proforma Invoice',
          description: 'Prepare an export quotation incorporating appropriate Incoterms 2020 (FOB, CIF, CFR). Detail product specifications, packaging, price per unit in foreign currency (USD/EUR), payment terms, delivery port, and validity date.',
          documentsRequired: ['Proforma Invoice', 'Formal Commercial Offer', 'Sample Evaluation Signoff'],
          keyRegulationNotice: 'Always specify the exact Incoterm port (e.g. CIF Hamburg Port Incoterms 2020).',
          estimatedDays: '1 - 3 Days'
        },
        {
          stepNumber: 5,
          title: 'Export Contract & Secure Payment Mechanism (LC / Escrow)',
          description: 'Finalize a legally binding international sales contract. Secure payment via Irrevocable Letter of Credit (LC at Sight) confirmed by a first-class international bank, or Advance TT deposit + Balance against Bill of Lading copy.',
          documentsRequired: ['Signed Sales Contract', 'Confirmed Irrevocable LC Copy', 'Export Credit Guarantee (ECGC Policy)'],
          keyRegulationNotice: 'Never ship high-value custom manufactured goods without a confirmed LC or credit insurance.',
          estimatedDays: '3 - 7 Days'
        },
        {
          stepNumber: 6,
          title: 'Procurement, Manufacturing & Export Quality Inspection',
          description: 'Manufacture or procure the goods according to agreed international quality tolerances. Arrange pre-shipment inspection (e.g. SGS, Bureau Veritas, Intertek) if mandated by buyer or letter of credit terms.',
          documentsRequired: ['Pre-Shipment Inspection Certificate', 'Packing List', 'Fumigation Certificate (for wood/pallets)'],
          keyRegulationNotice: 'Wood packaging materials must bear ISPM-15 heat-treated / fumigation stamps.',
          estimatedDays: '7 - 21 Days'
        },
        {
          stepNumber: 7,
          title: 'Customs Clearance & Shipping Bill Generation',
          description: 'Appoint a licensed Customs House Agent (CHA) or customs broker. Submit documents into the customs EDI platform (e.g., ICEGATE) to generate the Shipping Bill. Complete cargo assessment and obtain "Let Export Order" (LEO).',
          documentsRequired: ['Commercial Invoice', 'Packing List', 'Shipping Bill', 'SDF / GR Form', 'Certificate of Origin'],
          keyRegulationNotice: 'Goods cannot be loaded onto the ocean vessel or aircraft before customs grants the Let Export Order (LEO).',
          estimatedDays: '2 - 3 Days'
        },
        {
          stepNumber: 8,
          title: 'Freight Booking & Bill of Lading (BL / AWB) Issuance',
          description: 'Book freight space with a shipping line or freight forwarder. Once containers are laden onboard, the carrier issues the negotiable Master Bill of Lading (MBL) or Airway Bill (AWB).',
          documentsRequired: ['Bill of Lading / Sea Waybill', 'Airway Bill', 'Container Gate-in Pass'],
          keyRegulationNotice: 'The original Bill of Lading is a title document; keep original copies secure until bank submission.',
          estimatedDays: '1 - 2 Days'
        },
        {
          stepNumber: 9,
          title: 'Bank Document Negotiation & LC Settlement',
          description: 'Present the complete set of shipping documents to your negotiating bank within the stipulated LC validity window (usually 21 days from shipment date). The bank verifies strict compliance with UCP 600 rules.',
          documentsRequired: ['Full set 3/3 Original BL', 'Signed Commercial Invoices', 'Packing Lists', 'Certificate of Origin', 'Insurance Certificate'],
          keyRegulationNotice: 'Even a minor typographical discrepancy between LC and invoice can cause bank rejection and payment delays.',
          estimatedDays: '3 - 7 Days'
        },
        {
          stepNumber: 10,
          title: 'Foreign Exchange Realization & e-BRC Closure',
          description: 'The overseas buyer bank transfers funds. Your bank issues the Electronic Bank Realization Certificate (e-BRC) / Foreign Inward Remittance Certificate (FIRC) confirming receipt of export proceeds within FEMA statutory timelines (typically 9 months).',
          documentsRequired: ['e-BRC Certificate', 'FIRC Advice', 'Customs Realization Summary'],
          keyRegulationNotice: 'Failure to realize export proceeds within statutory timeframe flags the exporter with central banking authorities.',
          estimatedDays: '7 - 14 Days'
        }
      ],
      importantTips: [
        'Always verify foreign buyers creditworthiness before shipping.',
        'Use marine cargo transit insurance with Institute Cargo Clauses (A) for full coverage.',
        'Keep digital copies of all trade paperwork for a minimum of 5 years for customs audits.'
      ]
    },
    {
      _id: 'guide_import_steps',
      id: 'guide_import_steps',
      slug: 'step-by-step-import-procedure',
      title: 'Complete 8-Step Roadmap to Importing Goods from Overseas',
      type: 'import_process',
      summary: 'A structured blueprint for sourcing international commodities, calculating customs duties, managing port clearance, and receiving cargo smoothly.',
      steps: [
        {
          stepNumber: 1,
          title: 'Import License & Prohibited Goods Verification',
          description: 'Check whether the product is Free, Restricted, or Prohibited under your country’s national import policy. Determine if specialized import permits (FSSAI for food, CDSCO for pharma, BIS for electronics, WPC for wireless) are mandatory.',
          documentsRequired: ['Import-Export Code (IEC)', 'Special Import License / Quota (if restricted)', 'Product Registration'],
          keyRegulationNotice: 'Importing prohibited or non-compliant goods leads to cargo abandonment, confiscation, and severe port penalties.',
          estimatedDays: '2 - 5 Days'
        },
        {
          stepNumber: 2,
          title: 'Supplier Due Diligence & Purchase Order (PO)',
          description: 'Audit overseas manufacturer credentials, business registration, and factory certifications. Issue a clear Purchase Order and enter into an Incoterms-backed sales contract.',
          documentsRequired: ['Purchase Order (PO)', 'Proforma Invoice', 'Supplier Factory Audit Report'],
          keyRegulationNotice: 'Specify agreed quality standards, rejection clauses, and port of arrival clearly.',
          estimatedDays: '3 - 7 Days'
        },
        {
          stepNumber: 3,
          title: 'Duty Assessment & HS Code Tariff Calculation',
          description: 'Calculate the total landed cost including Basic Customs Duty (BCD), Social Welfare Surcharge (SWS), Countervailing Duty (CVD), Anti-Dumping Duty (ADD), and Integrated GST (IGST). Check if preferential tariff applies under Free Trade Agreements.',
          documentsRequired: ['HS Tariff Code Sheet', 'Preferential Certificate of Origin (Form A / FTA Format)'],
          keyRegulationNotice: 'Preferential FTA duty rates require origin country direct shipment without alteration in third countries.',
          estimatedDays: '1 - 2 Days'
        },
        {
          stepNumber: 4,
          title: 'Financing & Letter of Credit Issuance',
          description: 'Instruct your bank to issue an Irrevocable Documentary Letter of Credit in favor of the seller, or establish a Trade Credit / Supplier Credit facility compliant with trade regulations.',
          documentsRequired: ['LC Application', 'Proforma Invoice Copy', 'Import Sanction Limit'],
          keyRegulationNotice: 'Ensure all required import clearance documents are listed precisely in the LC document clause.',
          estimatedDays: '2 - 4 Days'
        },
        {
          stepNumber: 5,
          title: 'Filing Bill of Entry (Prior / Advance Filing)',
          description: 'File the Bill of Entry (BOE) electronically on the customs portal as soon as the vessel manifest (IGM) is filed or before arrival. Prior filing saves demurrage and detention charges.',
          documentsRequired: ['Bill of Lading Copy', 'Commercial Invoice', 'Packing List', 'Country of Origin Certificate'],
          keyRegulationNotice: 'Filing BOE after the statutory deadline incurs daily customs late-filing fines.',
          estimatedDays: '1 - 2 Days'
        },
        {
          stepNumber: 6,
          title: 'Customs Duty Payment & Cargo Assessment',
          description: 'Customs assesses the declared valuation. Pay assessed duties electronically via authorized trade payment portal. Customs issues an electronic duty receipt.',
          documentsRequired: ['Electronic Duty Challan', 'Customs Assessment Order', 'Valuation Declaration Form'],
          keyRegulationNotice: 'Under-invoicing to evade duty is a severe criminal offense resulting in seizure and 100%+ penalties.',
          estimatedDays: '1 - 2 Days'
        },
        {
          stepNumber: 7,
          title: 'Physical Cargo Examination & Out of Charge (OOC)',
          description: 'Port customs and quarantine officers inspect container seals, packaging, and take random lab samples if applicable. Upon satisfactory inspection, customs stamps "Out of Charge" (OOC).',
          documentsRequired: ['Delivery Order (DO) from Shipping Line', 'Customs Out of Charge Order', 'Gate Pass'],
          keyRegulationNotice: 'Ensure the shipping line DO is collected promptly to prevent high port container demurrage fees.',
          estimatedDays: '2 - 3 Days'
        },
        {
          stepNumber: 8,
          title: 'Port Clearance, Inland Haulage & Foreign Remittance',
          description: 'Transport containers from the Container Freight Station (CFS) / dry port to your warehouse. Provide the final Bill of Entry (Exchange Control copy) to your bank for outward foreign exchange remittance closure (e.g. IDPMS).',
          documentsRequired: ['Exchange Control BOE Copy', 'Bank Outward Remittance Swift Copy', 'Inland Lorry Receipt (LR)'],
          keyRegulationNotice: 'Reconciliation on government import monitoring systems (like IDPMS) is mandatory within 6 months of remittance.',
          estimatedDays: '2 - 5 Days'
        }
      ],
      importantTips: [
        'Always secure a minimum of 14-21 free detention days from the shipping carrier.',
        'Test pre-shipment samples at an accredited third-party laboratory before approving full container dispatch.',
        'Verify whether BIS (Bureau of Indian Standards) compulsory registration applies to your electronic or industrial goods.'
      ]
    },
    {
      _id: 'guide_incoterms',
      id: 'guide_incoterms',
      slug: 'incoterms-2020-guide',
      title: 'Incoterms® 2020: The Essential Buyer & Seller Matrix',
      type: 'incoterms',
      summary: 'Master the 11 globally recognized trade terms created by the International Chamber of Commerce (ICC) defining costs, risks, and transport obligations.',
      steps: [
        {
          stepNumber: 1,
          title: 'EXW (Ex Works)',
          description: 'Seller makes goods available at their premises/factory. Buyer bears all transport costs, export customs clearance, and risk from the factory door onwards.',
          documentsRequired: ['Commercial Invoice', 'Packing List'],
          keyRegulationNotice: 'Buyer is responsible for export clearance. Not recommended for international cross-border trades where seller must retain proof of export.',
          estimatedDays: 'Immediate'
        },
        {
          stepNumber: 2,
          title: 'FOB (Free On Board) - Most Popular Maritime Term',
          description: 'Seller clears goods for export and delivers them loaded on board the vessel nominated by the buyer at the named port of shipment. Risk transfers once goods are safely on board.',
          documentsRequired: ['Export Shipping Bill', 'Clean Mate Receipt / On-Board BL', 'Export Customs Clearance'],
          keyRegulationNotice: 'Applies exclusively to sea and inland waterway transport. Buyer arranges and pays international ocean freight.',
          estimatedDays: 'Port Loading'
        },
        {
          stepNumber: 3,
          title: 'CIF (Cost, Insurance & Freight)',
          description: 'Seller pays for international ocean freight and marine insurance to the destination port. Risk transfers to buyer as soon as goods are loaded onto the vessel at origin.',
          documentsRequired: ['Ocean Bill of Lading', 'Marine Insurance Certificate (Min Institute Cargo Clauses C)', 'Invoice & Packing List'],
          keyRegulationNotice: 'Seller must deliver insurance certificate to buyer. Buyer pays import duties and local destination terminal handling charges (THC).',
          estimatedDays: 'Ocean Transit'
        },
        {
          stepNumber: 4,
          title: 'DDP (Delivered Duty Paid) - Ultimate Buyer Convenience',
          description: 'Seller delivers goods cleared for import, paying all export and import duties, taxes, and inland delivery to the buyer’s warehouse. Seller carries maximum risk.',
          documentsRequired: ['Full Shipping Suite', 'Import Bill of Entry', 'Duty Payment Receipts', 'Destination Delivery Order'],
          keyRegulationNotice: 'Seller must be legally capable of paying import VAT and customs duty in the buyer destination country.',
          estimatedDays: 'Door-to-Door'
        }
      ],
      importantTips: [
        'Always reference "Incoterms 2020" explicitly in your contracts to avoid ambiguity with older 2010 rules.',
        'Use FCA or CIP instead of FOB/CIF for modern multimodal containerized shipments.'
      ]
    }
  ];

  dbStore.saveToFile();
  console.log('[Seed] Database seeded successfully with:');
  console.log(`- ${dbStore.data.users.length} Users (Admin: admin@nextrade.com / Admin@123456)`);
  console.log(`- ${dbStore.data.rules.length} Country Compliance & Prohibited Trade Rules`);
  console.log(`- ${dbStore.data.listings.length} Active Import/Export Listings (with protected contact masking)`);
  console.log(`- ${dbStore.data.connections.length} Brokerage / Commission Leads`);
  console.log(`- ${dbStore.data.guides.length} Step-by-Step EXIM Guides`);
}

module.exports = seedData;

if (require.main === module) {
  seedData();
}
