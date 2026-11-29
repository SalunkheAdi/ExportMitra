export const STATUTORY_RULES = [
  {
    "_id": "rule_001",
    "id": "rule_001",
    "productName": "Organic Spices & Herbs",
    "category": "Agriculture & Food",
    "hsCodePrefix": "0910",
    "originCountry": "India",
    "destinationCountry": "USA",
    "status": "ELIGIBLE",
    "summaryReason": "Permitted under US FDA Food Safety Modernization Act (FSMA) and Spices Board sampling norms.",
    "detailedRule": "Export to the United States requires prior registration of Indian food packaging facility with US FDA under FFR rules. Electronic Prior Notice must be submitted before ocean departure. Ethylene oxide (ETO) and aflatoxin levels must meet US ASTA standards.",
    "governingAuthority": "US FDA (21 CFR Part 1) & Spices Board of India",
    "mandatoryDocuments": [
      "US FDA Prior Notice Confirmation (PNC)",
      "Certificate of Analysis (COA) for Aflatoxin/Microbiology",
      "Phytosanitary Certificate",
      "Commercial Invoice",
      "Ocean Bill of Lading"
    ],
    "estimatedTariffRate": "0% - 1.9% MFN Duty"
  },
  {
    "_id": "rule_002",
    "id": "rule_002",
    "productName": "Basmati Rice (Extra Long Grain)",
    "category": "Agriculture & Food",
    "hsCodePrefix": "1006",
    "originCountry": "India",
    "destinationCountry": "USA",
    "status": "ELIGIBLE",
    "summaryReason": "Approved export corridor with USDA APHIS entry clearance and DNA authenticity certificate.",
    "detailedRule": "India is the primary global supplier of authentic basmati rice to the USA. Requires valid registration with APEDA and compliance with USDA-APHIS phytosanitary regulations. DNA purity must exceed 95% to qualify as authentic basmati.",
    "governingAuthority": "USDA APHIS / APEDA",
    "mandatoryDocuments": [
      "APEDA Registration-cum-Allocation Certificate (RCAC)",
      "Phytosanitary Inspection Certificate",
      "Certificate of Origin",
      "Fumigation Certificate"
    ],
    "estimatedTariffRate": "1.4% MFN Duty"
  },
  {
    "_id": "rule_003",
    "id": "rule_003",
    "productName": "Pharmaceutical Generic Formulations & APIs",
    "category": "Pharmaceuticals & Healthcare",
    "hsCodePrefix": "3004",
    "originCountry": "India",
    "destinationCountry": "USA",
    "status": "RESTRICTED",
    "summaryReason": "Restricted to US FDA inspected cGMP facilities with approved ANDA (Abbreviated New Drug Application).",
    "detailedRule": "Export of medicaments to the US healthcare system is tightly regulated by US FDA. Manufacturing plant must hold valid FDA Establishment Identifier (FEI) and active ANDA dossier. Tamper-evident serialization (DSCSA) compliant barcodes required.",
    "governingAuthority": "US FDA Center for Drug Evaluation and Research (CDER)",
    "mandatoryDocuments": [
      "US FDA ANDA Approval Letter",
      "Certificate of Pharmaceutical Product (COPP)",
      "Batch Release Certificate of Analysis (COA)",
      "Air Waybill & Dangerous Goods Declaration (if solvent-based)"
    ],
    "estimatedTariffRate": "0% (WTO Pharmaceutical Agreement)"
  },
  {
    "_id": "rule_004",
    "id": "rule_004",
    "productName": "Rough Sandalwood & Red Sanders Logs",
    "category": "Forestry & Timber",
    "hsCodePrefix": "4403",
    "originCountry": "India",
    "destinationCountry": "USA",
    "status": "PROHIBITED",
    "summaryReason": "Absolute commercial export prohibition on wild raw logs under CITES Appendix II & Indian Wildlife Law.",
    "detailedRule": "To protect endangered indigenous flora, commercial trade in raw logs of Pterocarpus santalinus (Red Sanders) and Santalum album (Sandalwood) is strictly prohibited by DGFT and international treaty. Only value-added handicrafts from government-auctioned legal stocks may be exported with special wildlife warden permits.",
    "governingAuthority": "CITES Appendix II / DGFT Wildlife Protection Act",
    "mandatoryDocuments": [
      "Strictly Prohibited - No commercial export permits granted"
    ],
    "estimatedTariffRate": "Prohibited"
  },
  {
    "_id": "rule_005",
    "id": "rule_005",
    "productName": "Fresh Fruits & Vegetables (Mangoes, Onions, Grapes)",
    "category": "Agriculture & Food",
    "hsCodePrefix": "0804",
    "originCountry": "India",
    "destinationCountry": "UAE",
    "status": "ELIGIBLE",
    "summaryReason": "0% preferential tariff under India-UAE Comprehensive Economic Partnership Agreement (CEPA).",
    "detailedRule": "India and UAE operate a fast-track perishable customs corridor at Jebel Ali Port and Dubai Air Cargo. Shipments accompanied by an official CEPA Certificate of Origin enjoy immediate zero-duty customs release and automated clearance.",
    "governingAuthority": "India-UAE CEPA / UAE Ministry of Climate Change & Environment (MOCCAE)",
    "mandatoryDocuments": [
      "CEPA Digital Preferential Certificate of Origin",
      "National Plant Protection / Phytosanitary Certificate",
      "APEDA Export Certificate",
      "Air Waybill / Express Sea Bill"
    ],
    "estimatedTariffRate": "0% Preferential CEPA Duty (Reduced from 5%)"
  },
  {
    "_id": "rule_006",
    "id": "rule_006",
    "productName": "Readymade Cotton Apparel & Silk Garments",
    "category": "Textiles & Apparel",
    "hsCodePrefix": "6204",
    "originCountry": "India",
    "destinationCountry": "UAE",
    "status": "ELIGIBLE",
    "summaryReason": "Duty-free market access under India-UAE CEPA Free Trade Agreement.",
    "detailedRule": "Under the landmark CEPA trade pact, ready-made garments from India enter UAE ports with 0% customs duty. Goods must satisfy standard value-addition rules of origin criteria verified by authorized Indian export agencies.",
    "governingAuthority": "UAE Federal Customs Authority / AEPC India",
    "mandatoryDocuments": [
      "India-UAE CEPA Certificate of Origin",
      "AEPC Membership Registration",
      "Commercial Invoice with HSN Code",
      "Packing List"
    ],
    "estimatedTariffRate": "0% Preferential Duty"
  },
  {
    "_id": "rule_007",
    "id": "rule_007",
    "productName": "Gold & Studded Jewellery",
    "category": "Machinery & Engineering",
    "hsCodePrefix": "7113",
    "originCountry": "India",
    "destinationCountry": "UAE",
    "status": "RESTRICTED",
    "summaryReason": "Permitted under Tariff Rate Quota (TRQ) of CEPA with mandatory hallmarking and Kimberley certification.",
    "detailedRule": "Precious jewellery trade between India and Dubai is regulated under Tariff Rate Quotas. Gold purity must be certified by Bureau of Indian Standards (BIS) hallmarking centers. Diamond studded items require Kimberley Process Certification to prevent conflict diamonds.",
    "governingAuthority": "GJEPC / DGFT TRQ Office / Dubai DMCC",
    "mandatoryDocuments": [
      "DGFT CEPA TRQ Allocation License",
      "BIS Hallmarking Purity Certificate",
      "Kimberley Process Certificate (for diamonds)",
      "Customs Valuation & Assay Certificate"
    ],
    "estimatedTariffRate": "0% - 5% Concessional CEPA Tariff"
  },
  {
    "_id": "rule_008",
    "id": "rule_008",
    "productName": "Untreated Post-Consumer Mixed Plastic Scrap",
    "category": "Scrap & Recyclables",
    "hsCodePrefix": "3915",
    "originCountry": "India",
    "destinationCountry": "UAE",
    "status": "PROHIBITED",
    "summaryReason": "Import of unsorted municipal solid plastic waste prohibited by UAE environmental protection laws.",
    "detailedRule": "UAE Cabinet Resolution on Environmental Waste Management bans the entry of mixed, dirty post-consumer plastic scrap into all Emirates free zones and mainland ports to enforce zero-waste landfill policies.",
    "governingAuthority": "UAE Ministry of Climate Change and Environment (MOCCAE)",
    "mandatoryDocuments": [
      "Prohibited - No import clearance allowed"
    ],
    "estimatedTariffRate": "Prohibited"
  },
  {
    "_id": "rule_009",
    "id": "rule_009",
    "productName": "Basmati Rice & Specialty Grains",
    "category": "Agriculture & Food",
    "hsCodePrefix": "1006",
    "originCountry": "India",
    "destinationCountry": "UK",
    "status": "ELIGIBLE",
    "summaryReason": "0% import duty under UK autonomous basmati tariff quota for approved Indian cultivars.",
    "detailedRule": "Indian basmati rice enters the UK duty-free under autonomous tariff quota arrangements. Varieties (e.g. Traditional, Pusa 1121, Taraori) must have verified DNA authenticity certificates issued by EIA/APEDA and pre-notification via UK IPAFFS portal.",
    "governingAuthority": "UK DEFRA / HMRC / APEDA",
    "mandatoryDocuments": [
      "UK IPAFFS Import Pre-Notification",
      "APEDA Authenticity & DNA Verification Certificate",
      "Phytosanitary Certificate",
      "Bill of Lading"
    ],
    "estimatedTariffRate": "0% Autonomous Quota Tariff"
  },
  {
    "_id": "rule_010",
    "id": "rule_010",
    "productName": "Home Textiles, Towels & Bed Linen",
    "category": "Textiles & Apparel",
    "hsCodePrefix": "6302",
    "originCountry": "India",
    "destinationCountry": "UK",
    "status": "ELIGIBLE",
    "summaryReason": "Concessional customs tariff under the UK Developing Countries Trading Scheme (DCTS).",
    "detailedRule": "Indian cotton textiles, terry towels, and kitchen linen qualify for enhanced tariff preferences under the post-Brexit UK DCTS regime. Exporter must declare origin under DCTS rules on the commercial invoice.",
    "governingAuthority": "UK HMRC Customs / Texprocil",
    "mandatoryDocuments": [
      "UK DCTS Origin Declaration on Invoice",
      "OEKO-TEX Standard 100 Certificate (Retailer standard)",
      "Commercial Invoice & Detailed Packing List"
    ],
    "estimatedTariffRate": "4% - 6% DCTS Preferential Duty"
  },
  {
    "_id": "rule_011",
    "id": "rule_011",
    "productName": "Formulation Medicines & Active Pharma Ingredients",
    "category": "Pharmaceuticals & Healthcare",
    "hsCodePrefix": "3004",
    "originCountry": "India",
    "destinationCountry": "UK",
    "status": "RESTRICTED",
    "summaryReason": "Requires UK MHRA site GMP clearance and valid Marketing Authorisation (MA).",
    "detailedRule": "Medicines imported into Great Britain must be certified by a UK-licensed Qualified Person (QP) and comply with UK Human Medicines Regulations. Must maintain cold-chain Good Distribution Practice (GDP) during air transit.",
    "governingAuthority": "UK Medicines and Healthcare products Regulatory Agency (MHRA)",
    "mandatoryDocuments": [
      "UK MHRA Marketing Authorisation",
      "QP Release & Batch COA",
      "WHO-GMP Certificate from CDSCO",
      "Air Waybill"
    ],
    "estimatedTariffRate": "0% Tariff"
  },
  {
    "_id": "rule_012",
    "id": "rule_012",
    "productName": "Illegal Wildlife Specimen, Ivory & Sea Turtles",
    "category": "Forestry & Timber",
    "hsCodePrefix": "0507",
    "originCountry": "India",
    "destinationCountry": "UK",
    "status": "PROHIBITED",
    "summaryReason": "Strict prohibition under UK Wildlife Trade Regulations and CITES Annex A.",
    "detailedRule": "Commercial export and import of endangered fauna, ivory, tortoise shell, and wild reptile skins is an international criminal offense punishable by confiscation and imprisonment under UK border enforcement.",
    "governingAuthority": "UK Border Force & CITES Enforcement",
    "mandatoryDocuments": [
      "Strictly Prohibited"
    ],
    "estimatedTariffRate": "Prohibited"
  },
  {
    "_id": "rule_013",
    "id": "rule_013",
    "productName": "Organic Spices, Herbal Extracts & Tea",
    "category": "Agriculture & Food",
    "hsCodePrefix": "0910",
    "originCountry": "India",
    "destinationCountry": "Netherlands",
    "status": "ELIGIBLE",
    "summaryReason": "Permitted through Port of Rotterdam with TRACES NT health certificate and Ethylene Oxide (ETO) lab testing.",
    "detailedRule": "The Netherlands acts as the primary maritime gateway into the European Union. Agro consignments must comply with strict EU Maximum Residue Limits (MRL) for ethylene oxide and aflatoxins. Must be registered on EU TRACES NT platform.",
    "governingAuthority": "Netherlands NVWA / European Food Safety Authority (EFSA) / Spices Board",
    "mandatoryDocuments": [
      "EU Official Model Health Certificate",
      "TRACES NT CHED-D Common Health Document",
      "NABL Accredited Lab Certificate (ETO <0.1 mg/kg)",
      "Registered Exporter (REX) System Statement of Origin"
    ],
    "estimatedTariffRate": "0% - 3.2% EU Common Tariff"
  },
  {
    "_id": "rule_014",
    "id": "rule_014",
    "productName": "Castor Oil & Industrial Oleochemicals",
    "category": "Agriculture & Food",
    "hsCodePrefix": "1515",
    "originCountry": "India",
    "destinationCountry": "Netherlands",
    "status": "ELIGIBLE",
    "summaryReason": "Global bulk commodity channel into Port of Rotterdam industrial chemical cluster.",
    "detailedRule": "India produces over 85% of world castor oil. Rotterdam serves as the central European processing hub. Tanker container shipments require standard specification analysis and non-GMO certification.",
    "governingAuthority": "Port of Rotterdam Customs / Solvent Extractors Association of India (SEA)",
    "mandatoryDocuments": [
      "Certificate of Quality & Analysis (FFA, Moisture)",
      "Clean Tanker Inspection Certificate",
      "Commercial Invoice",
      "Ocean Bill of Lading"
    ],
    "estimatedTariffRate": "0% Industrial Tariff"
  },
  {
    "_id": "rule_015",
    "id": "rule_015",
    "productName": "Precision CNC Auto Components & Gears",
    "category": "Machinery & Engineering",
    "hsCodePrefix": "8708",
    "originCountry": "India",
    "destinationCountry": "Netherlands",
    "status": "ELIGIBLE",
    "summaryReason": "Duty-free/preferential entry under REX system; must comply with EU REACH & RoHS environmental directives.",
    "detailedRule": "Automotive and industrial machinery parts must be certified free of hazardous chemicals under EU REACH regulation (EC 1907/2006). Exporter must register under REX system to provide duty preference to European buyers.",
    "governingAuthority": "Dutch Customs Administration / EEPC India",
    "mandatoryDocuments": [
      "REX Statement of Origin on Commercial Invoice",
      "EU REACH Compliance Declaration",
      "Mill Inspection & Hardness Test Certificate",
      "Packing List & Sea Waybill"
    ],
    "estimatedTariffRate": "1.7% - 2.5% Preferential Tariff"
  },
  {
    "_id": "rule_016",
    "id": "rule_016",
    "productName": "Hazardous Electronic Waste (E-Waste)",
    "category": "Scrap & Recyclables",
    "hsCodePrefix": "8548",
    "originCountry": "India",
    "destinationCountry": "Netherlands",
    "status": "PROHIBITED",
    "summaryReason": "Export of unrefined hazardous e-waste prohibited under EU Waste Shipment Regulation.",
    "detailedRule": "Transboundary movement of hazardous e-waste containing toxic lead, mercury, or cadmium is barred by EU Regulation (EC) No 1013/2006 and the Basel Convention to prevent toxic dumping.",
    "governingAuthority": "European Waste Shipment Regulation / Dutch ILT Inspectorate",
    "mandatoryDocuments": [
      "Prohibited - Absolute ban"
    ],
    "estimatedTariffRate": "Prohibited"
  },
  {
    "_id": "rule_017",
    "id": "rule_017",
    "productName": "Frozen Marine Products (Shrimp & Ribbonfish)",
    "category": "Agriculture & Food",
    "hsCodePrefix": "0306",
    "originCountry": "India",
    "destinationCountry": "China",
    "status": "RESTRICTED",
    "summaryReason": "Indian processing unit must be registered with China GACC under Decree 248/249.",
    "detailedRule": "Seafood exports to Chinese ports (Guangzhou, Qingdao, Shanghai) require active registration on the China Import Food Enterprise (CIFER) portal. Must test negative for White Spot Syndrome Virus (WSSV) and adhere to strict cold chain sanitary packaging.",
    "governingAuthority": "General Administration of Customs China (GACC) / MPEDA India",
    "mandatoryDocuments": [
      "GACC Enterprise Registration Number on Carton",
      "MPEDA Export Health Certificate",
      "China CIQ Cold Chain Temperature Log",
      "Certificate of Origin"
    ],
    "estimatedTariffRate": "2% - 5% MFN Duty"
  },
  {
    "_id": "rule_018",
    "id": "rule_018",
    "productName": "Raw Cotton Bales & Combed Yarn",
    "category": "Textiles & Apparel",
    "hsCodePrefix": "5201",
    "originCountry": "India",
    "destinationCountry": "China",
    "status": "ELIGIBLE",
    "summaryReason": "Permitted under standard Chinese textile import quota with Cotton Association quality grading.",
    "detailedRule": "China is a major consumer of Indian raw cotton and yarn. Consignments are cleared upon arrival through designated bonded cotton warehouses in Qingdao subject to Chinese National Cotton Testing Standard.",
    "governingAuthority": "China National Development and Reform Commission (NDRC) / Texprocil",
    "mandatoryDocuments": [
      "Certificate of Origin",
      "High Volume Instrument (HVI) Cotton Quality Certificate",
      "Phytosanitary & Fumigation Certificate",
      "Bill of Lading"
    ],
    "estimatedTariffRate": "0% Within Quota / 40% Sliding Scale Duty"
  },
  {
    "_id": "rule_019",
    "id": "rule_019",
    "productName": "Iron Ore Fines & Concentrates",
    "category": "Machinery & Engineering",
    "hsCodePrefix": "2601",
    "originCountry": "India",
    "destinationCountry": "China",
    "status": "RESTRICTED",
    "summaryReason": "Subject to Indian export duty based on iron content (Fe grade) and Chinese port environment assay.",
    "detailedRule": "Export of iron ore from India to Chinese steel mills is monitored by Indian Ministry of Mines and DGFT. Iron ore with Fe grade above 58% is subject to variable Indian export tax. Draft survey and CIQ moisture inspection required at discharge port.",
    "governingAuthority": "Indian Ministry of Finance / China Customs (GACC)",
    "mandatoryDocuments": [
      "DGFT Ore Export Clearance",
      "SGS/Intertek Load Port Draft Survey Report",
      "Chemical Assay Certificate (Fe, Silica, Alumina)",
      "Commercial Invoice"
    ],
    "estimatedTariffRate": "0% - 30% Indian Export Duty depending on Fe grade"
  },
  {
    "_id": "rule_020",
    "id": "rule_020",
    "productName": "Solid Plastic & Municipal Paper Waste",
    "category": "Scrap & Recyclables",
    "hsCodePrefix": "3915",
    "originCountry": "India",
    "destinationCountry": "China",
    "status": "PROHIBITED",
    "summaryReason": "Total ban under China National Sword Environmental Protection Policy.",
    "detailedRule": "Under Order No. 53 of the China Ministry of Ecology and Environment, the import of all solid municipal wastes including mixed unsorted plastic, paper, and industrial slags is totally banned from all international origins.",
    "governingAuthority": "China Ministry of Ecology & Environment / GACC",
    "mandatoryDocuments": [
      "Banned - Complete import embargo"
    ],
    "estimatedTariffRate": "Prohibited"
  },
  {
    "_id": "rule_021",
    "id": "rule_021",
    "productName": "Raw Cotton & Woven Fabrics for RMG",
    "category": "Textiles & Apparel",
    "hsCodePrefix": "5201",
    "originCountry": "India",
    "destinationCountry": "Bangladesh",
    "status": "ELIGIBLE",
    "summaryReason": "0% duty under South Asian Free Trade Area (SAFTA) via Petrapole-Benapole Land Customs Port.",
    "detailedRule": "Bangladesh relies heavily on Indian cotton and yarn for its massive Ready-Made Garments (RMG) manufacturing sector. Eligible goods with SAFTA preferential certificate of origin enter duty-free through Petrapole land border.",
    "governingAuthority": "SAFTA / National Board of Revenue (NBR) Bangladesh",
    "mandatoryDocuments": [
      "SAFTA Preferential Certificate of Origin (Form B)",
      "Land Customs Transit Pass (Petrapole-Benapole LCS)",
      "Confirmed Commercial LC Copy",
      "Truck Waybill & Packing List"
    ],
    "estimatedTariffRate": "0% SAFTA Duty"
  },
  {
    "_id": "rule_022",
    "id": "rule_022",
    "productName": "Wheat, Grain & Essential Food Grains",
    "category": "Agriculture & Food",
    "hsCodePrefix": "1001",
    "originCountry": "India",
    "destinationCountry": "Bangladesh",
    "status": "RESTRICTED",
    "summaryReason": "Permitted exclusively under government-to-government bilateral quota to ensure regional food security.",
    "detailedRule": "Commercial open-market export of wheat and certain non-basmati grains from India is restricted by DGFT. Permitted only through diplomatic G2G allocations channeled through state trading bodies (NCEL/STC) to the Directorate of Food, Bangladesh.",
    "governingAuthority": "DGFT India / Ministry of Food Bangladesh",
    "mandatoryDocuments": [
      "Bilateral G2G Allocation Sanction Order",
      "APEDA Export Authorization",
      "Phytosanitary & Non-GMO Certificate",
      "Railway Rake / Border Truck Challan"
    ],
    "estimatedTariffRate": "0% Bilateral Quota Duty"
  },
  {
    "_id": "rule_023",
    "id": "rule_023",
    "productName": "Commercial Automotive Vehicles & 2-Wheelers",
    "category": "Machinery & Engineering",
    "hsCodePrefix": "8703",
    "originCountry": "India",
    "destinationCountry": "Bangladesh",
    "status": "ELIGIBLE",
    "summaryReason": "High-volume export corridor; subject to Bangladesh customs tariff and Supplementary Duty (SD).",
    "detailedRule": "Indian trucks, auto-rickshaws, and motorcycles dominate Bangladesh roads. Imported via Land Customs Stations. Heavy vehicle duties and supplementary tax apply based on engine CC capacity.",
    "governingAuthority": "Bangladesh Customs (NBR) / BSTI Certification",
    "mandatoryDocuments": [
      "Pre-Shipment Inspection (PSI) Certificate",
      "BSTI Quality Clearance Certificate",
      "Certificate of Origin",
      "Letter of Credit (LC) Verified Copy"
    ],
    "estimatedTariffRate": "25% Customs Duty + 20%-100% Supplementary Duty"
  },
  {
    "_id": "rule_024",
    "id": "rule_024",
    "productName": "Used Second-Hand Clothing & Worn Rags",
    "category": "Textiles & Apparel",
    "hsCodePrefix": "6309",
    "originCountry": "India",
    "destinationCountry": "Bangladesh",
    "status": "PROHIBITED",
    "summaryReason": "Import of second-hand clothes banned under Bangladesh Import Policy Order to protect domestic mills.",
    "detailedRule": "To safeguard public health and avoid harming local garment mills, commercial importation of old, used clothing and rags is barred under the Bangladesh Import Policy Order (IPO).",
    "governingAuthority": "Ministry of Commerce Bangladesh / NBR",
    "mandatoryDocuments": [
      "Prohibited by Statutory Order"
    ],
    "estimatedTariffRate": "Prohibited"
  },
  {
    "_id": "rule_025",
    "id": "rule_025",
    "productName": "Pharmaceutical Formulations & Life-Saving Drugs",
    "category": "Pharmaceuticals & Healthcare",
    "hsCodePrefix": "3004",
    "originCountry": "India",
    "destinationCountry": "Sri Lanka",
    "status": "ELIGIBLE",
    "summaryReason": "0% duty under India-Sri Lanka Free Trade Agreement (ISFTA) and NMRA expedited clearance.",
    "detailedRule": "Indian generic medicines account for over 70% of Sri Lanka national healthcare supply. Covered under Indian Line of Credit and ISFTA. Products must hold active registration with National Medicines Regulatory Authority (NMRA).",
    "governingAuthority": "India-Sri Lanka FTA (ISFTA) / NMRA Sri Lanka",
    "mandatoryDocuments": [
      "ISFTA Preferential Certificate of Origin (Form A)",
      "NMRA Drug Registration Certificate",
      "Batch Certificate of Analysis (COA)",
      "WHO-GMP Certificate"
    ],
    "estimatedTariffRate": "0% ISFTA Preferential Tariff"
  },
  {
    "_id": "rule_026",
    "id": "rule_026",
    "productName": "Fresh Onions & Potatoes",
    "category": "Agriculture & Food",
    "hsCodePrefix": "0703",
    "originCountry": "India",
    "destinationCountry": "Sri Lanka",
    "status": "RESTRICTED",
    "summaryReason": "Subject to seasonal Special Commodity Levy (SCL) in Colombo and Indian DGFT Minimum Export Price.",
    "detailedRule": "Trade in fresh onions and potatoes between India and Colombo is subject to variable Sri Lanka Special Commodity Levy (SCL) tariffs to protect domestic harvest, as well as seasonal Minimum Export Price (MEP) thresholds set by Indian DGFT.",
    "governingAuthority": "Sri Lanka Ministry of Finance / DGFT India",
    "mandatoryDocuments": [
      "DGFT MEP Compliance Verification",
      "National Plant Quarantine Service (NPQS) Certificate",
      "Fumigation Certificate",
      "Bill of Lading"
    ],
    "estimatedTariffRate": "Specific SCL Duty (Rs 50 - 80 per kg)"
  },
  {
    "_id": "rule_027",
    "id": "rule_027",
    "productName": "Vitrified Ceramic Tiles & Sanitaryware",
    "category": "Machinery & Engineering",
    "hsCodePrefix": "6907",
    "originCountry": "India",
    "destinationCountry": "Sri Lanka",
    "status": "ELIGIBLE",
    "summaryReason": "Concessional customs tariff under ISFTA; requires SLSI quality conformity certification.",
    "detailedRule": "Indian ceramic and porcelain tiles from Morbi cluster enter Colombo port with preferential duty under ISFTA. Must pass pre-export testing by Sri Lanka Standards Institution (SLSI) accredited laboratories.",
    "governingAuthority": "Sri Lanka Standards Institution (SLSI) / ISFTA",
    "mandatoryDocuments": [
      "SLSI Conformity Certificate",
      "ISFTA Certificate of Origin",
      "Factory Lab Test Report",
      "Bill of Lading"
    ],
    "estimatedTariffRate": "5% - 7.5% Concessional ISFTA Duty"
  },
  {
    "_id": "rule_028",
    "id": "rule_028",
    "productName": "Cigarettes & Unmanufactured Tobacco Stems",
    "category": "Agriculture & Food",
    "hsCodePrefix": "2402",
    "originCountry": "India",
    "destinationCountry": "Sri Lanka",
    "status": "RESTRICTED",
    "summaryReason": "Severe excise tariff and mandatory excise license under NATA tobacco control legislation.",
    "detailedRule": "Sri Lanka imposes prohibitive excise duty and packaging health warnings exceeding 80% on all tobacco products to curb consumption. Importation requires special permit from the Commissioner General of Excise.",
    "governingAuthority": "Sri Lanka Excise Department / NATA Act",
    "mandatoryDocuments": [
      "Excise Import Permit",
      "NATA Graphic Health Warning Approval",
      "Commercial Invoice"
    ],
    "estimatedTariffRate": "Over 250% Combined Tariffs & Excise"
  },
  {
    "_id": "rule_029",
    "id": "rule_029",
    "productName": "Bovine Frozen Boneless Buffalo Meat",
    "category": "Agriculture & Food",
    "hsCodePrefix": "0202",
    "originCountry": "India",
    "destinationCountry": "Indonesia",
    "status": "ELIGIBLE",
    "summaryReason": "Major bilateral protein corridor. Approved APEDA integrated abattoirs with BPJPH Halal recognition.",
    "detailedRule": "India is Indonesia principal supplier of affordable boneless frozen meat. Processing units are audited and approved by Indonesian Ministry of Agriculture (Kementan). Mandatory Halal certification recognized by BPJPH Indonesia is required.",
    "governingAuthority": "Indonesia Ministry of Agriculture / BPJPH Halal Agency / APEDA",
    "mandatoryDocuments": [
      "BPJPH-Recognized Halal Certificate",
      "Veterinary Health Certificate (Government of India)",
      "APEDA Registered Abattoir Export Certificate",
      "Reefer Container Temperature Log"
    ],
    "estimatedTariffRate": "0% - 5% ASEAN-India FTA Tariff"
  },
  {
    "_id": "rule_030",
    "id": "rule_030",
    "productName": "Refined White Cane Sugar",
    "category": "Agriculture & Food",
    "hsCodePrefix": "1701",
    "originCountry": "India",
    "destinationCountry": "Indonesia",
    "status": "RESTRICTED",
    "summaryReason": "Requires Indonesian Import Permit (SPI) and Sucofindo pre-shipment technical verification.",
    "detailedRule": "Sugar export to Indonesia is regulated by Indonesian Ministry of Trade quotas. Indian exporter must coordinate with registered Indonesian importer holding valid SPI permit. Requires pre-shipment inspection (KSO) by Sucofindo or Surveyor Indonesia.",
    "governingAuthority": "Indonesia Ministry of Trade (Kemendag) / DGFT Quota",
    "mandatoryDocuments": [
      "Indonesia SPI Import License Copy",
      "Sucofindo KSO Pre-Shipment Inspection Report",
      "ICUMSA Sugar Quality Certificate",
      "Bill of Lading"
    ],
    "estimatedTariffRate": "5% ASEAN-India FTA Duty"
  },
  {
    "_id": "rule_031",
    "id": "rule_031",
    "productName": "Two-Wheeler CKD Kits & Replacement Auto Spares",
    "category": "Machinery & Engineering",
    "hsCodePrefix": "8714",
    "originCountry": "India",
    "destinationCountry": "Indonesia",
    "status": "ELIGIBLE",
    "summaryReason": "Preferential tariff under ASEAN-India Free Trade Agreement (AIFTA); SNI quality standard required.",
    "detailedRule": "Automotive component trade between India and Jakarta thrives under AIFTA. Critical vehicle safety components must comply with Indonesian National Standards (SNI).",
    "governingAuthority": "AIFTA / Ministry of Industry Indonesia (Kemenperin) / ACMA",
    "mandatoryDocuments": [
      "AIFTA Form AI (Certificate of Origin)",
      "SNI Standards Conformity Certificate",
      "Commercial Invoice & Technical Packing List"
    ],
    "estimatedTariffRate": "0% - 5% Preferential AIFTA Duty"
  },
  {
    "_id": "rule_032",
    "id": "rule_032",
    "productName": "Narcotics Precursor Chemicals (Ephedrine & Pseudoephedrine)",
    "category": "Pharmaceuticals & Healthcare",
    "hsCodePrefix": "2939",
    "originCountry": "India",
    "destinationCountry": "Indonesia",
    "status": "RESTRICTED",
    "summaryReason": "Dual-use precursor strictly controlled by Central Bureau of Narcotics (CBN) and BPOM Indonesia.",
    "detailedRule": "International commerce in ephedrine requires dual-government authorization under UN 1988 Convention against Illicit Traffic. Strict end-user monitoring by Indian Narcotics Commissioner and Indonesian National Agency of Drug and Food Control.",
    "governingAuthority": "Central Bureau of Narcotics (CBN) India & BPOM Indonesia",
    "mandatoryDocuments": [
      "CBN India Export No Objection Certificate (NOC)",
      "BPOM Indonesia Pre-Import Permit",
      "Verified End-User Declaration"
    ],
    "estimatedTariffRate": "5% Customs Duty"
  },
  {
    "_id": "rule_033",
    "id": "rule_033",
    "productName": "Technical Grade Agrochemicals & Pesticides",
    "category": "Agriculture & Food",
    "hsCodePrefix": "3808",
    "originCountry": "India",
    "destinationCountry": "Brazil",
    "status": "RESTRICTED",
    "summaryReason": "Requires mandatory tripartite registration with Brazilian authorities: MAPA, ANVISA, and IBAMA.",
    "detailedRule": "Brazil is the world largest crop protection consumer. Indian agrochemical manufacturers supply technical active ingredients. Product formulation and environmental safety dossiers must be approved jointly by MAPA (agriculture), ANVISA (health), and IBAMA (environment).",
    "governingAuthority": "Brazil MAPA / ANVISA / IBAMA / Chemexcil",
    "mandatoryDocuments": [
      "MAPA Tripartite Registration Dossier Approval",
      "Material Safety Data Sheet (MSDS) in Portuguese",
      "Batch Certificate of Analysis (COA)",
      "IMDG Dangerous Goods Ocean Declaration"
    ],
    "estimatedTariffRate": "8% - 12% Mercosur Common External Tariff"
  },
  {
    "_id": "rule_034",
    "id": "rule_034",
    "productName": "Synthetic Organic Dyes, Pigments & Optical Brighteners",
    "category": "Textiles & Apparel",
    "hsCodePrefix": "3204",
    "originCountry": "India",
    "destinationCountry": "Brazil",
    "status": "ELIGIBLE",
    "summaryReason": "Concessional tariff under India-Mercosur Preferential Trade Agreement (PTA).",
    "detailedRule": "India is a major supplier of reactive dyes, azo-free pigments, and textile colorants to the Brazilian textile belt in Sao Paulo. Enjoys tariff reductions under the India-Mercosur PTA framework.",
    "governingAuthority": "India-Mercosur PTA / Federal Revenue of Brazil (Receita Federal)",
    "mandatoryDocuments": [
      "India-Mercosur PTA Certificate of Origin",
      "Technical Specification Sheet",
      "Commercial Invoice with HSN Code",
      "Ocean Bill of Lading"
    ],
    "estimatedTariffRate": "10% (With 20% margin of preference under PTA)"
  },
  {
    "_id": "rule_035",
    "id": "rule_035",
    "productName": "Commercial Vehicle Diesel Engines & Gearboxes",
    "category": "Machinery & Engineering",
    "hsCodePrefix": "8408",
    "originCountry": "India",
    "destinationCountry": "Brazil",
    "status": "ELIGIBLE",
    "summaryReason": "Established automotive supply corridor to Santos Port; requires INMETRO technical safety certification.",
    "detailedRule": "Heavy vehicle powertrains and machined transmission components imported into Brazil require conformity certification from INMETRO to ensure road safety and emissions compliance (PROCONVE).",
    "governingAuthority": "INMETRO Ordinance No. 301 / Receita Federal",
    "mandatoryDocuments": [
      "INMETRO Certificate of Conformity",
      "Factory ISO/TS Quality Audit Report",
      "Commercial Invoice",
      "Bill of Lading"
    ],
    "estimatedTariffRate": "14% - 18% Mercosur Tariff"
  },
  {
    "_id": "rule_036",
    "id": "rule_036",
    "productName": "Endangered Timber & Unprocessed Wild Flora",
    "category": "Forestry & Timber",
    "hsCodePrefix": "4403",
    "originCountry": "India",
    "destinationCountry": "Brazil",
    "status": "PROHIBITED",
    "summaryReason": "Strict import prohibition under Brazilian Federal Environmental Law and CITES.",
    "detailedRule": "To prevent introduction of exotic pests and preserve tropical forest integrity, the importation of unprocessed raw logs and non-certified timber is prohibited under IBAMA environmental protection decrees.",
    "governingAuthority": "IBAMA Brazil / CITES Secretariat",
    "mandatoryDocuments": [
      "Prohibited"
    ],
    "estimatedTariffRate": "Prohibited"
  },
  {
    "_id": "rule_037",
    "id": "rule_037",
    "productName": "Frozen Halal Boneless Buffalo Meat",
    "category": "Agriculture & Food",
    "hsCodePrefix": "0202",
    "originCountry": "India",
    "destinationCountry": "Malaysia",
    "status": "ELIGIBLE",
    "summaryReason": "0% duty under India-Malaysia CECA; mandatory JAKIM-recognized Halal certification.",
    "detailedRule": "India provides over 75% of Malaysia imported red meat. Integrated slaughterhouses must hold on-site audit clearance from Department of Veterinary Services (DVS) and Halal approval recognized by JAKIM Malaysia.",
    "governingAuthority": "JAKIM Malaysia / DVS / India-Malaysia CECA / APEDA",
    "mandatoryDocuments": [
      "JAKIM-Recognized Halal Certificate",
      "DVS Veterinary Health Certificate",
      "CECA Preferential Certificate of Origin (Form MICECA)",
      "APEDA Export Certificate"
    ],
    "estimatedTariffRate": "0% Preferential CECA Duty"
  },
  {
    "_id": "rule_038",
    "id": "rule_038",
    "productName": "Bulk Spices (Cumin, Turmeric, Coriander)",
    "category": "Agriculture & Food",
    "hsCodePrefix": "0910",
    "originCountry": "India",
    "destinationCountry": "Malaysia",
    "status": "ELIGIBLE",
    "summaryReason": "Duty-free trade under ASEAN-India FTA & MICECA through Port Klang.",
    "detailedRule": "Whole and ground Indian spices enter Malaysian ports duty-free under bilateral trade agreements. Consignments must pass standard Malaysian Quarantine and Inspection Services (MAQIS) checks at port of arrival.",
    "governingAuthority": "MAQIS / Ministry of Agriculture Malaysia / Spices Board",
    "mandatoryDocuments": [
      "Form MICECA / Form AI (Certificate of Origin)",
      "Phytosanitary Certificate",
      "Certificate of Analysis",
      "Ocean Bill of Lading"
    ],
    "estimatedTariffRate": "0% Preferential Duty"
  },
  {
    "_id": "rule_039",
    "id": "rule_039",
    "productName": "Structural Steel Pipes & Hollow Sections",
    "category": "Machinery & Engineering",
    "hsCodePrefix": "7306",
    "originCountry": "India",
    "destinationCountry": "Malaysia",
    "status": "ELIGIBLE",
    "summaryReason": "Allowed under SIRIM technical standards; requires CIDB Certificate of Approval (COA).",
    "detailedRule": "Steel tubes and structural components used in Malaysian construction sector require statutory Certificate of Approval (COA) issued by the Construction Industry Development Board (CIDB) under Act 520.",
    "governingAuthority": "CIDB Malaysia / SIRIM QAS International",
    "mandatoryDocuments": [
      "CIDB Certificate of Approval (COA)",
      "SIRIM Quality Compliance Test Report",
      "Mill Test Certificate",
      "MICECA Certificate of Origin"
    ],
    "estimatedTariffRate": "0% - 5% Preferential Tariff"
  },
  {
    "_id": "rule_040",
    "id": "rule_040",
    "productName": "Ozone Depleting Substances (CFCs & Halons)",
    "category": "Electronics & Energy",
    "hsCodePrefix": "2903",
    "originCountry": "India",
    "destinationCountry": "Malaysia",
    "status": "PROHIBITED",
    "summaryReason": "Global prohibition under Montreal Protocol and Malaysian Environmental Quality Act.",
    "detailedRule": "The manufacture, transboundary transport, and importation of banned halogenated chemical compounds, chlorofluorocarbons, and halons is strictly barred under international environmental law.",
    "governingAuthority": "Department of Environment Malaysia / Montreal Protocol",
    "mandatoryDocuments": [
      "Prohibited - Absolute ban"
    ],
    "estimatedTariffRate": "Prohibited"
  },
  {
    "_id": "rule_041",
    "id": "rule_041",
    "productName": "Active Pharmaceutical Ingredients (APIs) & Bulk Actives",
    "category": "Pharmaceuticals & Healthcare",
    "hsCodePrefix": "2933",
    "originCountry": "India",
    "destinationCountry": "Argentina",
    "status": "RESTRICTED",
    "summaryReason": "Requires registration with Argentine health agency ANMAT and GMP compliance certificate.",
    "detailedRule": "Indian pharmaceutical chemical producers supply Argentine drug manufacturers in Buenos Aires. Raw active ingredients must be cataloged in the ANMAT national registry with full stability testing dossiers and WHO-GMP certification.",
    "governingAuthority": "ANMAT (National Administration of Drugs, Foods and Medical Technology) / Pharmexcil",
    "mandatoryDocuments": [
      "ANMAT Active Ingredient Registration Dossier",
      "WHO-GMP Certificate (CDSCO)",
      "Batch Certificate of Analysis & Stability Report",
      "Air Waybill"
    ],
    "estimatedTariffRate": "0% - 2% Mercosur Common Tariff"
  },
  {
    "_id": "rule_042",
    "id": "rule_042",
    "productName": "Two-Wheeler Motorcycle CKD Assembly Kits",
    "category": "Machinery & Engineering",
    "hsCodePrefix": "8711",
    "originCountry": "India",
    "destinationCountry": "Argentina",
    "status": "ELIGIBLE",
    "summaryReason": "Beneficiary of Argentine industrial promotion regime for domestic assembly plants.",
    "detailedRule": "Major Indian motorcycle brands (Bajaj, Royal Enfield, TVS) export completely-knocked-down (CKD) kits to Argentine partner assembly facilities. Enjoy sharp tariff discounts compared to fully built units.",
    "governingAuthority": "Argentine Secretariat of Industry / AFIP Customs",
    "mandatoryDocuments": [
      "Industrial Assembly Authorization Decree Copy",
      "Bill of Lading",
      "Commercial Invoice with Component Breakdown",
      "Packing List"
    ],
    "estimatedTariffRate": "0% - 10% on CKD kits (vs 35% on CBU)"
  },
  {
    "_id": "rule_043",
    "id": "rule_043",
    "productName": "Polyester Filament Yarn & Blended Textiles",
    "category": "Textiles & Apparel",
    "hsCodePrefix": "5402",
    "originCountry": "India",
    "destinationCountry": "Argentina",
    "status": "ELIGIBLE",
    "summaryReason": "Permitted through Argentine SIRA import licensing and Mercosur PTA framework.",
    "detailedRule": "Textile yarns and industrial fabrics imported into Argentina are managed through the electronic SIRA import licensing system administered by Federal Administration of Public Revenue (AFIP) and Central Bank.",
    "governingAuthority": "AFIP Argentina / Secretariat of Commerce SIRA System",
    "mandatoryDocuments": [
      "SIRA Approved Electronic Import Clearance",
      "India-Mercosur PTA Certificate of Origin",
      "Textile Quality Testing Certificate",
      "Ocean Bill of Lading"
    ],
    "estimatedTariffRate": "16% - 26% Mercosur External Tariff"
  },
  {
    "_id": "rule_044",
    "id": "rule_044",
    "productName": "Illicit Chemical Precursors & Unscheduled Narcotic Agents",
    "category": "Pharmaceuticals & Healthcare",
    "hsCodePrefix": "2939",
    "originCountry": "India",
    "destinationCountry": "Argentina",
    "status": "PROHIBITED",
    "summaryReason": "Strict federal criminalization under SEDRONAR National Precursor Registry.",
    "detailedRule": "Chemical substances capable of diversion into illicit narcotics synthesis are prohibited without special federal decree and strict real-time quota licensing from SEDRONAR.",
    "governingAuthority": "SEDRONAR National Precursor Register / AFIP",
    "mandatoryDocuments": [
      "Prohibited"
    ],
    "estimatedTariffRate": "Prohibited"
  }
];

export function evaluateTradeCompliance({ productName = '', category = '', hsCode = '', originCountry = 'India', destinationCountry = 'USA', tradeType = 'EXPORT' }) {
  const pName = (productName || '').toLowerCase().trim();
  const cat = (category || '').toLowerCase().trim();
  const hs = (hsCode || '').trim();
  const origin = (originCountry || '').toLowerCase().trim();
  const dest = (destinationCountry || '').toLowerCase().trim();

  // Match corridor trade rules
  const matchedRules = STATUTORY_RULES.filter(rule => {
    const ruleOrigin = (rule.originCountry || 'ANY').toLowerCase();
    const ruleDest = (rule.destinationCountry || 'ANY').toLowerCase();
    const ruleCat = (rule.category || '').toLowerCase();
    const ruleProduct = (rule.productName || '').toLowerCase();
    const rulePrefix = (rule.hsCodePrefix || '').trim();

    const originMatch = ruleOrigin === 'any' || ruleOrigin === origin || origin.includes(ruleOrigin) || ruleOrigin.includes(origin);
    const destMatch = ruleDest === 'any' || ruleDest === dest || dest.includes(ruleDest) || ruleDest.includes(dest);
    if (!originMatch || !destMatch) return false;

    const words = pName.split(/[\s,.-]+/).filter(w => w.length > 2);
    const wordMatch = words.some(w => ruleProduct.includes(w) || w.includes(ruleProduct));
    const productMatch = pName && (ruleProduct.includes(pName) || pName.includes(ruleProduct) || wordMatch);
    const hsMatch = hs && rulePrefix && hs.startsWith(rulePrefix);

    if (productMatch || hsMatch) return true;
    if (!pName && !hs && cat && (cat.includes(ruleCat) || ruleCat.includes(cat))) return true;

    return false;
  });

  const prohibited = matchedRules.find(r => r.status === 'PROHIBITED');
  if (prohibited) {
    return {
      status: 'PROHIBITED',
      isEligible: false,
      reason: prohibited.summaryReason,
      reasons: [prohibited.summaryReason, prohibited.detailedRule],
      requiredDocs: prohibited.mandatoryDocuments || ['Trade Banned - No export permits issued'],
      tariffRate: prohibited.estimatedTariffRate || 'Banned / Non-importable',
      governingRule: prohibited.governingAuthority || 'International Trade Sanctions / Customs Prohibitions'
    };
  }

  const restricted = matchedRules.find(r => r.status === 'RESTRICTED');
  if (restricted) {
    return {
      status: 'RESTRICTED',
      isEligible: true,
      reason: restricted.summaryReason,
      reasons: [restricted.summaryReason, restricted.detailedRule],
      requiredDocs: restricted.mandatoryDocuments || ['Certificate of Origin', 'Special Export/Import License', 'Bill of Lading'],
      tariffRate: restricted.estimatedTariffRate || '5% - 15% Standard MFN Duty',
      governingRule: restricted.governingAuthority || 'Restricted Foreign Trade Policy'
    };
  }

  const eligible = matchedRules.find(r => r.status === 'ELIGIBLE');
  if (eligible) {
    return {
      status: 'ELIGIBLE',
      isEligible: true,
      reason: eligible.summaryReason,
      reasons: [eligible.summaryReason, eligible.detailedRule],
      requiredDocs: eligible.mandatoryDocuments || ['Commercial Invoice', 'Packing List', 'Certificate of Origin', 'Bill of Lading'],
      tariffRate: eligible.estimatedTariffRate || '0% - 5% Preferential Tariff',
      governingRule: eligible.governingAuthority || 'Bilateral Free Trade Agreement'
    };
  }

  // Default eligible corridor verdict
  return {
    status: 'ELIGIBLE',
    isEligible: true,
    reason: `Permitted under bilateral commercial trade schedule between ${originCountry} and ${destinationCountry}.`,
    reasons: [
      `Permitted under bilateral commercial trade schedule between ${originCountry} and ${destinationCountry}. Standard customs filing required.`
    ],
    requiredDocs: [
      'Commercial Invoice',
      'Packing List',
      'Certificate of Origin (Non-Preferential)',
      'Bill of Lading / Airway Bill',
      'Shipping Bill (DGFT EDI Filed)'
    ],
    tariffRate: 'Standard 0% - 7.5% MFN Customs Duty',
    governingRule: `Bilateral Trade Framework (${originCountry} - ${destinationCountry})`
  };
}
