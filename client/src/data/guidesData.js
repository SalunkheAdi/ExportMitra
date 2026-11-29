export const DEFAULT_GUIDES = [
  {
    "_id": "guide_export_steps",
    "id": "guide_export_steps",
    "slug": "step-by-step-export-procedure",
    "title": "Complete 10-Step Roadmap to Exporting Goods Globally",
    "type": "export_process",
    "summary": "A definitive, actionable guide from registering your export entity to realizing foreign currency payments in your bank account.",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Entity Setup & Regulatory Registration (IEC / Tax ID)",
        "description": "Establish a formal business entity (Proprietorship, LLP, or Pvt Ltd). Obtain your 10-digit Import Export Code (IEC) from DGFT or national customs portal. Register with GST/VAT authorities and open an authorized dealer (AD) current bank account enabled for foreign exchange.",
        "documentsRequired": [
          "Company PAN/Tax Card",
          "Bank Certificate (AD Code)",
          "Business Incorporation Certificate",
          "IEC Allotment Letter"
        ],
        "keyRegulationNotice": "Exporting commercial goods without an active IEC/Tax ID is strictly prohibited under foreign trade laws.",
        "estimatedDays": "3 - 5 Days"
      },
      {
        "stepNumber": 2,
        "title": "RCMC & Export Promotion Council Registration",
        "description": "Register with the relevant Export Promotion Council (EPC) or Commodity Board (e.g. APEDA, FIEO, EEPC, Spices Board) to obtain your Registration-cum-Membership Certificate (RCMC).",
        "documentsRequired": [
          "RCMC Application",
          "IEC Copy",
          "Audited Financials / Undertaking"
        ],
        "keyRegulationNotice": "Mandatory to claim duty drawback, RoDTEP, or FTA preferential tariff benefits.",
        "estimatedDays": "4 - 7 Days"
      },
      {
        "stepNumber": 3,
        "title": "Product Compliance, HS Code Classification & Standards",
        "description": "Identify the exact 6-8 digit Harmonized System (HS) code. Determine if the destination country requires mandatory conformity assessments, phytosanitary checks, CE marking, FDA registration, or REACH compliance.",
        "documentsRequired": [
          "Product Technical Spec Sheet",
          "Lab Test Reports",
          "Certificate of Analysis (COA)"
        ],
        "keyRegulationNotice": "Incorrect HS code classification can lead to customs detention, penalties, and seizure at the destination port.",
        "estimatedDays": "2 - 7 Days"
      },
      {
        "stepNumber": 4,
        "title": "Quotation, Incoterms Selection & Proforma Invoice",
        "description": "Prepare an export quotation incorporating appropriate Incoterms 2020 (FOB, CIF, CFR). Detail product specifications, packaging, price per unit in foreign currency (USD/EUR), payment terms, delivery port, and validity date.",
        "documentsRequired": [
          "Proforma Invoice",
          "Formal Commercial Offer",
          "Sample Evaluation Signoff"
        ],
        "keyRegulationNotice": "Always specify the exact Incoterm port (e.g. CIF Hamburg Port Incoterms 2020).",
        "estimatedDays": "1 - 3 Days"
      },
      {
        "stepNumber": 5,
        "title": "Export Contract & Secure Payment Mechanism (LC / Escrow)",
        "description": "Finalize a legally binding international sales contract. Secure payment via Irrevocable Letter of Credit (LC at Sight) confirmed by a first-class international bank, or Advance TT deposit + Balance against Bill of Lading copy.",
        "documentsRequired": [
          "Signed Sales Contract",
          "Confirmed Irrevocable LC Copy",
          "Export Credit Guarantee (ECGC Policy)"
        ],
        "keyRegulationNotice": "Never ship high-value custom manufactured goods without a confirmed LC or credit insurance.",
        "estimatedDays": "3 - 7 Days"
      },
      {
        "stepNumber": 6,
        "title": "Procurement, Manufacturing & Export Quality Inspection",
        "description": "Manufacture or procure the goods according to agreed international quality tolerances. Arrange pre-shipment inspection (e.g. SGS, Bureau Veritas, Intertek) if mandated by buyer or letter of credit terms.",
        "documentsRequired": [
          "Pre-Shipment Inspection Certificate",
          "Packing List",
          "Fumigation Certificate (for wood/pallets)"
        ],
        "keyRegulationNotice": "Wood packaging materials must bear ISPM-15 heat-treated / fumigation stamps.",
        "estimatedDays": "7 - 21 Days"
      },
      {
        "stepNumber": 7,
        "title": "Customs Clearance & Shipping Bill Generation",
        "description": "Appoint a licensed Customs House Agent (CHA) or customs broker. Submit documents into the customs EDI platform (e.g., ICEGATE) to generate the Shipping Bill. Complete cargo assessment and obtain \"Let Export Order\" (LEO).",
        "documentsRequired": [
          "Commercial Invoice",
          "Packing List",
          "Shipping Bill",
          "SDF / GR Form",
          "Certificate of Origin"
        ],
        "keyRegulationNotice": "Goods cannot be loaded onto the ocean vessel or aircraft before customs grants the Let Export Order (LEO).",
        "estimatedDays": "2 - 3 Days"
      },
      {
        "stepNumber": 8,
        "title": "Freight Booking & Bill of Lading (BL / AWB) Issuance",
        "description": "Book freight space with a shipping line or freight forwarder. Once containers are laden onboard, the carrier issues the negotiable Master Bill of Lading (MBL) or Airway Bill (AWB).",
        "documentsRequired": [
          "Bill of Lading / Sea Waybill",
          "Airway Bill",
          "Container Gate-in Pass"
        ],
        "keyRegulationNotice": "The original Bill of Lading is a title document; keep original copies secure until bank submission.",
        "estimatedDays": "1 - 2 Days"
      },
      {
        "stepNumber": 9,
        "title": "Bank Document Negotiation & LC Settlement",
        "description": "Present the complete set of shipping documents to your negotiating bank within the stipulated LC validity window (usually 21 days from shipment date). The bank verifies strict compliance with UCP 600 rules.",
        "documentsRequired": [
          "Full set 3/3 Original BL",
          "Signed Commercial Invoices",
          "Packing Lists",
          "Certificate of Origin",
          "Insurance Certificate"
        ],
        "keyRegulationNotice": "Even a minor typographical discrepancy between LC and invoice can cause bank rejection and payment delays.",
        "estimatedDays": "3 - 7 Days"
      },
      {
        "stepNumber": 10,
        "title": "Foreign Exchange Realization & e-BRC Closure",
        "description": "The overseas buyer bank transfers funds. Your bank issues the Electronic Bank Realization Certificate (e-BRC) / Foreign Inward Remittance Certificate (FIRC) confirming receipt of export proceeds within FEMA statutory timelines (typically 9 months).",
        "documentsRequired": [
          "e-BRC Certificate",
          "FIRC Advice",
          "Customs Realization Summary"
        ],
        "keyRegulationNotice": "Failure to realize export proceeds within statutory timeframe flags the exporter with central banking authorities.",
        "estimatedDays": "7 - 14 Days"
      }
    ],
    "importantTips": [
      "Always verify foreign buyers creditworthiness before shipping.",
      "Use marine cargo transit insurance with Institute Cargo Clauses (A) for full coverage.",
      "Keep digital copies of all trade paperwork for a minimum of 5 years for customs audits."
    ]
  },
  {
    "_id": "guide_import_steps",
    "id": "guide_import_steps",
    "slug": "step-by-step-import-procedure",
    "title": "Complete 8-Step Roadmap to Importing Goods from Overseas",
    "type": "import_process",
    "summary": "A structured blueprint for sourcing international commodities, calculating customs duties, managing port clearance, and receiving cargo smoothly.",
    "steps": [
      {
        "stepNumber": 1,
        "title": "Import License & Prohibited Goods Verification",
        "description": "Check whether the product is Free, Restricted, or Prohibited under your country’s national import policy. Determine if specialized import permits (FSSAI for food, CDSCO for pharma, BIS for electronics, WPC for wireless) are mandatory.",
        "documentsRequired": [
          "Import-Export Code (IEC)",
          "Special Import License / Quota (if restricted)",
          "Product Registration"
        ],
        "keyRegulationNotice": "Importing prohibited or non-compliant goods leads to cargo abandonment, confiscation, and severe port penalties.",
        "estimatedDays": "2 - 5 Days"
      },
      {
        "stepNumber": 2,
        "title": "Supplier Due Diligence & Purchase Order (PO)",
        "description": "Audit overseas manufacturer credentials, business registration, and factory certifications. Issue a clear Purchase Order and enter into an Incoterms-backed sales contract.",
        "documentsRequired": [
          "Purchase Order (PO)",
          "Proforma Invoice",
          "Supplier Factory Audit Report"
        ],
        "keyRegulationNotice": "Specify agreed quality standards, rejection clauses, and port of arrival clearly.",
        "estimatedDays": "3 - 7 Days"
      },
      {
        "stepNumber": 3,
        "title": "Duty Assessment & HS Code Tariff Calculation",
        "description": "Calculate the total landed cost including Basic Customs Duty (BCD), Social Welfare Surcharge (SWS), Countervailing Duty (CVD), Anti-Dumping Duty (ADD), and Integrated GST (IGST). Check if preferential tariff applies under Free Trade Agreements.",
        "documentsRequired": [
          "HS Tariff Code Sheet",
          "Preferential Certificate of Origin (Form A / FTA Format)"
        ],
        "keyRegulationNotice": "Preferential FTA duty rates require origin country direct shipment without alteration in third countries.",
        "estimatedDays": "1 - 2 Days"
      },
      {
        "stepNumber": 4,
        "title": "Financing & Letter of Credit Issuance",
        "description": "Instruct your bank to issue an Irrevocable Documentary Letter of Credit in favor of the seller, or establish a Trade Credit / Supplier Credit facility compliant with trade regulations.",
        "documentsRequired": [
          "LC Application",
          "Proforma Invoice Copy",
          "Import Sanction Limit"
        ],
        "keyRegulationNotice": "Ensure all required import clearance documents are listed precisely in the LC document clause.",
        "estimatedDays": "2 - 4 Days"
      },
      {
        "stepNumber": 5,
        "title": "Filing Bill of Entry (Prior / Advance Filing)",
        "description": "File the Bill of Entry (BOE) electronically on the customs portal as soon as the vessel manifest (IGM) is filed or before arrival. Prior filing saves demurrage and detention charges.",
        "documentsRequired": [
          "Bill of Lading Copy",
          "Commercial Invoice",
          "Packing List",
          "Country of Origin Certificate"
        ],
        "keyRegulationNotice": "Filing BOE after the statutory deadline incurs daily customs late-filing fines.",
        "estimatedDays": "1 - 2 Days"
      },
      {
        "stepNumber": 6,
        "title": "Customs Duty Payment & Cargo Assessment",
        "description": "Customs assesses the declared valuation. Pay assessed duties electronically via authorized trade payment portal. Customs issues an electronic duty receipt.",
        "documentsRequired": [
          "Electronic Duty Challan",
          "Customs Assessment Order",
          "Valuation Declaration Form"
        ],
        "keyRegulationNotice": "Under-invoicing to evade duty is a severe criminal offense resulting in seizure and 100%+ penalties.",
        "estimatedDays": "1 - 2 Days"
      },
      {
        "stepNumber": 7,
        "title": "Physical Cargo Examination & Out of Charge (OOC)",
        "description": "Port customs and quarantine officers inspect container seals, packaging, and take random lab samples if applicable. Upon satisfactory inspection, customs stamps \"Out of Charge\" (OOC).",
        "documentsRequired": [
          "Delivery Order (DO) from Shipping Line",
          "Customs Out of Charge Order",
          "Gate Pass"
        ],
        "keyRegulationNotice": "Ensure the shipping line DO is collected promptly to prevent high port container demurrage fees.",
        "estimatedDays": "2 - 3 Days"
      },
      {
        "stepNumber": 8,
        "title": "Port Clearance, Inland Haulage & Foreign Remittance",
        "description": "Transport containers from the Container Freight Station (CFS) / dry port to your warehouse. Provide the final Bill of Entry (Exchange Control copy) to your bank for outward foreign exchange remittance closure (e.g. IDPMS).",
        "documentsRequired": [
          "Exchange Control BOE Copy",
          "Bank Outward Remittance Swift Copy",
          "Inland Lorry Receipt (LR)"
        ],
        "keyRegulationNotice": "Reconciliation on government import monitoring systems (like IDPMS) is mandatory within 6 months of remittance.",
        "estimatedDays": "2 - 5 Days"
      }
    ],
    "importantTips": [
      "Always secure a minimum of 14-21 free detention days from the shipping carrier.",
      "Test pre-shipment samples at an accredited third-party laboratory before approving full container dispatch.",
      "Verify whether BIS (Bureau of Indian Standards) compulsory registration applies to your electronic or industrial goods."
    ]
  },
  {
    "_id": "guide_incoterms",
    "id": "guide_incoterms",
    "slug": "incoterms-2020-guide",
    "title": "Incoterms® 2020: The Essential Buyer & Seller Matrix",
    "type": "incoterms",
    "summary": "Master the 11 globally recognized trade terms created by the International Chamber of Commerce (ICC) defining costs, risks, and transport obligations.",
    "steps": [
      {
        "stepNumber": 1,
        "title": "EXW (Ex Works)",
        "description": "Seller makes goods available at their premises/factory. Buyer bears all transport costs, export customs clearance, and risk from the factory door onwards.",
        "documentsRequired": [
          "Commercial Invoice",
          "Packing List"
        ],
        "keyRegulationNotice": "Buyer is responsible for export clearance. Not recommended for international cross-border trades where seller must retain proof of export.",
        "estimatedDays": "Immediate"
      },
      {
        "stepNumber": 2,
        "title": "FOB (Free On Board) - Most Popular Maritime Term",
        "description": "Seller clears goods for export and delivers them loaded on board the vessel nominated by the buyer at the named port of shipment. Risk transfers once goods are safely on board.",
        "documentsRequired": [
          "Export Shipping Bill",
          "Clean Mate Receipt / On-Board BL",
          "Export Customs Clearance"
        ],
        "keyRegulationNotice": "Applies exclusively to sea and inland waterway transport. Buyer arranges and pays international ocean freight.",
        "estimatedDays": "Port Loading"
      },
      {
        "stepNumber": 3,
        "title": "CIF (Cost, Insurance & Freight)",
        "description": "Seller pays for international ocean freight and marine insurance to the destination port. Risk transfers to buyer as soon as goods are loaded onto the vessel at origin.",
        "documentsRequired": [
          "Ocean Bill of Lading",
          "Marine Insurance Certificate (Min Institute Cargo Clauses C)",
          "Invoice & Packing List"
        ],
        "keyRegulationNotice": "Seller must deliver insurance certificate to buyer. Buyer pays import duties and local destination terminal handling charges (THC).",
        "estimatedDays": "Ocean Transit"
      },
      {
        "stepNumber": 4,
        "title": "DDP (Delivered Duty Paid) - Ultimate Buyer Convenience",
        "description": "Seller delivers goods cleared for import, paying all export and import duties, taxes, and inland delivery to the buyer’s warehouse. Seller carries maximum risk.",
        "documentsRequired": [
          "Full Shipping Suite",
          "Import Bill of Entry",
          "Duty Payment Receipts",
          "Destination Delivery Order"
        ],
        "keyRegulationNotice": "Seller must be legally capable of paying import VAT and customs duty in the buyer destination country.",
        "estimatedDays": "Door-to-Door"
      }
    ],
    "importantTips": [
      "Always reference \"Incoterms 2020\" explicitly in your contracts to avoid ambiguity with older 2010 rules.",
      "Use FCA or CIP instead of FOB/CIF for modern multimodal containerized shipments."
    ]
  }
];
