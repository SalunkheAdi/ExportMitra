// Baseline verified Import & Export trade listings across active India corridors
export const SAMPLE_TRADES = [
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
    description:
      'Export of freshly milled 1121 Steam Basmati Rice. Average grain length 8.35mm, moisture below 12.5%, purity 95%. Packed in 25kg PP bags for UAE & GCC markets.',
    specifications: 'Moisture: <12.5% | Purity: 95% | Broken: <1% | Color: Creamy White',
    complianceCheck: {
      status: 'ELIGIBLE',
      isEligible: true,
      reasons: [
        'Complies with India DGFT Basmati minimum export registration norms.',
        '0% preferential duty under India-UAE CEPA with Certificate of Origin.'
      ],
      requiredDocs: [
        'APEDA Certificate of Origin',
        'Phytosanitary Certificate',
        'Fumigation Certificate',
        'Certificate of Analysis',
        'Bill of Lading'
      ],
      tariffRate: '0% preferential under CEPA',
      governingRule: 'India-UAE CEPA / APEDA Regulations'
    },
    contactDetails: {
      companyName: 'Bharat Agri Export Ltd.',
      contactPerson: 'Rajesh Sharma',
      country: 'India'
    },
    approvalStatus: 'approved',
    isContactMasked: true,
    createdAt: '2026-11-04T09:24:38.226Z'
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
    description:
      'Major US spice distributor seeking regular container loads of Organic Salem / Nizamabad Turmeric Powder. Must pass US FDA pesticide screening and steam sterilization.',
    specifications: 'Curcumin Content: >5.0% | Heavy Metals: Compliant | Moisture: <10%',
    complianceCheck: {
      status: 'ELIGIBLE',
      isEligible: true,
      reasons: [
        'Import permitted with NPPO Phytosanitary Certificate and US FDA Prior Notice.',
        '0% - 1.9% MFN duty under US Harmonized Tariff Schedule.'
      ],
      requiredDocs: [
        'US FDA Prior Notice Confirmation (PNC)',
        'USDA Organic Transaction Certificate',
        'NPPO Phytosanitary Inspection',
        'COA Lab Report'
      ],
      tariffRate: '0% Tariff',
      governingRule: 'US FDA FSMA / Spices Board India'
    },
    contactDetails: {
      companyName: 'Atlantic Foods & Spices LLC',
      contactPerson: 'Johnathan Miller',
      country: 'USA'
    },
    approvalStatus: 'approved',
    isContactMasked: true,
    createdAt: '2026-11-02T09:24:38.226Z'
  },
  {
    _id: 'trade_exp_003',
    id: 'trade_exp_003',
    type: 'export',
    title: 'US FDA Inspected Generic Pharmaceutical Formulations & APIs',
    category: 'Pharmaceuticals & Healthcare',
    hsCode: '30049099',
    originCountry: 'India',
    destinationCountry: 'UK',
    quantity: 20,
    unit: 'Containers (TEU)',
    targetPriceUSD: 45000,
    incoterms: 'CIF',
    description:
      'WHO-GMP & UK MHRA compliant finished oral solid dosage formulations ready for commercial export from Hyderabad & Ahmedabad facilities.',
    specifications: 'WHO-GMP Certified | Cold-Chain Temperature Logged | Shelf Life: 36 Months',
    complianceCheck: {
      status: 'ELIGIBLE',
      isEligible: true,
      reasons: [
        'Cleared under UK MHRA marketing authorization and Pharmexcil export norms.',
        'Standard zero-duty pharmaceutical schedule applicable.'
      ],
      requiredDocs: [
        'Certificate of Pharmaceutical Product (COPP)',
        'UK MHRA Import License',
        'Batch Release Certificate',
        'Commercial Invoice & Packing List'
      ],
      tariffRate: '0% MFN Pharmaceutical Tariff',
      governingRule: 'UK MHRA & CDSCO India'
    },
    contactDetails: {
      companyName: 'MedCore LifeSciences Pvt Ltd',
      contactPerson: 'Dr. Kavita Rao',
      country: 'India'
    },
    approvalStatus: 'approved',
    isContactMasked: true,
    createdAt: '2026-11-10T11:00:00.000Z'
  },
  {
    _id: 'trade_imp_003',
    id: 'trade_imp_003',
    type: 'import',
    title: 'Importing High-Efficiency Bifacial Solar Modules (550W+ Tier-1)',
    category: 'Electronics & Energy',
    hsCode: '85414300',
    originCountry: 'China',
    destinationCountry: 'India',
    quantity: 25,
    unit: 'Containers (TEU)',
    targetPriceUSD: 38000,
    incoterms: 'CIF',
    description:
      'Requirement for utility-scale solar project in Gujarat, India. Seeking Tier-1 BIS-certified bifacial panels with 25-year performance warranty.',
    specifications: 'Wattage: >550Wp | Efficiency: >21.3% | Frame: Anodized Aluminium',
    complianceCheck: {
      status: 'RESTRICTED',
      isEligible: true,
      reasons: [
        'India requires mandatory BIS CRS certification and ALMM compliance.',
        'Basic Customs Duty applicable under Indian Customs Solar Policy.'
      ],
      requiredDocs: [
        'BIS Registration Certificate',
        'ALMM Enlistment Proof',
        'Bill of Entry',
        'Certificate of Origin'
      ],
      tariffRate: '40% BCD + 12% IGST',
      governingRule: 'MNRE / Indian Customs'
    },
    contactDetails: {
      companyName: 'Surya Green Power Infrastructure',
      contactPerson: 'Arun Patel',
      country: 'India'
    },
    approvalStatus: 'approved',
    isContactMasked: true,
    createdAt: '2026-11-05T15:24:38.226Z'
  }
];
