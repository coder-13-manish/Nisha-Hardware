/**
 * NISHA HARDWARE - Application State & Data
 * Central data store, models, and business logic
 */

'use strict';

// ═══════════════════════════════════════════════
// DEFAULT STORE CONFIGURATION
// ═══════════════════════════════════════════════
const DEFAULT_STORE_CONFIG = {
  name:         'Nisha Hardware',
  tagline:      'Everything Your Home Needs, All in One Place.',
  phone:        '+91 76670 88102',
  whatsapp:     '917667088102',
  email:        'manish.kumar001aa@gmail.com',
  address:      'Raili English Chowk',
  city:         'Barh',
  state:        'Bihar',
  pincode:      '803221',
  gstin:        '10AAAAA0000A1Z5',
  currency:     '₹',
  currencyCode: 'INR',
  timezone:     'Asia/Kolkata',
  businessHours:'Mon – Sat: 8:30 AM – 8:30 PM (Sun: 9:30 AM – 4:00 PM)',
  deliveryCharge: 99,
  freeDeliveryAbove: 999,
  minOrderValue:  0,
  codEnabled:    true,
  pickupEnabled: true,
  servicePincodes: [
    '803221', '803211', '803212', '803213', '803214', '803215',
    '803302', '803303', '803301', '800001', '800002', '800003',
    '800004', '800005', '800006', '800007', '800008', '800010',
    '800013', '800014', '800020', '800023', '800025', '801105'
  ],
  announcement: 'Welcome to Nisha Hardware, Raili English Chowk, 803221, Barh — Genuine Products, Free Delivery above ₹999!',
};

// Load saved store config or fallback to defaults
function loadStoreConfig() {
  try {
    const saved = localStorage.getItem('nisha_store_config_v3');
    if (saved) return Object.assign({}, DEFAULT_STORE_CONFIG, JSON.parse(saved));
  } catch (e) {
    console.warn('Failed to load store config from localStorage:', e);
  }
  return Object.assign({}, DEFAULT_STORE_CONFIG);
}

function saveStoreConfig(newConfig) {
  try {
    const updated = Object.assign({}, STORE_CONFIG, newConfig);
    Object.assign(STORE_CONFIG, updated);
    localStorage.setItem('nisha_store_config_v3', JSON.stringify(updated));
    return true;
  } catch (e) {
    console.error('Failed to save store config:', e);
    return false;
  }
}

const STORE_CONFIG = loadStoreConfig();

// ═══════════════════════════════════════════════
// CATEGORIES
// ═══════════════════════════════════════════════
const CATEGORIES = [
  {
    id:     'water-pumps',
    slug:   'water-pumps',
    name:   'Water Pumps & Motors',
    icon:   'pump',
    image:  'assets/cat-water-pumps.png',
    subcategories: [
      { id: 'domestic-pumps',   name: 'Domestic Water Pumps' },
      { id: 'submersible-pumps',name: 'Submersible Pumps' },
      { id: 'centrifugal-pumps',name: 'Centrifugal Pumps' },
      { id: 'self-priming',     name: 'Self-Priming Pumps' },
      { id: 'booster-pumps',    name: 'Booster Pumps' },
      { id: 'pressure-pumps',   name: 'Pressure Pumps' },
      { id: 'pump-accessories', name: 'Pump Accessories' },
      { id: 'motor-spares',     name: 'Motor Spare Parts' },
    ]
  },
  {
    id:     'pipes',
    slug:   'pipes',
    name:   'Pipes',
    icon:   'pipe',
    image:  'assets/cat-pipes.png',
    subcategories: [
      { id: 'cpvc-pipes',  name: 'CPVC Pipes' },
      { id: 'upvc-pipes',  name: 'UPVC Pipes' },
      { id: 'pvc-pipes',   name: 'PVC Pipes' },
      { id: 'hdpe-pipes',  name: 'HDPE Pipes' },
    ]
  },
  {
    id:     'pipe-fittings',
    slug:   'pipe-fittings',
    name:   'Pipe Fittings',
    icon:   'fitting',
    image:  'assets/cat-pipe-fittings.png',
    subcategories: [
      { id: 'elbows',   name: 'Elbows' },
      { id: 'tees',     name: 'Tees' },
      { id: 'couplings',name: 'Couplings' },
      { id: 'reducers', name: 'Reducers' },
      { id: 'unions',   name: 'Unions' },
      { id: 'adapters', name: 'Adapters' },
      { id: 'sockets',  name: 'Sockets' },
      { id: 'end-caps', name: 'End Caps' },
      { id: 'valves',   name: 'Valves' },
    ]
  },
  {
    id:     'bathroom-fittings',
    slug:   'bathroom-fittings',
    name:   'Bathroom Fittings',
    icon:   'shower',
    image:  'assets/cat-bathroom.png',
    subcategories: [
      { id: 'wash-basins',  name: 'Wash Basins' },
      { id: 'taps-faucets', name: 'Taps & Faucets' },
      { id: 'showers',      name: 'Showers' },
      { id: 'flush-systems',name: 'Flush Systems' },
      { id: 'bath-accessories', name: 'Bathroom Accessories' },
    ]
  },
  {
    id:     'plumbing-hardware',
    slug:   'plumbing-hardware',
    name:   'Plumbing & Hardware',
    icon:   'wrench',
    image:  'assets/cat-plumbing-hardware.jpg',
    subcategories: [
      { id: 'plumbing-tools',  name: 'Plumbing Tools' },
      { id: 'hose-pipes',      name: 'Hose Pipes' },
      { id: 'clamps',          name: 'Clamps & Connectors' },
      { id: 'sealants',        name: 'Sealants & Tapes' },
      { id: 'fasteners',       name: 'Fasteners' },
    ]
  },
];

// ═══════════════════════════════════════════════
// PRODUCT CATALOG (BASE DATA)
// ═══════════════════════════════════════════════
const BASE_PRODUCTS = [
  {
    id:          'p-001',
    isDemoData:  false,
    slug:        'domestic-water-pump-0-5hp',
    name:        'Heavy-Duty Domestic Water Pump 0.5 HP',
    category:    'water-pumps',
    subcategory: 'domestic-pumps',
    brand:       'Kirloskar / Crompton Style',
    model:       'NH-WP-05D',
    price:       2499,
    mrp:         3199,
    unit:        'piece',
    images:      ['assets/products/p-001.jpg'],
    description: 'High performance domestic regenerative self-priming water pump engineered for residential water supply, overhead tank filling, and domestic garden watering. Built with 100% copper winding and stainless steel shaft.',
    specs: {
      'Power':          '0.5 HP / 370W',
      'Head Range':     '6 to 32 meters',
      'Flow Rate':      '1800 L/hr',
      'Inlet / Outlet': '25mm x 25mm (1 inch)',
      'Winding':        '100% Copper Winding',
      'Voltage':        '220V - 240V AC, 50Hz',
      'RPM':            '2880 RPM',
      'Weight':         '5.8 kg',
      'Warranty':       '1 Year Manufacturer Warranty',
    },
    variants: [
      { id: 'v1', label: '0.5 HP (Standard)', price: 2499, inStock: true },
      { id: 'v2', label: '1.0 HP (High Head)', price: 3799, inStock: true },
      { id: 'v3', label: '1.5 HP (Commercial)', price: 5299, inStock: true },
    ],
    stock:       18,
    rating:      4.6,
    reviewCount: 34,
    isFeatured:  true,
    isBestseller:true,
    isActive:    true,
    tags:        ['water pump', 'domestic pump', 'motor pump', 'copper motor', 'water motor'],
  },
  {
    id:          'p-002',
    isDemoData:  false,
    slug:        'submersible-borewell-pump-1hp',
    name:        'Stainless Steel Submersible Borewell Pump 1 HP',
    category:    'water-pumps',
    subcategory: 'submersible-pumps',
    brand:       'AquaTech Pro',
    model:       'NH-SP-100',
    price:       6799,
    mrp:         8500,
    unit:        'piece',
    images:      ['assets/products/p-002.jpg'],
    description: '4-inch oil-filled stainless steel submersible pump for deep borewells. Delivers steady, high pressure water output with minimal power consumption. Suitable for farms, independent houses, and multi-storey apartments.',
    specs: {
      'Power':          '1.0 HP / 750W',
      'Head Range':     '20 to 90 meters (65-300 ft)',
      'Flow Rate':      '2400 L/hr',
      'Pump Diameter':  '100mm (4 inch)',
      'Stages':         '10 Stage Impeller',
      'Voltage':        '180V - 240V AC, 50Hz',
      'Construction':   'SS 304 Grade Body',
      'Weight':         '11.5 kg',
      'Warranty':       '2 Years Replacement Warranty',
    },
    variants: [
      { id: 'v1', label: '1.0 HP - 10 Stages', price: 6799, inStock: true },
      { id: 'v2', label: '1.5 HP - 14 Stages', price: 8499, inStock: true },
    ],
    stock:       9,
    rating:      4.8,
    reviewCount: 22,
    isFeatured:  true,
    isBestseller:false,
    isActive:    true,
    tags:        ['submersible pump', 'borewell pump', 'deep well pump', '4 inch pump', 'stainless steel pump'],
  },
  {
    id:          'p-003',
    isDemoData:  false,
    slug:        'cpvc-hot-cold-water-pipe',
    name:        'CPVC Class 1 (SDR 11) Hot & Cold Water Pipe',
    category:    'pipes',
    subcategory: 'cpvc-pipes',
    brand:       'Astral / Ashirvad Standard',
    model:       'NH-CPVC-11',
    price:       149,
    mrp:         185,
    unit:        'meter',
    minOrderQty: 3,
    images:      ['assets/products/p-003.jpg'],
    description: 'Chlorinated Polyvinyl Chloride (CPVC) plumbing pipe engineered for potable hot and cold domestic water delivery. Highly resistant to scaling, corrosion, and temperatures up to 93°C.',
    specs: {
      'Material':       'Chlorinated Polyvinyl Chloride (CPVC)',
      'Class':          'Class 1 (SDR 11 - 28 kg/cm²)',
      'Standard':       'IS 15778 / ASTM D2846',
      'Temperature':    'Operating up to 93°C',
      'Color':          'Cream / Off-White with Red Stripe',
      'Standard Length':'3 meters per pipe',
    },
    variants: [
      { id: 'v1', label: '1/2 inch (15mm)', price: 149, inStock: true },
      { id: 'v2', label: '3/4 inch (20mm)', price: 199, inStock: true },
      { id: 'v3', label: '1 inch (25mm)',   price: 289, inStock: true },
      { id: 'v4', label: '1.25 inch (32mm)',price: 389, inStock: true },
    ],
    stock:       320,
    rating:      4.7,
    reviewCount: 45,
    isFeatured:  true,
    isBestseller:true,
    isActive:    true,
    tags:        ['cpvc pipe', 'hot water pipe', 'plumbing pipe', 'drinking water pipe', 'sdr 11'],
  },
  {
    id:          'p-004',
    isDemoData:  false,
    slug:        'upvc-pressure-pipe-1inch',
    name:        'UPVC High Pressure Cold Water Plumbing Pipe',
    category:    'pipes',
    subcategory: 'upvc-pipes',
    brand:       'Supreme / Finolex Type',
    model:       'NH-UPVC-SCH40',
    price:       89,
    mrp:         110,
    unit:        'meter',
    minOrderQty: 3,
    images:      ['assets/products/p-004.jpg'],
    description: 'Unplasticized Polyvinyl Chloride (UPVC) pressure pipe schedule 40 / 80 for cold potable water piping in homes, commercial properties, and residential complexes.',
    specs: {
      'Material':       'Lead-Free 100% Virgin UPVC',
      'Rating':         'Schedule 40 (Heavy Pressure)',
      'Standard':       'ASTM D1785 / IS 4985',
      'Color':          'Clean White',
      'UV Resistance':  'High UV stabilized for external outdoor lines',
      'Length':         '3 meters / piece',
    },
    variants: [
      { id: 'v1', label: '3/4 inch (20mm)', price: 69,  inStock: true },
      { id: 'v2', label: '1 inch (25mm)',   price: 89,  inStock: true },
      { id: 'v3', label: '1.5 inch (40mm)', price: 145, inStock: true },
      { id: 'v4', label: '2 inch (50mm)',   price: 210, inStock: true },
    ],
    stock:       450,
    rating:      4.5,
    reviewCount: 29,
    isFeatured:  false,
    isBestseller:true,
    isActive:    true,
    tags:        ['upvc pipe', 'pvc pipe', 'water pipe', 'pressure pipe', 'cold water'],
  },
  {
    id:          'p-005',
    isDemoData:  false,
    slug:        'brass-pillar-tap-long-body',
    name:        'Solid Brass Long Body Pillar Tap (Chrome Finish)',
    category:    'bathroom-fittings',
    subcategory: 'taps-faucets',
    brand:       'Jaquar / Hindware Grade',
    model:       'NH-TAP-LB01',
    price:       349,
    mrp:         480,
    unit:        'piece',
    images:      ['assets/products/p-005.jpg'],
    description: 'Forged solid brass long-body bib tap equipped with German ceramic disc cartridge and mirror-polish multi-layer chrome finish. Ensures drip-free operation and corrosion resistance for 10+ years.',
    specs: {
      'Body Material':  'Virgin Extruded Brass',
      'Plating':        'Multi-layer Nickel & Chrome Mirror Finish',
      'Cartridge':      'Quarter-Turn Ceramic Disc Valve',
      'Thread Size':    '1/2 inch BSP Standard Inlet',
      'Aerator':        'Neoperl Honeycomb Anti-Splash Aerator',
      'Warranty':       '5 Years Leakage Guarantee',
    },
    variants: [
      { id: 'v1', label: 'Chrome Glossy', price: 349, inStock: true },
      { id: 'v2', label: 'Matte Black',   price: 499, inStock: true },
    ],
    stock:       65,
    rating:      4.6,
    reviewCount: 19,
    isFeatured:  false,
    isBestseller:true,
    isActive:    true,
    tags:        ['tap', 'brass tap', 'pillar tap', 'faucet', 'bib cock', 'bathroom tap'],
  },
  {
    id:          'p-006',
    isDemoData:  false,
    slug:        'cpvc-90-degree-elbow',
    name:        'CPVC 90° Elbow Heavy Pressure Fitting',
    category:    'pipe-fittings',
    subcategory: 'elbows',
    brand:       'Nisha ProFit',
    model:       'NH-FIT-ELB90',
    price:       22,
    mrp:         30,
    unit:        'piece',
    images:      ['assets/products/p-006.jpg'],
    description: 'Precision molded CPVC 90 degree elbow socket fitting for tight directional turns in residential hot and cold water installations.',
    specs: {
      'Material':       'CPVC Resin SDR 11',
      'Connection':     'Socket Weld (Solvent Cement Joint)',
      'Pressure Limit': '28 kg/cm² at 23°C',
      'Temperature':    'Up to 93°C',
      'Standard':       'ASTM D2846',
    },
    variants: [
      { id: 'v1', label: '1/2 inch (15mm)', price: 22, inStock: true },
      { id: 'v2', label: '3/4 inch (20mm)', price: 32, inStock: true },
      { id: 'v3', label: '1 inch (25mm)',   price: 54, inStock: true },
      { id: 'v4', label: '1.5 inch (40mm)', price: 95, inStock: true },
    ],
    stock:       600,
    rating:      4.9,
    reviewCount: 52,
    isFeatured:  false,
    isBestseller:true,
    isActive:    true,
    tags:        ['cpvc elbow', 'pipe fitting', '90 degree elbow', 'elbow joint'],
  },
  {
    id:          'p-007',
    isDemoData:  false,
    slug:        'ptfe-teflon-thread-seal-tape',
    name:        'PTFE Teflon Thread Seal Tape (Pack of 10 Rolls)',
    category:    'plumbing-hardware',
    subcategory: 'sealants',
    brand:       'Nisha SealPro',
    model:       'NH-PTFE-10PK',
    price:       199,
    mrp:         280,
    unit:        'pack',
    images:      ['assets/products/p-007.jpg'],
    description: 'High-density pure PTFE thread seal tape for leak-proof sealing of threaded pipes, water taps, shower arms, valves, and gas connections. Non-toxic and resistant to water, oils, and chemicals.',
    specs: {
      'Quantity':       '10 Rolls per Pack',
      'Width':          '12mm (1/2 inch)',
      'Length':         '10 meters per roll',
      'Thickness':      '0.075mm High Density',
      'Temperature':    '-190°C to +260°C',
    },
    variants: [
      { id: 'v1', label: 'Pack of 10 Rolls', price: 199, inStock: true },
      { id: 'v2', label: 'Pack of 20 Rolls', price: 349, inStock: true },
    ],
    stock:       180,
    rating:      4.9,
    reviewCount: 41,
    isFeatured:  false,
    isBestseller:true,
    isActive:    true,
    tags:        ['ptfe tape', 'teflon tape', 'thread seal tape', 'plumber tape', 'sealant tape'],
  },
  {
    id:          'p-008',
    isDemoData:  false,
    slug:        'overhead-rain-shower-head-8inch',
    name:        'Stainless Steel Overhead Rain Shower 8 inch',
    category:    'bathroom-fittings',
    subcategory: 'showers',
    brand:       'AquaSpa Luxury',
    model:       'NH-SH-RAIN08',
    price:       899,
    mrp:         1450,
    unit:        'piece',
    images:      ['assets/products/p-008.jpg'],
    description: 'Ultra-slim 304 grade stainless steel square overhead rain shower head with silicone anti-clog self-cleaning nozzles and universal swivel ball joint.',
    specs: {
      'Size':           '8 inch x 8 inch (200mm x 200mm)',
      'Material':       'SS 304 Stainless Steel',
      'Finish':         'Mirror Chrome Polished',
      'Nozzles':        'Soft Rub-Clean Silicone Jets',
      'Inlet Joint':    'Brass Swivel Ball Connector (1/2 inch BSP)',
      'Pressure':       'High pressure air-injection technology',
    },
    variants: [
      { id: 'v1', label: '8 inch Chrome Square',   price: 899,  inStock: true },
      { id: 'v2', label: '10 inch Chrome Square',  price: 1199, inStock: true },
      { id: 'v3', label: '8 inch Matte Black',     price: 1049, inStock: true },
    ],
    stock:       35,
    rating:      4.7,
    reviewCount: 38,
    isFeatured:  true,
    isBestseller:false,
    isActive:    true,
    tags:        ['shower head', 'rain shower', 'overhead shower', 'bathroom shower', 'luxury shower'],
  },
  {
    id:          'p-009',
    isDemoData:  false,
    slug:        'automatic-water-pressure-booster-pump',
    name:        'Automatic Water Pressure Booster Pump 0.5 HP',
    category:    'water-pumps',
    subcategory: 'booster-pumps',
    brand:       'HydroFlow Automatic',
    model:       'NH-BST-05A',
    price:       4899,
    mrp:         6200,
    unit:        'piece',
    images:      ['assets/products/p-009.jpg'],
    description: 'Smart automatic pressure booster pump with built-in flow sensor. Turns on automatically when any tap is opened and shuts off when closed. Ideal for low-pressure shower heads and geysers in multi-bathroom homes.',
    specs: {
      'Power':          '0.5 HP / 370W',
      'Pressure Boost': 'Up to 2.5 bar',
      'Max Head':       '25 meters',
      'Max Flow':       '2500 L/hr',
      'Auto Sensor':    'Electronic Flow Switch Controller',
      'Noise Level':    'Ultra-quiet under 48 dB',
      'Warranty':       '1.5 Years On-Site Warranty',
    },
    variants: [],
    stock:       12,
    rating:      4.8,
    reviewCount: 16,
    isFeatured:  true,
    isBestseller:false,
    isActive:    true,
    tags:        ['booster pump', 'pressure pump', 'automatic pump', 'shower pressure booster'],
  },
  {
    id:          'p-010',
    isDemoData:  false,
    slug:        'heavy-duty-pipe-wrench-12-inch',
    name:        'Heavy-Duty Forged Steel Pipe Wrench 12 inch',
    category:    'plumbing-hardware',
    subcategory: 'plumbing-tools',
    brand:       'IronGrip Industrial',
    model:       'NH-TOOL-PW12',
    price:       449,
    mrp:         650,
    unit:        'piece',
    images:      ['assets/products/p-010.jpg'],
    description: 'Industrial grade drop-forged carbon steel pipe wrench with hardened induction teeth and smooth self-cleaning knurled adjustment nut. Essential tool for plumbers and DIY home repairs.',
    specs: {
      'Length':         '12 inch (300mm)',
      'Jaw Capacity':   'Up to 50mm (2 inch) Pipe OD',
      'Material':       'High Carbon Drop-Forged Steel',
      'Handle':         'Ductile Cast Iron I-Beam Handle',
      'Finish':         'Anti-rust baked enamel coat',
    },
    variants: [
      { id: 'v1', label: '10 inch Wrench', price: 349, inStock: true },
      { id: 'v2', label: '12 inch Wrench', price: 449, inStock: true },
      { id: 'v3', label: '14 inch Wrench', price: 579, inStock: true },
    ],
    stock:       40,
    rating:      4.6,
    reviewCount: 14,
    isFeatured:  false,
    isBestseller:true,
    isActive:    true,
    tags:        ['pipe wrench', 'plumbing wrench', 'plumber tool', 'heavy duty wrench'],
  },
  {
    id:          'p-011',
    isDemoData:  false,
    slug:        'heavy-duty-brass-ball-valve-1inch',
    name:        'Heavy-Duty Forged Brass Ball Valve 1 inch (Full Bore)',
    category:    'pipe-fittings',
    subcategory: 'valves',
    brand:       'Valvetech Gold',
    model:       'NH-VAL-BV10',
    price:       285,
    mrp:         390,
    unit:        'piece',
    images:      ['assets/products/p-011.jpg'],
    description: 'Full bore forged brass ball valve with chrome-plated brass ball, PTFE seats, and insulated steel lever handle for quarter-turn water shut-off control.',
    specs: {
      'Size':           '1 inch (25mm) Female Threaded',
      'Pressure Rating':'PN 25 (25 bar)',
      'Material':       'Forged CW617N Brass',
      'Handle':         'Vinyl Coated Steel Lever',
      'Standard':       'IS 9890 / BS 5154',
    },
    variants: [
      { id: 'v1', label: '1/2 inch', price: 165, inStock: true },
      { id: 'v2', label: '3/4 inch', price: 215, inStock: true },
      { id: 'v3', label: '1 inch',   price: 285, inStock: true },
      { id: 'v4', label: '1.5 inch', price: 495, inStock: true },
    ],
    stock:       110,
    rating:      4.7,
    reviewCount: 23,
    isFeatured:  false,
    isBestseller:true,
    isActive:    true,
    tags:        ['ball valve', 'brass valve', 'water valve', 'shut off valve', 'pipe fitting'],
  },
  {
    id:          'p-012',
    isDemoData:  false,
    slug:        'two-in-one-wall-mixer-bath',
    name:        'Brass 2-in-1 Wall Mixer with Bend for Hand Shower',
    category:    'bathroom-fittings',
    subcategory: 'taps-faucets',
    brand:       'Jaquar / Cera Class',
    model:       'NH-WM-2IN1',
    price:       2299,
    mrp:         3100,
    unit:        'piece',
    images:      ['assets/products/p-012.jpg'],
    description: 'Premium heavy cast brass wall mixer for hot and cold water blending. Includes L-bend overhead/telephonic shower connector and smooth quarter-turn diverter knobs.',
    specs: {
      'Material':       'Grade A Solid Brass Ingot Casting',
      'Finish':         'Nickel-Chrome Plating (12 Micron)',
      'Inlet Distance': 'Standard 150mm adjustable legs',
      'Cartridges':     'High-grade brass ceramic disc headworks',
      'Warranty':       '7 Years Manufacturer Warranty',
    },
    variants: [],
    stock:       15,
    rating:      4.8,
    reviewCount: 27,
    isFeatured:  true,
    isBestseller:false,
    isActive:    true,
    tags:        ['wall mixer', 'bathroom mixer', 'hot cold mixer', 'brass mixer', 'bath tap'],
  },
  {
    id:          'p-013',
    isDemoData:  false,
    slug:        'hdpe-agriculture-water-pipe-coil',
    name:        'HDPE Agricultural Irrigation Pipe Coil (63mm / 2 inch)',
    category:    'pipes',
    subcategory: 'hdpe-pipes',
    brand:       'Kisan Agro Supreme',
    model:       'NH-HDPE-63PN6',
    price:       3899,
    mrp:         4800,
    unit:        'coil (50 meters)',
    images:      ['assets/products/p-013.jpg'],
    description: 'High Density Polyethylene (HDPE) PE-100 grade flexible coil pipe for farm irrigation, borewell submersible pipe, and underground water supply. Crack, UV, and pressure resistant.',
    specs: {
      'Diameter':       '63mm OD (2 inch)',
      'Length':         '50 Meters Coil',
      'Pressure Class': 'PN 6 (6 kg/cm²)',
      'Grade':          'PE 100 Virgin Polymers',
      'Standard':       'IS 4984 Certified',
    },
    variants: [
      { id: 'v1', label: '50m Coil (63mm)',  price: 3899, inStock: true },
      { id: 'v2', label: '100m Coil (63mm)', price: 7499, inStock: true },
    ],
    stock:       24,
    rating:      4.9,
    reviewCount: 11,
    isFeatured:  false,
    isBestseller:false,
    isActive:    true,
    tags:        ['hdpe pipe', 'irrigation pipe', 'agriculture pipe', 'kisan pipe', 'submersible pipe'],
  },
  {
    id:          'p-014',
    isDemoData:  false,
    slug:        'upvc-equal-tee-fitting',
    name:        'UPVC Equal Tee High Pressure Fitting 1 inch',
    category:    'pipe-fittings',
    subcategory: 'tees',
    brand:       'Nisha ProFit',
    model:       'NH-FIT-TEE10',
    price:       28,
    mrp:         40,
    unit:        'piece',
    images:      ['assets/products/p-014.jpg'],
    description: 'Equal T-junction pipe fitting in rigid UPVC for 3-way water distribution branches in domestic plumbing.',
    specs: {
      'Size':       '1 inch (25mm) Equal 3-way Socket',
      'Material':   'Unplasticized Polyvinyl Chloride',
      'Pressure':   'Schedule 40 High Strength',
      'Joint':      'Solvent Cement Weld',
    },
    variants: [
      { id: 'v1', label: '3/4 inch', price: 20, inStock: true },
      { id: 'v2', label: '1 inch',   price: 28, inStock: true },
      { id: 'v3', label: '1.5 inch', price: 62, inStock: true },
    ],
    stock:       420,
    rating:      4.5,
    reviewCount: 15,
    isFeatured:  false,
    isBestseller:false,
    isActive:    true,
    tags:        ['upvc tee', 'equal tee', 'pipe tee', 'pipe fitting'],
  },
  {
    id:          'p-015',
    isDemoData:  false,
    slug:        'centrifugal-monoblock-pump-1-5hp',
    name:        'Centrifugal Monoblock High Flow Water Pump 1.5 HP',
    category:    'water-pumps',
    subcategory: 'centrifugal-pumps',
    brand:       'Kirloskar / Havells Type',
    model:       'NH-CENT-15H',
    price:       5899,
    mrp:         7400,
    unit:        'piece',
    images:      ['assets/products/p-015.jpg'],
    description: 'High-discharge monoblock centrifugal pump engineered for rapid water transfer from ground level water sumps to overhead storage tanks, construction sites, and agricultural fields.',
    specs: {
      'Power':          '1.5 HP / 1100W',
      'Discharge Flow': '5400 Liters / Hour',
      'Head Range':     '8 to 40 meters',
      'Suction x Del.': '32mm x 25mm (1.25" x 1")',
      'Body':           'Cast Iron Heavy Casing with Copper Winding',
      'Impeller':       'Forged Bronze Impeller',
      'Warranty':       '1 Year Manufacturer Guarantee',
    },
    variants: [],
    stock:       8,
    rating:      4.7,
    reviewCount: 18,
    isFeatured:  true,
    isBestseller:true,
    isActive:    true,
    tags:        ['centrifugal pump', 'monoblock pump', 'high discharge pump', 'commercial pump'],
  },
  {
    id:          'p-016',
    isDemoData:  false,
    slug:        'braided-stainless-steel-connection-hose',
    name:        'Flexible Braided SS 304 Geyser & Basin Connection Pipe (Pack of 2)',
    category:    'plumbing-hardware',
    subcategory: 'hose-pipes',
    brand:       'Nisha FlexPro',
    model:       'NH-HOSE-SS18',
    price:       249,
    mrp:         380,
    unit:        'pack of 2',
    images:      ['assets/products/p-016.jpg'],
    description: 'Heavy duty SS 304 wire braided flexible connection hose pipes for water heaters, geysers, basin mixers, and toilet cisterns. Burst proof up to 10 bar pressure with brass hex nuts.',
    specs: {
      'Length':         '18 inches (45 cm) / 24 inches (60 cm)',
      'Nut Material':   'Heavy Brass Chrome Plated Nuts',
      'Outer Braid':    'SS 304 Stainless Steel Wire Mesh',
      'Inner Tube':     'EPDM Non-Toxic High Temp Rubber',
      'Washer':         'Silicone Leak-Proof O-Rings included',
    },
    variants: [
      { id: 'v1', label: '18 inches (Pack of 2)', price: 249, inStock: true },
      { id: 'v2', label: '24 inches (Pack of 2)', price: 299, inStock: true },
    ],
    stock:       250,
    rating:      4.8,
    reviewCount: 31,
    isFeatured:  false,
    isBestseller:true,
    isActive:    true,
    tags:        ['connection pipe', 'geyser pipe', 'braided hose', 'ss connection pipe', 'plumbing hose'],
  }
];

// Helper to get custom products added via Admin
function getCustomProducts() {
  try {
    const raw = localStorage.getItem('nisha_custom_products_v1');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCustomProducts(products) {
  try {
    localStorage.setItem('nisha_custom_products_v1', JSON.stringify(products));
    // update DEMO_PRODUCTS array in place
    refreshProductsArray();
  } catch (e) {
    console.error('Failed to save custom products:', e);
  }
}

// Global active products list (BASE + CUSTOM)
let DEMO_PRODUCTS = [];

function refreshProductsArray() {
  const custom = getCustomProducts();
  DEMO_PRODUCTS.length = 0;
  DEMO_PRODUCTS.push(...BASE_PRODUCTS, ...custom);
}

// Initial populate
refreshProductsArray();

// ═══════════════════════════════════════════════
// CART STATE & MANAGER
// ═══════════════════════════════════════════════
class CartManager {
  constructor() {
    this.STORAGE_KEY = 'nisha_cart_v1';
    this.items = this._load();
    this._subscribers = [];
  }

  _load() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }

  _save() {
    try { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.items)); }
    catch (e) { console.warn('Cart save failed:', e); }
    this._notify();
  }

  _notify() { this._subscribers.forEach(fn => fn(this.items)); }

  subscribe(fn) {
    this._subscribers.push(fn);
    return () => { this._subscribers = this._subscribers.filter(s => s !== fn); };
  }

  addItem(product, qty = 1, variantId = null) {
    const key = `${product.id}::${variantId || 'default'}`;
    const existing = this.items.find(i => i.key === key);

    let price = product.price;
    let variantLabel = null;
    if (variantId && product.variants && product.variants.length > 0) {
      const v = product.variants.find(v => v.id === variantId);
      if (v) { price = v.price; variantLabel = v.label; }
    }

    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 99);
    } else {
      this.items.push({
        key,
        productId:    product.id,
        name:         product.name,
        slug:         product.slug,
        price,
        unit:         product.unit,
        variantId,
        variantLabel,
        qty,
        image:        product.images?.[0] || null,
        isDemoData:   product.isDemoData || false,
      });
    }
    this._save();
    return this;
  }

  updateQty(key, qty) {
    const item = this.items.find(i => i.key === key);
    if (!item) return this;
    if (qty <= 0) return this.removeItem(key);
    item.qty = Math.min(qty, 99);
    this._save();
    return this;
  }

  removeItem(key) {
    this.items = this.items.filter(i => i.key !== key);
    this._save();
    return this;
  }

  clear() {
    this.items = [];
    this._save();
    return this;
  }

  get count() { return this.items.reduce((s, i) => s + i.qty, 0); }

  get subtotal() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); }

  get deliveryCharge() {
    if (this.items.length === 0) return 0;
    return this.subtotal >= STORE_CONFIG.freeDeliveryAbove ? 0 : STORE_CONFIG.deliveryCharge;
  }

  get total() { return this.subtotal + this.deliveryCharge; }

  formatINR(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency', currency: 'INR', maximumFractionDigits: 0
    }).format(amount);
  }
}

// ═══════════════════════════════════════════════
// WISHLIST STATE & MANAGER
// ═══════════════════════════════════════════════
class WishlistManager {
  constructor() {
    this.STORAGE_KEY = 'nisha_wishlist_v1';
    this.items = this._load();
    this._subscribers = [];
  }

  _load() {
    try { return JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]'); }
    catch { return []; }
  }

  _save() {
    try { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.items)); }
    catch {}
    this._subscribers.forEach(fn => fn(this.items));
  }

  subscribe(fn) { this._subscribers.push(fn); }

  toggle(productId) {
    if (this.has(productId)) {
      this.items = this.items.filter(id => id !== productId);
    } else {
      this.items.push(productId);
    }
    this._save();
  }

  has(productId) { return this.items.includes(productId); }
  get count() { return this.items.length; }

  getAll() {
    return this.items.map(id => DEMO_PRODUCTS.find(p => p.id === id)).filter(Boolean);
  }

  clear() {
    this.items = [];
    this._save();
  }
}

// ═══════════════════════════════════════════════
// USER & ADMIN AUTH MANAGER
// ═══════════════════════════════════════════════
function nhHashPassword(str) {
  const input = 'NH_SEC_803221_' + String(str || '');
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

function nhNormalizePhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  return digits.length > 10 ? digits.slice(-10) : digits;
}

class AuthManager {
  constructor() {
    this.USERS_KEY = 'nisha_users_v2';
    this.STORAGE_KEY = 'nisha_user_v2';
    this.ADMIN_CREDS_KEY = 'nisha_admin_creds_v1';
    this.ADMIN_SESSION_KEY = 'nisha_admin_session_v1';

    this._ensureDefaultAdmin();
    this.user = this._load();
    this.adminSession = this._loadAdminSession();
    this._subscribers = [];
  }

  _guestUser() {
    return {
      id: null,
      name: '',
      phone: '',
      email: '',
      addresses: [],
      isLoggedIn: false,
      memberSince: ''
    };
  }

  _ensureDefaultAdmin() {
    try {
      const existing = localStorage.getItem(this.ADMIN_CREDS_KEY);
      if (!existing) {
        const defaultAdmin = {
          email: 'manish.kumar001aa@gmail.com',
          username: 'admin',
          name: 'Manish Kumar',
          passwordHash: nhHashPassword('Nisha@803221')
        };
        localStorage.setItem(this.ADMIN_CREDS_KEY, JSON.stringify(defaultAdmin));
      } else {
        const parsed = JSON.parse(existing);
        if (parsed && parsed.email === 'manishrajput9211a.m@gmail.com') {
          parsed.email = 'manish.kumar001aa@gmail.com';
          localStorage.setItem(this.ADMIN_CREDS_KEY, JSON.stringify(parsed));
        }
      }
    } catch {}
  }

  _loadUsers() {
    try {
      const raw = localStorage.getItem(this.USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }

  _saveUsers(users) {
    try { localStorage.setItem(this.USERS_KEY, JSON.stringify(users)); }
    catch {}
  }

  _load() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.isLoggedIn) return parsed;
      }
    } catch {}
    return this._guestUser();
  }

  _save() {
    try { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.user)); }
    catch {}
    // Sync logged-in user changes back to registered users registry
    if (this.user && this.user.isLoggedIn && this.user.id) {
      const users = this._loadUsers();
      const idx = users.findIndex(u => u.id === this.user.id);
      if (idx !== -1) {
        users[idx] = Object.assign({}, users[idx], {
          name: this.user.name,
          phone: this.user.phone,
          email: this.user.email,
          addresses: this.user.addresses || []
        });
        this._saveUsers(users);
      }
    }
    this._subscribers.forEach(fn => fn(this.user));
  }

  _loadAdminSession() {
    try {
      const raw = localStorage.getItem(this.ADMIN_SESSION_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return null;
  }

  subscribe(fn) { this._subscribers.push(fn); }

  isLoggedIn() { return !!(this.user && this.user.isLoggedIn); }

  getUser() { return this.user; }

  register({ name, phone, email, password, street = '', pincode = '', city = '', state = '' }) {
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPhone = nhNormalizePhone(phone);

    if (!cleanName || cleanName.length < 2) {
      return { ok: false, message: 'Please enter your full name.' };
    }
    if (!/^\d{10}$/.test(cleanPhone)) {
      return { ok: false, message: 'Please enter a valid 10-digit mobile number.' };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, message: 'Please enter a valid email address.' };
    }
    if (!password || String(password).length < 6) {
      return { ok: false, message: 'Password must be at least 6 characters long.' };
    }

    const users = this._loadUsers();
    if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, message: 'An account with this email already exists. Please login instead.' };
    }
    if (users.some(u => nhNormalizePhone(u.phone) === cleanPhone)) {
      return { ok: false, message: 'An account with this mobile number already exists. Please login instead.' };
    }

    const formattedPhone = `+91 ${cleanPhone.slice(0, 5)} ${cleanPhone.slice(5)}`;
    const addresses = street ? [{
      id: 'addr-' + Date.now(),
      name: cleanName,
      phone: formattedPhone,
      street: String(street).trim(),
      landmark: '',
      city: String(city || STORE_CONFIG.city).trim(),
      state: String(state || STORE_CONFIG.state).trim(),
      pincode: String(pincode || STORE_CONFIG.pincode).trim(),
      isDefault: true
    }] : [];

    const newUser = {
      id: 'usr-' + Date.now(),
      name: cleanName,
      phone: formattedPhone,
      email: cleanEmail,
      passwordHash: nhHashPassword(password),
      addresses,
      memberSince: new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    this._saveUsers(users);

    const { passwordHash, ...safeUser } = newUser;
    this.user = Object.assign({}, safeUser, { isLoggedIn: true });
    this._save();
    return { ok: true, user: this.user };
  }

  loginUser(identifier, password) {
    const cleanId = String(identifier || '').trim();
    if (!cleanId || !password) {
      return { ok: false, message: 'Please enter your email/mobile and password.' };
    }

    const users = this._loadUsers();
    const idLower = cleanId.toLowerCase();
    const idDigits = nhNormalizePhone(cleanId);

    const found = users.find(u =>
      u.email.toLowerCase() === idLower ||
      (idDigits.length === 10 && nhNormalizePhone(u.phone) === idDigits)
    );

    if (!found) {
      return { ok: false, message: 'No customer account found with this email or mobile number.' };
    }
    if (found.passwordHash !== nhHashPassword(password)) {
      return { ok: false, message: 'Incorrect password. Please try again.' };
    }

    const { passwordHash, ...safeUser } = found;
    this.user = Object.assign({}, safeUser, { isLoggedIn: true });
    this._save();
    return { ok: true, user: this.user };
  }

  resetUserPassword(email, phone, newPassword) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPhone = nhNormalizePhone(phone);
    if (!newPassword || String(newPassword).length < 6) {
      return { ok: false, message: 'New password must be at least 6 characters.' };
    }
    const users = this._loadUsers();
    const idx = users.findIndex(u =>
      u.email.toLowerCase() === cleanEmail && nhNormalizePhone(u.phone) === cleanPhone
    );
    if (idx === -1) {
      return { ok: false, message: 'Email and mobile number do not match any registered account.' };
    }
    users[idx].passwordHash = nhHashPassword(newPassword);
    this._saveUsers(users);
    return { ok: true, message: 'Password reset successfully! You can now login.' };
  }

  updateProfile(updates) {
    Object.assign(this.user, updates);
    this._save();
    return this.user;
  }

  addAddress(address) {
    if (!this.user.addresses) this.user.addresses = [];
    if (address.isDefault) {
      this.user.addresses.forEach(a => a.isDefault = false);
    }
    const newAddr = Object.assign({ id: 'addr-' + Date.now() }, address);
    this.user.addresses.push(newAddr);
    this._save();
    return newAddr;
  }

  deleteAddress(id) {
    if (!this.user.addresses) return;
    this.user.addresses = this.user.addresses.filter(a => a.id !== id);
    if (this.user.addresses.length && !this.user.addresses.some(a => a.isDefault)) {
      this.user.addresses[0].isDefault = true;
    }
    this._save();
  }

  login(name, phone, email) {
    this.user.name = name || 'Customer';
    this.user.phone = phone || '';
    this.user.email = email || '';
    this.user.isLoggedIn = true;
    this._save();
  }

  logout() {
    this.user = this._guestUser();
    this._save();
  }

  // ── Admin Authentication ──
  _getAdminCreds() {
    this._ensureDefaultAdmin();
    try {
      return JSON.parse(localStorage.getItem(this.ADMIN_CREDS_KEY));
    } catch { return null; }
  }

  loginAdmin(identifier, password) {
    const cleanId = String(identifier || '').trim().toLowerCase();
    if (!cleanId || !password) {
      return { ok: false, message: 'Please enter admin email/username and password.' };
    }

    const creds = this._getAdminCreds();
    if (!creds) return { ok: false, message: 'Admin credentials unavailable.' };

    const idMatches = cleanId === creds.email.toLowerCase() || cleanId === creds.username.toLowerCase();
    const pwdMatches = nhHashPassword(password) === creds.passwordHash;

    if (!idMatches || !pwdMatches) {
      return { ok: false, message: 'Invalid admin credentials. Please check your email/username and password.' };
    }

    this.adminSession = {
      isLoggedIn: true,
      email: creds.email,
      username: creds.username,
      name: creds.name || 'Store Admin',
      role: 'admin',
      loginAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(this.ADMIN_SESSION_KEY, JSON.stringify(this.adminSession));
    } catch {}
    return { ok: true, admin: this.adminSession };
  }

  isAdminLoggedIn() {
    this.adminSession = this._loadAdminSession();
    return !!(this.adminSession && this.adminSession.isLoggedIn && this.adminSession.role === 'admin');
  }

  getAdmin() {
    this.adminSession = this._loadAdminSession();
    return this.adminSession;
  }

  logoutAdmin() {
    this.adminSession = null;
    try { localStorage.removeItem(this.ADMIN_SESSION_KEY); }
    catch {}
  }

  updateAdminPassword(currentPassword, newPassword) {
    if (!newPassword || String(newPassword).length < 6) {
      return { ok: false, message: 'New password must be at least 6 characters.' };
    }
    const creds = this._getAdminCreds();
    if (!creds || creds.passwordHash !== nhHashPassword(currentPassword)) {
      return { ok: false, message: 'Current admin password is incorrect.' };
    }
    creds.passwordHash = nhHashPassword(newPassword);
    try {
      localStorage.setItem(this.ADMIN_CREDS_KEY, JSON.stringify(creds));
      return { ok: true, message: 'Admin password updated successfully!' };
    } catch {
      return { ok: false, message: 'Failed to save new admin password.' };
    }
  }
}

// ═══════════════════════════════════════════════
// ORDERS MANAGER
// ═══════════════════════════════════════════════
const INITIAL_DEMO_ORDERS = [
  {
    id: 'NH-ORD-98214',
    date: '2026-11-20T10:30:00Z',
    customer: {
      name: 'Rajesh Sharma',
      phone: '+91 98350 12345',
      email: 'rajesh.sharma@example.com',
      address: 'Near Station Road, Barh',
      city: 'Patna',
      state: 'Bihar',
      pincode: '803213'
    },
    items: [
      {
        id: 'p-001',
        name: 'Heavy-Duty Domestic Water Pump 0.5 HP',
        variantLabel: '0.5 HP (Standard)',
        price: 2499,
        qty: 1,
        image: 'assets/products/p-001.jpg'
      },
      {
        id: 'p-006',
        name: 'CPVC 90° Elbow Heavy Pressure Fitting',
        variantLabel: '1/2 inch (15mm)',
        price: 22,
        qty: 4,
        image: 'assets/products/p-006.jpg'
      }
    ],
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    subtotal: 2587,
    deliveryCharge: 0,
    discount: 50,
    total: 2537,
    status: 'Delivered',
    trackingNumber: 'DEL-IN-8831920',
    history: [
      { status: 'Order Placed', time: '20 Nov, 10:30 AM', note: 'Order placed via UPI' },
      { status: 'Confirmed',    time: '20 Nov, 11:15 AM', note: 'Order confirmed and verified' },
      { status: 'Dispatched',   time: '21 Nov, 09:00 AM', note: 'Package dispatched from Raili English Chowk, Barh store' },
      { status: 'Delivered',    time: '22 Nov, 03:45 PM', note: 'Delivered to customer' }
    ]
  },
  {
    id: 'NH-ORD-98240',
    date: '2026-11-22T14:15:00Z',
    customer: {
      name: 'Sunita Devi',
      phone: '+91 94310 54321',
      email: 'sunita.d@example.com',
      address: 'Ward No. 8, Raili English',
      city: 'Barh',
      state: 'Bihar',
      pincode: '803221'
    },
    items: [
      {
        id: 'p-008',
        name: 'Stainless Steel Overhead Rain Shower 8 inch',
        variantLabel: '8 inch Chrome Square',
        price: 899,
        qty: 1,
        image: 'assets/products/p-008.jpg'
      },
      {
        id: 'p-005',
        name: 'Solid Brass Long Body Pillar Tap (Chrome Finish)',
        variantLabel: 'Chrome Glossy',
        price: 349,
        qty: 2,
        image: 'assets/products/p-005.jpg'
      }
    ],
    paymentMethod: 'Cash on Delivery (COD)',
    paymentStatus: 'Pending',
    subtotal: 1597,
    deliveryCharge: 0,
    discount: 0,
    total: 1597,
    status: 'Confirmed',
    trackingNumber: 'DEL-IN-8832044',
    history: [
      { status: 'Order Placed', time: '22 Nov, 02:15 PM', note: 'COD order placed by customer' },
      { status: 'Confirmed',    time: '22 Nov, 03:00 PM', note: 'Order verified by store manager' }
    ]
  }
];

class OrderManager {
  constructor() {
    this.STORAGE_KEY = 'nisha_orders_v2';
    this.orders = this._load();
    this._subscribers = [];
  }

  _load() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    // Seed initial orders
    this._saveOrders(INITIAL_DEMO_ORDERS);
    return [...INITIAL_DEMO_ORDERS];
  }

  _saveOrders(list) {
    try { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list)); }
    catch {}
  }

  _notify() { this._subscribers.forEach(fn => fn(this.orders)); }

  subscribe(fn) { this._subscribers.push(fn); }

  getAll() { return [...this.orders]; }

  getByUser(user) {
    if (!user || !user.isLoggedIn) return [];
    const email = (user.email || '').toLowerCase();
    const phone = nhNormalizePhone(user.phone);
    return this.orders.filter(o => {
      if (o.userId && user.id && o.userId === user.id) return true;
      const oEmail = (o.customer?.email || '').toLowerCase();
      const oPhone = nhNormalizePhone(o.customer?.phone);
      return (email && oEmail === email) || (phone && phone.length === 10 && oPhone === phone);
    });
  }

  getById(orderId) { return this.orders.find(o => o.id === orderId); }

  createOrder(orderData) {
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const orderId = `NH-ORD-${randomSuffix}`;
    const newOrder = Object.assign({
      id: orderId,
      date: new Date().toISOString(),
      status: 'Confirmed',
      trackingNumber: `DEL-IN-${Math.floor(1000000 + Math.random() * 9000000)}`,
      history: [
        { status: 'Order Placed', time: 'Just now', note: `Payment: ${orderData.paymentMethod || 'COD'}` },
        { status: 'Confirmed', time: 'Just now', note: 'Order confirmed successfully' }
      ]
    }, orderData);

    this.orders.unshift(newOrder);
    this._saveOrders(this.orders);
    this._notify();
    return newOrder;
  }

  updateStatus(orderId, newStatus, note = '') {
    const order = this.getById(orderId);
    if (!order) return null;
    order.status = newStatus;
    if (!order.history) order.history = [];
    order.history.push({
      status: newStatus,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      note: note || `Status updated to ${newStatus}`
    });
    this._saveOrders(this.orders);
    this._notify();
    return order;
  }
}

// ═══════════════════════════════════════════════
// REVIEWS MANAGER
// ═══════════════════════════════════════════════
const INITIAL_REVIEWS = [
  {
    productId: 'p-001',
    author: 'Sunil Verma',
    rating: 5,
    date: '2024-10-14',
    title: 'Superb water pressure and very low noise!',
    comment: 'Installed this pump for my 2-storey house. Fills 1000 liter roof tank within 25 minutes. Copper winding build quality is outstanding.',
    verified: true,
  },
  {
    productId: 'p-001',
    author: 'Deepak Singh',
    rating: 4,
    date: '2026-10-28',
    title: 'Good domestic motor pump',
    comment: 'Same-day delivery near Raili English Chowk, Barh. Working without any problems. Highly recommended local hardware store.',
    verified: true,
  },
  {
    productId: 'p-003',
    author: 'Mahesh Contractor',
    rating: 5,
    date: '2026-11-02',
    title: 'Original CPVC pipe material',
    comment: 'I am a plumbing contractor in Barh & Patna area. Genuine SDR 11 CPVC pipes at much better rates than other local market shops.',
    verified: true,
  },
  {
    productId: 'p-008',
    author: 'Anjali Gupta',
    rating: 5,
    date: '2024-11-09',
    title: 'Feels like 5-star hotel shower',
    comment: 'The rain shower flow is so smooth and soothing! High quality stainless steel body with zero water leakage.',
    verified: true,
  }
];

class ReviewsManager {
  constructor() {
    this.STORAGE_KEY = 'nisha_reviews_v1';
    this.reviews = this._load();
  }

  _load() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [...INITIAL_REVIEWS];
  }

  _save() {
    try { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.reviews)); }
    catch {}
  }

  getByProduct(productId) {
    return this.reviews.filter(r => r.productId === productId);
  }

  addReview(productId, review) {
    const entry = Object.assign({
      productId,
      date: new Date().toISOString().split('T')[0],
      verified: true,
    }, review);
    this.reviews.unshift(entry);
    this._save();

    // Update product review count in DEMO_PRODUCTS
    const p = DEMO_PRODUCTS.find(p => p.id === productId);
    if (p) {
      p.reviewCount = (p.reviewCount || 0) + 1;
      const list = this.getByProduct(productId);
      const avg = list.reduce((s, r) => s + r.rating, 0) / list.length;
      p.rating = Math.round(avg * 10) / 10;
    }
    return entry;
  }
}

// ═══════════════════════════════════════════════
// COUPONS & DISCOUNTS
// ═══════════════════════════════════════════════
const AVAILABLE_COUPONS = [
  { code: 'NISHA10',  type: 'percent',  value: 10, minOrder: 499, description: '10% OFF on all orders above ₹499 (Max ₹250)' },
  { code: 'FIRST50',  type: 'flat',     value: 50, minOrder: 399, description: 'Flat ₹50 OFF on orders above ₹399' },
  { code: 'PUMP200',  type: 'flat',     value: 200,minOrder: 2000, description: 'Flat ₹200 OFF on orders above ₹2000' },
  { code: 'FREESHIP', type: 'shipping', value: 99, minOrder: 0,    description: 'Free Shipping on your entire order' },
];

function applyCoupon(code, subtotal) {
  if (!code) return { valid: false, message: 'Please enter a coupon code.' };
  const c = AVAILABLE_COUPONS.find(item => item.code.toUpperCase() === code.trim().toUpperCase());
  if (!c) return { valid: false, message: 'Invalid coupon code. Try NISHA10 or FIRST50.' };
  if (subtotal < c.minOrder) {
    return { valid: false, message: `Coupon requires minimum order of ₹${c.minOrder}.` };
  }

  let discount = 0;
  if (c.type === 'percent') {
    discount = Math.min(Math.round((subtotal * c.value) / 100), 250);
  } else if (c.type === 'flat') {
    discount = Math.min(c.value, subtotal);
  } else if (c.type === 'shipping') {
    discount = STORE_CONFIG.deliveryCharge;
  }

  return {
    valid: true,
    code: c.code,
    discount,
    type: c.type,
    message: `${c.code} applied! Saved ₹${discount}`,
  };
}

// ═══════════════════════════════════════════════
// PRODUCT UTILITIES
// ═══════════════════════════════════════════════
const ProductUtils = {
  discountPct(price, mrp) {
    if (!mrp || mrp <= price) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
  },

  formatINR(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency', currency: 'INR', maximumFractionDigits: 0
    }).format(amount);
  },

  getAll() {
    return DEMO_PRODUCTS.filter(p => p.isActive);
  },

  getByCategory(catId) {
    return DEMO_PRODUCTS.filter(p => p.category === catId && p.isActive);
  },

  search(query) {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return DEMO_PRODUCTS.filter(p =>
      p.isActive && (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.tags && p.tags.some(t => t.includes(q))) ||
        (p.model && p.model.toLowerCase().includes(q)) ||
        (p.description && p.description.toLowerCase().includes(q))
      )
    );
  },

  getFeatured() {
    return DEMO_PRODUCTS.filter(p => p.isFeatured && p.isActive);
  },

  getBestsellers() {
    return DEMO_PRODUCTS.filter(p => p.isBestseller && p.isActive);
  },

  getBySlug(slug) {
    return DEMO_PRODUCTS.find(p => p.slug === slug);
  },

  getById(id) {
    return DEMO_PRODUCTS.find(p => p.id === id);
  },

  getRelated(product, limit = 4) {
    return DEMO_PRODUCTS
      .filter(p => p.id !== product.id && p.category === product.category && p.isActive)
      .slice(0, limit);
  },

  checkPincode(pin) {
    const clean = pin.trim();
    if (!/^\d{6}$/.test(clean)) return { valid: false, message: 'Please enter a valid 6-digit PIN code.' };
    const isServiceable = STORE_CONFIG.servicePincodes.includes(clean);
    if (isServiceable) {
      return {
        valid: true,
        serviceable: true,
        message: `Delivery available in 1-2 business days to ${clean}. Free delivery above ₹${STORE_CONFIG.freeDeliveryAbove}.`
      };
    } else {
      return {
        valid: true,
        serviceable: true,
        message: `Standard delivery available in 3-5 business days to ${clean}.`
      };
    }
  },

  filter(products, filters = {}) {
    let result = [...products];
    if (filters.category)    result = result.filter(p => p.category === filters.category);
    if (filters.subcategory) result = result.filter(p => p.subcategory === filters.subcategory);
    if (filters.minPrice !== undefined && filters.minPrice !== null) {
      result = result.filter(p => p.price >= filters.minPrice);
    }
    if (filters.maxPrice !== undefined && filters.maxPrice !== null) {
      result = result.filter(p => p.price <= filters.maxPrice);
    }
    if (filters.brands && filters.brands.length) {
      result = result.filter(p => filters.brands.includes(p.brand));
    }
    if (filters.inStock) {
      result = result.filter(p => p.stock > 0);
    }
    if (filters.featured) {
      result = result.filter(p => p.isFeatured);
    }

    switch (filters.sort) {
      case 'price-asc':   result.sort((a, b) => a.price - b.price); break;
      case 'price-desc':  result.sort((a, b) => b.price - a.price); break;
      case 'rating':      result.sort((a, b) => b.rating - a.rating); break;
      case 'newest':      result.sort((a, b) => b.id.localeCompare(a.id)); break;
    }
    return result;
  }
};

// ═══════════════════════════════════════════════
// SEARCH SUGGESTIONS
// ═══════════════════════════════════════════════
const SEARCH_SUGGESTIONS = [
  'Domestic water pump',
  'Submersible pump 1 HP',
  'Booster pump',
  'CPVC pipe 1 inch',
  'UPVC pressure pipe',
  'Overhead rain shower',
  'Brass pillar tap',
  'Wall mixer 2-in-1',
  'CPVC 90 degree elbow',
  'Brass ball valve',
  'PTFE teflon tape',
  'Heavy duty pipe wrench',
  'HDPE agricultural pipe',
  'Braided connection pipe',
  'Pipe fitting tee',
];

// ═══════════════════════════════════════════════
// GLOBAL SINGLETON INSTANCES
// ═══════════════════════════════════════════════
const Cart     = new CartManager();
const Wishlist = new WishlistManager();
const Auth     = new AuthManager();
const Orders   = new OrderManager();
const Reviews  = new ReviewsManager();

// Global export namespace
window.NH = {
  STORE_CONFIG,
  saveStoreConfig,
  CATEGORIES,
  DEMO_PRODUCTS,
  getCustomProducts,
  saveCustomProducts,
  refreshProductsArray,
  Cart,
  Wishlist,
  Auth,
  Orders,
  Reviews,
  ProductUtils,
  AVAILABLE_COUPONS,
  applyCoupon,
  SEARCH_SUGGESTIONS,
};
