/* ============================================================

   NEONSERVE — ns-store.js (Supabase Real-Time DB)

   ============================================================ */

'use strict';

window.NS_RATE_CARD_ISSUES = {

  'Electrical': [

    { id: 'elec_1',  title: 'Ceiling Fan Installation',        priceRange: '₹300 – ₹450',  defaultPrice: 375,  remark: 'Customer fan + basic wiring' },

    { id: 'elec_2',  title: 'Ceiling Fan Repair / Speed Fix',  priceRange: '₹200 – ₹350',  defaultPrice: 275,  remark: 'Capacitor, bearing, wiring check' },

    { id: 'elec_3',  title: 'Wall Fan / Exhaust Fan Fitting',  priceRange: '₹250 – ₹400',  defaultPrice: 325,  remark: 'Customer provided' },

    { id: 'elec_4',  title: 'Tube Light / LED Light Fitting',  priceRange: '₹120 – ₹200 per light', defaultPrice: 160, remark: 'Simple point + fitting' },

    { id: 'elec_5',  title: 'Fancy Light / Chandelier Fitting',priceRange: '₹350 – ₹700',  defaultPrice: 525,  remark: 'Size & height dependent' },

    { id: 'elec_6',  title: 'Switch / Socket Replacement',     priceRange: '₹80 – ₹150 per piece', defaultPrice: 115, remark: '5A or 15A normal switch' },

    { id: 'elec_7',  title: 'New Switch Board Installation',   priceRange: '₹600 – ₹1200', defaultPrice: 900,  remark: '4–8 switches (board by customer)' },

    { id: 'elec_8',  title: 'Power Point (15A) Installation',  priceRange: '₹350 – ₹550',  defaultPrice: 450,  remark: 'For AC, geyser, fridge etc.' },

    { id: 'elec_9',  title: 'Fault Finding + Repair',          priceRange: '₹250 – ₹500',  defaultPrice: 375,  remark: 'Per visit (fixed within 1 hour)' },

    { id: 'elec_10', title: 'Full Room Wiring (new points)',   priceRange: '₹900 – ₹1800 per room', defaultPrice: 1350, remark: '4–6 points, labour only' },

    { id: 'elec_11', title: 'Inverter / Battery Connection',   priceRange: '₹600 – ₹1200', defaultPrice: 900,  remark: 'Connection & testing' },

    { id: 'elec_12', title: 'MCB / Main Switch Change',        priceRange: '₹350 – ₹650',  defaultPrice: 500,  remark: 'Customer MCB provided' },

    { id: 'elec_13', title: 'Geyser / AC Wiring & Point',     priceRange: '₹500 – ₹900',  defaultPrice: 700,  remark: 'Heavy duty labour only' },

    { id: 'elec_14', title: 'Motor / Pump Connection',         priceRange: '₹400 – ₹750',  defaultPrice: 575,  remark: 'Connection, testing & safety check' },

  ],

  'Plumbing': [

    { id: 'plum_1', title: 'Tap & Sink Leakage Fix',       priceRange: '₹150 – ₹300', defaultPrice: 200 },
    { id: 'plum_2', title: 'Motor Pump Install/Repair',     priceRange: '₹500 – ₹900', defaultPrice: 700 },
    { id: 'plum_3', title: 'Drain/Pipe Unclogging',         priceRange: '₹300 – ₹600', defaultPrice: 400 },
    { id: 'plum_4', title: 'Flush/Commode Repair',          priceRange: '₹250 – ₹500', defaultPrice: 350 },
    { id: 'plum_5', title: 'Bathroom Fittings Install',     priceRange: '₹350 – ₹600', defaultPrice: 450 },
    { id: 'plum_6', title: 'Water Tank Installation',       priceRange: '₹900 – ₹1500', defaultPrice: 1200 },
    { id: 'plum_7', title: 'Concealed Pipeline Work',       priceRange: '₹1200 – ₹2500', defaultPrice: 1800 }

  ],

  'AC Servicing': [

    { id: 'ac_1', title: 'Split AC Regular Service',   priceRange: '₹399 – ₹599', defaultPrice: 499 },
    { id: 'ac_2', title: 'Window AC Regular Service',  priceRange: '₹299 – ₹499', defaultPrice: 399 },
    { id: 'ac_3', title: 'AC Gas Refill',              priceRange: '₹900 – ₹1500', defaultPrice: 1200 },
    { id: 'ac_4', title: 'PCB Circuit Repair',         priceRange: '₹1000 – ₹2000', defaultPrice: 1500 },
    { id: 'ac_5', title: 'AC Install / Dismantle',     priceRange: '₹600 – ₹1000', defaultPrice: 800 },
    { id: 'ac_6', title: 'Water Leakage Fix',          priceRange: '₹300 – ₹500', defaultPrice: 400 },
    { id: 'ac_7', title: 'Compressor Replacement',     priceRange: '₹2000 – ₹3000', defaultPrice: 2500 }

  ],

  'Carpentry': [

    { id: 'carp_1', title: 'Door Lock/Hinge Fix',          priceRange: '₹150 – ₹350', defaultPrice: 250 },
    { id: 'carp_2', title: 'Furniture Assembly',            priceRange: '₹400 – ₹800', defaultPrice: 600 },
    { id: 'carp_3', title: 'Bed / Sofa Repair',            priceRange: '₹600 – ₹1000', defaultPrice: 800 },
    { id: 'carp_4', title: 'Window Mosquito Net Fix',       priceRange: '₹300 – ₹500', defaultPrice: 400 },
    { id: 'carp_5', title: 'Custom Wardrobe Work',          priceRange: '₹2500 – ₹5000', defaultPrice: 3500 },
    { id: 'carp_6', title: 'Modular Kitchen Repairs',       priceRange: '₹800 – ₹1500', defaultPrice: 1200 },
    { id: 'carp_7', title: 'Wood Polishing',                priceRange: '₹1500 – ₹2500', defaultPrice: 2000 }

  ],

  'Cleaning': [

    { id: 'clean_1', title: '1 BHK Full Deep Clean',     priceRange: '₹1299 – ₹1699', defaultPrice: 1499 },
    { id: 'clean_2', title: '2 BHK Full Deep Clean',     priceRange: '₹1999 – ₹2399', defaultPrice: 2199 },
    { id: 'clean_3', title: '3 BHK Full Deep Clean',     priceRange: '₹2699 – ₹3099', defaultPrice: 2899 }
  ],

  'Refrigerator Repair': [
    { id: 'ref_1', title: 'General Inspection & Service', priceRange: '₹300 – ₹500', defaultPrice: 400 },
    { id: 'ref_2', title: 'Compressor Repair/Replacement', priceRange: '₹1500 – ₹3500', defaultPrice: 2000 },
    { id: 'ref_3', title: 'Gas Refill', priceRange: '₹1200 – ₹2000', defaultPrice: 1500 },
    { id: 'ref_4', title: 'Thermostat Issue', priceRange: '₹500 – ₹1000', defaultPrice: 800 }
  ],

  'Geyser Repair': [
    { id: 'gey_1', title: 'Not Heating Water', priceRange: '₹400 – ₹800', defaultPrice: 600 },
    { id: 'gey_2', title: 'Water Leakage', priceRange: '₹300 – ₹700', defaultPrice: 500 },
    { id: 'gey_3', title: 'Thermostat/Coil Replacement', priceRange: '₹800 – ₹1500', defaultPrice: 1000 },
    { id: 'gey_4', title: 'General Servicing', priceRange: '₹300 – ₹500', defaultPrice: 400 }
  ],

  'Water Purifier Repair': [
    { id: 'ro_1', title: 'Filter Replacement', priceRange: '₹500 – ₹1500', defaultPrice: 1000 },
    { id: 'ro_2', title: 'Membrane Change', priceRange: '₹1200 – ₹2500', defaultPrice: 1800 },
    { id: 'ro_3', title: 'Water Leakage/Motor Issue', priceRange: '₹600 – ₹1200', defaultPrice: 800 },
    { id: 'ro_4', title: 'General RO Servicing', priceRange: '₹350 – ₹600', defaultPrice: 450 }
  ],

  'Washing Machine Repair': [
    { id: 'wash_1', title: 'Not Spinning/Draining', priceRange: '₹500 – ₹1000', defaultPrice: 800 },
    { id: 'wash_2', title: 'Drum/Motor Repair', priceRange: '₹1500 – ₹3000', defaultPrice: 2000 },
    { id: 'wash_3', title: 'Panel/PCB Repair', priceRange: '₹1000 – ₹2500', defaultPrice: 1500 },
    { id: 'wash_4', title: 'General Inspection', priceRange: '₹300 – ₹500', defaultPrice: 400 }

  ],

  'Painting': [

    { id: 'paint_1', title: 'Touch-up & Patch Repair',       priceRange: '₹600 – ₹1000', defaultPrice: 800 },
    { id: 'paint_2', title: 'Single Room Custom Paint',       priceRange: '₹2000 – ₹3000', defaultPrice: 2500 },
    { id: 'paint_3', title: '2 BHK Full Painting',           priceRange: '₹6000 – ₹10000', defaultPrice: 8000 },
    { id: 'paint_4', title: 'Exterior Wall Painting',         priceRange: '₹10000 – ₹15000', defaultPrice: 12000 },
    { id: 'paint_5', title: 'Waterproofing Treatment',        priceRange: '₹2500 – ₹4500', defaultPrice: 3500 },
    { id: 'paint_6', title: 'Door/Window Enamel Paint',       priceRange: '₹1200 – ₹1800', defaultPrice: 1500 }

  ],

  'Residential Relocation': [
    { id: 'move_1', title: '1 BHK Shifting',            priceRange: '₹3500 - ₹5000', defaultPrice: 4000 },
    { id: 'move_2', title: '2 BHK Shifting',            priceRange: '₹5500 - ₹8000', defaultPrice: 6500 },
    { id: 'move_3', title: '3 BHK Shifting',            priceRange: '₹8500 - ₹12000', defaultPrice: 10000 },
    { id: 'move_4', title: 'Mini Truck (Tata Ace)',     priceRange: '₹800 - ₹1500', defaultPrice: 1000, remark: 'Transport only (no labor)' },
    { id: 'move_5', title: 'Labor Only (Loading/Unloading)', priceRange: '₹500 - ₹800', defaultPrice: 600, remark: 'Per person' }
  ],

  'Solar': [
    { id: 'solar_1', title: 'Solar Roof-top Panel Installation', priceRange: '₹3000 – ₹5000', defaultPrice: 4000, remark: 'Full panels & connection setup', warranty: '30–90 days workmanship warranty' },
    { id: 'solar_2', title: 'Solar Inverter / Battery Repair', priceRange: '₹1200 – ₹2500', defaultPrice: 1800, remark: 'Charge controller / battery check', warranty: '15–30 days service warranty' },
    { id: 'solar_3', title: 'Solar Panel General Cleaning & Inspection', priceRange: '₹500 – ₹900', defaultPrice: 600, remark: 'Removal of dust / voltage check', warranty: 'No warranty OR 3-day revisit guarantee' },
    { id: 'solar_4', title: 'General Fault Diagnosis', priceRange: '₹300 – ₹500', defaultPrice: 400, warranty: 'No warranty on diagnosis, only on repaired part/work' }
  ],

  'Water Pump': [
    { id: 'pump_1', title: 'Submersible Motor Pump Repair', priceRange: '₹800 – ₹1500', defaultPrice: 1100, remark: 'Winding, bearing & electrical check' },
    { id: 'pump_2', title: 'Borewell Motor Setup & Install', priceRange: '₹1500 – ₹3000', defaultPrice: 2200, remark: 'Heavy-duty installation' },
    { id: 'pump_3', title: 'Pump Control Panel Replacement', priceRange: '₹500 – ₹1000', defaultPrice: 750, remark: 'Starter / capacitor board change' },
    { id: 'pump_4', title: 'General Service & Pressure Test', priceRange: '₹300 – ₹500', defaultPrice: 400 }
  ]

};

window.NS_SERVICES = [
  { id:'elec',  name:'Electrical',   desc:'Wiring, switchboards, MCB, fans',     icon:'⚡', image:'assets/icons/electrical.png', price:599,  spec:'Electrical'   },
  { id:'plum',  name:'Plumbing',     desc:'Pipe leaks, taps, motors, tanks',     icon:'🔧', image:'assets/icons/plumbing.png', price:499,  spec:'Plumbing'     },
  { id:'ac',    name:'AC Servicing', desc:'Gas refill, filter cleaning, repair', icon:'❄️', image:'assets/icons/ac-service.png', price:899,  spec:'AC Servicing' },
  { id:'carp',  name:'Carpentry',    desc:'Doors, locks, hinges, furniture',     icon:'🪵', image:'assets/icons/carpentry.png', price:699,  spec:'Carpentry'    },
  { id:'clean', name:'Deep Cleaning',desc:'Full home, kitchen, bathroom',        icon:'✨', image:'assets/icons/deep-cleaning.png', price:1499, spec:'Deep Cleaning'     },
  { id:'ref',   name:'Refrigerator Repair', desc:'Cooling issue, gas refill, compressor', icon:'🧊', image:'assets/icons/refrigerator.png', price:400, spec:'Refrigerator Repair' },
  { id:'gey',   name:'Geyser Repair', desc:'Not heating, leakage, thermostat', icon:'🚿', image:'assets/icons/geyser.png', price:400, spec:'Geyser Repair' },
  { id:'ro',    name:'Water Purifier Repair', desc:'Filter change, RO service, leak', icon:'💧', image:'assets/icons/water-purifier.png', price:450, spec:'Water Purifier Repair' },
  { id:'wash',  name:'Washing Machine Repair', desc:'Not spinning, motor, drum issue', icon:'🫧', image:'assets/icons/washing-machine.png', price:400, spec:'Washing Machine Repair' },
  { id:'move',  name:'Residential Relocation', desc:'Home shifting, mini trucks, labor', icon:'🚚', image:'assets/icons/relocation.png', price:1000, spec:'Relocation' },
  { id:'solar', name:'Solar',        desc:'Rooftop panels, invertor, repair',    icon:'☀️', image:'assets/icons/solar.png', price:1899, spec:'Solar' },
  { id:'pump',  name:'Water Pump',   desc:'Motor repair, winding, borewell check',icon:'🚜', image:'assets/icons/pump.png', price:699,  spec:'Water Pump' },
];

window.DEFAULT_MATERIALS_CATALOG = {
  'plum_1': {
    title: 'Tap & Sink Leakage Fix',
    category: 'Plumbing',
    materials: [
      'Taps/faucets (pillar cock, bib cock, mixer)',
      'Tap ke washer',
      'O-ring',
      'Ceramic disc cartridge',
      'Teflon/PTFE tape',
      'Thread seal paste',
      'Flexible SS hose (braided)',
      'Angle valve/stop cock',
      'Sink waste coupling',
      'P-trap/S-trap',
      'Silicone sealant',
      'Plumber ki putty'
    ],
    manufacturers: [
      'Jaquar',
      'Cera',
      'Hindware',
      'Kohler India',
      'Parryware (Roca)',
      'Grohe',
      'Somany',
      'Kerovit',
      'Prayag',
      'Anabond',
      'Pidilite (Fevicol/M-Seal)',
      'Dow Corning'
    ]
  },
  'plum_2': {
    title: 'Motor Pump Install/Repair',
    category: 'Plumbing',
    materials: [
      'Monoblock/submersible/self-priming pump',
      'Foot valve',
      'Non-return valve (NRV)',
      'Suction-delivery pipe (GI/PVC)',
      'Starter panel',
      'Capacitor',
      'Submersible cable',
      'Pressure switch',
      'Pipe clamp/union',
      'Mechanical seal/bearing'
    ],
    manufacturers: [
      'Kirloskar Brothers Ltd',
      'Crompton Greaves',
      'Havells',
      'CRI Pumps',
      'Texmo Industries',
      'V-Guard',
      'Shakti Pumps',
      'KSB Pumps India',
      'Lubi',
      'Usha',
      'Orient',
      'Polycab',
      'KEI',
      'Finolex Cables'
    ]
  },
  'plum_3': {
    title: 'Drain/Pipe Unclogging',
    category: 'Plumbing',
    materials: [
      'PVC/CPVC/SWR pipe aur fittings',
      'Drain rod/plumbing snake',
      'Coupler/elbow/tee/reducer',
      'Solvent cement',
      'Rubber gasket',
      'Gully trap'
    ],
    manufacturers: [
      'Astral Pipes',
      'Supreme Industries',
      'Finolex Industries',
      'Prince Pipes & Fittings',
      'Ashirvad Pipes',
      'Apollo Pipes',
      'Astral Adhesives',
      'Pidilite'
    ]
  },
  'plum_4': {
    title: 'Flush/Commode Repair',
    category: 'Plumbing',
    materials: [
      'Flush tank ki fitting (inlet/outlet/float valve)',
      'Flush cock assembly',
      'Commode seat/hinge',
      'Wax ring/gasket',
      'Cistern fill valve',
      'Flapper valve',
      'Angle valve'
    ],
    manufacturers: [
      'Jaquar',
      'Hindware',
      'Cera',
      'Parryware (Roca)',
      'Kohler India',
      'Geberit',
      'Somany',
      'Kerovit'
    ]
  },
  'plum_5': {
    title: 'Bathroom Fittings Install',
    category: 'Plumbing',
    materials: [
      'Wash basin',
      'Health faucet',
      'Shower set/overhead shower',
      'Diverter',
      'Concealed valve/mixer',
      'CP fitting',
      'Towel rod',
      'Mounting hardware'
    ],
    manufacturers: [
      'Jaquar/Artize',
      'Hindware',
      'Cera',
      'Kohler India',
      'Parryware (Roca Group)',
      'Grohe',
      'Roca',
      'TOTO',
      'Duravit',
      'Somany Ceramics',
      'RAK Ceramics',
      'Vitra',
      'Truflo'
    ]
  },
  'plum_6': {
    title: 'Water Tank Installation',
    category: 'Plumbing',
    materials: [
      'Overhead PVC/HDPE tank',
      'Underground sump/RCC ya PE tank',
      'Ball/float valve',
      'Tank connector',
      'Tank stand',
      'Level indicator'
    ],
    manufacturers: [
      'Sintex',
      'Supreme Industries',
      'Ashirvad',
      'Vectus',
      'Storwel',
      'Plasto',
      'Penguin Tanks',
      'Astral',
      'Prince Pipes',
      'Finolex'
    ]
  },
  'plum_7': {
    title: 'Concealed Pipeline Work',
    category: 'Plumbing',
    materials: [
      'CPVC pipe (hot/cold water line, deewar ke andar)',
      'PPR pipe',
      'Concealed valve/diverter',
      'Pipe clamp',
      'Elbow/tee/coupler fitting',
      'Solvent cement',
      'Concealed cistern box'
    ],
    manufacturers: [
      'Astral Pipes',
      'Ashirvad',
      'Supreme Industries',
      'Finolex',
      'Prince Pipes',
      'Apollo Pipes',
      'Truflo',
      'Ajay Pipes',
      'Vikram Pipes',
      'Geberit'
    ]
  }
};

window.getMaterialsCatalog = function() {
  try {
    const saved = localStorage.getItem('NS_MATERIALS_CATALOG');
    if (saved) {
      const parsed = JSON.parse(saved);
      return Object.assign({}, window.DEFAULT_MATERIALS_CATALOG, parsed);
    }
  } catch(e) { console.error('Error loading materials catalog:', e); }
  return window.DEFAULT_MATERIALS_CATALOG;
};

window.saveMaterialsCatalog = function(catalog) {
  try {
    localStorage.setItem('NS_MATERIALS_CATALOG', JSON.stringify(catalog));
    window.NS_MATERIALS_CATALOG = catalog;
  } catch(e) { console.error('Error saving materials catalog:', e); }
};

window.NS_MATERIALS_CATALOG = window.getMaterialsCatalog();





const NSStore = (() => {



  // ── Supabase config ──────────────────────────────────────────────────────
  // These are the PUBLIC browser-side keys (anon key = safe to be in frontend).
  // They are protected by Supabase Row Level Security (RLS) policies.
  // To rotate: update your Supabase project and replace values here + in Vercel env vars.
  const SUPABASE_URL = window.NS_SUPABASE_URL || 'https://scabvygsdaibzpoeonsm.supabase.co';
  const SUPABASE_KEY = window.NS_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjYWJ2eWdzZGFpYnpwb2VvbnNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NzQ0NzcsImV4cCI6MjA5MjE1MDQ3N30.SdPSAA--6aq_mDc0s1e-PFUzezhinEoI_8hZqvJUfzE';

  // Create Supabase client (requires supabase-js CDN in HTML)
  const supabase = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;



  if (!supabase) {

    console.error('Supabase client not found. Ensure the CDN script is included before ns-store.js.');

  }



  /* ═══════════════════════════════════════════════════════════

     SERVICEMEN

  ═══════════════════════════════════════════════════════════ */

  async function getServicemen() {

    const { data, error } = await supabase.from('servicemen').select('*');

    if (error) { console.error('Error fetching servicemen:', error); return []; }

    return data || [];

  }



  async function getActiveServicemen() {

    const { data, error } = await supabase.from('servicemen').select('*').eq('status', 'active');

    if (error) return [];

    return data || [];

  }



  async function getServicemanById(id) {

    const { data, error } = await supabase.from('servicemen').select('*').ilike('id', id).single();

    if (error) return null;

    return data;

  }



  async function getServicemanByPhone(phone) {

    const { data, error } = await supabase.from('servicemen').select('*').ilike('phone', '%' + phone + '%').single();

    if (error) return null;

    return data;

  }



  async function authenticateServiceman(id, password) {

    const sm = await getServicemanById(id);

    if (!sm || sm.password !== password) return null;

    

    // Auto-generate 9-digit referral code for legacy accounts

    if (!sm.smcode) {

      sm.smcode = Math.floor(100000000 + Math.random() * 900000000).toString();

      await updateServiceman(sm.id, { smcode: sm.smcode });

    }

    return sm;

  }



  async function createServiceman(data) {

    // Check if exists

    const existing = await getServicemanById(data.id);

    if (existing) throw new Error(`Serviceman ID "${data.id}" already exists.`);



    // Phone: must be exactly 10 digits

    const phone = (data.phone || '').replace(/\D/g, '');

    if (phone.length !== 10) throw new Error('Phone number must be exactly 10 digits.');



    // Phone: must be unique — no two servicemen can share the same number

    const { data: phoneCheck } = await supabase.from('servicemen').select('id').ilike('phone', phone).limit(1);

    if (phoneCheck && phoneCheck.length > 0) throw new Error(`Phone number ${phone} is already registered to another serviceman.`);



    // Email: fully optional. Use as-is if provided, store empty if blank.

    // If Supabase has a unique constraint and the email is already taken, show a clear error.

    const email = (data.email || '').trim();





    const newSM = {

      id:       data.id,

      name:     data.name,

      role:     data.role,

      spec:     data.spec,

      phone:    phone,

      email:    email,

      password: data.password,

      pincs:    data.pincs || [],

      slots:    data.slots || [],

      rating:   0,

      jobs:     0,

      joined:   new Date().toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }),

      status:   'active',

      avatar:   (data.name[0] || 'S').toUpperCase(),

      rates:    data.rates || {},

      smcode:   Math.floor(100000000 + Math.random() * 900000000).toString(),

    };



    const { error } = await supabase.from('servicemen').insert([newSM]);

    if (error) {

      if (error.message && error.message.includes('servicemen_email_key')) {

        throw new Error(`Email "${email}" is already used by another serviceman. Please use a different email or leave it blank.`);

      }

      throw new Error('Failed to create serviceman: ' + error.message);

    }

    return newSM;

  }



  async function updateServiceman(id, updates) {

    const { data, error } = await supabase.from('servicemen').update(updates).eq('id', id).select();

    if (error) {
      console.error('updateServiceman Error:', error);
      // If unknown column error, retry without pincs_with_city (graceful degradation)
      if (error.message && error.message.includes('pincs_with_city')) {
        const safeUpdates = { ...updates };
        delete safeUpdates.pincs_with_city;
        const { data: d2, error: e2 } = await supabase.from('servicemen').update(safeUpdates).eq('id', id).select();
        if (e2) { console.error('updateServiceman retry Error:', e2); return false; }
        if (!d2 || d2.length === 0) return false;
        return true;
      }
      return false;
    }

    if (!data || data.length === 0) console.warn('updateServiceman: No rows updated for ID:', id);

    if (!data || data.length === 0) return false;

    return true;

  }



  async function removeServiceman(id) {

    const { error } = await supabase.from('servicemen').delete().eq('id', id);

    if (error) return false;

    return true;

  }



  /* ═══════════════════════════════════════════════════════════

     CUSTOMERS

  ═══════════════════════════════════════════════════════════ */

  async function getCustomers() {

    const { data, error } = await supabase.from('customers').select('*');

    if (error) return [];

    return data || [];

  }



  async function getCustomerByEmail(email) {

    const { data, error } = await supabase.from('customers').select('*').ilike('email', email).single();

    if (error) return null;

    return data;

  }



  async function authenticateCustomer(email, password) {

    const c = await getCustomerByEmail(email);

    if (!c || c.password !== password) return null;

    return c;

  }



  async function createCustomer(data) {

    const existing = await getCustomerByEmail(data.email);

    if (existing) throw new Error('An account with this email already exists.');



    const names  = (data.name || data.firstName + ' ' + (data.lastName || '')).trim();

    // Get count to generate ID

    const { count } = await supabase.from('customers').select('*', { count: 'exact', head: true });

    const nextId = 'CU' + String((count || 0) + 1).padStart(3, '0');



    const newC = {

      id:       nextId,

      name:     names,

      email:    data.email,

      password: data.password,

      phone:    data.phone || '',

      city:     data.city  || 'Mumbai',

      joined:   new Date().toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }),

      status:   'active',

      avatar:   (names[0] || 'U').toUpperCase(),

      orders:   0,

      spent:    0,

    };



    const { error } = await supabase.from('customers').insert([newC]);

    if (error) throw new Error('Failed to create customer: ' + error.message);

    return newC;

  }



  async function updateCustomer(email, updates) {

    const { error } = await supabase.from('customers').update(updates).ilike('email', email);

    if (error) return false;

    return true;

  }



  async function updatePassword(email, newPassword) {

    const { error } = await supabase.from('customers').update({ password: newPassword }).ilike('email', email);

    if (error) return false;

    return true;

  }



  async function deleteCustomer(email) {

    const { error } = await supabase.from('customers').delete().ilike('email', email);

    if (error) return false;

    return true;

  }



  /* ═══════════════════════════════════════════════════════════

     ORDERS / BOOKINGS

  ═══════════════════════════════════════════════════════════ */

  async function getOrders() {

    const { data, error } = await supabase.from('orders').select('*').order('createdAt', { ascending: false });

    if (error) return [];

    return data || [];

  }



  async function getBookingsForCustomer(customerRef) {
    // Supports string (email/id) and object ({ id, email, name, phone }).
    if (!customerRef) return [];

    const refObj = (typeof customerRef === 'object' && customerRef !== null) ? customerRef : null;
    const refStr = refObj ? '' : String(customerRef);

    let c = null;
    if (refObj?.email) {
      c = await getCustomerByEmail(refObj.email);
    } else if (refStr && refStr.includes('@')) {
      c = await getCustomerByEmail(refStr);
    }

    if (!c) {
      const idToFind = refObj?.id || refStr;
      if (idToFind) {
        const { data } = await supabase.from('customers').select('*').eq('id', idToFind).single();
        c = data || null;
      }
    }

    const customerId = c?.id || refObj?.id || null;
    const customerName = c?.name || refObj?.name || [refObj?.firstName, refObj?.lastName].filter(Boolean).join(' ').trim() || null;

    // Primary fetch by exact customerId (most reliable).
    if (customerId) {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('customerId', customerId)
        .order('createdAt', { ascending: false });
      if (!error && Array.isArray(data)) return data;
    }

    if (error) return false;

    return true;

  }



  /* ═══════════════════════════════════════════════════════════

     CUSTOMERS

  ═══════════════════════════════════════════════════════════ */

  async function getCustomers() {

    const { data, error } = await supabase.from('customers').select('*');

    if (error) return [];

    return data || [];

  }



  async function getCustomerByEmail(email) {

    const { data, error } = await supabase.from('customers').select('*').ilike('email', email).single();

    if (error) return null;

    return data;

  }



  async function authenticateCustomer(email, password) {

    const c = await getCustomerByEmail(email);

    if (!c || c.password !== password) return null;

    return c;

  }



  async function createCustomer(data) {

    const existing = await getCustomerByEmail(data.email);

    if (existing) throw new Error('An account with this email already exists.');



    const names  = (data.name || data.firstName + ' ' + (data.lastName || '')).trim();

    // Get count to generate ID

    const { count } = await supabase.from('customers').select('*', { count: 'exact', head: true });

    const nextId = 'CU' + String((count || 0) + 1).padStart(3, '0');



    const newC = {

      id:       nextId,

      name:     names,

      email:    data.email,

      password: data.password,

      phone:    data.phone || '',

      city:     data.city  || 'Mumbai',

      joined:   new Date().toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }),

      status:   'active',

      avatar:   (names[0] || 'U').toUpperCase(),

      orders:   0,

      spent:    0,

    };



    const { error } = await supabase.from('customers').insert([newC]);

    if (error) throw new Error('Failed to create customer: ' + error.message);

    return newC;

  }



  async function updateCustomer(email, updates) {

    const { error } = await supabase.from('customers').update(updates).ilike('email', email);

    if (error) return false;

    return true;

  }



  async function updatePassword(email, newPassword) {

    const { error } = await supabase.from('customers').update({ password: newPassword }).ilike('email', email);

    if (error) return false;

    return true;

  }



  async function deleteCustomer(email) {

    const { error } = await supabase.from('customers').delete().ilike('email', email);

    if (error) return false;

    return true;

  }



  /* ═══════════════════════════════════════════════════════════

     ORDERS / BOOKINGS

  ═══════════════════════════════════════════════════════════ */

  async function getOrders() {

    const { data, error } = await supabase.from('orders').select('*').order('createdAt', { ascending: false });

    if (error) return [];

    return data || [];

  }



  async function getBookingsForCustomer(customerRef) {
    // Supports string (email/id) and object ({ id, email, name, phone }).
    if (!customerRef) return [];

    const refObj = (typeof customerRef === 'object' && customerRef !== null) ? customerRef : null;
    const refStr = refObj ? '' : String(customerRef);

    let c = null;
    if (refObj?.email) {
      c = await getCustomerByEmail(refObj.email);
    } else if (refStr && refStr.includes('@')) {
      c = await getCustomerByEmail(refStr);
    }

    if (!c) {
      const idToFind = refObj?.id || refStr;
      if (idToFind) {
        const { data } = await supabase.from('customers').select('*').eq('id', idToFind).single();
        c = data || null;
      }
    }

    const customerId = c?.id || refObj?.id || null;
    const customerName = c?.name || refObj?.name || [refObj?.firstName, refObj?.lastName].filter(Boolean).join(' ').trim() || null;

    // Primary fetch by exact customerId (most reliable).
    if (customerId) {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('customerId', customerId)
        .order('createdAt', { ascending: false });
      if (!error && Array.isArray(data)) return data;
    }

    // Fallback fetch by customerName for legacy/incomplete rows.
    if (customerName) {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .ilike('customerName', customerName)
        .order('createdAt', { ascending: false });
      if (!error && Array.isArray(data)) return data;
    }

    return [];
  }



  async function getBookingsForServiceman(smId) {
    const { data: assignedOrders, error } = await supabase.from('orders')
      .select('*')
      .eq('smId', smId)
      .order('createdAt', { ascending: false });

    const { data: broadcastOrders } = await supabase.from('orders')
      .select('*')
      .eq('status', 'city_broadcast')
      .order('createdAt', { ascending: false });

    let merged = assignedOrders || [];
    if (broadcastOrders) {
      const matchedBroadcasts = broadcastOrders.filter(o => {
        const cb = o.city_broadcast || {};
        const notified = Array.isArray(cb.notifiedSMs) ? cb.notifiedSMs : [];
        return notified.map(id => String(id).toLowerCase()).includes(String(smId).toLowerCase());
      });
      merged = [...merged, ...matchedBroadcasts];
      merged.sort((a, b) => new Date(b.createdAt || b.created_at) - new Date(a.createdAt || a.created_at));
    }
    return merged;
  }



  async function createBooking(data) {

    // Use caller-provided ID if present (from booking.js), else generate one
    const newId = data.id || ('NB-' + Math.floor(1000 + Math.random() * 9000));
    const nowIso = new Date().toISOString();
    const completionPin = String(Math.floor(1000 + Math.random() * 9000));

    // 1. Fetch territory mapping for pincode
    let zoneType = 'rural'; // Default to rural so unregistered pincodes are allowed out-of-zone
    let baseRate = 10.00; // default rural rate

    try {
      const { data: territory } = await supabase
        .from('pincode_territories')
        .select('*')
        .eq('pincode', data.pincode)
        .single();
      
      if (territory) {
        zoneType = territory.zone_type;
        if (territory.base_commission_override) {
          baseRate = parseFloat(territory.base_commission_override);
        } else if (zoneType === 'rural') {
          baseRate = 10.00; // default rural rate
        } else if (zoneType === 'urban') {
          baseRate = 15.00; // default urban rate
        }
      } else {
        const ruralPresets = ['388001', '388315', '388120', '388430'];
        const urbanPresets = ['110001', '400058', '560001', '600001', '700001'];
        if (urbanPresets.includes(data.pincode)) {
          zoneType = 'urban';
          baseRate = 15.00;
        } else if (ruralPresets.includes(data.pincode)) {
          zoneType = 'rural';
          baseRate = 10.00;
        }
      }
    } catch (e) {
      console.warn("Failed to check pincode territory, using fallback", e);
    }

    // 2. Fetch category commission base rate
    try {
      const { data: catComm } = await supabase
        .from('category_commissions')
        .select('base_rate')
        .eq('category_name', data.service)
        .single();
      
      if (catComm) {
        const { data: territory } = await supabase.from('pincode_territories').select('base_commission_override').eq('pincode', data.pincode).single();
        if (!territory || !territory.base_commission_override) {
          baseRate = parseFloat(catComm.base_rate);
        }
      }
    } catch (e) {
      console.warn("Failed to check category commission", e);
    }

    // 3. Issue + Pincode commission — locked on this order at booking time
    try {
      const serviceName = (data.service || '').trim();
      const issueName = String(data.issue || '').replace(/^Other:\s*/i, '').trim();
      const pinCode = String(data.pincode || '').trim();
      const norm = (s) => String(s || '').trim().toLowerCase();
      const normIssue = (s) => norm(s).replace(/^other:\s*/, '');
      const isStandardIssueRule = (name) => {
        const n = norm(name);
        return n === 'standard' || n === 'default' || n === 'all' || n === '*';
      };

      if (serviceName) {
        const { data: categoryRules } = await supabase
          .from('issue_commission_rules')
          .select('issue_name, pincode, commission_percent')
          .eq('category_name', serviceName);

        const rules = categoryRules || [];
        const issue = normIssue(issueName);
        const pin = pinCode;
        let matchedPercent = null;

        if (issue && rules.length) {
          const pick = (rule) =>
            rule && rule.commission_percent !== undefined && rule.commission_percent !== null
              ? parseFloat(rule.commission_percent)
              : null;

          const exactIssueForPin = rules.find(
            (r) => normIssue(r.issue_name) === issue && String(r.pincode || '').trim() === pin
          );
          matchedPercent = pick(exactIssueForPin);
          if (matchedPercent === null) {
            const exactIssueStandard = rules.find(
              (r) => normIssue(r.issue_name) === issue && !String(r.pincode || '').trim()
            );
            matchedPercent = pick(exactIssueStandard);
          }
        }

        if (matchedPercent === null && rules.length) {
          const categoryStandardForPin = rules.find(
            (r) => isStandardIssueRule(r.issue_name) && String(r.pincode || '').trim() === pin
          );
          matchedPercent = pick(categoryStandardForPin);
        }
        if (matchedPercent === null && rules.length) {
          const categoryStandard = rules.find(
            (r) => isStandardIssueRule(r.issue_name) && !String(r.pincode || '').trim()
          );
          matchedPercent = pick(categoryStandard);
        }

        if (matchedPercent !== null) {
          baseRate = matchedPercent;
        }
      }
    } catch (e) {
      console.warn('Failed to check issue commission rule, using fallback rate.', e);
    }

    const hasMitr = data.neonMitrId ? true : false;
    const mitrIdVal = hasMitr ? data.neonMitrId : null;

    // ── Model 1 + Model 3 Dynamic Commission Engine ─────────────────────────
    // Tier A: Full 50% Split  → Mitr's ASSIGNED rural pincode
    // Tier B: 5% / Flat ₹5   → OUT-OF-ZONE rural (referral bonus)
    // Tier C: ₹0.00           → Urban, unknown, or unregistered pincode
    // ─────────────────────────────────────────────────────────────────────────
    let mitrCommission = 0.00;
    let mitrCommissionType = 'none'; // 'full_split' | 'referral' | 'none'

    if (hasMitr && zoneType === 'rural') {
      // Fetch Mitr's assigned pincodes from DB to determine Tier A vs Tier B
      let assignedPincodes = [];
      try {
        const { data: mitrProfile } = await supabase
          .from('neon_mitrs')
          .select('assigned_pincodes')
          .eq('id', data.neonMitrId)
          .single();
        if (mitrProfile && Array.isArray(mitrProfile.assigned_pincodes)) {
          assignedPincodes = mitrProfile.assigned_pincodes;
        }
      } catch (e) {
        console.warn('Could not fetch Mitr assigned pincodes, using fallback presets.', e);
        // Fallback: pilot rural presets treated as assigned
        assignedPincodes = ['388001', '388315', '388120', '388430'];
      }

      const isAssignedPincode = assignedPincodes.includes(String(data.pincode));

      if (isAssignedPincode) {
        // Tier A — Full 50% Split Commission (assigned territory)
        mitrCommission = parseFloat(((data.amount * (baseRate / 100)) / 2).toFixed(2));
        mitrCommissionType = 'full_split';
      } else {
        // Tier B — Out-of-Zone Referral Bonus (Model 1: 5% or Flat ₹5)
        if (data.amount > 100) {
          mitrCommission = parseFloat((data.amount * 0.05).toFixed(2)); // 5% of booking amount
        } else {
          mitrCommission = 5.00; // Flat ₹5 for bookings ≤ ₹100
        }
        mitrCommissionType = 'referral';
      }
    }
    // Tier C — Urban / Unknown pincode: mitrCommission stays 0.00

    const fullOrder = {
      id:                      newId,
      vehicleType:             data.vehicleType  || null,
      customerId:              data.customerId   || null,
      customerName:            data.customerName || '',
      smId:                    data.smId         || null,
      smName:                  data.smName       || 'Pending',
      service:                 data.service      || '',
      issue:                   data.issue        || '',
      icon:                    data.icon         || '🏠',
      type:                    data.type         || 'Standard',
      date:                    data.date         || '',
      time:                    data.time         || '',
      pincode:                 data.pincode      || '',
      area:                    data.area         || '',
      address:                 data.address      || '',
      drop_address:            data.dropAddress  || null,
      drop_city:               data.dropCity     || null,
      drop_state:              data.dropState    || null,
      drop_pincode:            data.dropPincode  || null,
      amount:                  data.amount       || 0,
      status:                  data.smId ? 'assigned' : 'pending',
      createdAt:               nowIso,
      assignedAt:              nowIso,
      payment:                 'Pending',
      completion_pin:          completionPin,
      neon_mitr_id:            mitrIdVal,
      category_name:           data.service      || 'Electrical',
      base_commission_percent: baseRate,
      mitr_commission_earned:  mitrCommission,
    };

    // Fallbacks for older/partial schemas where some columns do not exist.
    const baseOrder = {
      id:                      newId,
      customerId:              data.customerId   || null,
      customerName:            data.customerName || '',
      smId:                    data.smId         || null,
      smName:                  data.smName       || 'Pending',
      service:                 data.service      || '',
      issue:                   data.issue        || '',
      icon:                    data.icon         || '🏠',
      type:                    data.type         || 'Standard',
      date:                    data.date         || '',
      time:                    data.time         || '',
      pincode:                 data.pincode      || '',
      area:                    data.area         || '',
      address:                 data.address      || '',
      amount:                  data.amount       || 0,
      status:                  data.smId ? 'assigned' : 'pending',
      assignedAt:              nowIso,
      payment:                 'Pending',
      completion_pin:          completionPin,
      neon_mitr_id:            mitrIdVal,
      category_name:           data.service      || 'Electrical',
      base_commission_percent: baseRate,
      mitr_commission_earned:  mitrCommission,
    };

    const payloadAttempts = [
      fullOrder,
      { ...baseOrder, createdAt: nowIso },
      { ...baseOrder, created_at: nowIso },
      baseOrder,
    ];

    let lastError = null;
    for (const payload of payloadAttempts) {
      const { error } = await supabase.from('orders').insert([payload]);
      if (!error) {
        lastError = null;
        break;
      }
      lastError = error;
    }

    if (lastError) throw new Error('Failed to create booking: ' + lastError.message);



    // Update customer stats

    if (data.customerId) {

      const { data: cust } = await supabase.from('customers').select('orders, spent').eq('id', data.customerId).single();

      if (cust) {

        await supabase.from('customers').update({

          orders: (cust.orders || 0) + 1,

          spent: (cust.spent || 0) + (data.amount || 0)

        }).eq('id', data.customerId);

      }

    }

    // ── Fix #1: Notify the assigned SM immediately after booking is created ──
    // Without this, SMs only learned about bookings via Realtime (only works
    // if their dashboard tab was already open) — leading to missed bookings.
    if (data.smId) {
      await pushSmNotification(
        data.smId,
        `📨 New booking assigned to you! Order ${newId} — ${data.service || 'Service'} for ${data.customerName || 'a customer'} on ${data.date || 'the scheduled date'}. Open your dashboard to accept.`
      ).catch(() => {});
    }

    return fullOrder;

  }



  async function updateOrderStatus(orderId, updates) {

    const { error } = await supabase.from('orders').update(updates).eq('id', orderId);

    if (error) throw new Error('DB update failed: ' + error.message);

    return true;

  }



  // ── Estimate / bargain pricing (service fee only; travel + material fixed) ──

  function estimateTravel(est) {
    const t = Number(est?.travel);
    return Number.isFinite(t) && t >= 0 ? t : 25;
  }

  function estimateMaterial(est) {
    const m = Number(est?.material);
    return Number.isFinite(m) && m >= 0 ? m : 0;
  }

  function estimateService(est) {
    const s = Number(est?.service);
    return Number.isFinite(s) && s >= 0 ? s : 0;
  }

  function computeEstimateTotal(est) {
    return estimateTravel(est) + estimateMaterial(est) + estimateService(est);
  }

  /** Legacy orders may have stored full total in bargain fields — normalize to service fee */
  function normalizeToServiceCharge(amount, est) {
    const amt = Number(amount);
    if (!Number.isFinite(amt)) return 0;
    const travel = estimateTravel(est);
    const material = estimateMaterial(est);
    const service = estimateService(est);
    const total = travel + material + service;
    if (amt > service + 0.01 && amt >= total - 0.01) {
      return Math.max(0, Math.round((amt - travel - material) * 100) / 100);
    }
    return amt;
  }

  function resolveAgreedServiceCharge(order) {
    if (!order) return 0;
    const est = order.estimate || {};
    if (order.counterBargain !== null && order.counterBargain !== undefined && order.counterBargain !== '') {
      return normalizeToServiceCharge(order.counterBargain, est);
    }
    if (order.bargainAmount !== null && order.bargainAmount !== undefined && order.bargainAmount !== '') {
      return normalizeToServiceCharge(order.bargainAmount, est);
    }
    return estimateService(est);
  }

  function resolveAgreedOrderTotal(order) {
    const est = order.estimate || {};
    return estimateTravel(est) + estimateMaterial(est) + resolveAgreedServiceCharge(order);
  }

  /** Commission is taken on service charge only — not travel or materials. */
  function resolveCommissionServiceCharge(order) {
    if (!order) return 0;
    const fp = order.final_price;
    if (fp && fp.service !== undefined && fp.service !== null && fp.service !== '') {
      const svc = Number(fp.service);
      if (Number.isFinite(svc) && svc >= 0) return svc;
    }
    return resolveAgreedServiceCharge(order);
  }

  function randomFourDigitPin() {
    return String(Math.floor(1000 + Math.random() * 9000));
  }

  /** Service charge locked/decided for cancellation fee calculation. */
  function resolveDecidedServiceCharge(order) {
    if (!order) return 0;
    const fromCommission = resolveCommissionServiceCharge(order);
    if (fromCommission > 0) return fromCommission;
    const est = order.estimate || {};
    return estimateService(est);
  }

  /**
   * Customer pays: travel + 50% service.
   * NeonServe: 25% service | Serviceman: travel + 25% service.
   */
  function computeCancellationCharges(order) {
    const travel = estimateTravel(order?.estimate);
    const service = Math.max(0, resolveDecidedServiceCharge(order));
    const serviceHalf = Math.round(service * 0.5 * 100) / 100;
    const neonserveAmount = Math.round(service * 0.25 * 100) / 100;
    const smAmount = Math.round((travel + service * 0.25) * 100) / 100;
    const customerCharge = Math.round((travel + serviceHalf) * 100) / 100;
    return {
      travel,
      service,
      service_half: serviceHalf,
      customer_charge: customerCharge,
      neonserve_amount: neonserveAmount,
      sm_amount: smAmount,
    };
  }

  function orderCountsTowardCommissionBatch(order) {
    if (!order) return false;
    if (order.type && (String(order.type).toLowerCase().includes('hostel') || String(order.type).toLowerCase().includes('pg'))) {
      return false;
    }
    if (order.status === 'completed') return true;
    if (order.status === 'cancelled') {
      const c = order.cancellation;
      return !!(c && c.type === 'paid' && (c.customer_charge > 0 || c.neonserve_amount > 0));
    }
    return false;
  }

  function resolveOrderBatchServiceAmount(order) {
    if (order?.status === 'cancelled' && order.cancellation?.service != null) {
      return Number(order.cancellation.service) || 0;
    }
    return resolveCommissionServiceCharge(order);
  }

  function resolveOrderBatchCommissionAmount(order, commRates) {
    if (order?.status === 'cancelled' && order.cancellation?.neonserve_amount != null) {
      return Number(order.cancellation.neonserve_amount) || 0;
    }
    const svcAmt = resolveCommissionServiceCharge(order);
    const r = (order.base_commission_percent !== undefined && order.base_commission_percent !== null)
      ? parseFloat(order.base_commission_percent)
      : ((commRates[order.service] !== undefined) ? commRates[order.service] : (commRates.default || 3));
    return Math.round((svcAmt * ((r || 0) / 100)) * 100) / 100;
  }

  async function cancelBookingFree(orderId, reason) {
    const now = new Date().toISOString();
    return updateOrderStatus(orderId, {
      status: 'cancelled',
      cancel_reason: reason,
      cancelled_at: now,
      cancellation: {
        type: 'free',
        reason,
        customer_charge: 0,
        initiated_at: now,
        settled_at: now,
      },
    });
  }

  async function initiatePaidCancellation(orderId, reason) {
    const { data: order, error } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (error || !order) throw new Error('Order not found');
    const charges = computeCancellationCharges(order);
    const pin = randomFourDigitPin();
    const now = new Date().toISOString();
    const cancellation = {
      type: 'paid',
      reason,
      ...charges,
      pin,
      payment: 'Pending',
      initiated_at: now,
    };
    await updateOrderStatus(orderId, {
      status: 'awaiting_cancellation_payment',
      cancel_reason: reason,
      cancellation_pin: pin,
      cancellation,
    });
    if (order.smId) {
      await pushSmNotification(
        order.smId,
        `Customer requested cancellation for ${orderId}. Charge ₹${charges.customer_charge} (travel + 50% service).`
      );
    }
    return { ...charges, pin };
  }

  async function markCancellationPaymentOffline(orderId) {
    const { data: order, error } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (error || !order) throw new Error('Order not found');
    if (order.status !== 'awaiting_cancellation_payment') throw new Error('Not awaiting cancellation payment');
    const cancellation = {
      ...(order.cancellation || {}),
      payment: 'Pending (Offline)',
    };
    await updateOrderStatus(orderId, { cancellation });
    if (order.smId) {
      await pushSmNotification(
        order.smId,
        `Collect ₹${cancellation.customer_charge || 0} for cancellation on ${orderId}, then enter the customer's 4-digit PIN.`
      );
    }
    return order.cancellation_pin || cancellation.pin;
  }

  async function finalizeCancellation(orderId, paymentLabel) {
    const { data: order, error } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (error || !order) throw new Error('Order not found');
    const now = new Date().toISOString();
    const cancellation = {
      ...(order.cancellation || {}),
      payment: paymentLabel,
      settled_at: now,
    };
    await updateOrderStatus(orderId, {
      status: 'cancelled',
      cancelled_at: now,
      cancellation,
    });
    const finalized = normalizeOrderRow({ ...order, status: 'cancelled', cancellation, cancelled_at: now });
    if (finalized.smId) {
      await checkAndGenerateCommission(finalized.smId, finalized.smName || 'Serviceman', finalized);
    }
    return true;
  }

  async function markCancellationPaymentOnline(orderId) {
    return finalizeCancellation(orderId, 'Paid (Online)');
  }

  async function confirmCancellationWithPin(orderId, pin, smId) {
    const { data: order, error } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (error || !order) throw new Error('Order not found');
    if (String(order.smId) !== String(smId)) throw new Error('Not authorized for this booking');
    if (order.status !== 'awaiting_cancellation_payment') throw new Error('Booking is not awaiting cancellation payment');
    const expected = String(order.cancellation_pin || order.cancellation?.pin || '');
    if (!expected || String(pin).trim() !== expected) throw new Error('Incorrect cancellation PIN');
    const pay = order.cancellation?.payment || '';
    if (pay !== 'Pending (Offline)' && pay !== 'Pending') {
      throw new Error('Offline cancellation payment was not selected by customer');
    }
    return finalizeCancellation(orderId, 'Paid (Offline)');
  }



  async function submitEstimate(orderId, estimateData) {

    return updateOrderStatus(orderId, {

      status: 'estimated',

      estimate: estimateData,

      bargainAmount: null,
      counterBargain: null,

    });

  }



  async function submitBargain(orderId, amount) {
    // amount = customer's offered service fee (not total bill)

    return updateOrderStatus(orderId, {

      status: 'bargaining',

      bargainAmount: amount

    });

  }



  async function acceptEstimate(orderId) {

    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();

    if (!order) return false;

    const est = order.estimate || {};
    const agreedService = resolveAgreedServiceCharge(order);
    const travel = estimateTravel(est);
    const material = estimateMaterial(est);
    const finalAmount = travel + material + agreedService;
    const updatedEstimate = {
      ...est,
      travel,
      material,
      service: agreedService,
      total: finalAmount,
      agreed_service_locked: true,
    };

    return updateOrderStatus(orderId, {
      status: 'estimate_accepted',
      amount: finalAmount,
      estimate: updatedEstimate,
    });
  }

  async function markServicemanArrived(orderId) {
    return updateOrderStatus(orderId, {
      status: 'awaiting_arrival_confirm',
      arrival_status: 'sm_claimed',
    });
  }

  async function confirmCustomerArrival(orderId, arrived) {
    if (arrived) {
      return updateOrderStatus(orderId, {
        status: 'arrival_confirmed',
        arrival_status: 'customer_confirmed',
      });
    }
    return updateOrderStatus(orderId, {
      status: 'arrival_disputed',
      arrival_status: 'customer_declined',
    });
  }

  async function reconfirmServicemanAtSite(orderId) {
    return updateOrderStatus(orderId, {
      status: 'awaiting_arrival_confirm',
      arrival_status: 'sm_reconfirmed',
    });
  }

  async function submitFinalPrice(orderId, finalPriceData) {
    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();
    const travel = Number(finalPriceData?.travel) || (order ? estimateTravel(order.estimate) : 25);
    let service = Number(finalPriceData?.service) || 0;
    if (order) {
      const agreed = resolveAgreedServiceCharge(order);
      if (agreed > 0) service = agreed;
    }
    const materials = Array.isArray(finalPriceData?.materials) ? finalPriceData.materials : [];
    const materialTotal = materials.reduce((s, m) => s + (Number(m.price) || 0), 0);
    const total = travel + materialTotal + service;
    const payload = {
      ...finalPriceData,
      travel,
      service,
      materialTotal,
      total,
    };
    return updateOrderStatus(orderId, {
      status: 'final_price_sent',
      final_price: payload,
      amount: total,
      payment: 'Pending',
    });
  }

  async function markOrderPaymentComplete(orderId, paymentMode) {
    const payment =
      paymentMode === 'online' ? 'Paid (Online)' : 'Pending (Offline)';
    return updateOrderStatus(orderId, {
      payment,
      status: 'awaiting_completion',
    });
  }

  async function declineBargainAndReassign(orderId, smId, reason) {

    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();

    if (!order) return false;

    const logEntry = { smId: smId, smName: order.smName, reason: reason, date: new Date().toISOString(), lastBargain: order.bargainAmount };

    // ── PREFERRED BOOKING: Fallback to Standard ──
    const isPreferred = (order.type || '').toLowerCase().includes('preferred') ||
                        (order.type || '').includes('⭐');

    if (isPreferred) {
      await pushSmNotification(smId,
        `ℹ️ You have declined or timed out the Preferred booking (${orderId}). The system is initiating a City Broadcast.`
      ).catch(() => {});

      // Instead of converting to Standard and cascading, immediately trigger City Broadcast
      order.type = '✅ Standard';
      const extraUpdates = {
        type: '✅ Standard',
        preferred_transfer_note: 'Your preferred service professional declined the booking or timed out. We are broadcasting it to all available professionals in your city.',
        preferred_no_sm_pending: false,
        rejectionLog: Array.isArray(order.rejectionLog) ? [...order.rejectionLog, { smId, smName: order.smName, reason: reason || 'Preferred SM declined/timeout', date: new Date().toISOString() }] : [{ smId, smName: order.smName, reason: reason || 'Preferred SM declined/timeout', date: new Date().toISOString() }]
      };
      await supabase.from('orders').update({ ...extraUpdates, status: 'pending', smId: null, smName: 'Pending' }).eq('id', order.id);
      
      // Call triggerCityBroadcast directly. The target pool keeps the panel limits as requested.
      return await triggerCityBroadcast(order.id, null, order.pincode);
    }

    // ── CITY BROADCAST: SM declining a city_broadcast order ──
    if (order.status === 'city_broadcast') {
      const cb = order.city_broadcast || {};
      const rejectedSmIds = Array.isArray(cb.rejectedSmIds) ? [...cb.rejectedSmIds] : [];
      const notifiedSMs   = Array.isArray(cb.notifiedSMs)   ? [...cb.notifiedSMs]   : [];
      // Add to rejected list (no duplicates)
      if (!rejectedSmIds.includes(smId)) rejectedSmIds.push(smId);
      // Remove their estimate if they had one
      const estimates = (Array.isArray(cb.estimates) ? cb.estimates : []).filter(e => e.smId !== smId);
      const updatedCb = { ...cb, rejectedSmIds, estimates };

      // Check if ALL notified SMs have now rejected
      const allRejected = notifiedSMs.length > 0 && notifiedSMs.every(id => rejectedSmIds.includes(id));

      if (allRejected) {
        // Auto-cancel — every SM in city rejected
        const wasPreferred = !!order.preferred_transfer_note;
        const cancellation_reason = wasPreferred 
          ? 'your preferred service proffesional was rejct your booking because of some reason so we started city broadcast but all service provider are busy so your booking is auto cancelled , sorry for inconvience'
          : 'All service professionals are busy, therefore your request is being auto-cancelled. Sorry for the inconvenience.';

        await updateOrderStatus(orderId, {
          status: 'cancelled',
          smId: null,
          smName: 'Cancelled',
          city_broadcast: updatedCb,
          cancellation_reason,
        });
        return { cancelled: true, reason: 'all_rejected' };
      }

      // Still some SMs remaining — just update the broadcast JSONB
      await supabase.from('orders').update({ city_broadcast: updatedCb }).eq('id', orderId);
      return { updated: true, remainingSMs: notifiedSMs.length - rejectedSmIds.length };
    }

    // ── CITY BROADCAST LOOP: FFF Winner Failed / Customer Rejected Estimate ──
    if (order.city_broadcast && order.city_broadcast.notifiedSMs && order.status !== 'city_broadcast') {
      const cb = order.city_broadcast;
      const rejectedSmIds = Array.isArray(cb.rejectedSmIds) ? [...cb.rejectedSmIds] : [];
      if (!rejectedSmIds.includes(smId)) rejectedSmIds.push(smId);
      
      // Update order to reflect the failure
      await supabase.from('orders').update({
        city_broadcast: { ...cb, rejectedSmIds }
      }).eq('id', orderId);

      // Re-trigger the city broadcast to notify the remaining professionals!
      await triggerCityBroadcast(orderId, null, cb.excludedPincode);
      return { re_broadcasted: true };
    }

    // ── STANDARD: 3-strike rule + 5-Tier sort + City Broadcast ──
    if ((order.type || '').includes('Standard')) {
      return await findNextStandardCandidateOrBroadcast(order, smId, order.smName, logEntry.reason);
    }

    // ── INSTANT: existing random reassignment ──
    const { data: activeSMs } = await supabase.from('servicemen').select('*').eq('status', 'active');

    const candidates = (activeSMs || []).filter(s =>
      s.is_online !== false &&
      s.spec === order.service &&
      (s.pincs.includes(order.pincode) || s.pincs.length === 0) &&
      (s.slots.includes(order.time) || order.time === '—' || s.slots.length === 0) &&
      (order.service === 'Relocation' && order.vehicleType ? s.vehicle === order.vehicleType : true) &&
      s.id !== smId
    );

    let newSmId = '';
    let newSmName = 'Pending';
    let newStatus = 'pending';

    if (candidates.length > 0) {
      const nextSM = candidates[Math.floor(Math.random() * candidates.length)];
      newSmId = nextSM.id;
      newSmName = nextSM.name;
      newStatus = 'assigned';
    }

    const rejectionLog = order.rejectionLog || [];
    rejectionLog.push(logEntry);

    return updateOrderStatus(orderId, {
      rejectionLog,
      smId: newSmId,
      smName: newSmName,
      status: newStatus,
      assignedAt: newSmId ? new Date().toISOString() : null,
      estimate: null,
      bargainAmount: null,
      counterBargain: null,
    });

  }

  // ── SMART CASCADING AUTO-REASSIGNMENT ENGINE ──
  // Called when a serviceman doesn't accept within 10 minutes.
  // For Standard bookings, uses the 3-strike rule + 5-Tier sort.
  async function autoReassignExpiredOrder(orderId) {
    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (!order) return false;

    // Only act on orders stuck in 'assigned' state (not yet accepted)
    if (order.status !== 'assigned') return false;

    const isPreferred = (order.type || '').toLowerCase().includes('preferred') || (order.type || '').includes('⭐');

    // Check: time elapsed since assignedAt
    if (order.assignedAt) {
      const elapsed = Date.now() - new Date(order.assignedAt).getTime();
      
      if (isPreferred) {
        if (elapsed < 30 * 60 * 1000) return false; // wait 30 mins for preferred
        
        // Timeout reached -> broadcast to city (including the preferred SM)
        if (order.smId) {
          await pushSmNotification(order.smId, `⏰ Job (${orderId}) not accepted within 30 min. It is now open to all professionals in the city.`).catch(() => {});
        }
        await supabase.from('orders').update({
          preferred_transfer_note: `Preferred SM timed out after 30 mins. Broadcasted to city.`
        }).eq('id', orderId);
        
        // Pass null for excludePincode so preferred SM also gets it
        const broadcastResult = await triggerCityBroadcast(orderId, order.city || null, null);
        return { success: true, broadcastResult };
      } else {
        if (elapsed < 10 * 60 * 1000) return false; // wait 10 mins for standard
      }
    } else if (isPreferred) {
       return false; // No timer started yet
    }

    const smId = order.smId;
    if (smId) {
      await pushSmNotification(smId, `⏰ Job (${orderId}) not accepted within 10 min — transferred to next professional.`).catch(() => {});
    }

    // If it's Standard, route to the unified reassignment logic
    if ((order.type || '').includes('Standard')) {
      await findNextStandardCandidateOrBroadcast(order, smId, order.smName, 'System Auto-Timeout: 10-minute acceptance window expired.');
      return true;
    }

    // ── Fallback for Instant/Priority (Simple random reassignment) ──
    let newSmId = '';
    let newSmName = 'Pending';
    let newStatus = 'pending';

    const { data: activeSMs } = await supabase.from('servicemen').select('*').eq('status', 'active');
    const pastRejectors = (order.rejectionLog || []).map(r => r.smId);
    if (smId) pastRejectors.push(smId);

    const candidates = (activeSMs || []).filter(s =>
      s.is_online !== false &&
      s.spec === order.service &&
      (s.pincs.includes(order.pincode) || s.pincs.length === 0) &&
      (s.slots.includes(order.time) || order.time === '—' || s.slots.length === 0) &&
      (order.service === 'Relocation' && order.vehicleType ? s.vehicle === order.vehicleType : true) &&
      !pastRejectors.includes(s.id)
    );

    if (candidates.length > 0) {
      const nextSM = candidates[Math.floor(Math.random() * candidates.length)];
      newSmId = nextSM.id;
      newSmName = nextSM.name;
      newStatus = 'assigned';
    }

    const rejectionLog = Array.isArray(order.rejectionLog) ? [...order.rejectionLog] : [];
    rejectionLog.push({ smId, smName: order.smName, reason: 'System Auto-Timeout: 10-minute acceptance window expired.', date: new Date().toISOString() });

    await updateOrderStatus(orderId, {
      rejectionLog,
      smId: newSmId,
      smName: newSmName,
      status: newStatus,
      assignedAt: newSmId ? new Date().toISOString() : null,
      estimate: null,
      bargainAmount: null,
      counterBargain: null,
      reassignQueue: null,
      reassignIndex: null,
      reassignCycle: null,
    });
    return true;
  }

  // ── UNIFIED STANDARD REASSIGNMENT (3-Strike + 5-Tier Sort) ──
  async function findNextStandardCandidateOrBroadcast(order, currentSmId, currentSmName, failReason, extraUpdates = {}) {
    const rejectionLog = Array.isArray(order.rejectionLog) ? [...order.rejectionLog] : [];
    
    // Add the failing SM to rejection log
    rejectionLog.push({
      smId: currentSmId,
      smName: currentSmName,
      reason: failReason,
      date: new Date().toISOString()
    });

    // Limit is 3 for standard, 4 if it started as preferred (1 pref + 3 std)
    // 3-STRIKE RULE: Limit is always 3 for standard bookings
    const maxAttempts = 3;

    // 3-STRIKE RULE: If we hit the failed attempt limit, trigger City Broadcast
    if (rejectionLog.length >= maxAttempts) {
      await updateOrderStatus(order.id, { ...extraUpdates, rejectionLog, status: 'pending', smId: null, smName: 'Pending' });
      await triggerCityBroadcast(order.id, null, order.pincode);
      return { updated: true, broadcast: true };
    }

    const pastRejectors = rejectionLog.map(r => r.smId);
    const { data: activeSMs } = await supabase.from('servicemen').select('*').eq('status', 'active');
    const { data: allOrds } = await supabase.from('orders').select('id,smId,type,status');

    const svcName = (order.service || '').replace(/^[^\w]+/, '').trim().toLowerCase();

    // Build stats and eligible pool
    const pool = [];
    const smStats = {};

    for (const sm of (activeSMs || [])) {
      if (sm.is_online === false || sm.status !== 'active') continue;
      if (pastRejectors.includes(sm.id)) continue;
      
      const smSpec = (sm.spec || '').trim().toLowerCase();
      if (!smSpec || (smSpec !== svcName && !smSpec.includes(svcName.split(' ')[0]) && !svcName.includes(smSpec))) continue;

      if (sm.pincs && sm.pincs.length > 0 && !sm.pincs.includes(order.pincode)) continue;
      if (sm.slots && sm.slots.length > 0 && order.time !== '—' && !sm.slots.includes(order.time)) continue;
      if (order.service === 'Relocation' && order.vehicleType && sm.vehicle !== order.vehicleType) continue;

      const smOrds = (allOrds || []).filter(o => o.smId === sm.id);
      const stdActive = smOrds.filter(o => (o.type || '').includes('Standard') && ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)).length;
      
      if (stdActive > 2) continue; // Must be <= 2 active Standard jobs

      const stdCompletedCount = smOrds.filter(o => o.status === 'completed' && (o.type || '').includes('Standard')).length;
      const totalCompletedCount = smOrds.filter(o => o.status === 'completed').length;

      smStats[sm.id] = { stdActive, stdCompletedCount, totalCompletedCount };
      pool.push(sm);
    }

    if (pool.length === 0) {
      // No more eligible local SMs — immediately trigger City Broadcast
      await updateOrderStatus(order.id, { ...extraUpdates, rejectionLog, status: 'pending', smId: null, smName: 'Pending' });
      await triggerCityBroadcast(order.id, null, order.pincode);
      return { updated: true, broadcast: true };
    }

    // 5-Tier Rule Sort
    const shuffled = pool.sort(() => Math.random() - 0.5);
    const sorted = shuffled.sort((a, b) => {
      const statsA = smStats[a.id];
      const statsB = smStats[b.id];

      // Tier 1: Fewest active standard bookings
      if (statsA.stdActive !== statsB.stdActive) return statsA.stdActive - statsB.stdActive;
      
      // Tier 2: Highest rating
      const rA = a.rating || 0;
      const rB = b.rating || 0;
      if (rA !== rB) return rB - rA;
      
      // Tier 3: Fewest completed standard jobs
      if (statsA.stdCompletedCount !== statsB.stdCompletedCount) return statsA.stdCompletedCount - statsB.stdCompletedCount;
      
      // Tier 4: Fewest total completed jobs
      if (statsA.totalCompletedCount !== statsB.totalCompletedCount) return statsA.totalCompletedCount - statsB.totalCompletedCount;
      
      // Tier 5: Random
      return 0;
    });

    const nextSM = sorted[0];

    await updateOrderStatus(order.id, {
      ...extraUpdates,
      rejectionLog,
      smId: nextSM.id,
      smName: nextSM.name,
      status: 'assigned',
      assignedAt: new Date().toISOString(),
      estimate: null,
      bargainAmount: null,
      counterBargain: null,
      reassignQueue: null,
      reassignIndex: null,
      reassignCycle: null,
    });

    // Notify newly assigned SM
    await pushSmNotification(nextSM.id, `🔔 New Standard job assigned to you! Order ${order.id}. You have 10 minutes to accept before it is transferred.`).catch(() => {});

    return { updated: true, broadcast: false };
  }





  

  // -- CUSTOMER REJECTS ASSIGNED SM (Standard / Instant bookings) --
  // Called when the customer taps "Change Professional" on an assigned booking.
  // Logs the rejection against the SM, clears the assignment, and immediately
  // triggers a city-wide broadcast so the first professional to accept wins.
  async function customerRejectAssignedSM(orderId, smId) {
    const { data: order, error: ordErr } = await supabase
      .from('orders').select('*').eq('id', orderId).single();
    if (ordErr || !order) throw new Error('Order not found');

    // Only valid for assigned / accepted_by_sm / pending status
    if (!['assigned', 'accepted_by_sm', 'pending'].includes(order.status)) {
      throw new Error(`Cannot reject SM at status "${order.status}"`);
    }

    // Build updated rejection log
    const rejectionLog = Array.isArray(order.rejectionLog) ? [...order.rejectionLog] : [];
    rejectionLog.push({
      smId: smId || order.smId,
      smName: order.smName,
      reason: 'Customer changed professional',
      date: new Date().toISOString(),
      by: 'customer',
    });

    // Notify the rejected SM
    const rejSmId = smId || order.smId;
    if (rejSmId) {
      await pushSmNotification(
        rejSmId,
        `INFO: The customer has changed their service professional for booking ${orderId}. This job has been released.`
      ).catch(() => {});
    }

    // Clear assignment and set pending so broadcast can fire
    await updateOrderStatus(orderId, {
      smId: null,
      smName: 'Pending',
      status: 'pending',
      assignedAt: null,
      estimate: null,
      bargainAmount: null,
      counterBargain: null,
      reassignQueue: null,
      reassignIndex: null,
      reassignCycle: null,
      rejectionLog,
    });

    // Trigger city-wide broadcast -- first SM to accept gets the job
    const broadcastResult = await triggerCityBroadcast(orderId, order.city || null, order.pincode || null);
    return { success: true, broadcastResult };
  }
  // -- CITY-BROADCAST MULTI-ESTIMATE ENGINE --
  // When no SM matches pincode+spec, the order is broadcast city-wide.
  // All matching SMs in the same city can submit estimates (with custom travel).
  // City matching uses SM's saved pincs_with_city data (set during profile update).

  const CITY_PINCODE_MAP = {
    '400058':'Mumbai','400051':'Mumbai','400001':'Mumbai','400070':'Mumbai',
    '400002':'Mumbai','400069':'Mumbai','400053':'Mumbai','400052':'Mumbai',
    '400050':'Mumbai','400060':'Mumbai','400063':'Mumbai','400068':'Mumbai',
    '110001':'New Delhi','110011':'New Delhi','110020':'New Delhi',
    '560001':'Bengaluru','560008':'Bengaluru','560037':'Bengaluru',
    '600001':'Chennai','700001':'Kolkata',
    '388315':'Anand','388001':'Anand','388120':'Anand','388430':'Anand',
    '395001':'Surat','395002':'Surat','395003':'Surat','395004':'Surat',
    '395005':'Surat','395006':'Surat','395007':'Surat','395008':'Surat',
    '395009':'Surat','395010':'Surat',
    '394101':'Surat','394105':'Surat','394107':'Surat','394110':'Surat','394210':'Surat',
  };

  function resolveCityFromPincode(pincode) {
    return CITY_PINCODE_MAP[String(pincode || '').trim()] || null;
  }

  // Get all cities an SM covers, using pincs_with_city (new) or fallback CITY_PINCODE_MAP (legacy)
  function getSmCities(sm) {
    const cities = new Set();
    // Primary: use pincs_with_city saved during SM profile update
    const pwc = Array.isArray(sm.pincs_with_city) ? sm.pincs_with_city : [];
    pwc.forEach(entry => {
      const c = (typeof entry === 'object' ? entry.city : String(entry || ''));
      const mainCity = (c.split(',')[0] || '').trim().toLowerCase();
      if (mainCity) cities.add(mainCity);
    });
    // Fallback: check hardcoded map for plain pincs (legacy profiles without pincs_with_city)
    const smPins = Array.isArray(sm.pincs) ? sm.pincs : String(sm.pincs || '').split(',').map(p => p.trim()).filter(Boolean);
    smPins.forEach(p => {
      const mc = resolveCityFromPincode(p);
      if (mc) cities.add(mc.toLowerCase());
    });
    return [...cities];
  }

  // ── POLLER HELPER: re-notify freed-up pincode SMs for live city_broadcast orders ──
  // Called every 30s from serviceman.js poller.
  // When all pincode SMs were busy at booking time, they were excluded from the initial broadcast.
  // As soon as any of them drop below 2 active Standard jobs AND come online, they get notified.
  async function checkAndNotifyPincodeSmForBroadcasts() {
    try {
      // Fetch all live city_broadcast orders
      const { data: broadcastOrders } = await supabase
        .from('orders')
        .select('*')
        .eq('status', 'city_broadcast');

      if (!broadcastOrders || !broadcastOrders.length) return;

      const { data: activeSMs } = await supabase.from('servicemen').select('*').eq('status', 'active');
      const { data: allOrds }   = await supabase.from('orders').select('id,smId,type,status');

      for (const order of broadcastOrders) {
        const cb             = order.city_broadcast || {};
        const notifiedSMs    = Array.isArray(cb.notifiedSMs)  ? [...cb.notifiedSMs]  : [];
        const rejectedSmIds  = Array.isArray(cb.rejectedSmIds) ? [...cb.rejectedSmIds]: [];
        const svcName        = (order.service || '').trim().toLowerCase();

        // Find SMs who are online, match service, have ≤2 active jobs, and NOT yet notified or rejected
        const candidates = (activeSMs || []).filter(sm => {
          if (sm.is_online === false) return false;
          if (sm.status !== 'active') return false;
          if (notifiedSMs.includes(sm.id)) return false;   // already in broadcast
          if (rejectedSmIds.includes(sm.id)) return false; // already rejected, never re-add
          // Spec match
          const smSpec = (sm.spec || '').trim().toLowerCase();
          if (!smSpec) return false;
          return smSpec === svcName || svcName.includes(smSpec) || smSpec.includes(svcName.split(' ')[0]);
        });

        const newlyEligible = candidates.filter(sm => {
          // Check active Standard job count — must be <= 2 now
          const smOrds = (allOrds || []).filter(o => o.smId === sm.id);
          const stdActive = smOrds.filter(o =>
            (o.type || '').includes('Standard') &&
            ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)
          ).length;
          return stdActive <= 2;
        });

        if (!newlyEligible.length) continue;

        // Add them to notifiedSMs and notify
        const newIds = newlyEligible.map(sm => sm.id);
        const updatedNotified = [...notifiedSMs, ...newIds];
        await supabase.from('orders').update({
          city_broadcast: { ...cb, notifiedSMs: updatedNotified },
        }).eq('id', order.id);

        for (const sm of newlyEligible) {
          await pushSmNotification(sm.id,
            `📢 City Broadcast (Update): A job in your area is still open — ${order.service} (Job: ${order.id}). You are now available — submit your estimate to win it!`
          ).catch(() => {});
        }
      }
    } catch (e) {
      console.warn('[CityBroadcastPoller] Error:', e.message);
    }
  }

  async function triggerCityBroadcast(orderId, cityName = null, excludePincode = null) {
    const { data: order, error: ordErr } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (ordErr || !order) return { success: false, reason: 'order_not_found' };

    // Resolve customer city — prefer passed cityName, fallback to order.city, fallback to pincode map
    const orderCityRaw = (cityName || order.city || resolveCityFromPincode(order.pincode) || '').trim();
    if (!orderCityRaw) return { success: false, reason: 'city_unknown' };
    const orderCity = orderCityRaw.toLowerCase();
    const exPin = String(excludePincode || order.pincode || '').trim();

    const { data: activeSMs } = await supabase.from('servicemen').select('*').eq('status', 'active');
    const { data: allOrds } = await supabase.from('orders').select('id,smId,type,status');
    const svcName = (order.service || '').split(' ')[0].trim().toLowerCase();
    
    // Preserve previously rejected SMs in the broadcast loop
    const existingCb = order.city_broadcast || {};
    const rejectedSmIds = Array.isArray(existingCb.rejectedSmIds) ? [...existingCb.rejectedSmIds] : [];

    const cityPool = (activeSMs || []).filter(s => {
      if (s.is_online === false) return false;            // must be online
      if (s.status !== 'active') return false;
      // NOTE: We intentionally do NOT exclude the original pincode SM.
      // If they timed out but are still online with ≤2 jobs, they deserve the city broadcast.
      
      // Filter out SMs who already rejected this broadcast
      if (rejectedSmIds.includes(s.id)) return false;

      // Filter by matching timeslot
      const slotMatches = !order.time || order.time === '—' || (Array.isArray(s.slots) && s.slots.includes(order.time));
      if (!slotMatches) return false;

      // Check active Standard job count <= 2
      const smOrds = (allOrds || []).filter(o => o.smId === s.id);
      const stdActive = smOrds.filter(o =>
        (o.type || '').includes('Standard') &&
        ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)
      ).length;
      if (stdActive > 2) return false;

      // Specialization match
      const specMatch = s.spec && (
        svcName.includes(s.spec.toLowerCase()) ||
        s.spec.toLowerCase().includes(svcName)
      );
      if (!specMatch) return false;
      // City match: SM must cover the customer's city
      const smCities = getSmCities(s);
      if (!smCities.length) return true; // SM with no city data — include as fallback
      return smCities.some(c => c.includes(orderCity) || orderCity.includes(c));
    });

    if (!cityPool.length) {
      const wasPreferred = !!order.preferred_transfer_note;
      if (wasPreferred) {
        // Preferred rejection path — no one in city → auto-cancel with explanation
        await supabase.from('orders').update({
          status: 'cancelled',
          smId: null, smName: 'Cancelled',
          cancellation_reason: 'Your preferred service professional rejected this booking. We searched the entire city but no professionals are currently available. Your booking has been auto-cancelled. Sorry for the inconvenience.',
        }).eq('id', orderId);
        return { success: false, reason: 'no_city_sm_auto_cancelled' };
      }
      // Fresh standard booking with no SM in city — auto-cancel
      await supabase.from('orders').update({
        status: 'cancelled',
        smId: null, smName: 'Cancelled',
        cancellation_reason: 'All service professionals are busy, therefore your request is being auto-cancelled. Sorry for the inconvenience.',
      }).eq('id', orderId);
      return { success: false, reason: 'no_city_sm_auto_cancelled' };
    }

    const notifiedSMs = cityPool.map(s => s.id);
    await supabase.from('orders').update({
      status: 'city_broadcast',
      city_broadcast: {
        city: orderCityRaw,
        notifiedSMs,
        excludedPincode: null,              // no exclusion — all eligible SMs city-wide get it
        rejectedSmIds,                    // Preserve the running list of failures
        estimates: [],
        broadcastAt: new Date().toISOString(),
      },
      smId: null, smName: null,
    }).eq('id', orderId);

    for (const sm of cityPool) {
      await pushSmNotification(sm.id,
        `📢 City Broadcast: Customer needs ${order.service} in ${orderCityRaw}. First to claim gets it! (Job: ${orderId})`
      ).catch(() => {});
    }
    return { success: true, city: orderCityRaw, notifiedCount: notifiedSMs.length };
  }

  // ── NEW: Fastest Finger First Claim System ──
  async function claimCityBroadcastJob(orderId, smId) {
    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (!order) throw new Error('Order not found');
    if (order.status !== 'city_broadcast') throw new Error('Job is no longer available in broadcast');
    
    const { data: smData } = await supabase.from('servicemen').select('name,firstName,lastName').eq('id', smId).single();
    const smName = smData ? (`${smData.firstName||''} ${smData.lastName||''}`.trim() || smData.name) : 'Service Professional';
    
    // Assign to this SM and let them submit an estimate normally
    await updateOrderStatus(orderId, {
      status: 'accepted_by_sm', // Immediately put in estimate-ready mode
      smId,
      smName,
      type: '✅ Standard',      // Always standard
      assignedAt: new Date().toISOString()
    });

    await pushSmNotification(smId, `🎉 You claimed job ${orderId}! Please submit your estimate to the customer immediately.`);
    return { success: true, smId, smName };
  }

  async function submitCityBroadcastEstimate(orderId, smId, smName, travelCost, materialCost, serviceCost) {
    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (!order) throw new Error('Order not found');
    if (order.status !== 'city_broadcast') throw new Error('Not a city broadcast order');
    const cb = order.city_broadcast || {};
    const filtered = (Array.isArray(cb.estimates) ? cb.estimates : []).filter(e => e.smId !== smId);
    const travel = Number(travelCost) || 0, material = Number(materialCost) || 0, service = Number(serviceCost) || 0;
    filtered.push({ smId, smName, travel, material, service, total: travel + material + service, submittedAt: new Date().toISOString() });
    await supabase.from('orders').update({ city_broadcast: { ...cb, estimates: filtered } }).eq('id', orderId);
    return { success: true, total: travel + material + service };
  }

  async function acceptCityBroadcastEstimate(orderId, smId) {
    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (!order) throw new Error('Order not found');
    if (order.status !== 'city_broadcast') throw new Error('Not a city broadcast order');
    const cb = order.city_broadcast || {};
    const estimates = Array.isArray(cb.estimates) ? cb.estimates : [];
    const chosen = estimates.find(e => e.smId === smId);
    if (!chosen) throw new Error('Estimate not found');
    const { data: smData } = await supabase.from('servicemen').select('name,firstName,lastName').eq('id', smId).single();
    const smName = smData ? (`${smData.firstName||''} ${smData.lastName||''}`.trim() || smData.name || chosen.smName) : chosen.smName;
    const completionPin = String(Math.floor(1000 + Math.random() * 9000));
    await supabase.from('orders').update({
      status: 'estimate_accepted', smId, smName, amount: chosen.total,
      estimate: { travel: chosen.travel, material: chosen.material, service: chosen.service, total: chosen.total, agreed_service_locked: true },
      assignedAt: new Date().toISOString(), completion_pin: completionPin,
      city_broadcast: { ...cb, acceptedSmId: smId, acceptedAt: new Date().toISOString() },
    }).eq('id', orderId);
    await pushSmNotification(smId, `✅ Customer accepted your estimate for job ${orderId}! Job is now yours.`);
    for (const e of estimates) {
      if (e.smId !== smId) await pushSmNotification(e.smId, `ℹ️ Job ${orderId}: Customer chose another pro. Better luck next time!`);
    }
    return { success: true, smId, smName, amount: chosen.total };
  }

  // ── CUSTOMER REJECTS A CITY BROADCAST ESTIMATE ──
  // Removes the SM's estimate and adds them to rejectedSmIds so they are never
  // re-notified. The broadcast stays alive for remaining professionals.
  // If no other estimates are left the broadcast simply waits for more SMs to bid.
  async function rejectCityBroadcastEstimate(orderId, smId) {
    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (!order) throw new Error('Order not found');
    if (order.status !== 'city_broadcast') throw new Error('Not a city broadcast order');

    const cb = order.city_broadcast || {};
    const rejectedSmIds = Array.isArray(cb.rejectedSmIds) ? [...cb.rejectedSmIds] : [];
    const estimates = (Array.isArray(cb.estimates) ? cb.estimates : []).filter(e => e.smId !== smId);

    if (!rejectedSmIds.includes(smId)) rejectedSmIds.push(smId);

    await supabase.from('orders').update({
      city_broadcast: { ...cb, estimates, rejectedSmIds },
    }).eq('id', orderId);

    // Notify the rejected SM
    await pushSmNotification(smId,
      `ℹ️ The customer declined your estimate for job ${orderId}. The job has been re-opened to other professionals.`
    ).catch(() => {});

    return { success: true, remainingEstimates: estimates.length };
  }

  async function submitCityBroadcastBargain(orderId, smId, bargainServiceFee) {
    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (!order) throw new Error('Order not found');
    const cb = order.city_broadcast || {};
    const estimates = Array.isArray(cb.estimates) ? cb.estimates : [];
    const est = estimates.find(e => e.smId === smId);
    if (!est) throw new Error('Estimate not found');
    
    est.counterOffer = Number(bargainServiceFee) || 0;
    est.counterStatus = 'pending';
    
    await supabase.from('orders').update({ city_broadcast: { ...cb, estimates } }).eq('id', orderId);
    await pushSmNotification(smId, `💬 Job ${orderId}: Customer countered your estimate with service fee ₹${bargainServiceFee}.`);
    return { success: true };
  }

  async function respondToCityBroadcastBargain(orderId, smId, accept) {
    const { data: order } = await supabase.from('orders').select('*').eq('id', orderId).single();
    if (!order) throw new Error('Order not found');
    const cb = order.city_broadcast || {};
    const estimates = Array.isArray(cb.estimates) ? cb.estimates : [];
    const est = estimates.find(e => e.smId === smId);
    if (!est) throw new Error('Estimate not found');
    
    if (accept) {
      est.service = est.counterOffer;
      est.total = est.travel + est.material + est.service;
      est.counterStatus = 'accepted';
      await pushSmNotification(smId, `✅ You accepted the counter-offer for job ${orderId}! Awaiting customer confirmation.`);
    } else {
      est.counterStatus = 'declined';
      await pushSmNotification(smId, `❌ You declined the counter-offer for job ${orderId}.`);
    }
    
    delete est.counterOffer;
    await supabase.from('orders').update({ city_broadcast: { ...cb, estimates } }).eq('id', orderId);
    return { success: true };
  }
async function submitCounterBargain(orderId, amount) {
    // amount = serviceman's counter service fee (not total bill)

    return updateOrderStatus(orderId, {

      status: 'counter_bargaining',

      counterBargain: amount

    });

  }



  async function acceptJob(orderId) {

    return updateOrderStatus(orderId, {

      status: 'accepted_by_sm'

    });

  }



  /* ═══════════════════════════════════════════════════════════

     MESSAGES

  ═══════════════════════════════════════════════════════════ */

  async function getMessages(orderId) {

    const { data, error } = await supabase.from('messages').select('*').eq('orderid', orderId).order('createdat', { ascending: true });

    if (error) { console.warn('getMessages:', error.message); return []; }

    return data || [];

  }



  async function sendMessage(data) {

    const msg = { orderid: data.orderId, senderid: data.senderId, senderrole: data.senderRole, text: data.text || '', photos: data.photos || [] };

    const { data: ins, error } = await supabase.from('messages').insert([msg]).select().single();

    if (error) throw new Error('Failed to send message: ' + error.message);

    return ins;

  }



  /** Normalize order row keys from Supabase realtime (camelCase + snake_case). */
  function normalizeOrderRow(o) {
    if (!o || typeof o !== 'object') return o;
    return {
      ...o,
      customerId: o.customerId ?? o.customer_id ?? null,
      smId: o.smId ?? o.sm_id ?? null,
      customerName: o.customerName ?? o.customer_name ?? '',
      smName: o.smName ?? o.sm_name ?? '',
      customerPhone: o.customerPhone ?? o.customer_phone ?? '',
      customerEmail: o.customerEmail ?? o.customer_email ?? null,
      final_price: o.final_price ?? o.finalPrice ?? null,
      bargainAmount: o.bargainAmount ?? o.bargain_amount ?? null,
      counterBargain: o.counterBargain ?? o.counter_bargain ?? null,
      arrival_status: o.arrival_status ?? o.arrivalStatus ?? null,
      completion_pin: o.completion_pin ?? o.completionPin ?? null,
      assignedAt: o.assignedAt ?? o.assigned_at ?? null,
      completedAt: o.completedAt ?? o.completed_at ?? null,
      base_commission_percent: o.base_commission_percent ?? o.baseCommissionPercent ?? null,
      cancelReason: o.cancelReason ?? o.cancel_reason ?? null,
      cancellation: o.cancellation ?? null,
      cancellation_pin: o.cancellation_pin ?? o.cancellationPin ?? null,
      cancelled_at: o.cancelled_at ?? o.cancelledAt ?? null,
      // Preferred rejection/transfer fields
      preferred_transfer_note: o.preferred_transfer_note ?? o.preferredTransferNote ?? null,
      cancellation_reason: o.cancellation_reason ?? o.cancellationReason ?? null,
      preferred_no_sm_pending: o.preferred_no_sm_pending ?? o.preferredNoSmPending ?? null,
    };
  }



  function subscribeToMessages(orderId, callback) {

    return supabase.channel('msgs-' + orderId)

      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `orderid=eq.${orderId}` }, p => callback(p.new))

      .subscribe();

  }



  function subscribeToOrderUpdates(orderId, callback) {

    const channel = supabase.channel('order-' + orderId);

    channel
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders', filter: `id=eq.${orderId}` }, p => {
        const row = normalizeOrderRow(p.new || p.old);
        callback(row, p);
      })
      .subscribe();

    return channel;

  }



  function subscribeToUserOrders(userType, userId, callback) {

    const filterCol = userType === 'customer' ? 'customerId' : 'smId';

    return supabase.channel('user-orders-' + userId)

      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders', filter: `${filterCol}=eq.${userId}` }, p => callback(p))

      .subscribe();

  }



  /** Broad orders realtime (filter client-side) — reliable with RLS + camelCase columns. */
  function subscribeToAllOrderChanges(callback) {

    const channel = supabase.channel('orders-all-live');

    channel
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, p => callback(p))
      .subscribe((status, err) => {
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          console.warn('[NeonServe] orders-all-live realtime:', status, err?.message || '');
        }
      });

    return channel;

  }



  /** Live serviceman slot / pincode / spec updates for booking page. */
  function subscribeToServicemenChanges(callback) {

    const channel = supabase.channel('servicemen-live-booking');

    channel
      .on('postgres_changes', { event: '*', schema: 'public', table: 'servicemen' }, p => callback(p))
      .subscribe((status, err) => {
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          console.warn('[NeonServe] servicemen-live-booking:', status, err?.message || '');
        }
      });

    return channel;

  }



  /* ═══════════════════════════════════════════════════════════

     SESSION HELPERS (Synchronous, local only)

  ═══════════════════════════════════════════════════════════ */

  function getCurrentCustomer() {

    try {
      return JSON.parse(
        localStorage.getItem('ns_session_customer') ||
        localStorage.getItem('ns_user') ||
        'null'
      );
    } catch { return null; }

  }



  function getCurrentServiceman() {

    try {
      return JSON.parse(
        localStorage.getItem('ns_session_serviceman') ||
        localStorage.getItem('ns_sm_user') ||
        'null'
      );
    } catch { return null; }

  }



  function setCustomerSession(customer) {

    const names = customer.name ? customer.name.split(' ') : [''];

    localStorage.removeItem('ns_sm_user'); // clear any stale SM session
    localStorage.removeItem('ns_session_serviceman');

    const payload = {

      id:        customer.id,

      firstName: names[0] || '',

      lastName:  names.slice(1).join(' ') || '',

      email:     customer.email,

      phone:     customer.phone || '',

      role:      'customer',

    };

    localStorage.setItem('ns_user', JSON.stringify(payload));
    localStorage.setItem('ns_session_customer', JSON.stringify(payload));

  }



  function setServicemanSession(sm) {

    localStorage.removeItem('ns_user'); // clear any stale customer session
    localStorage.removeItem('ns_session_customer');

    const smPayload = {

      id:        sm.id,

      firstName: sm.name.split(' ')[0] || '',

      lastName:  sm.name.split(' ').slice(1).join(' ') || '',

      name:      sm.name,

      role:      sm.role,

      spec:      sm.spec,

      email:     sm.email,

      phone:     sm.phone,

      pincs:     sm.pincs,

      slots:     sm.slots,

      rating:    sm.rating,

      jobs:      sm.jobs,

      userType:  'serviceman',

      smcode:    sm.smcode,

    };

    localStorage.setItem('ns_sm_user', JSON.stringify(smPayload));
    localStorage.setItem('ns_session_serviceman', JSON.stringify(smPayload));

    localStorage.setItem('ns_user', JSON.stringify({

      firstName: sm.name.split(' ')[0] || '',

      lastName:  sm.name.split(' ').slice(1).join(' ') || '',

      role:      'serviceman',

    }));

  }









  /* ═══════════════════════════════════════════════════════════

     COMMISSION SYSTEM

     - 5% commission on every service amount

     - Generated every 5 completed services per serviceman

     - Unpaid dues block Priority/Instant job acceptance

  ═══════════════════════════════════════════════════════════ */



  async function getCommissions() {

    const { data, error } = await supabase

      .from('commissions').select('*').order('createdat', { ascending: false });

    if (error) { console.warn('getCommissions:', error.message); return []; }

    return data || [];

  }



  async function getCommissionsByServiceman(smId) {

    const { data, error } = await supabase

      .from('commissions').select('*')

      .eq('smid', smId).order('createdat', { ascending: false });

    if (error) { console.warn('getCommissionsBySM:', error.message); return []; }

    return data || [];

  }



  async function hasPendingDues(smId) {

    const { data, error } = await supabase

      .from('commissions').select('id').eq('smid', smId).eq('status', 'pending');

    if (error) { console.warn('hasPendingDues:', error.message); return false; }

    return (data || []).length > 0;

  }



  async function getTotalPendingDues(smId) {

    const { data, error } = await supabase

      .from('commissions').select('commissionamount').eq('smid', smId).eq('status', 'pending');

    if (error) { return 0; }

    return (data || []).reduce((s, r) => s + (r.commissionamount || 0), 0);

  }



  async function markCommissionPaid(commissionId) {

    const { error } = await supabase

      .from('commissions').update({ status: 'paid', paidat: new Date().toISOString() })

      .eq('id', commissionId);

    if (error) throw new Error('Commission pay failed: ' + error.message);

    return true;

  }



  async function markAllDuesPaid(smId) {

    const { error } = await supabase

      .from('commissions').update({ status: 'paid', paidat: new Date().toISOString() })

      .eq('smid', smId).eq('status', 'pending');

    if (error) throw new Error('Bulk pay failed: ' + error.message);

    return true;

  }



  // Fetch admin settings for commissions and discounts
  
  async function getWarrantyDays() {
    try {
      const s = await getAdminSettings();
      return s.warranty_days || 90;
    } catch(e) { return 90; }
  }

  async function updateWarrantyDays(days) {
    try {
      await updateAdminSettings('warranty_days', days);
      return true;
    } catch(e) { return false; }
  }

  async function getIssueWarranties() {
    try {
      const s = await getAdminSettings();
      return s.issue_warranties || {};
    } catch(e) { return {}; }
  }

  async function updateIssueWarranties(warranties) {
    try {
      await updateAdminSettings('issue_warranties', warranties);
      return true;
    } catch(e) { return false; }
  }

  async function getAdminSettings() {
    try {
      const { data, error } = await supabase.from('settings').select('*');
      if (error || !data) return { commissions: { default: 3 }, discounts: {} };
      
      const settings = {};
      data.forEach(row => { settings[row.id] = row.value; });
      return settings;
    } catch(e) { return { commissions: { default: 3 }, discounts: {} }; }
  }

  async function getCustomIssues() {
    try {
      const s = await getAdminSettings();
      return s.custom_issues || {};
    } catch(e) { return {}; }
  }

  async function updateCustomIssues(customIssues) {
    try {
      await updateAdminSettings('custom_issues', customIssues);
      return true;
    } catch(e) { return false; }
  }

  async function updateAdminSettings(id, value) {
    try {
      await supabase.from('settings').upsert({ id, value });
      return true;
    } catch(e) { return false; }
  }

  // Called after each job completion
  async function checkAndGenerateCommission(smId, smName, completedOrder) {
    try {
      // 1. Fetch SM data
      const { data: smData } = await supabase.from('servicemen').select('free_commission_jobs, commission_saved, hostel_jobs_completed, pg_jobs_completed').eq('id', smId).single();
      if (!smData) return;

      let freeJobs = smData.free_commission_jobs || 0;
      let commSaved = smData.commission_saved || 0;
      let hostelCompleted = smData.hostel_jobs_completed || 0;
      let pgCompleted = smData.pg_jobs_completed || 0;

      // 2. Process Hostel/PG rewards
      // A job is a Hostel job if the customer is a hostel (usually managed via hostel bookings, but we can check order.type or service name)
      // Actually, hostel bookings are stored in hostel_bookings, not orders.
      // Wait, is completedOrder a standard order or hostel order?
      // Let's assume if it has hostel_id or plan it's a hostel. Or if the serviceman completes it from Hostel Jobs tab, it calls a different function.
      // But let's check completedOrder.type
      const isHostel = completedOrder.type && completedOrder.type.toLowerCase().includes('hostel');
      const isPg = completedOrder.type && completedOrder.type.toLowerCase().includes('pg');

      if (isHostel || isPg) {
        // Add ₹25 travel cost (we'll track this as extra earnings/savings for now)
        commSaved += 25; 
        if (isHostel) {
          hostelCompleted += 1;
          freeJobs += 7; // Get 7 free commission standard jobs
        } else {
          pgCompleted += 1;
          freeJobs += 4; // Get 4 free commission standard jobs
        }
        
        // Update SM
        await supabase.from('servicemen').update({
          free_commission_jobs: freeJobs,
          commission_saved: commSaved,
          hostel_jobs_completed: hostelCompleted,
          pg_jobs_completed: pgCompleted
        }).eq('id', smId);
        
        // Hostel/PG jobs don't generate standard commission batches here.
        return; 
      }

      // 3. Process Standard Job Commission (skip free-job quota for paid cancellations)
      const settings = await getAdminSettings();
      const commRates = settings.commissions || { default: 3 };
      const isCancelledPaid = completedOrder.status === 'cancelled' && orderCountsTowardCommissionBatch(completedOrder);

      if (!isCancelledPaid) {
        const categoryRate = (commRates[completedOrder.service] !== undefined)
          ? commRates[completedOrder.service]
          : (commRates['default'] || 3);

        const orderRate = completedOrder.base_commission_percent !== undefined && completedOrder.base_commission_percent !== null
          ? parseFloat(completedOrder.base_commission_percent)
          : categoryRate;
        const rateMultiplier = (orderRate || 0) / 100;
        const serviceCharge = resolveCommissionServiceCharge(completedOrder);
        let thisJobCommission = Math.round(serviceCharge * rateMultiplier * 100) / 100;

        if (freeJobs > 0) {
          commSaved += thisJobCommission;
          thisJobCommission = 0;
          freeJobs -= 1;

          await supabase.from('servicemen').update({
            free_commission_jobs: freeJobs,
            commission_saved: commSaved
          }).eq('id', smId);
        }
      }

      // 4. Batch 5 jobs (completed + paid cancellations)
      const { data: batchOrders } = await supabase
        .from('orders').select('id, amount, service, type, base_commission_percent, estimate, final_price, bargainAmount, counterBargain, status, cancellation, cancelled_at, completedAt').eq('smId', smId);

      const stdOrders = (batchOrders || []).filter(orderCountsTowardCommissionBatch);
      const count = stdOrders.length;

      if (count > 0 && count % 5 === 0) {
        const last5 = stdOrders.slice(-5);
        let batchTotalService = 0;
        let batchCommission = 0;

        for (const o of last5) {
          batchTotalService += resolveOrderBatchServiceAmount(o);
          batchCommission += resolveOrderBatchCommissionAmount(o, commRates);
        }

        if (freeJobs >= 4) {
          batchCommission = 0;
        }

        const orderIds = last5.map(o => o.id);
        const { data: existing } = await supabase.from('commissions').select('id').eq('smid', smId).contains('orderids', orderIds).limit(1);

        if (!existing || existing.length === 0) {
          if (batchCommission > 0) {
            await supabase.from('commissions').insert([{
              smid: smId, smname: smName, batchnumber: Math.floor(count / 5),
              orderids: orderIds, totalserviceamount: batchTotalService,
              commissionamount: batchCommission, status: 'pending',
              createdat: new Date().toISOString(), paidat: null
            }]);
          }
        }
      }
    } catch(e) { console.warn('Commission generation error:', e.message); }
  }

  /* Push a notification to a Serviceman via Supabase */

  async function pushSmNotification(smId, msg) {

    try {

      // Fetch existing notifications array

      const { data, error } = await supabase.from('servicemen').select('notifications').eq('id', smId).single();

      if (error) return false;

      const existing = Array.isArray(data?.notifications) ? data.notifications : [];

      const updated = [...existing, { msg, time: new Date().toISOString(), read: false }];

      await supabase.from('servicemen').update({ notifications: updated }).eq('id', smId);

      return true;

    } catch(e) { return false; }

  }



  
  /* ═══════════════════════════════════════════════════════════
     SUPPORT TEAM EMPLOYEES
  ═══════════════════════════════════════════════════════════ */
  async function getEmployees() {
    const { data, error } = await supabase.from('employees').select('*');
    if (error) { console.error('Error fetching employees:', error); return []; }
    return data || [];
  }

  async function createEmployee(empData) {
    const { data, error } = await supabase.from('employees').insert([empData]).select();
    if (error) { console.error('Error creating employee:', error); return null; }
    return data[0];
  }

  async function authenticateEmployee(username, password) {
    const { data, error } = await supabase.from('employees')
      .select('*')
      .eq('username', username)
      .eq('password', password)
      .single();
    if (error) return null;
    return data;
  }

  async function markOrderFeedbackDone(orderId, username) {
    const { data: order, error: fetchError } = await supabase.from('orders')
      .select('feedback')
      .eq('id', orderId)
      .single();
    if (fetchError) return false;
    const currentFeedback = order && order.feedback && typeof order.feedback === 'object' ? order.feedback : {};
    currentFeedback.support_feedback_status = 'pending_approval';
    currentFeedback.support_feedback_by = username || 'support_team';
    currentFeedback.support_feedback_at = new Date().toISOString();
    
    const { error } = await supabase.from('orders')
      .update({ feedback: currentFeedback })
      .eq('id', orderId);
    return !error;
  }

  async function approveOrderFeedback(orderId) {
    const { data: order, error: fetchError } = await supabase.from('orders')
      .select('feedback')
      .eq('id', orderId)
      .single();
    if (fetchError) return false;
    const currentFeedback = order && order.feedback && typeof order.feedback === 'object' ? order.feedback : {};
    currentFeedback.support_feedback_status = 'approved';
    currentFeedback.support_feedback_approved_at = new Date().toISOString();
    
    const { error } = await supabase.from('orders')
      .update({ feedback: currentFeedback })
      .eq('id', orderId);
    return !error;
  }

  async function submitCustomerReview(reviewData) {
    let enriched = { ...(reviewData || {}) };
    try {
      if (enriched.order_id && (!enriched.sm_id || !enriched.customer_id)) {
        const { data: orderRow } = await supabase
          .from('orders')
          .select('id, smId, smName, customerId, customerName, service, issue')
          .eq('id', enriched.order_id)
          .single();
        if (orderRow) {
          enriched.sm_id = enriched.sm_id || orderRow.smId || null;
          enriched.sm_name = enriched.sm_name || orderRow.smName || '';
          enriched.customer_id = enriched.customer_id || orderRow.customerId || null;
          enriched.customer_name = enriched.customer_name || orderRow.customerName || '';
          enriched.service_name = enriched.service_name || orderRow.service || '';
          enriched.issue_name = enriched.issue_name || orderRow.issue || '';
        }
      }
    } catch (e) {
      console.warn('submitCustomerReview enrichment failed:', e?.message || e);
    }

    const { error } = await supabase
      .from('customer_reviews')
      .upsert([{
        ...enriched,
        updated_at: new Date().toISOString()
      }], { onConflict: 'order_id' });
    if (error) {
      console.error('Error saving customer review:', error);
      return false;
    }
    return true;
  }

  async function getCustomerReviews() {
    const { data, error } = await supabase
      .from('customer_reviews')
      .select('*')
      .order('submitted_at', { ascending: false });
    if (error) {
      console.error('Error fetching customer reviews:', error);
      return [];
    }
    return data || [];
  }

  async function getServicemanReviewDetails(smId) {
    if (!smId) return [];
    // Primary: structured reviews from customer_reviews table
    const { data, error } = await supabase
      .from('customer_reviews')
      .select('order_id, customer_name, service_name, safety_score, q1_stars, q2_timeliness, q3_stars, q4_quality, comment, submitted_at')
      .eq('sm_id', smId)
      .order('submitted_at', { ascending: false });
    if (!error && Array.isArray(data) && data.length) {
      return data.map(r => ({
        orderId: r.order_id,
        customerName: r.customer_name || 'Customer',
        serviceName: r.service_name || '—',
        score: Number(r.safety_score || 0),
        q1: r.q1_stars,
        q2: r.q2_timeliness,
        q3: r.q3_stars,
        q4: r.q4_quality,
        comment: r.comment || '',
        date: r.submitted_at ? new Date(r.submitted_at).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }) : '—',
      }));
    }
    // Fallback: orders.feedback
    const { data: orders, error: ordErr } = await supabase
      .from('orders')
      .select('id, customerName, service, feedback, completed_at')
      .eq('smId', smId)
      .not('feedback', 'is', null);
    if (ordErr || !Array.isArray(orders)) return [];
    return orders
      .map(o => {
        const fb = o.feedback || {};
        if (fb.safetyScore === undefined && (!fb.q1 || !fb.q2 || !fb.q3 || !fb.q4)) return null;
        let score = fb.safetyScore;
        if (score === undefined) {
          const starScore = (s) => Math.round(((Number(s || 0) / 5) * 2) * 100) / 100;
          const q2 = String(fb.q2 || '').toLowerCase();
          const q2Pts = (q2 === 'yes' || q2 === 'yes, on time' || q2 === 'early') ? 2 : 0;
          const q4 = String(fb.q4 || '').toLowerCase();
          const q4Pts = q4 === 'excellent' ? 2 : q4 === 'good' ? 1.5 : q4 === 'average' ? 0.5 : 0;
          score = Math.round((starScore(fb.q1) + q2Pts + starScore(fb.q3) + q4Pts) * 100) / 100;
        }
        if (isNaN(Number(score))) return null;
        return {
          orderId: o.id,
          customerName: o.customerName || 'Customer',
          serviceName: o.service || '—',
          score: Number(score),
          q1: fb.q1, q2: fb.q2, q3: fb.q3, q4: fb.q4,
          comment: fb.comment || '',
          date: o.completed_at ? new Date(o.completed_at).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' }) : '—',
        };
      })
      .filter(Boolean);
  }

  async function getServicemanReviewSummary(smId) {
    if (!smId) return { averageScore: 0, totalReviews: 0, lowScoreCount: 0, isSafe: true };
    const { data, error } = await supabase
      .from('customer_reviews')
      .select('safety_score')
      .eq('sm_id', smId);
    let scores = [];
    if (!error && Array.isArray(data) && data.length) {
      scores = data.map(r => Number(r.safety_score || 0)).filter(v => !isNaN(v));
    }

    // Fallback for historical reviews saved only in orders.feedback
    if (!scores.length) {
      const { data: orders, error: ordErr } = await supabase
        .from('orders')
        .select('smId, feedback')
        .eq('smId', smId)
        .not('feedback', 'is', null);
      if (!ordErr && Array.isArray(orders)) {
        scores = orders
          .map(o => {
            const fb = o.feedback || {};
            if (fb.safetyScore !== undefined && fb.safetyScore !== null) return Number(fb.safetyScore);
            if (!fb.q1 || !fb.q2 || !fb.q3 || !fb.q4) return NaN;
            const starScore = (s) => Math.round(((Number(s || 0) / 5) * 2) * 100) / 100;
            const q2 = String(fb.q2 || '').toLowerCase();
            const q2Pts = (q2 === 'yes' || q2 === 'yes, on time' || q2 === 'early') ? 2 : 0;
            const q4 = String(fb.q4 || '').toLowerCase();
            const q4Pts = q4 === 'excellent' ? 2 : q4 === 'good' ? 1.5 : q4 === 'average' ? 0.5 : 0;
            return Math.round((starScore(fb.q1) + q2Pts + starScore(fb.q3) + q4Pts) * 100) / 100;
          })
          .filter(v => !isNaN(v));
      }
    }

    const totalReviews = scores.length;
    if (!totalReviews) return { averageScore: 0, totalReviews: 0, lowScoreCount: 0, isSafe: true };
    const sum = scores.reduce((s, v) => s + v, 0);
    const averageScore = sum / totalReviews;
    const lowScoreCount = scores.filter(v => v < 5).length;
    return { averageScore, totalReviews, lowScoreCount, isSafe: averageScore >= 5 };
  }

  /* ═══════════════════════════════════════════════════════════
     NEON MITRS
  ═══════════════════════════════════════════════════════════ */
  async function getNeonMitrById(id) {
    const { data, error } = await supabase.from('neon_mitrs').select('*').eq('id', id).single();
    if (error) return null;
    return data;
  }

  async function authenticateNeonMitr(id, phone) {
    const mitr = await getNeonMitrById(id);
    if (!mitr) return null;
    const cleanInputPhone = phone.replace(/\D/g, '');
    const cleanDbPhone = mitr.phone.replace(/\D/g, '');
    if (cleanInputPhone !== cleanDbPhone) return null;
    return mitr;
  }

  async function getBookingsForNeonMitr(mitrId) {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('neon_mitr_id', mitrId)
      .order('createdAt', { ascending: false });
    if (error) return [];
    return data || [];
  }

  window.NSStore = {

    supabase,

    // Neon Mitrs
    getMaterialsCatalog: window.getMaterialsCatalog,
    saveMaterialsCatalog: window.saveMaterialsCatalog,
    getNeonMitrById,
    authenticateNeonMitr,
    getBookingsForNeonMitr,

    // Servicemen

    getServicemen,

    getActiveServicemen,

    getServicemanById,


    getServicemanByPhone,

    authenticateServiceman,

    createServiceman,

    updateServiceman,

    removeServiceman,

    // Customers

    getCustomers,

    getCustomerByEmail,

    authenticateCustomer,

    createCustomer,

    updateCustomer,

    updatePassword,

    deleteCustomer,

    // Orders

    getOrders,

    getBookingsForCustomer,

    getBookingsForServiceman,

    createBooking,

    updateOrderStatus,

    submitEstimate,

    submitBargain,

    submitCounterBargain,

    triggerCityBroadcast,
    customerRejectAssignedSM,
    checkAndNotifyPincodeSmForBroadcasts,

    submitCityBroadcastEstimate,

    acceptCityBroadcastEstimate,
    rejectCityBroadcastEstimate,

    submitCityBroadcastBargain,

    respondToCityBroadcastBargain,

    acceptEstimate,

    estimateTravel,

    estimateMaterial,

    estimateService,

    computeEstimateTotal,

    resolveAgreedServiceCharge,

    resolveAgreedOrderTotal,

    resolveCommissionServiceCharge,

    computeCancellationCharges,

    cancelBookingFree,

    initiatePaidCancellation,

    markCancellationPaymentOffline,

    markCancellationPaymentOnline,

    confirmCancellationWithPin,

    markServicemanArrived,

    confirmCustomerArrival,

    reconfirmServicemanAtSite,

    submitFinalPrice,

    markOrderPaymentComplete,

    acceptJob,

    declineBargainAndReassign,

    autoReassignExpiredOrder,

    // Messages

    getMessages,

    sendMessage,

    subscribeToMessages,

    subscribeToOrderUpdates,

    subscribeToUserOrders,

    subscribeToAllOrderChanges,

    subscribeToServicemenChanges,

    normalizeOrderRow,

    // Session

    getCurrentCustomer,

    getCurrentServiceman,

    setCustomerSession,

    setServicemanSession,

    // Commissions

    getCommissions,

    getCommissionsByServiceman,

    hasPendingDues,

    getTotalPendingDues,

    markCommissionPaid,

    markAllDuesPaid,

    checkAndGenerateCommission,
    
    getAdminSettings,
    
    getWarrantyDays,
    updateWarrantyDays,
    getIssueWarranties,
    updateIssueWarranties,
    getCustomIssues,
    updateCustomIssues,
    updateAdminSettings,

    // Hostels

    getHostelPricing,

    updateHostelPricing,

    getHostels,

    getHostelById,

    authenticateHostel,

    createHostel,

    updateHostelPlan,

    updateHostel,

    deleteHostel,

    createHostelBooking,

    resolveCityFromPincode,

    // Hostel Bookings

    getHostelBookings,

    getAllHostelBookings,

    assignHostelBooking,

    updateHostelBookingStatus,

    rejectHostelBooking,

    requestHostelUnlock,

    approveHostelUnlock,

    getHostelUnlockRequests,

    requestPgUnlock,

    approvePgUnlock,

    getPgUnlockRequests,

    getHostelRooms,

    getHostelBranding,

    updateHostelBranding,

    // Notifications

    pushSmNotification,


    // Support Team
    getEmployees,
    createEmployee,
    authenticateEmployee,
    markOrderFeedbackDone,
    approveOrderFeedback,
    submitCustomerReview,
    getCustomerReviews,
    getServicemanReviewSummary,
    getServicemanReviewDetails,

    // Guarantee QR
    generateGuaranteeQRBatch,
    getGuaranteeQRCodes,
    assignGuaranteeQRToSM,
    voidGuaranteeQRCode,
    validateGuaranteeQRCode,
    activateGuaranteeQR,
    getSMGuaranteeInventory,
    getBookingGuaranteeStatus,
    getGuaranteeQRPublic,
  };


  async function createHostelBooking(bookingData) {
    const isPgJob = (bookingData.hostel_name || '').toLowerCase().includes('pg');
    const unlockCol = isPgJob ? 'pg_unlocked' : 'hostel_unlocked';

    const { data: activeSMs, error: smErr } = await supabase.from('servicemen').select('*').eq('status', 'active');
    if (smErr) throw smErr;

    const { data: allOrds } = await supabase.from('orders').select('*');
    const { data: allHst } = await supabase.from('hostel_bookings').select('*');

    const smStats = {};
    (activeSMs || []).forEach(s => {
      const smOrds = (allOrds || []).filter(o => o.smId === s.id);
      const smHst = (allHst || []).filter(h => h.assigned_sm_id === s.id);

      smStats[s.id] = {
        completed: smOrds.filter(o => o.status === 'completed').length + smHst.filter(h => h.status === 'completed').length,
        stdActive: smOrds.filter(o => (o.type || '').includes('Standard') && ['pending', 'assigned', 'accepted_by_sm', 'ongoing', 'upcoming'].includes(o.status)).length,
        hstActive: smHst.filter(h => ['pending', 'assigned', 'accepted_by_sm', 'ongoing', 'upcoming'].includes(h.status)).length
      };
    });

    const candidatePool = (activeSMs || []).filter(s => {
      const specMatch = s.spec && (
        bookingData.service_type.toLowerCase().includes(s.spec.toLowerCase()) ||
        s.spec.toLowerCase().includes(bookingData.service_type.toLowerCase().split(' ')[0])
      );
      const unlocked = s[unlockCol] === true;
      return specMatch && unlocked;
    });

    let status = 'pending';
    let assigned_sm_id = null;
    let assigned_sm_name = null;

    if (candidatePool.length > 0) {

      const eligible = candidatePool.filter(sm =>

        (smStats[sm.id]?.stdActive || 0) < 2 &&

        (smStats[sm.id]?.hstActive || 0) < 3

      );



      const sortPool = eligible.length > 0 ? eligible : candidatePool;



      const sorted = [...sortPool].sort((a, b) => {

        // Tier 3: fewest total completed jobs (fair rotation)

        const ca = smStats[a.id]?.completed || 0;

        const cb = smStats[b.id]?.completed || 0;

        if (ca !== cb) return ca - cb;

        // Tier 4: fewest active hostel+standard jobs (least busy)

        const la = (smStats[a.id]?.stdActive || 0) + (smStats[a.id]?.hstActive || 0);

        const lb = (smStats[b.id]?.stdActive || 0) + (smStats[b.id]?.hstActive || 0);

        if (la !== lb) return la - lb;

        // Tier 5: highest rating

        return (b.rating || 0) - (a.rating || 0);

      });



      const bestSM = sorted[0];

      if (bestSM) {

        status = 'assigned';

        assigned_sm_id   = bestSM.id;

        assigned_sm_name = bestSM.name;

      }

    }





    const completionPin = String(Math.floor(1000 + Math.random() * 9000));






    const { data, error } = await supabase.from('hostel_bookings').insert([{






          completion_pin:   completionPin,

      hostel_id:        bookingData.hostel_id,

      hostel_name:      bookingData.hostel_name,

      hostel_pincode:   bookingData.hostel_pincode,

      service_type:     bookingData.service_type,

      description:      bookingData.description || '',

      preferred_time:   bookingData.preferred_time || '',

      status:           status,

      assigned_sm_id:   assigned_sm_id,

      assigned_sm_name: assigned_sm_name,

    }]).select();



    if (error) throw new Error('Failed to create booking: ' + error.message);



    // Push notification to the assigned serviceman

    if (assigned_sm_id) {

      const jobLabel = isPgJob ? 'PG Job' : 'Hostel Job';

      try {

        await supabase.from('notifications').insert([{

          user_id:   assigned_sm_id,

          user_type: 'serviceman',

          title:     `New ${jobLabel} Assigned! 🔔`,

          message:   `You have been assigned a ${bookingData.service_type} job at ${bookingData.hostel_name} (${bookingData.hostel_pincode}). Check your ${jobLabel}s tab.`,

          read:      false,

        }]);

      } catch(notifErr) { /* non-fatal, ignore */ }

    }



    return data[0];

  }





  async function getHostelBookings(hostelId) {

    const { data, error } = await supabase.from('hostel_bookings').select('*').eq('hostel_id', hostelId).order('created_at', { ascending: false });

    if (error) return [];

    return data || [];

  }



  async function getAllHostelBookings() {

    const { data, error } = await supabase.from('hostel_bookings').select('*').order('created_at', { ascending: false });

    if (error) return [];

    return data || [];

  }



  async function assignHostelBooking(bookingId, smId, smName) {

    const { error } = await supabase.from('hostel_bookings').update({

      status: 'assigned',

      assigned_sm_id: smId,

      assigned_sm_name: smName,

    }).eq('id', bookingId);

    return !error;

  }



  async function updateHostelBookingStatus(bookingId, status) {

    const { error } = await supabase.from('hostel_bookings').update({ status }).eq('id', bookingId);

    return !error;

  }



  async function rejectHostelBooking(bookingId) {

    // Revert status to pending and remove assigned SM so it can be reassigned

    const { error } = await supabase.from('hostel_bookings').update({

      status: 'pending',

      assigned_sm_id: null,

      assigned_sm_name: null

    }).eq('id', bookingId);

    return !error;

  }



  /* Serviceman Hostel Unlock */

  async function requestHostelUnlock(smId) {

    const { error } = await supabase.from('servicemen').update({ hostel_unlock_status: 'pending' }).eq('id', smId);

    return !error;

  }



  async function approveHostelUnlock(smId) {

    const { error } = await supabase.from('servicemen').update({ hostel_unlock_status: 'approved', hostel_unlocked: true }).eq('id', smId);

    return !error;

  }



  async function getHostelUnlockRequests() {

    const { data, error } = await supabase.from('servicemen').select('id,name,phone,spec,hostel_unlock_status,hostel_unlocked').eq('hostel_unlock_status', 'pending');

    if (error) return [];

    return data || [];

  }



  /* Serviceman PG Unlock */

  async function requestPgUnlock(smId) {

    const { error } = await supabase.from('servicemen').update({ pg_unlock_status: 'pending' }).eq('id', smId);

    return !error;

  }



  async function approvePgUnlock(smId) {

    const { error } = await supabase.from('servicemen').update({ pg_unlock_status: 'approved', pg_unlocked: true }).eq('id', smId);

    return !error;

  }



  async function getPgUnlockRequests() {

    const { data, error } = await supabase.from('servicemen').select('id,name,phone,spec,pg_unlock_status,pg_unlocked').eq('pg_unlock_status', 'pending');

    if (error) return [];

    return data || [];

  }




  async function getHostelPricing() {
    const { data, error } = await supabase.from('hostel_pricing').select('*').eq('id', 1).single();
    if (error) {
      return { monthly_per_room: 299, yearly_per_room: 249, unlock_fee: 6000 };
    }
    return data;
  }

  async function updateHostelPricing(monthly, yearly, unlockFee) {
    const { error } = await supabase.from('hostel_pricing').update({
      monthly_per_room: monthly,
      yearly_per_room: yearly,
      unlock_fee: unlockFee,
      updated_at: new Date().toISOString()
    }).eq('id', 1);
    return !error;
  }

  async function getHostels() {
    const { data, error } = await supabase.from('hostels').select('*').order('created_at', { ascending: false });
    if (error) return [];
    return (data || []).filter(h => !h.id.includes('-R'));
  }

  async function getHostelById(id) {
    const { data, error } = await supabase.from('hostels').select('*').eq('id', id).single();
    if (error) return null;
    return data;
  }

  async function authenticateHostel(id, password) {
    const { data, error } = await supabase.from('hostels').select('*').eq('id', id).eq('password', password).single();
    if (error || !data) return null;
    return data;
  }

  async function createHostel(data) {
    const { error } = await supabase.from('hostels').insert(data);
    return !error;
  }

  async function updateHostel(id, updates) {
    const { error } = await supabase.from('hostels').update(updates).eq('id', id);
    return !error;
  }

  async function deleteHostel(id) {
    const { error: err1 } = await supabase.from('hostels').delete().like('id', id + '-%');
    const { error: err2 } = await supabase.from('hostels').delete().eq('id', id);
    return !err1 && !err2;
  }

  async function updateHostelPlan(hostelId, plan, rooms, planStart, planEnd) {
    const { error } = await supabase.from('hostels').update({
      plan: plan,
      rooms: rooms,
      plan_start: planStart,
      plan_end: planEnd
    }).eq('id', hostelId);
    return !error;
  }

  async function getHostelRooms(hostelId) {
    const { data, error } = await supabase.from('hostels').select('*').like('id', hostelId + '-%').order('id', { ascending: true });
    if (error) return [];
    return data || [];
  }

  async function getHostelBranding(hostelOrId) {
    let hostel = null;
    if (typeof hostelOrId === 'string') {
      let lookupId = hostelOrId;
      if (lookupId.includes('-R')) {
        lookupId = lookupId.split('-R')[0];
      }
      hostel = await getHostelById(lookupId);
    } else {
      hostel = hostelOrId;
    }
    if (!hostel) return { brand_color: '', logo_url: '', welcome_message: '' };

    let brand_color = hostel.brand_color || '';
    let logo_url = hostel.logo_url || '';
    let welcome_message = hostel.welcome_message || '';

    const address = hostel.address || '';
    if (address.includes('| BRANDING:')) {
      try {
        const parts = address.split('| BRANDING:');
        const brandingJson = JSON.parse(parts[1].trim());
        brand_color = brand_color || brandingJson.brand_color || '';
        logo_url = logo_url || brandingJson.logo_url || '';
        welcome_message = welcome_message || brandingJson.welcome_message || '';
      } catch (e) {
        console.error('Error parsing branding fallback from address:', e);
      }
    }

    return { brand_color, logo_url, welcome_message };
  }

  async function updateHostelBranding(hostelId, branding) {
    try {
      const { error } = await supabase.from('hostels').update({
        brand_color: branding.brand_color,
        logo_url: branding.logo_url,
        welcome_message: branding.welcome_message
      }).eq('id', hostelId);

      if (!error) return true;
      console.warn('DB columns for branding do not exist, falling back to address field serialization:', error);
    } catch (e) {
      console.warn('Exception while updating branding columns, using fallback:', e);
    }

    const hostel = await getHostelById(hostelId);
    if (!hostel) return false;

    let cleanAddress = hostel.address || '';
    if (cleanAddress.includes('| BRANDING:')) {
      cleanAddress = cleanAddress.split('| BRANDING:')[0].trim();
    }

    const serializedBranding = `| BRANDING:${JSON.stringify(branding)}`;
    const newAddress = `${cleanAddress} ${serializedBranding}`;

    const { error } = await supabase.from('hostels').update({
      address: newAddress
    }).eq('id', hostelId);

    return !error;
  }

  /* ═══════════════════════════════════════════════════════════

     GUARANTEE QR SYSTEM

  ═══════════════════════════════════════════════════════════ */

  /** Generate a short human-readable unique code, e.g. NS-GQR-8F42K1 */
  function _generateQRCodeValue() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return 'NS-GQR-' + code;
  }

  /** Generate a batch of N unique QR codes in guarantee_qr_codes */
  async function generateGuaranteeQRBatch(quantity) {
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    // Count existing batches today
    const { data: existing } = await supabase
      .from('guarantee_qr_codes')
      .select('assigned_batch_id')
      .like('assigned_batch_id', `BATCH-${dateStr}%`);
    const batchNum = String(((existing || []).map(r => r.assigned_batch_id)
      .filter(Boolean)
      .reduce((max, b) => {
        const n = parseInt(b.split('-').pop(), 10);
        return n > max ? n : max;
      }, 0)) + 1).padStart(3, '0');
    const batchId = `BATCH-${dateStr}-${batchNum}`;

    const rows = [];
    const usedCodes = new Set();
    let attempts = 0;
    while (rows.length < quantity && attempts < quantity * 3) {
      attempts++;
      const code = _generateQRCodeValue();
      if (!usedCodes.has(code)) {
        usedCodes.add(code);
        rows.push({
          qr_code_value: code,
          status: 'UNASSIGNED',
          assigned_batch_id: batchId,
          created_at: now.toISOString(),
        });
      }
    }

    const { data, error } = await supabase
      .from('guarantee_qr_codes')
      .insert(rows)
      .select();
    if (error) { console.error('generateGuaranteeQRBatch error:', error?.message || error?.code || JSON.stringify(error)); return null; }
    return { batchId, codes: data || [] };
  }

  /** List guarantee QR codes with optional filters */
  async function getGuaranteeQRCodes({ status, batchId, smId, limit = 200 } = {}) {
    let q = supabase.from('guarantee_qr_codes').select('*').order('created_at', { ascending: false }).limit(limit);
    if (status) q = q.eq('status', status);
    if (batchId) q = q.eq('assigned_batch_id', batchId);
    if (smId) q = q.eq('assigned_sm_id', smId);
    const { data, error } = await q;
    if (error) { console.error('getGuaranteeQRCodes error:', error); return []; }
    return data || [];
  }

  /** Assign one or more QR codes to a serviceman */
  async function assignGuaranteeQRToSM(qrIds, smId) {
    const now = new Date().toISOString();
    const { error } = await supabase
      .from('guarantee_qr_codes')
      .update({ assigned_sm_id: smId, status: 'ASSIGNED_TO_SM', assigned_at: now })
      .in('id', qrIds)
      .eq('status', 'UNASSIGNED'); // safety: only assign unassigned
    return !error;
  }

  /** Void/revoke a QR code */
  async function voidGuaranteeQRCode(qrId) {
    const { error } = await supabase
      .from('guarantee_qr_codes')
      .update({ status: 'VOID' })
      .eq('id', qrId)
      .in('status', ['UNASSIGNED', 'ASSIGNED_TO_SM']);
    return !error;
  }

  /**
   * Validate a QR code for a given SM before activation.
   * Returns { valid: true, code: {...} } or { valid: false, error: 'MESSAGE' }
   */
  async function validateGuaranteeQRCode(codeValue, smId) {
    const { data, error } = await supabase
      .from('guarantee_qr_codes')
      .select('*')
      .eq('qr_code_value', codeValue)
      .single();
    if (error || !data) return { valid: false, error: 'QR code not found. Check the code and try again.' };
    if (data.status === 'ACTIVATED') return { valid: false, error: 'This QR is already used on another job.' };
    if (data.status === 'VOID') return { valid: false, error: 'This QR has been revoked. Contact admin for a replacement sticker.' };
    if (data.status === 'UNASSIGNED') return { valid: false, error: 'This QR is not assigned to you.' };
    if (data.assigned_sm_id !== smId) return { valid: false, error: 'This QR is not assigned to you.' };
    return { valid: true, code: data };
  }

  /**
   * Activate a guarantee QR code for a booking.
   * Looks up warranty_days from issue_warranties setting for the booking's category+issue.
   */
  async function activateGuaranteeQR(codeValue, bookingId, smId) {
    // Re-validate
    const validation = await validateGuaranteeQRCode(codeValue, smId);
    if (!validation.valid) return { success: false, error: validation.error };

    // Get booking details
    const { data: booking, error: bErr } = await supabase
      .from('orders')
      .select('*')
      .eq('id', bookingId)
      .single();
    if (bErr || !booking) return { success: false, error: 'Booking not found.' };
    if (booking.guarantee_status === 'ACTIVATED') return { success: false, error: 'Guarantee already activated for this booking.' };

    // Get warranty days from issue_warranties setting
    const { data: settings } = await supabase
      .from('admin_settings')
      .select('value')
      .eq('key', 'issue_warranties')
      .single();
    let warrantyDays = 30; // default
    if (settings?.value) {
      try {
        const iw = JSON.parse(settings.value);
        // key format: "category::issue_id" or issue id
        const bookingIssueId = booking.serviceId || booking.service_id || '';
        const found = iw[bookingIssueId];
        if (found && !isNaN(parseInt(found, 10))) warrantyDays = parseInt(found, 10);
      } catch(e) {}
    }

    const today = new Date();
    const startDate = today.toISOString().slice(0, 10);
    const endDate = new Date(today.getTime() + warrantyDays * 86400000).toISOString().slice(0, 10);
    const now = new Date().toISOString();

    // Update QR code
    const { error: qrErr } = await supabase
      .from('guarantee_qr_codes')
      .update({ status: 'ACTIVATED', booking_id: bookingId, activated_at: now })
      .eq('qr_code_value', codeValue);
    if (qrErr) return { success: false, error: 'Failed to activate QR: ' + qrErr.message };

    // Update booking
    const { error: bUpdErr } = await supabase
      .from('orders')
      .update({
        guarantee_status: 'ACTIVATED',
        guarantee_qr_id: validation.code.id,
        warranty_start_date: startDate,
        warranty_end_date: endDate,
      })
      .eq('id', bookingId);
    if (bUpdErr) return { success: false, error: 'Failed to update booking: ' + bUpdErr.message };

    // Push notification to customer
    try {
      if (booking.userId || booking.customer_id) {
        await supabase.from('notifications').insert([{
          user_id: booking.userId || booking.customer_id,
          user_type: 'customer',
          title: '🛡️ Service Guarantee Activated!',
          message: `Your service guarantee for ${booking.service || booking.category || 'your service'} is now active until ${endDate}.`,
          read: false,
        }]);
      }
    } catch(e) { /* non-fatal */ }

    return { success: true, startDate, endDate, warrantyDays, codeValue };
  }

  /** Get guarantee sticker inventory counts for a serviceman */
  async function getSMGuaranteeInventory(smId) {
    const { data, error } = await supabase
      .from('guarantee_qr_codes')
      .select('status')
      .eq('assigned_sm_id', smId);
    if (error) return { assigned: 0, activated: 0, remaining: 0 };
    const codes = data || [];
    const assigned = codes.filter(c => c.status === 'ASSIGNED_TO_SM').length;
    const activated = codes.filter(c => c.status === 'ACTIVATED').length;
    return { assigned, activated, remaining: assigned };
  }

  /** Get guarantee status for a booking (customer-facing) */
  async function getBookingGuaranteeStatus(bookingId) {
    const { data, error } = await supabase
      .from('orders')
      .select('guarantee_required, guarantee_status, guarantee_qr_id, warranty_start_date, warranty_end_date, smName, service, category')
      .eq('id', bookingId)
      .single();
    if (error) return null;
    return data;
  }

  /** Public read of a QR code — no PII, just warranty status info */
  async function getGuaranteeQRPublic(codeValue) {
    const { data: qr, error } = await supabase
      .from('guarantee_qr_codes')
      .select('id, qr_code_value, status, activated_at, booking_id')
      .eq('qr_code_value', codeValue)
      .single();
    if (error || !qr) return null;
    if (qr.status !== 'ACTIVATED' || !qr.booking_id) {
      return { status: qr.status, codeValue, activated: false };
    }
    const { data: booking } = await supabase
      .from('orders')
      .select('service, category, warranty_start_date, warranty_end_date, smName')
      .eq('id', qr.booking_id)
      .single();
    return {
      status: qr.status,
      codeValue,
      activated: true,
      activatedAt: qr.activated_at,
      service: booking?.service || '',
      category: booking?.category || '',
      warrantyStart: booking?.warranty_start_date || '',
      warrantyEnd: booking?.warranty_end_date || '',
      providerName: booking?.smName || '',
    };
  }

  return window.NSStore;

})();










