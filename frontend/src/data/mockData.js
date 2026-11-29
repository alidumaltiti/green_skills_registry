// Comprehensive realistic dataset for Green Skills Registry

export const initialSkills = [
  {
    id: 'skill-1',
    name: 'Solar PV System Design & Installation',
    category: 'Renewable Energy',
    level: 'Intermediate',
    sdg: [7, 13],
    demandScore: 94,
    growthRate2030: '+32% / yr',
    avgSalary: '$68,000 - $115,000',
    carbonImpactRating: 'Very High',
    description: 'Engineering, sizing, rooftop modeling, grid-interconnection, and inverter commissioning for distributed solar photovoltaic arrays.',
    keyTools: ['HelioScope', 'PVsyst', 'AutoCAD', 'Fluke Multimeters', 'NEC 690 Codes'],
    certifications: ['NABCEP PV Installation Professional', 'OSHA 30 Solar', 'ETA PV Level 1'],
    volunteersCount: 48,
    projectsCount: 19
  },
  {
    id: 'skill-2',
    name: 'Carbon Accounting & GHG Protocol Auditing',
    category: 'Carbon Tech & ESG',
    level: 'Advanced',
    sdg: [12, 13],
    demandScore: 98,
    growthRate2030: '+45% / yr',
    avgSalary: '$85,000 - $145,000',
    carbonImpactRating: 'Direct Catalyst',
    description: 'Quantifying Scope 1, 2, and 3 emissions under GHG Protocol and ISO 14064 standards; carbon footprint verification and decarbonization roadmaps.',
    keyTools: ['Watershed', 'Sphera', 'Persefoni', 'Excel Emission Factors', 'Python / LCA'],
    certifications: ['GHG Protocol Corporate Standard', 'TCFD Climate Risk Cert', 'ISO 14064 Lead Auditor'],
    volunteersCount: 62,
    projectsCount: 28
  },
  {
    id: 'skill-3',
    name: 'Permaculture & Regenerative Agroforestry',
    category: 'Sustainable Agriculture',
    level: 'Intermediate',
    sdg: [2, 12, 15],
    demandScore: 86,
    growthRate2030: '+28% / yr',
    avgSalary: '$52,000 - $88,000',
    carbonImpactRating: 'High Carbon Sink',
    description: 'Closed-loop soil microbiome restoration, multi-strata food forest design, companion planting, swales, and compost tea bio-fertilizers.',
    keyTools: ['GIS Terrain Mapping', 'Soil Moisture Probes', 'Compost Aerators', 'Biochar Kilns'],
    certifications: ['Permaculture Design Certificate (PDC)', 'Soil Foodweb Consultant', 'Rodale Organic Cert'],
    volunteersCount: 54,
    projectsCount: 22
  },
  {
    id: 'skill-4',
    name: 'Circular Economy Product Lifecycle Analysis (LCA)',
    category: 'Circular Economy',
    level: 'Advanced',
    sdg: [9, 12],
    demandScore: 91,
    growthRate2030: '+36% / yr',
    avgSalary: '$78,000 - $130,000',
    carbonImpactRating: 'High',
    description: 'Cradle-to-cradle material flow analysis, embodied energy quantification, recyclability indices, and waste stream valorization.',
    keyTools: ['SimaPro', 'openLCA', 'GaBi', 'Ecoinvent Database'],
    certifications: ['ACAPO LCA Certified Professional', 'Circular Economy Masterclass (Ellen MacArthur)'],
    volunteersCount: 39,
    projectsCount: 15
  },
  {
    id: 'skill-5',
    name: 'Smart Grid & Battery Energy Storage (BESS)',
    category: 'Renewable Energy',
    level: 'Master',
    sdg: [7, 9, 13],
    demandScore: 97,
    growthRate2030: '+52% / yr',
    avgSalary: '$95,000 - $160,000',
    carbonImpactRating: 'Critical Enabler',
    description: 'Designing utility-scale and microgrid lithium-ion/flow battery storage, peak shaving dispatch algorithms, and grid frequency regulation.',
    keyTools: ['HOMER Pro', 'MATLAB / Simulink', 'Modbus / DNP3', 'SCADA'],
    certifications: ['IEEE PES Storage Specialist', 'NABCEP Energy Storage Installation'],
    volunteersCount: 31,
    projectsCount: 12
  },
  {
    id: 'skill-6',
    name: 'High-Performance Green Building (LEED / Passive House)',
    category: 'Green Architecture',
    level: 'Advanced',
    sdg: [11, 13],
    demandScore: 89,
    growthRate2030: '+24% / yr',
    avgSalary: '$82,000 - $135,000',
    carbonImpactRating: 'High',
    description: 'Net-zero building envelope modeling, thermal bridge mitigation, daylighting optimization, and LEED v4.1 / BREEAM accreditation leadership.',
    keyTools: ['EnergyPlus', 'DesignBuilder', 'Revit BIM', 'Therm', 'WUFI'],
    certifications: ['LEED AP BD+C', 'Certified Passive House Designer (CPHD)', 'WELL AP'],
    volunteersCount: 44,
    projectsCount: 17
  },
  {
    id: 'skill-7',
    name: 'Microgrid Community Installation & Maintenance',
    category: 'Renewable Energy',
    level: 'Intermediate',
    sdg: [7, 10, 11],
    demandScore: 88,
    growthRate2030: '+38% / yr',
    avgSalary: '$60,000 - $96,000',
    carbonImpactRating: 'High',
    description: 'Islanded microgrid electrical distribution, bi-directional inverter synchronization, diesel offset optimization, and village energy hubs.',
    keyTools: ['SMA Sunny Island', 'Victron Energy OS', 'Thermal Imaging', 'Power Quality Analyzers'],
    certifications: ['Journeyman Electrician Renewable Endorsement', 'NABCEP Associate'],
    volunteersCount: 35,
    projectsCount: 14
  },
  {
    id: 'skill-8',
    name: 'Environmental Law, CSRD & Climate Policy',
    category: 'Policy & Governance',
    level: 'Master',
    sdg: [13, 16],
    demandScore: 95,
    growthRate2030: '+41% / yr',
    avgSalary: '$92,000 - $175,000',
    carbonImpactRating: 'Systemic Leverage',
    description: 'Interpreting EU CSRD, SEC climate disclosure rules, carbon border adjustment mechanisms (CBAM), and biodiversity compliance.',
    keyTools: ['ESRS Standard Mapping', 'LexisNexis Climate', 'EU Taxonomy Compass'],
    certifications: ['Bar Admission / Environmental Specialty', 'GARP SCR (Sustainability and Climate Risk)'],
    volunteersCount: 29,
    projectsCount: 16
  },
  {
    id: 'skill-9',
    name: 'Hydroponic, Aquaponic & Vertical Farm Engineering',
    category: 'Sustainable Agriculture',
    level: 'Intermediate',
    sdg: [2, 6, 11],
    demandScore: 84,
    growthRate2030: '+29% / yr',
    avgSalary: '$58,000 - $98,000',
    carbonImpactRating: 'Medium-High',
    description: 'Nutrient Film Technique (NFT), Deep Water Culture, LED spectrum recipes, water recycling closed loops, and automated dosing sensors.',
    keyTools: ['Arduino / ESP32 EC & pH Sensors', 'PAR Photometers', 'UV Sterilizers', 'Ozone Injectors'],
    certifications: ['Controlled Environment Agriculture (CEA) Cert', 'GlobalG.A.P. Farm Assessor'],
    volunteersCount: 42,
    projectsCount: 21
  },
  {
    id: 'skill-10',
    name: 'Industrial Waste Valorization & Upcycling',
    category: 'Circular Economy',
    level: 'Intermediate',
    sdg: [12, 14],
    demandScore: 87,
    growthRate2030: '+31% / yr',
    avgSalary: '$65,000 - $110,000',
    carbonImpactRating: 'High',
    description: 'Transforming post-consumer plastic and organic scrap into value-added construction bio-aggregates, 3D printing filaments, and bio-composites.',
    keyTools: ['Precious Plastic Shredders & Extruders', 'Pyrolysis Retorts', 'Rheometers', 'Melt Index Testers'],
    certifications: ['ISWA Certified Waste Manager', 'Zero Waste Associate (TRUE)'],
    volunteersCount: 37,
    projectsCount: 18
  },
  {
    id: 'skill-11',
    name: 'Urban Water Harvesting & Constructed Wetlands',
    category: 'Water Conservation',
    level: 'Intermediate',
    sdg: [6, 11, 14],
    demandScore: 83,
    growthRate2030: '+22% / yr',
    avgSalary: '$62,000 - $105,000',
    carbonImpactRating: 'Medium',
    description: 'Bioswale grading, stormwater catchment cistern sizing, reed-bed greywater filtration, and permeable pavement design.',
    keyTools: ['EPA SWMM (Storm Water Management Model)', 'Survey Total Station', 'Turbidity Meters'],
    certifications: ['ARCSA Rainwater Harvesting Accredited Professional', 'Envision Sustainability Cert'],
    volunteersCount: 27,
    projectsCount: 11
  },
  {
    id: 'skill-12',
    name: 'EV Charging Infrastructure & V2G Fleet Integration',
    category: 'Clean Transportation',
    level: 'Advanced',
    sdg: [7, 11, 13],
    demandScore: 96,
    growthRate2030: '+48% / yr',
    avgSalary: '$75,000 - $128,000',
    carbonImpactRating: 'High',
    description: 'DC Fast Charger (Level 3) siting, utility transformer interconnection, OCPP protocols, and Vehicle-to-Grid (V2G) bidirectional load orchestration.',
    keyTools: ['OCPP 2.0.1 Protocol', 'GridLAB-D', 'AutoCAD Electrical', 'Fluke EVSE Tester'],
    certifications: ['EVITP (Electric Vehicle Infrastructure Training Program)', 'OSHA 10 Electrical'],
    volunteersCount: 33,
    projectsCount: 14
  }
];

export const initialVolunteers = [
  {
    id: 'vol-1',
    name: 'Dr. Elena Rostova',
    skill: 'Carbon Accounting & GHG Protocol Auditing',
    secondarySkills: ['LCA Life Cycle Analysis', 'ESG Reporting', 'Python'],
    location: 'Berlin, Germany',
    remote: true,
    hoursContributed: 240,
    impactScore: 980,
    co2AvoidedTons: 142.5,
    rating: 4.9,
    endorsements: 34,
    availability: '5-10 hrs / week',
    badge: 'Verified Climate Lead',
    bio: '10+ years helping corporate supply chains quantify Scope 3 emissions and model carbon reduction pathways under Science Based Targets initiative (SBTi).'
  },
  {
    id: 'vol-2',
    name: 'Marcus K. Vance',
    skill: 'Solar PV System Design & Installation',
    secondarySkills: ['Microgrid Integration', 'Battery Storage (BESS)', 'Electrical Wiring'],
    location: 'Denver, Colorado, USA',
    remote: false,
    hoursContributed: 385,
    impactScore: 1250,
    co2AvoidedTons: 218.0,
    rating: 5.0,
    endorsements: 48,
    availability: 'Weekend Fieldwork',
    badge: 'Master Installer',
    bio: 'NABCEP certified solar engineer passionate about installing off-grid community microgrids for indigenous and remote farming cooperatives.'
  },
  {
    id: 'vol-3',
    name: 'Amina Al-Mansoor',
    skill: 'Permaculture & Regenerative Agroforestry',
    secondarySkills: ['Compost Teas', 'Drip Irrigation', 'Soil Microbiology'],
    location: 'Nairobi, Kenya',
    remote: true,
    hoursContributed: 195,
    impactScore: 780,
    co2AvoidedTons: 86.4,
    rating: 4.8,
    endorsements: 27,
    availability: '10-15 hrs / week',
    badge: 'Regenerative Farmer',
    bio: 'Transforming degraded drylands into high-yield multi-strata food forests. Mentored over 40 youth farming collectives in East Africa.'
  },
  {
    id: 'vol-4',
    name: 'Lucas Silva',
    skill: 'Circular Economy Product Lifecycle Analysis (LCA)',
    secondarySkills: ['Plastic Upcycling', 'Material Science', 'SimaPro'],
    location: 'São Paulo, Brazil',
    remote: true,
    hoursContributed: 160,
    impactScore: 690,
    co2AvoidedTons: 54.2,
    rating: 4.9,
    endorsements: 22,
    availability: 'Flexible / Project Based',
    badge: 'Circular Design Fellow',
    bio: 'Materials engineer specializing in ocean plastic recycling and bio-composite packaging alternatives. Open source hardware contributor.'
  },
  {
    id: 'vol-5',
    name: 'Chloe Tremblay',
    skill: 'High-Performance Green Building (LEED / Passive House)',
    secondarySkills: ['BIM Revit', 'EnergyPlus Modeling', 'Embodied Carbon'],
    location: 'Montreal, Canada',
    remote: true,
    hoursContributed: 310,
    impactScore: 1100,
    co2AvoidedTons: 165.8,
    rating: 4.9,
    endorsements: 41,
    availability: '5 hrs / week',
    badge: 'LEED AP Accredited',
    bio: 'Architect committed to eliminating operational carbon through passive solar design, mass timber structures, and super-insulated envelopes.'
  },
  {
    id: 'vol-6',
    name: 'Kaito Tanaka',
    skill: 'Smart Grid & Battery Energy Storage (BESS)',
    secondarySkills: ['IoT Sensor Telemetry', 'HOMER Modeling', 'Firmware C++'],
    location: 'Kyoto, Japan',
    remote: true,
    hoursContributed: 275,
    impactScore: 920,
    co2AvoidedTons: 112.0,
    rating: 4.7,
    endorsements: 31,
    availability: 'Immediate (Full-time volunteer leave)',
    badge: 'Grid Systems Architect',
    bio: 'Ex-utility electrical engineer developing distributed energy management algorithms for neighborhood solar-plus-storage sharing clusters.'
  },
  {
    id: 'vol-7',
    name: 'Priya Narayanan',
    skill: 'Hydroponic, Aquaponic & Vertical Farm Engineering',
    secondarySkills: ['Nutrient Chemistry', 'ESP32 IoT Automation', 'Urban Farming'],
    location: 'Bangalore, India',
    remote: false,
    hoursContributed: 145,
    impactScore: 590,
    co2AvoidedTons: 42.1,
    rating: 4.8,
    endorsements: 19,
    availability: 'Weekends',
    badge: 'AgTech Innovator',
    bio: 'Designing rooftop vertical farms using 95% less water than open field cultivation, integrated with solar-powered misting arrays.'
  },
  {
    id: 'vol-8',
    name: 'Kwame Osei',
    skill: 'Microgrid Community Installation & Maintenance',
    secondarySkills: ['Inverter Repair', 'Rural Electrification', 'Community Training'],
    location: 'Kumasi, Ghana',
    remote: false,
    hoursContributed: 420,
    impactScore: 1450,
    co2AvoidedTons: 285.3,
    rating: 5.0,
    endorsements: 56,
    availability: 'Full-time Field Volunteer',
    badge: 'Community Hero',
    bio: 'Spearheaded 14 village microgrids powering clinics, cold storage for farmers, and primary school computer labs across West Africa.'
  }
];

export const initialProjects = [
  {
    id: 'proj-1',
    title: 'Urban Heat Island Reforestation Canopy',
    category: 'Urban Ecology',
    stage: 'Seeking Volunteers',
    location: 'Phoenix, Arizona & Remote GIS',
    sdg: [11, 13, 15],
    fundingProgress: 78,
    fundingGoal: 45000,
    volunteersRegistered: 14,
    volunteersNeeded: 25,
    estimatedCO2MitigationTons: 320,
    description: 'Planting 2,500 drought-tolerant native shade trees and installing passive rainwater bioswales across low-canopy urban heat hotspots.',
    rolesNeeded: ['Arborist / Forester', 'GIS Cartographer', 'Community Outreach Lead', 'Irrigation Technician'],
    milestones: [
      { name: 'Thermal Drone Mapping', completed: true },
      { name: 'Native Seedling Nursery Sourced', completed: true },
      { name: 'Community Planting Drive Day 1', completed: false },
      { name: 'Soil Micro-sensor Deployment', completed: false }
    ]
  },
  {
    id: 'proj-2',
    title: 'Solar Community Co-Op & Islanded Microgrid',
    category: 'Clean Energy',
    stage: 'In Progress',
    location: 'San Juan, Puerto Rico',
    sdg: [7, 9, 11],
    fundingProgress: 92,
    fundingGoal: 120000,
    volunteersRegistered: 18,
    volunteersNeeded: 20,
    estimatedCO2MitigationTons: 640,
    description: 'Constructing a 150kW hurricane-resilient solar canopy with 400kWh battery bank to ensure uninterrupted power for community health clinic.',
    rolesNeeded: ['Solar PV Lead Installer', 'Battery Storage Specialist', 'Electrical Apprentices'],
    milestones: [
      { name: 'Structural Wind-Load Engineering', completed: true },
      { name: 'Utility Interconnection Permits', completed: true },
      { name: 'Rooftop Rack Mounting', completed: true },
      { name: 'BESS Commissioning & Grid Cutover', completed: false }
    ]
  },
  {
    id: 'proj-3',
    title: 'Open Source Ocean Microplastic Autonomous Skimmer',
    category: 'Ocean Protection',
    stage: 'Seeking Volunteers',
    location: 'Lisbon, Portugal & Global Virtual',
    sdg: [9, 14],
    fundingProgress: 64,
    fundingGoal: 32000,
    volunteersRegistered: 9,
    volunteersNeeded: 16,
    estimatedCO2MitigationTons: 110,
    description: 'Developing solar-powered, GPS-guided autonomous drone catamaran that collects surface microplastics in harbor mouths with zero marine fauna entanglement.',
    rolesNeeded: ['Embedded IoT Engineer', 'Naval Architect', 'Computer Vision ML Developer', 'Hydrodynamic CAD Drafter'],
    milestones: [
      { name: 'Hull Hydrodynamic Simulation', completed: true },
      { name: 'Solar MPPT Charging Board v1', completed: true },
      { name: 'Object Detection Model Training', completed: false },
      { name: 'Saltwater Harbor Fleet Beta Test', completed: false }
    ]
  },
  {
    id: 'proj-4',
    title: 'Regenerative Farm Biochar Kiln & Soil Inoculation',
    category: 'Sustainable Agriculture',
    stage: 'In Progress',
    location: 'Oaxaca, Mexico',
    sdg: [2, 12, 15],
    fundingProgress: 88,
    fundingGoal: 28000,
    volunteersRegistered: 12,
    volunteersNeeded: 15,
    estimatedCO2MitigationTons: 480,
    description: 'Converting agricultural prune biomass into high-grade carbon-sequestering biochar; inoculating with mycorrhizal fungi to double dry-season crop yield.',
    rolesNeeded: ['Soil Microbiologist', 'Combustion / Pyrolysis Technician', 'Field Educator'],
    milestones: [
      { name: 'Kon-Tiki Flame-Cap Kiln Fabrication', completed: true },
      { name: 'Biochar Quenching Protocol Tested', completed: true },
      { name: '50 Hectare Field Application', completed: false },
      { name: 'Carbon Credit Verification Audit', completed: false }
    ]
  },
  {
    id: 'proj-5',
    title: 'Campus Zero-Waste Material Flow & Composting Foundry',
    category: 'Circular Economy',
    stage: 'Completed & Audited',
    location: 'Melbourne, Australia',
    sdg: [12, 13],
    fundingProgress: 100,
    fundingGoal: 18000,
    volunteersRegistered: 30,
    volunteersNeeded: 30,
    estimatedCO2MitigationTons: 210,
    description: 'Diverted 94% of university campus cafeteria waste into on-site in-vessel aerobic composting units and circular 3D filament printing hubs.',
    rolesNeeded: ['Waste Stream Auditor', 'Mechanical Fabricator', 'Student Ambassador'],
    milestones: [
      { name: 'Comprehensive 7-Day Waste Sort', completed: true },
      { name: 'Commercial Composter Sited', completed: true },
      { name: 'Digital Scale Barcode Tracking Live', completed: true },
      { name: 'Zero Waste Platinum Certification', completed: true }
    ]
  }
];

export const initialCareerPaths = [
  {
    id: 'path-1',
    fromRole: 'Software Engineer / Full Stack Web Dev',
    toRole: 'Climate Tech Software Engineer & IoT Carbon Modeler',
    transitionDifficulty: 'Moderate',
    timeframe: '3 - 6 Months',
    salaryRange: '$110,000 - $175,000',
    marketDemand: 'Ultra High (+58%)',
    keyCompetencies: ['Emissions Data Pipelines', 'Smart Meter MQTT / Modbus', 'GHG Protocol Math', 'TimescaleDB / Spatial PostGIS'],
    actionPlan: [
      { phase: 'Phase 1 (Month 1-2)', focus: 'Learn GHG Scope 1-3 math standards and open source climate datasets (OpenClimate, Electricity Maps API).' },
      { phase: 'Phase 2 (Month 3-4)', focus: 'Build a full stack IoT energy monitor ingesting live solar inverter telemetry and computing real-time carbon intensity.' },
      { phase: 'Phase 3 (Month 5-6)', focus: 'Contribute to open climate software repos (Linux Foundation Energy, LF Energy) and earn SCR certification.' }
    ]
  },
  {
    id: 'path-2',
    fromRole: 'Financial Accountant / Auditor',
    toRole: 'Corporate Carbon Auditor & ESG Assurance Lead',
    transitionDifficulty: 'Low - Direct Mapping',
    timeframe: '2 - 4 Months',
    salaryRange: '$90,000 - $155,000',
    marketDemand: 'Extreme Shortage (+72%)',
    keyCompetencies: ['EU CSRD / ESRS Standards', 'Scope 3 Supply Chain Audit', 'GHG Protocol Accounting', 'Double Materiality Matrix'],
    actionPlan: [
      { phase: 'Phase 1 (Month 1)', focus: 'Master GHG Protocol Corporate Standard and calculate an enterprise carbon footprint in Excel.' },
      { phase: 'Phase 2 (Month 2-3)', focus: 'Complete ISO 14064-3 greenhouse gas verification coursework and study SEC / CSRD reporting mandates.' },
      { phase: 'Phase 3 (Month 4)', focus: 'Perform a volunteer carbon audit for a local non-profit or cooperative through Green Skills Registry.' }
    ]
  },
  {
    id: 'path-3',
    fromRole: 'Electrician / Maintenance Tech',
    toRole: 'Commercial Solar PV & BESS Storage Engineer',
    transitionDifficulty: 'Moderate',
    timeframe: '3 - 5 Months',
    salaryRange: '$75,000 - $125,000',
    marketDemand: 'Very High (+44%)',
    keyCompetencies: ['NEC Article 690 & 705', 'High Voltage DC Wiring', 'Lithium Battery Storage BMS', 'Rapid Shutdown Systems'],
    actionPlan: [
      { phase: 'Phase 1 (Month 1-2)', focus: 'Study NEC 690 solar codes and take OSHA 30 Solar Safety certification.' },
      { phase: 'Phase 2 (Month 3)', focus: 'Hands-on rooftop installation apprenticeship and pass NABCEP PV Associate Exam.' },
      { phase: 'Phase 3 (Month 4-5)', focus: 'Advanced commissioning: commercial string inverters, battery management, and utility interconnection.' }
    ]
  },
  {
    id: 'path-4',
    fromRole: 'Civil / Structural Engineer',
    toRole: 'Sustainable Mass Timber & Net-Zero Green Architect',
    transitionDifficulty: 'Moderate',
    timeframe: '4 - 8 Months',
    salaryRange: '$95,000 - $150,000',
    marketDemand: 'High (+35%)',
    keyCompetencies: ['Embodied Carbon in Concrete/Steel', 'Cross Laminated Timber (CLT)', 'LEED v4.1 / Passive House Design', 'EnergyPlus Modeling'],
    actionPlan: [
      { phase: 'Phase 1 (Month 1-2)', focus: 'Acquire LEED Green Associate credential and study EC3 (Embodied Carbon in Construction Calculator).' },
      { phase: 'Phase 2 (Month 3-5)', focus: 'Specialize in mass timber connection engineering and Passive House airtight envelope detailing.' },
      { phase: 'Phase 3 (Month 6-8)', focus: 'Lead low-carbon structural design on a certified BREEAM or Living Building Challenge pilot.' }
    ]
  }
];

export const initialCourses = [
  {
    id: 'course-1',
    title: 'Certified Carbon Accounting & GHG Protocol Specialist',
    provider: 'Green Skills Academy / WRI Aligned',
    format: 'Self-Paced with Live Labs',
    duration: '40 Hours',
    cost: 'Free Tier Available / $199 Pro Cert',
    difficulty: 'Intermediate',
    enrolledCount: 3840,
    rating: 4.9,
    category: 'Carbon Tech',
    badgeUnlocked: 'Certified Carbon Auditor',
    syllabus: [
      'Foundations of Climate Science & Global Carbon Budgets',
      'Scope 1: Direct Combustion & Refrigerant Leak Calculations',
      'Scope 2: Location-Based vs Market-Based Electricity Factors',
      'Scope 3: Upstream & Downstream Value Chain Estimation',
      'Setting Science-Based Targets (SBTi) and Decarbonization Levers'
    ]
  },
  {
    id: 'course-2',
    title: 'NABCEP Solar PV Associate Preparation Bootcamp',
    provider: 'Solar Energy International & GSI',
    format: 'Cohort-Based with Virtual Simulator',
    duration: '60 Hours',
    cost: '$350 (Scholarships Open)',
    difficulty: 'Intermediate',
    enrolledCount: 2950,
    rating: 4.8,
    category: 'Renewable Energy',
    badgeUnlocked: 'NABCEP PV Associate Ready',
    syllabus: [
      'Solar Radiation Physics, Sun Paths, and Shading Analysis',
      'Photovoltaic System Components: Modules, Inverters, Racking',
      'Electrical Sizing: Wire Gauge, Overcurrent Protection, Voltage Drop',
      'National Electrical Code (NEC 690/705) Compliance',
      'Hands-on Commissioning, Testing, and Safe Troubleshooting'
    ]
  },
  {
    id: 'course-3',
    title: 'Regenerative Agriculture & Soil Carbon Stewardship',
    provider: 'Rodale Institute & Agroecology Network',
    format: 'Field Notes & Video Lectures',
    duration: '30 Hours',
    cost: '100% Free Open Access',
    difficulty: 'Beginner to Intermediate',
    enrolledCount: 5120,
    rating: 4.95,
    category: 'Sustainable Agriculture',
    badgeUnlocked: 'Soil Carbon Steward',
    syllabus: [
      'The Soil Food Web: Bacteria, Fungi, Nematodes & Carbon Storage',
      'Multi-Species Cover Cropping & No-Till Termination Tactics',
      'Holistic Planned Grazing and Rangeland Carbon Sequestration',
      'On-Farm Biochar & Aerobic Compost Extraction Systems',
      'Measuring Soil Organic Matter (SOM) and Verification Audits'
    ]
  },
  {
    id: 'course-4',
    title: 'CSRD, ESG Reporting & Double Materiality Mastery',
    provider: 'European Sustainability Institute',
    format: 'Professional Executive Workshop',
    duration: '25 Hours',
    cost: '$280 (Early Bird)',
    difficulty: 'Advanced',
    enrolledCount: 1820,
    rating: 4.85,
    category: 'Policy & Governance',
    badgeUnlocked: 'ESG Regulatory Specialist',
    syllabus: [
      'The European Green Deal, CSRD, and ESRS Standards Landscape',
      'Conducting a Double Materiality Assessment (Financial + Impact)',
      'EU Taxonomy Alignment Calculations for CAPEX / OPEX / Turnover',
      'Supply Chain Due Diligence Directive (CSDDD) Obligations',
      'Drafting the Audit-Ready Sustainability Statement'
    ]
  }
];

export const initialInnovations = [
  {
    id: 'inno-1',
    title: 'Modular Perovskite-Silicon Tandem Solar Tiles',
    creator: 'HelioHex Labs',
    trl: 'TRL 6 - Prototype Demonstration',
    category: 'Clean Energy',
    openSource: true,
    upvotes: 428,
    fundingRaised: '$180,000',
    description: 'Bifacial solar roofing tiles integrating perovskite top layers reaching 29.8% cell efficiency, designed with snap-and-lock DIY electrical connectors for rapid community installation.',
    specifications: {
      efficiency: '29.8% STC',
      weight: '4.2 kg / m²',
      lifespan: '25+ Year Rated',
      estimatedCost: '$0.42 / Watt'
    },
    collaboratorsNeeded: ['Thin-Film Materials Scientist', 'Injection Molding Specialist', 'Field Pilot Roofers']
  },
  {
    id: 'inno-2',
    title: 'ESP32 LoRa Low-Cost Microclimate & PM2.5 Telemetry Node',
    creator: 'OpenAir Community Hardware',
    trl: 'TRL 8 - Complete & Qualified',
    category: 'IoT & Monitoring',
    openSource: true,
    upvotes: 612,
    fundingRaised: '$45,000',
    description: 'Sub-$30 solar-powered environmental monitor logging temperature, humidity, particulate matter (PM1.0, 2.5, 10), and VOCs transmitting up to 15km via LoRaWAN to decentralized dashboards.',
    specifications: {
      powerConsumption: '18mA Active / 15uA Deep Sleep',
      sensors: 'Sensirion SPS30 + BME280',
      connectivity: 'LoRaWAN 868/915 MHz',
      casing: '3D Printed Recycled PETG UV-Stabilized'
    },
    collaboratorsNeeded: ['PCB Layout Designer', 'C++ ESP-IDF Dev', 'Community Deployment Leads']
  },
  {
    id: 'inno-3',
    title: 'Mycelium & Agricultural Waste Bio-Acoustic Insulation',
    creator: 'FungiForm Biomaterials',
    trl: 'TRL 7 - Operational Environment Demo',
    category: 'Circular Building',
    openSource: false,
    upvotes: 356,
    fundingRaised: '$95,000',
    description: 'Growing high-thermal-resistance building panels from Pleurotus ostreatus fungal mycelium and hemp shives, fully compostable and naturally flame-retardant.',
    specifications: {
      rValue: 'R-3.8 per inch',
      embodiedCarbon: 'Negative (-18 kg CO2e / m²)',
      fireClass: 'ASTM E84 Class A',
      cureTime: '7 Days Growth'
    },
    collaboratorsNeeded: ['Mycology Lab Tech', 'Commercial Building Inspector', 'Architectural Specifier']
  }
];

export const initialEvents = [
  {
    id: 'evt-1',
    title: 'Global CleanTech Hackathon 2026: AI for Grid Resilience',
    date: 'Dec 4 - 6, 2026',
    time: '09:00 UTC - 18:00 UTC',
    type: 'Virtual / Online',
    attendees: 840,
    capacity: 1000,
    tags: ['Hackathon', 'Clean Tech', 'Smart Grid', 'AI'],
    description: '48-hour global sprint building open source AI solutions for battery dispatch optimization, wildfire grid safety shutoffs, and microgrid coordination.'
  },
  {
    id: 'evt-2',
    title: 'Hands-on Solar Installation & Microgrid Workshop',
    date: 'Nov 28, 2026',
    time: '10:00 AM - 4:00 PM EST',
    type: 'In-Person (Denver, CO)',
    attendees: 42,
    capacity: 50,
    tags: ['Hands-on', 'Solar PV', 'Field Training', 'NABCEP'],
    description: 'Practical live training on mock roof: string inverter wiring, conduit bending, torque testing, and battery storage safety switchgear.'
  },
  {
    id: 'evt-3',
    title: 'Corporate CSRD & Scope 3 Masterclass Webinar',
    date: 'Dec 12, 2026',
    time: '14:00 CET',
    type: 'Webinar',
    attendees: 510,
    capacity: 750,
    tags: ['Policy', 'ESG', 'CSRD', 'Carbon Audit'],
    description: 'Expert panel walking through real EU CSRD compliance filings, double materiality pitfalls, and how to audit supplier Scope 3 emissions.'
  },
  {
    id: 'evt-4',
    title: 'Urban Permaculture & Seed Swap Fair',
    date: 'Dec 19, 2026',
    time: '11:00 AM - 3:00 PM GMT',
    type: 'In-Person (Bristol, UK)',
    attendees: 135,
    capacity: 200,
    tags: ['Community', 'Permaculture', 'Food Security', 'Biodiversity'],
    description: 'Bring heritage seeds, learn how to build apartment compost vermiculture boxes, and join the local rooftop food collective.'
  }
];

export const initialMentors = [
  {
    id: 'men-1',
    name: 'Dr. Arthur Pendelton',
    role: 'Former Chief Sustainability Officer, CleanGrid Global',
    expertise: ['Carbon Markets', 'ESG Governance', 'Corporate Decarbonization'],
    experience: '22 Years',
    location: 'Zurich, Switzerland',
    rating: 5.0,
    sessionsConducted: 89,
    bio: 'Guided Fortune 100 transition to 100% renewable power. Mentors professionals pivoting from fossil fuels to clean energy executive leadership.',
    slotsAvailable: ['Tuesdays 16:00 CET', 'Thursdays 10:00 CET']
  },
  {
    id: 'men-2',
    name: 'Sunita Patel, PE',
    role: 'Principal Battery Systems Architect',
    expertise: ['Utility Scale BESS', 'Solar Microgrids', 'Hardware Engineering'],
    experience: '14 Years',
    location: 'San Jose, California',
    rating: 4.95,
    sessionsConducted: 64,
    bio: 'Former Tesla Energy & Fluence battery engineer. Passionate about empowering women in electrical and hardware engineering.',
    slotsAvailable: ['Mondays 17:00 PST', 'Wednesdays 18:00 PST']
  },
  {
    id: 'men-3',
    name: 'Mateo Morales',
    role: 'Regenerative Agriculture Master & Agronomist',
    expertise: ['Soil Restoration', 'Agroforestry', 'Carbon Inoculation'],
    experience: '18 Years',
    location: 'Bogotá, Colombia',
    rating: 4.9,
    sessionsConducted: 52,
    bio: 'Pioneered zero-chemical organic transition for 120 coffee and cacao farms in Latin America. Bi-lingual mentor (EN/ES).',
    slotsAvailable: ['Fridays 14:00 COT', 'Saturdays 09:00 COT']
  }
];
