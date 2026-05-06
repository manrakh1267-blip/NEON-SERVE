'use strict';

/* ============================================================

   NEONSERVE ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â BOOKING PAGE JS  (6-step + 3 booking modes)

   ============================================================ */



/* ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ DOM refs ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ */

const DOM = {

  steps:      document.querySelectorAll('.bk-step'),

  indicators: document.querySelectorAll('.step-item'),

  lines:      document.querySelectorAll('.step-line'),

  pill:       document.getElementById('summary-pill'),

  svGrid:     document.getElementById('service-grid'),

  slotsGrid:  document.getElementById('slots-grid'),

};



/* ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ STATE ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ */

let CS = {

  step:        1,

  bookingType: '',          // 'standard' | 'preferred' | 'instant'

  prefSmId:    '',          // entered serviceman ID (preferred mode)

  prefSmObj:   null,        // resolved SM object

  serviceId:   null,

  serviceName: '',

  serviceIcon: '',

  issueId:     null,

  issueName:   '',

  price:       0,

  pincode:     '',

  city:        'Mumbai',

  area:        '',

  address:     '',

  dropPincode: '',

  dropCity:    '',

  dropState:   '',

  dropAddress: '',

  date:        null,

  timeSlot:    null,

  user: { fname:'', lname:'', phone:'', email:'', note:'', source:'' },

  isAuth:      !!localStorage.getItem('ns_user'),

};



/* ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ SERVICEMEN DB ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â live from NSStore ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ */

let SERVICEMEN = [];

async function initBookingData() {

  if (typeof NSStore !== 'undefined') {

    SERVICEMEN = await NSStore.getActiveServicemen();

  }

}

initBookingData();





const RATE_CARD_ISSUES = {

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
    { id: 'clean_3', title: '3 BHK Full Deep Clean',     priceRange: '₹2699 – ₹3099', defaultPrice: 2899 },
    { id: 'clean_4', title: 'Sofa/Carpet Dry Clean',     priceRange: '₹599 – ₹999',  defaultPrice: 799 },
    { id: 'clean_5', title: 'Bathroom Deep Clean',       priceRange: '₹499 – ₹699',  defaultPrice: 599 },
    { id: 'clean_6', title: 'Kitchen Deep Clean',        priceRange: '₹699 – ₹1099', defaultPrice: 899 },
    { id: 'clean_7', title: 'Pest Control Services',     priceRange: '₹899 – ₹1299', defaultPrice: 1100 }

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
  ]

};



/* ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ SERVICES ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ */

const SERVICES = [
  { id:'elec',  name:'Electrical',   desc:'Wiring, switchboards, MCB, fans',     icon:'\u26A1', price:599,  spec:'Electrical'   },
  { id:'plum',  name:'Plumbing',     desc:'Pipe leaks, taps, motors, tanks',     icon:'\uD83D\uDD27', price:499,  spec:'Plumbing'     },
  { id:'ac',    name:'AC Servicing', desc:'Gas refill, filter cleaning, repair', icon:'\u2744\uFE0F', price:899,  spec:'AC Servicing' },
  { id:'carp',  name:'Carpentry',    desc:'Doors, locks, hinges, furniture',     icon:'\uD83E\uDEDA', price:699,  spec:'Carpentry'    },
  { id:'clean', name:'Deep Cleaning',desc:'Full home, kitchen, bathroom',        icon:'\u2728', price:1499, spec:'Cleaning'     },
  { id:'paint', name:'Painting',     desc:'Touch-ups, full room, exterior',      icon:'\uD83C\uDFA8', price:2499, spec:'Painting'     },
  { id:'move',  name:'Residential Relocation', desc:'Home shifting, mini trucks, labor', icon:'\uD83D\uDE9A', price:1000, spec:'Relocation' },
];



const PINDATA = {}; // No longer used ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â India Post API handles all pincodes





/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

   STEP NAVIGATION

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â */

function goToStep(target, dir = 'forward') {

  DOM.steps.forEach(s => s.classList.remove('active', 'going-back'));

  const el = document.getElementById(`step-${target}`);

  if (!el) return;

  if (dir === 'back') el.classList.add('going-back');

  el.classList.add('active');

  if (typeof target === 'number' || target === '2b') {

    CS.step = target;

    // step-2b maps to indicator step 2
    const indicatorStep = (target === '2b') ? 2 : target;
    updateIndicators(indicatorStep);

    updatePill();

    if (target === 6) renderSummary();

  }

  window.scrollTo({ top: 0, behavior: 'smooth' });

}



function updateIndicators(step) {

  DOM.indicators.forEach((ind, i) => {

    const s = i + 1;

    ind.classList.remove('active', 'done');

    if (s < step)      ind.classList.add('done');

    else if (s === step) ind.classList.add('active');

  });

  DOM.lines.forEach((line, i) => {

    i < step - 1 ? line.classList.add('done') : line.classList.remove('done');

  });

}



function updatePill() {

  const stepNum = (CS.step === '2b') ? 2.5 : CS.step;
  const visible = stepNum > 1 && stepNum < 6;

  DOM.pill.style.display = visible ? 'flex' : 'none';

  if (visible) {

    document.getElementById('sp-service').textContent = CS.serviceName || '\u2014';

    document.getElementById('sp-pin').textContent     = CS.pincode    ? `\uD83D\uDCCD ${CS.pincode}` : 'Location';

    document.getElementById('sp-time').textContent    = CS.timeSlot   ? `\uD83D\uDD50 ${CS.timeSlot}` : 'Time';

  }

}



/* Back buttons */

document.querySelectorAll('.btn-back').forEach(btn => {

  btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.target), 'back'));

});



/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

   STEP 1 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â BOOKING TYPE

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â */
/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â 

   STEP 1 ÃƒÂ¢Ã¢\u20AC\u0161Ã‚Â¬ÃƒÂ¢Ã¢\u20AC\u0161Ã‚Â¬ BOOKING TYPE

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â ÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â  */

const BTYPE_META = {

  standard:  { icon:'ÃƒÂ°Ã…Â¸Ã¢â‚¬Å“Ã¢â‚¬Â¹', label:'Standard Service',       color:'cyan',  msg:'Smart auto-assignment ÃƒÂ¢Ã¢\u20AC\u0161Ã‚Â¬ÃƒÂ¢Ã¢\u20AC\u0161Ã‚Â¬  best matching pro will be allocated.' },

  preferred: { icon:'ÃƒÂ¢Ã‚Â­Ã‚Â ', label:'Preferred Serviceman',   color:'amber', msg:'Enter your preferred serviceman ID in Your Details step.' },

  instant:   { icon:'ÃƒÂ¢Ã…Â¡Ã‚Â¡', label:'Instant Service (+ÃƒÂ¢Ã¢\u20AC\u0161Ã‚Â¬Ã‚Â¹10)', color:'green', msg:'Request broadcast to ALL matching servicemen ÃƒÂ¢Ã¢\u20AC\u0161Ã‚Â¬ÃƒÂ¢Ã¢\u20AC\u0161Ã‚Â¬  first available wins!' },

};

/* ═══════════════════════════════════════════════════════════
   STEP 3 — LOCATION
═══════════════════════════════════════════════════════════ */



document.querySelectorAll('.btype-card').forEach(card => {

  card.addEventListener('click', () => {

    document.querySelectorAll('.btype-card').forEach(c => c.classList.remove('selected'));

    card.classList.add('selected');

    CS.bookingType = card.dataset.type;

    document.getElementById('s0-next').disabled = false;

    setTimeout(() => goToStep(2), 300);

  });

});



document.getElementById('s0-next').addEventListener('click', () => goToStep(2));


DOM.svGrid.innerHTML = SERVICES.map(s => {
  const issues = RATE_CARD_ISSUES[s.name] || [];
  const issueHtml = issues.map(iss => {
    const price = iss.priceRange ? iss.priceRange : String.fromCodePoint(0x20B9) + iss.defaultPrice;
    return '<div class="svc-issue-item" data-iid="' + iss.id + '" data-price="' + iss.defaultPrice + '" data-title="' + iss.title + '"><span class="issue-title">' + iss.title + '</span><span class="issue-price">' + price + '</span></div>';
  }).join('');

  return `

  <div class="svc-card toggle-card" data-sid="${s.id}">

    <div class="svc-card-inner">

      <div class="svc-check">\u2713</div>

      <div class="svc-icon">${s.icon}</div>

      <div class="svc-name">${s.name}</div>

      <div class="svc-desc">${s.desc}</div>

      <div class="svc-price">Price Varies by Pro</div>

    </div>

    <div class="svc-issues-drawer">

      <div class="svc-issues-t">Select your issue:</div>

      ${issueHtml}

    </div>

  </div>`;

}).join('');



// â”€â”€ STEP 2: Select Category â”€â”€
document.querySelectorAll('.svc-card').forEach(card => {

  const inner = card.querySelector('.svc-card-inner');

  inner.addEventListener('click', () => {
    // Select this category
    document.querySelectorAll('.svc-card').forEach(c => {
      c.classList.remove('selected', 'expanded');
    });
    card.classList.add('selected');

    const svc = SERVICES.find(s => s.id === card.dataset.sid);
    if (!svc) return;

    CS.serviceId   = svc.id;
    CS.serviceName = `${svc.icon} ${svc.name}`;
    CS.serviceIcon = svc.icon;
    CS.issueId     = null;
    CS.issueName   = '';
    CS.price       = svc.price;

    document.getElementById('s1-next').disabled = false;
  });

});

document.getElementById('s1-next').addEventListener('click', () => {
  if (!CS.serviceId) return;
  renderIssueStep();
  goToStep('2b');
});

// â”€â”€ STEP 2B: Select Issue â”€â”€
function renderIssueStep() {
  const svc    = SERVICES.find(s => s.id === CS.serviceId);
  const issues = RATE_CARD_ISSUES[svc ? svc.name : ''] || [];

  // Update heading
  const titleEl = document.getElementById('issue-step-title');
  const subEl   = document.getElementById('issue-step-sub');
  if (titleEl) titleEl.textContent = svc ? `${svc.icon} ${svc.name} â€” What's the issue?` : "What's the issue?";
  if (subEl)   subEl.textContent   = svc ? `Select the specific problem with your ${svc.name.toLowerCase()} service.` : '';

  // Show selected category badge
  const catEl = document.getElementById('issue-selected-category');
  if (catEl) {
    catEl.innerHTML = `<div class="issue-cat-badge"><span>${svc ? svc.icon : ''}</span><strong>${svc ? svc.name : ''}</strong></div>`;
  }

  // Render issue items + Other option
  const listEl = document.getElementById('issue-list');
  if (!listEl) return;

  const issueHtml = issues.map(iss => {
    const priceText = iss.priceRange || ('\u20b9' + iss.defaultPrice);
    return `<div class="issue-pick-item" data-iid="${iss.id}" data-price="${iss.defaultPrice}" data-title="${iss.title.replace(/"/g, '&quot;')}">
      <div class="issue-pick-left">
        <div class="issue-pick-check"></div>
        <div>
          <div class="issue-pick-name">${iss.title}</div>
          ${iss.remark ? `<div class="issue-pick-remark">${iss.remark}</div>` : ''}
        </div>
      </div>
      <div class="issue-pick-price">${priceText}</div>
    </div>`;
  }).join('');

  const otherHtml = `<div class="issue-pick-item issue-pick-other" data-iid="other" data-price="0" data-title="Other">
    <div class="issue-pick-left">
      <div class="issue-pick-check"></div>
      <div>
        <div class="issue-pick-name">\u270f\ufe0f Other Issue</div>
        <div class="issue-pick-remark">Describe your issue in the box below</div>
      </div>
    </div>
    <div class="issue-pick-price" style="color:var(--text-m);">Custom</div>
  </div>`;

  listEl.innerHTML = issueHtml + otherHtml;

  // Reset "other" textarea
  const otherWrap = document.getElementById('other-issue-wrap');
  const otherText = document.getElementById('other-issue-text');
  if (otherWrap) otherWrap.style.display = 'none';
  if (otherText) otherText.value = '';

  // Reset next button
  document.getElementById('s1b-next').disabled = true;

  // Attach click handlers
  listEl.querySelectorAll('.issue-pick-item').forEach(item => {
    item.addEventListener('click', () => {
      listEl.querySelectorAll('.issue-pick-item').forEach(x => x.classList.remove('selected'));
      item.classList.add('selected');

      const isOther = item.dataset.iid === 'other';

      if (otherWrap) otherWrap.style.display = isOther ? 'block' : 'none';

      if (!isOther) {
        CS.issueId   = item.dataset.iid;
        CS.issueName = item.dataset.title;
        CS.price     = parseInt(item.dataset.price, 10) || (svc ? svc.price : 0);
        document.getElementById('s1b-next').disabled = false;
      } else {
        CS.issueId   = 'other';
        CS.issueName = '';
        CS.price     = svc ? svc.price : 0;
        // Only enable next if they've typed something
        const checkOther = () => {
          const val = otherText ? otherText.value.trim() : '';
          CS.issueName = val ? ('Other: ' + val) : '';
          document.getElementById('s1b-next').disabled = val.length < 3;
        };
        if (otherText) {
          otherText.removeEventListener('input', checkOther);
          otherText.addEventListener('input', checkOther);
          otherText.focus();
        }
      }
    });
  });
}

// Issue step back: go back to service selection (step 2)
const issueBackBtn = document.getElementById('issue-back-btn');
if (issueBackBtn) {
  issueBackBtn.addEventListener('click', () => goToStep(2, 'back'));
}

// Issue step next: go to location (step 3)
const s1bNext = document.getElementById('s1b-next');
if (s1bNext) {
  s1bNext.addEventListener('click', () => {
    const dropSection = document.getElementById('drop-location-section');
    const pickupLabel = document.getElementById('pickup-address-label');
    if (dropSection) {
      if (CS.serviceId === 'move') {
        dropSection.style.display = 'block';
        if (pickupLabel) pickupLabel.innerHTML = 'Initial Address (Pickup) <span class="req">*</span>';
      } else {
        dropSection.style.display = 'none';
        if (pickupLabel) pickupLabel.innerHTML = 'Address <span class="req">*</span>';
      }
    }
    goToStep(3);
  });
}

// Location step back: go to issue step (step-2b)
const locBackBtn = document.getElementById('loc-back-btn');
if (locBackBtn) {
  locBackBtn.addEventListener('click', () => goToStep('2b', 'back'));
}



/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

/* ═══════════════════════════════════════════════════════════
   STEP 3 — LOCATION
═══════════════════════════════════════════════════════════ */
const pinInput  = document.getElementById('bk-pincode');
const pinArea   = document.getElementById('pincode-area');
const pinLabel  = document.getElementById('pincode-label');
const addrInput = document.getElementById('bk-address');
const s2Next    = document.getElementById('s2-next');

const dropPinInput  = document.getElementById('bk-drop-pincode');
const dropPinArea   = document.getElementById('drop-pincode-area');
const dropPinLabel  = document.getElementById('drop-pincode-label');
const dropAddrInput = document.getElementById('bk-drop-address');
const dropCityInput = document.getElementById('bk-drop-city');
const dropStateInput = document.getElementById('bk-drop-state');

function checkS3() {
  const pinOk  = pinInput.value.length === 6 && /^\d+$/.test(pinInput.value);
  const addrOk = addrInput.value.trim().length > 5;
  const cityOk = !!CS.city;
  let ok = pinOk && addrOk && cityOk;

  if (CS.serviceId === 'move') {
    const dropPinOk = dropPinInput && dropPinInput.value.length === 6 && /^\d+$/.test(dropPinInput.value);
    const dropAddrOk = dropAddrInput && dropAddrInput.value.trim().length > 5;
    const dropCityOk = dropCityInput && dropCityInput.value.trim().length > 0;
    ok = ok && dropPinOk && dropAddrOk && dropCityOk;
  }

  s2Next.disabled = !ok;
}

pinInput.addEventListener('input', e => {
  const val = e.target.value.replace(/\D/g, '');
  e.target.value = val;
  CS.pincode = val;

  // Reset
  pinArea.className = 'pincode-area';
  pinLabel.textContent = 'Enter pincode to detect area';
  document.getElementById('bk-city').value = '';
  CS.city = '';
  const sEl = document.getElementById('bk-state');
  if (sEl) sEl.value = '';
  CS.state = '';
  checkS3(); updatePill();

  if (val.length === 6) {
    pinArea.className = 'pincode-area';
    pinLabel.textContent = '🔍 Detecting area…';

    fetch(`https://api.postalpincode.in/pincode/${val}`)
      .then(r => r.json())
      .then(data => {
        if (data[0].Status === 'Success' && data[0].PostOffice?.length > 0) {
          const offices = data[0].PostOffice;
          const city    = offices[0].District || offices[0].Division;
          const state   = offices[0].State;

          document.getElementById('bk-city').value = city;
          CS.city = city;
          const stateInput = document.getElementById('bk-state');
          if (stateInput) stateInput.value = state;
          CS.state = state;

          pinArea.className = 'pincode-area matched';
          pinLabel.textContent = `✓ ${city}, ${state}`;

        } else {
          pinArea.className = 'pincode-area error';
          pinLabel.textContent = '✖ Invalid PIN code — please check and try again';
          CS.city = ''; CS.state = '';
        }
        checkS3(); updatePill();
      })
      .catch(() => {
        pinArea.className = 'pincode-area error';
        pinLabel.textContent = '⚠️ Could not fetch area. Please fill manually.';
        checkS3();
      });
  }
});


document.querySelectorAll('.pchip').forEach(chip => {
  chip.addEventListener('click', () => {
    pinInput.value = chip.dataset.pin;
    pinInput.dispatchEvent(new Event('input'));
  });
});

const detectBtn = document.getElementById('btn-detect-loc');
if (detectBtn) {
  detectBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    detectBtn.innerHTML = '⏳ Detecting...';
    detectBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          // Free reverse geocoding via Nominatim (with User-Agent for accuracy)
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`, {
            headers: {
              'Accept-Language': 'en-US,en;q=0.9',
              'User-Agent': 'NeonServe/1.0 (neon-serve.vercel.app)'
            }
          });
          const data = await res.json();

          if (data && data.address) {
            const pin   = data.address.postcode || '';
            const city  = data.address.city || data.address.state_district || data.address.town || data.address.county || '';
            const state = data.address.state || '';

            if (pin)   { pinInput.value = pin; CS.pincode = pin; }
            if (city)  { const c = document.getElementById('bk-city');  if(c) { c.value = city;  CS.city = city; } }
            if (state) { const s = document.getElementById('bk-state'); if(s) { s.value = state; CS.state = state; } }

            // Update pincode area label
            const pinArea  = document.getElementById('pincode-area');
            const pinLabel = document.getElementById('pincode-label');
            if (pinArea && pinLabel && (pin || city)) {
              pinArea.className = 'pincode-area matched';
              pinLabel.textContent = '\u2713 ' + (city || pin) + (state ? ', ' + state : '');
            }

            // Auto-fill address
            setTimeout(() => {
              if (addrInput.value.trim().length < 5) {
                // Build proper address from components (more accurate than display_name)
                const addr = data.address;
                const parts = [
                  addr.house_number,
                  addr.road || addr.pedestrian || addr.footway,
                  addr.suburb || addr.neighbourhood || addr.quarter,
                  addr.village || addr.town || addr.city_district
                ].filter(Boolean);
                const builtAddr = parts.join(', ') || data.display_name || '';
                addrInput.value = builtAddr;
                CS.address = addrInput.value;
                CS.address = addrInput.value;
                addrInput.dispatchEvent(new Event('input'));
              }
            }, 900);

            checkS3(); updatePill();

            // Show Leaflet interactive map
            const mapCont = document.getElementById('map-container');
            if (mapCont) {
              mapCont.style.display = 'block';
              setTimeout(() => {
                if (!window.nsMap) {
                  window.nsMap = L.map('interactive-map').setView([latitude, longitude], 16);
                  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  }).addTo(window.nsMap);
                  window.nsMarker = L.marker([latitude, longitude], { draggable: true }).addTo(window.nsMap);
                  window.nsMarker.on('dragend', async function(ev) {
                    const pos = ev.target.getLatLng();
                    try {
                      const mr = await fetch('https://nominatim.openstreetmap.org/reverse?format=json&lat=' + pos.lat + '&lon=' + pos.lng + '&zoom=18&addressdetails=1', {
                        headers: { 'Accept-Language': 'en-US,en;q=0.9' }
                      });
                      const md = await mr.json();
                      if (md && md.address) {
                        const mp = md.address.postcode || '';
                        const mc = md.address.city || md.address.state_district || md.address.town || md.address.county || '';
                        const ms = md.address.state || '';
                        if (mp) { pinInput.value = mp; CS.pincode = mp; }
                        if (mc) { const el = document.getElementById('bk-city');  if(el) { el.value = mc; CS.city = mc; } }
                        if (ms) { const el = document.getElementById('bk-state'); if(el) { el.value = ms; CS.state = ms; } }
                        // Build proper address from components
                        const maddr = md.address;
                        const mparts = [
                          maddr.house_number,
                          maddr.road || maddr.pedestrian || maddr.footway,
                          maddr.suburb || maddr.neighbourhood || maddr.quarter,
                          maddr.village || maddr.town || maddr.city_district
                        ].filter(Boolean);
                        addrInput.value = mparts.join(', ') || md.display_name || '';
                        CS.address = addrInput.value;
                        if (pinArea && pinLabel && (mp || mc)) {
                          pinArea.className = 'pincode-area matched';
                          pinLabel.textContent = '\u2713 ' + (mc || mp) + (ms ? ', ' + ms : '');
                        }
                        checkS3(); updatePill();
                      }
                    } catch(e) { console.error('drag geocode failed', e); }
                  });
                } else {
                  window.nsMap.setView([latitude, longitude], 16);
                  window.nsMarker.setLatLng([latitude, longitude]);
                }
                window.nsMap.invalidateSize();
              }, 200);
            }

            if (!pin && !city) {
              alert('Could not detect postal code. Please enter it manually.');
            }
          } else {
            alert('Could not resolve your location. Please enter manually.');
          }
        } catch (err) {
          console.error(err);
          alert('Failed to detect location due to a network error.');
        } finally {
          detectBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
              <circle cx="12" cy="9" r="2.5"/>
            </svg>
            Detect Location Automatically
          `;
          detectBtn.disabled = false;
        }
      },
      (error) => {
        console.error(error);
        alert('Location access denied or unavailable. Please allow location access and try again.');
        detectBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
            <circle cx="12" cy="9" r="2.5"/>
          </svg>
          Detect Location Automatically
        `;
        detectBtn.disabled = false;
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  });
}

addrInput.addEventListener('input', e => { CS.address = e.target.value; checkS3(); });

const cityInputEl  = document.getElementById('bk-city');
const stateInputEl = document.getElementById('bk-state');
if (cityInputEl)  cityInputEl.addEventListener('input',  e => { CS.city  = e.target.value; checkS3(); });
if (stateInputEl) stateInputEl.addEventListener('input', e => { CS.state = e.target.value; });

if (dropPinInput) {
  dropPinInput.addEventListener('input', e => {
    const val = e.target.value.replace(/\D/g, '');
    e.target.value = val;
    CS.dropPincode = val;

    dropPinArea.className = 'pincode-area';
    dropPinLabel.textContent = 'Enter pincode to detect area';
    if(dropCityInput) dropCityInput.value = '';
    CS.dropCity = '';
    if(dropStateInput) dropStateInput.value = '';
    CS.dropState = '';
    checkS3();

    if (val.length === 6) {
      dropPinArea.className = 'pincode-area';
      dropPinLabel.textContent = '🔍 Detecting area…';

      fetch(`https://api.postalpincode.in/pincode/${val}`)
        .then(r => r.json())
        .then(data => {
          if (data[0].Status === 'Success' && data[0].PostOffice?.length > 0) {
            const offices = data[0].PostOffice;
            const city    = offices[0].District || offices[0].Division;
            const state   = offices[0].State;

            if(dropCityInput) dropCityInput.value = city;
            CS.dropCity = city;
            if(dropStateInput) dropStateInput.value = state;
            CS.dropState = state;

            dropPinArea.className = 'pincode-area matched';
            dropPinLabel.textContent = `✓ ${city}, ${state}`;
          } else {
            dropPinArea.className = 'pincode-area error';
            dropPinLabel.textContent = '✖ Invalid PIN code';
            CS.dropCity = ''; CS.dropState = '';
          }
          checkS3();
        })
        .catch(() => {
          dropPinArea.className = 'pincode-area error';
          dropPinLabel.textContent = '⚠️ Could not fetch area.';
          checkS3();
        });
    }
  });
}
if(dropAddrInput) dropAddrInput.addEventListener('input', e => { CS.dropAddress = e.target.value; checkS3(); });
if(dropCityInput) dropCityInput.addEventListener('input', e => { CS.dropCity = e.target.value; checkS3(); });
if(dropStateInput) dropStateInput.addEventListener('input', e => { CS.dropState = e.target.value; checkS3(); });

s2Next.addEventListener('click', () => {
  goToStep(4);
  // Re-render calendar and slots every time step 4 is entered
  setTimeout(() => { renderMockCal(); renderSlots(); }, 50);
});


/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

   STEP 4 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â DATE & TIME

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â */

const s3Next = document.getElementById('s3-next');



const ALL_SLOTS = [

  '08:00 AM','09:00 AM','10:00 AM','11:00 AM',

  '12:00 PM','01:00 PM','02:00 PM','03:00 PM',

  '04:00 PM','05:00 PM','06:00 PM','07:00 PM','08:00 PM'

];



function renderMockCal() {

  const daysEl = document.getElementById('bk-cal-days');

  const now = new Date();

  const currentDay = now.getDate();

  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).getDay();

  

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const monthEl = document.getElementById('bk-cal-month');

  if (monthEl) monthEl.textContent = `${monthNames[now.getMonth()]} ${now.getFullYear()}`;



  // Auto-select today if nothing selected yet

  if (!CS.date) CS.date = currentDay;



  let html = '';

  for (let i = 0; i < firstDay; i++) html += `<div class="mcd empty"></div>`;

  for (let d = 1; d <= daysInMonth; d++) {

    const isPast  = d < currentDay;

    const isToday = d === currentDay;

    const isSel   = CS.date === d;

    // Only apply 'today' glow when NOT also selected ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â prevents double highlight

    const cls = ['mcd',

      isPast ? 'past' : 'available',

      (isToday && !isSel) ? 'today' : '',

      isSel ? 'selected' : ''

    ].filter(Boolean).join(' ');

    html += `<div class="${cls}" data-d="${d}">${d}</div>`;

  }

  daysEl.innerHTML = html;

  document.querySelectorAll('.mcd.available').forEach(el => {

    el.addEventListener('click', () => {

      CS.date = parseInt(el.dataset.d);

      CS.timeSlot = null;

      s3Next.disabled = true;

      renderMockCal();

      renderSlots();

    });

  });

}

renderMockCal();

// Auto-show slots for today on first load

renderSlots();





function renderSlots() {

  const msgEl = document.getElementById('slot-avail-msg');

  if (msgEl) msgEl.style.display = 'none';

  if (!CS.date) return;



  const now         = new Date();

  const currentDay  = now.getDate();

  const currentHour = now.getHours();

  const currentMin  = now.getMinutes();



  // ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ Build set of slots covered by matching servicemen ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬

  const svc = SERVICES.find(s => s.id === CS.serviceId);

  let coveredSlots = new Set();



  if (svc && CS.pincode && SERVICEMEN.length > 0) {

    const matching = SERVICEMEN.filter(sm =>

      sm.status === 'active' &&

      sm.spec === svc.spec &&

      sm.pincs && sm.pincs.includes(CS.pincode)

    );

    matching.forEach(sm => {

      if (Array.isArray(sm.slots)) {

        sm.slots.forEach(slot => coveredSlots.add(slot));

      }

    });

  } else {

    // No service/pincode selected yet ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â show all as available

    ALL_SLOTS.forEach(s => coveredSlots.add(s));

  }



  const noSlotsAtAll = coveredSlots.size === 0;



  DOM.slotsGrid.innerHTML = ALL_SLOTS.map(s => {

    // Check if past

    let isPast = false;

    if (CS.date === currentDay) {

      const parts = s.match(/(\d+):(\d+)\s(AM|PM)/);

      if (parts) {

        let hour = parseInt(parts[1], 10);

        const min  = parseInt(parts[2], 10);

        const ampm = parts[3];

        if (ampm === 'PM' && hour !== 12) hour += 12;

        if (ampm === 'AM' && hour === 12)  hour = 0;

        if (hour < currentHour || (hour === currentHour && min <= currentMin)) {

          isPast = true;

        }

      }

    }



    if (isPast) {

      return `<button class="slot-btn past" disabled style="opacity:0.3;cursor:not-allowed;" title="Time passed">${s}</button>`;

    }



    const isSel     = CS.timeSlot === s;

    const isCovered = coveredSlots.has(s);



    if (isSel) {

      return `<button class="slot-btn selected">${s}</button>`;

    }



    if (!isCovered) {

      // No matching serviceman right now ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â still bookable, but warn customer

      // A new serviceman may be added by admin to fulfil this slot

      return `<button class="slot-btn available slot-no-sm"

        style="border-color:rgba(255,179,71,.35);color:rgba(255,179,71,.85);background:rgba(255,179,71,.06);"

        title="No serviceman currently available for this slot ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â booking will be pending until one is assigned">${s} ÃƒÂ¢Ã…Â¡Ã‚Â ÃƒÂ¯Ã‚Â¸Ã‚Â</button>`;

    }



    return `<button class="slot-btn available">${s}</button>`;

  }).join('');



  // Show info message if no slots are covered at all

  if (noSlotsAtAll && msgEl) {

    msgEl.textContent = 'ÃƒÂ¢Ã…Â¡Ã‚Â ÃƒÂ¯Ã‚Â¸Ã‚Â No serviceman is available in pincode ' + (CS.pincode || 'ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â') + ' for ' + (svc?.name || 'this service') + '. Try a different service or check back later.';

    msgEl.style.display = 'block';

  }



  document.querySelectorAll('.slot-btn.available').forEach(b => {

    b.addEventListener('click', () => {

      document.querySelectorAll('.slot-btn').forEach(x => x.classList.remove('selected'));

      b.classList.add('selected');

      CS.timeSlot = b.textContent.trim();

      s3Next.disabled = false;

      updatePill();

    });

  });

}





s3Next.addEventListener('click', () => goToStep(5));



/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

   STEP 5 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â YOUR DETAILS

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â */

const fnIn  = document.getElementById('bk-fname');

const lnIn  = document.getElementById('bk-lname');

const phIn  = document.getElementById('bk-phone');

const s4Next = document.getElementById('s4-next');

const prefSmGroup  = document.getElementById('pref-sm-group');

const prefSmInput  = document.getElementById('bk-pref-sm-id');

const prefSmResult = document.getElementById('pref-sm-result');



function checkS5() {

  const basicOk = fnIn.value.trim() && lnIn.value.trim() && phIn.value.length >= 10;

  let prefOk = true;

  if (CS.bookingType === 'preferred') {

    prefOk = !!CS.prefSmObj; // must have resolved a valid SM

  }

  s4Next.disabled = !(basicOk && prefOk);

}



// Show preferred SM field only for 'preferred' booking type

function updateDetailsStep() {

  if (CS.bookingType === 'preferred') {

    prefSmGroup.style.display = 'block';

  } else {

    prefSmGroup.style.display = 'none';

    CS.prefSmId  = '';

    CS.prefSmObj = null;

  }

  // Pre-fill from localStorage if logged in

  const stored = localStorage.getItem('ns_user');

  if (stored) {

    const u = JSON.parse(stored);

    if (u.firstName && !fnIn.value) fnIn.value = u.firstName;

    if (u.lastName  && !lnIn.value) lnIn.value = u.lastName;

    if (u.phone     && !phIn.value) phIn.value = u.phone;

  }

  checkS5(); // Re-evaluate button state after auto-fill

}



document.getElementById('s3-next')?.addEventListener('click', updateDetailsStep);

// Also triggered when navigating forward to step 5

const origGoToStep = goToStep;



[fnIn, lnIn].forEach(el => el.addEventListener('input', checkS5));

phIn?.addEventListener('input', e => {

  e.target.value = e.target.value.replace(/\D/g, ''); // restrict to numbers only

  checkS5();

});



/* Preferred SM ID live lookup */

prefSmInput?.addEventListener('input', async e => {

  const val = e.target.value.trim().toUpperCase();

  CS.prefSmId = val;

  CS.prefSmObj = null;

  prefSmResult.className = 'pref-sm-result';



  if (!val) { checkS5(); return; }



  const match = SERVICEMEN.find(sm => sm.id.toUpperCase() === val || sm.smcode === val);

  if (match) {

    CS.prefSmObj = match;

    prefSmResult.className = 'pref-sm-result found';

    prefSmResult.innerHTML = `

      ÃƒÂ¢Ã…â€œÃ¢â‚¬Å“ <strong>${match.name}</strong> ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â ${match.role}

      &nbsp;Ãƒâ€šÃ‚Â·&nbsp; ÃƒÂ¢Ã‚Â­Ã‚Â ${match.rating} &nbsp;Ãƒâ€šÃ‚Â·&nbsp; ${match.jobs} jobs

      &nbsp;Ãƒâ€šÃ‚Â·&nbsp; Covers: ${match.pincs.join(', ')}

    `;



    // Unpaid Dues Penalty Check

    if (typeof NSStore !== 'undefined') {

      const hasDues = await NSStore.hasPendingDues(match.id);

      if (hasDues) {

        CS.prefSmOffline = true;

      } else {

        CS.prefSmOffline = false;

      }

    }



  } else {

    prefSmResult.className = 'pref-sm-result error';

    prefSmResult.textContent = `ÃƒÂ¢Ã…â€œÃ¢â‚¬â€ No serviceman found with code "${val}". Check your confirmation for the correct code.`;

  }

  checkS5();

});



/* "How did you hear" chips */

document.querySelectorAll('.hchip').forEach(c => {

  c.addEventListener('click', () => {

    document.querySelectorAll('.hchip').forEach(x => x.classList.remove('active'));

    c.classList.add('active');

    CS.user.source = c.dataset.val;

  });

});



s4Next.addEventListener('click', () => {

  CS.user.fname = fnIn.value.trim();

  CS.user.lname = lnIn.value.trim();

  CS.user.phone = phIn.value.trim();

  CS.user.email = document.getElementById('bk-email').value.trim();

  CS.user.note  = document.getElementById('bk-note').value.trim();

  goToStep(6);

});



/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

   STEP 6 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â SUMMARY & AUTH GATE

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â */

async function renderSummary() {

  const bMeta = BTYPE_META[CS.bookingType] || BTYPE_META.standard;



  /* Booking type banner */

  const banner = document.getElementById('btype-summary-banner');

  if (banner) {

    banner.className = `btype-summary-banner ${CS.bookingType}`;

    banner.innerHTML = `${bMeta.icon} <span>${bMeta.label}</span><span style="margin-left:auto;font-size:.75rem;font-weight:500;opacity:.8">${bMeta.msg}</span>`;

  }



  /* Summary rows */

  const sumDiv = document.getElementById('summary-rows');

  let prefRow = '';

  if (CS.bookingType === 'preferred' && CS.prefSmObj) {

    prefRow = `<div class="sum-row"><span class="sum-row-label">Preferred Pro</span><span class="sum-row-val" style="color:var(--amber)">ÃƒÂ¢Ã‚Â­Ã‚Â ${CS.prefSmObj.name} (${CS.prefSmObj.id})</span></div>`;

  }

  sumDiv.innerHTML = `

    <div class="sum-row"><span class="sum-row-label">Booking Type</span><span class="sum-row-val">${bMeta.icon} ${bMeta.label}</span></div>

    <div class="sum-row"><span class="sum-row-label">Service</span><span class="sum-row-val">${CS.serviceName}</span></div>

    <div class="sum-row"><span class="sum-row-label">Date &amp; Time</span><span class="sum-row-val">Apr ${CS.date}, 2026 at ${CS.timeSlot}</span></div>

    <div class="sum-row"><span class="sum-row-label">Address</span><span class="sum-row-val" style="text-align:right">${CS.address}<br><span style="font-size:0.85em;color:var(--text-m)">${CS.area}, ${CS.city}, ${CS.state} ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â ${CS.pincode}</span></span></div>

    <div class="sum-row"><span class="sum-row-label">Customer</span><span class="sum-row-val">${CS.user.fname} ${CS.user.lname}<br>${CS.user.phone}</span></div>

    ${prefRow}

  `;

  /* Instant ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¹10 fee row */

  const feeRow = document.getElementById('instant-fee-row');

  if (feeRow) feeRow.style.display = CS.bookingType === 'instant' ? 'flex' : 'none';



  /* If already logged in, skip auth & show direct confirm */

  if (CS.isAuth || localStorage.getItem('ns_user')) {

    const authCard = document.querySelector('.auth-gate-card');

    const stored   = localStorage.getItem('ns_user');

    const userName = stored ? (JSON.parse(stored).firstName || CS.user.fname || 'User') : CS.user.fname;

    if (authCard) {

      authCard.innerHTML = `

        <div style="text-align:center;padding:28px 20px;">

          <div style="font-size:2rem;margin-bottom:12px;">ÃƒÂ°Ã…Â¸Ã¢â‚¬ËœÃ¢â‚¬Â¹</div>

          <p style="color:var(--text-s);margin-bottom:20px;font-size:.9rem">

            Signed in as <strong style="color:var(--cyan)">${userName}</strong>

          </p>

          <button class="btn-confirm" id="final-confirm-btn">

            ${CS.bookingType === 'instant' ? 'ÃƒÂ¢Ã…Â¡Ã‚Â¡ Confirm &amp; Broadcast (ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¹10)' : 'Confirm Booking Now'}

          </button>

        </div>

      `;

      document.getElementById('final-confirm-btn').addEventListener('click', startAssignment);

    }

  }

}



/* Auth Gate Tabs */

const aTab = document.getElementById('agt-login-tab');

const bTab = document.getElementById('agt-signup-tab');

const aPan = document.getElementById('agp-login');

const bPan = document.getElementById('agp-signup');

const ind  = document.getElementById('agt-indicator');



function switchAuth(tab) {

  if (tab === 'login') {

    aTab?.classList.add('active');    bTab?.classList.remove('active');

    aPan?.classList.add('active');    bPan?.classList.remove('active');

    if (ind) ind.style.transform = 'translateX(0)';

  } else {

    bTab?.classList.add('active');    aTab?.classList.remove('active');

    bPan?.classList.add('active');    aPan?.classList.remove('active');

    if (ind) ind.style.transform = 'translateX(100%)';

  }

}

aTab?.addEventListener('click', () => switchAuth('login'));

bTab?.addEventListener('click', () => switchAuth('signup'));

document.getElementById('switch-to-signup')?.addEventListener('click', () => switchAuth('signup'));

document.getElementById('switch-to-login')?.addEventListener('click', () => switchAuth('login'));



document.getElementById('ag-login-btn')?.addEventListener('click', async e => {

  const btn = e.target;

  const email = document.getElementById('ag-l-email').value.trim();

  if (!email) { document.getElementById('ag-l-error').textContent = 'Please enter your email.'; return; }

  document.getElementById('ag-l-error').textContent = '';

  btn.textContent = 'AuthenticatingÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦'; btn.disabled = true;

  await delay(900);

  const nameParts = email.split('@')[0].replace(/[._-]/g,' ').split(' ');

  localStorage.setItem('ns_user', JSON.stringify({

    firstName: cap(nameParts[0] || CS.user.fname || 'User'),

    lastName:  cap(nameParts[1] || CS.user.lname || ''),

    email, role: 'customer'

  }));

  CS.isAuth = true;

  startAssignment();

});



document.getElementById('ag-signup-btn')?.addEventListener('click', async e => {

  const btn  = e.target;

  const fn   = document.getElementById('ag-s-fn').value.trim();

  const ln   = document.getElementById('ag-s-ln').value.trim();

  const em   = document.getElementById('ag-s-email').value.trim();

  const ph   = document.getElementById('ag-s-phone').value.trim();

  const terms= document.getElementById('ag-s-terms').checked;

  const errEl= document.getElementById('ag-s-error');

  if (!fn || !em || !ph) { errEl.textContent = 'Please fill in all required fields.'; return; }

  if (!terms)            { errEl.textContent = 'Please accept the Terms of Service.';  return; }

  errEl.textContent = '';

  btn.textContent = 'Creating AccountÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦'; btn.disabled = true;

  await delay(1000);

  localStorage.setItem('ns_user', JSON.stringify({ firstName:fn, lastName:ln, email:em, phone:ph, role:'customer' }));

  CS.isAuth = true;

  startAssignment();

});



/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

   ASSIGNMENT ENGINE  (3 modes)

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â */

async function startAssignment() {

  // Show assignment animation

  DOM.steps.forEach(s => s.classList.remove('active'));

  document.getElementById('step-assign').classList.add('active');

  DOM.pill.style.display = 'none';



  const svc = SERVICES.find(s => s.id === CS.serviceId);

  document.getElementById('assign-service-icon').textContent = svc?.icon || 'ÃƒÂ°Ã…Â¸Ã¢â‚¬ÂÃ‚Â§';



  const a1 = document.getElementById('acrit-1');

  const a2 = document.getElementById('acrit-2');

  const a3 = document.getElementById('acrit-3');



  // Customise labels based on booking mode

  if (CS.bookingType === 'preferred') {

    document.querySelector('.assign-title').textContent = 'Connecting you with your preferred proÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦';

    a1.querySelector('.acrit-label').textContent = 'Verifying Serviceman ID';

    a2.querySelector('.acrit-label').textContent = 'Confirming Pincode Coverage';

    a3.querySelector('.acrit-label').textContent = 'Checking Availability';

  } else if (CS.bookingType === 'instant') {

    document.querySelector('.assign-title').textContent = 'ÃƒÂ¢Ã…Â¡Ã‚Â¡ Broadcasting to all matching prosÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦';

    a1.querySelector('.acrit-label').textContent = 'Matching Specialization';

    a2.querySelector('.acrit-label').textContent = 'Broadcasting to Area Pincodes';

    a3.querySelector('.acrit-label').textContent = 'First Available RespondingÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦';

    // change ring colors to green for instant

    document.querySelectorAll('.assign-ring').forEach(r => { r.style.borderColor = 'rgba(0,255,136,0.5)'; });

  } else {

    document.querySelector('.assign-title').textContent = 'Finding your best matchÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦';

    a1.querySelector('.acrit-label').textContent = 'Matching Specialization';

    a2.querySelector('.acrit-label').textContent = 'Checking Pincode Coverage';

    a3.querySelector('.acrit-label').textContent = 'Verifying Time Slot';

  }



  // Step-by-step animation

  [a1, a2, a3].forEach(el => el.classList.remove('checking', 'done'));



  a1.classList.add('checking');

  await delay(CS.bookingType === 'instant' ? 800 : 1200);

  a1.classList.replace('checking', 'done');



  a2.classList.add('checking');

  await delay(CS.bookingType === 'instant' ? 700 : 1300);

  a2.classList.replace('checking', 'done');



  a3.classList.add('checking');

  await delay(CS.bookingType === 'instant' ? 600 : 1500);

  a3.classList.replace('checking', 'done');



  await delay(500);

  showConfirmation();

}



async function showConfirmation() {

  DOM.steps.forEach(s => s.classList.remove('active'));

  document.getElementById('step-done').classList.add('active');



  // Reload SERVICEMEN in case async initBookingData() hadn't finished yet (race condition fix)

  if (SERVICEMEN.length === 0 && typeof NSStore !== 'undefined') {

    SERVICEMEN = await NSStore.getActiveServicemen();

  }



  const svc = SERVICES.find(s => s.id === CS.serviceId);

  let match = null;



  /* ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ MODE-SPECIFIC MATCHING LOGIC ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ */

  if (CS.bookingType === 'preferred' && CS.prefSmObj) {

    if (CS.prefSmOffline) {

      // Offline -> Transfer to another pro

      const originalProId = CS.prefSmObj.id;

      

      // Notify serviceman via Supabase (cross-tab safe)

      if (typeof NSStore !== 'undefined' && NSStore.pushSmNotification) {

        await NSStore.pushSmNotification(originalProId, `ÃƒÂ°Ã…Â¸Ã…Â¡Ã‚Â¨ Losing Customers! A customer tried to book you, but because you are out of town/have unpaid dues, the booking was transferred to another serviceman.`);

      }



      // Find standard match

      match = SERVICEMEN.find(sm =>

        sm.spec === svc.spec &&

        sm.pincs.includes(CS.pincode) &&

        sm.slots.includes(CS.timeSlot) &&

        sm.id !== originalProId

      ) || null;



      document.getElementById('done-sub').innerHTML = `<span style="color:var(--amber);font-weight:600">This serviceman is out of town and therefore we are transferring to another serviceman.</span><br><br>Your request has been sent to an available professional in your area.`;

      

      CS.bookingType = 'standard'; // Downgrade to standard



      setTimeout(() => {

        const badge = document.getElementById('asm-match-badge');

        if (badge) {

          badge.innerHTML = `ÃƒÂ°Ã…Â¸Ã¢â‚¬ÂÃ¢â‚¬Å¾ Transferred Pro`;

          badge.style.background  = 'rgba(255,179,71,.12)';

          badge.style.color       = 'var(--amber)';

          badge.style.borderColor = 'rgba(255,179,71,.3)';

        }

      }, 50);



    } else {

      // Direct assign without checking pincode/slot (user trusts this pro)

      match = CS.prefSmObj;

      document.getElementById('done-sub').textContent =

        `${match.name} has been directly assigned per your preference.`;

      

      setTimeout(() => {

        const badge = document.getElementById('asm-match-badge');

        if (badge) {

          badge.innerHTML = `ÃƒÂ¢Ã‚Â­Ã‚Â Preferred Pro`;

          badge.style.background  = 'rgba(255,179,71,.12)';

          badge.style.color       = 'var(--amber)';

          badge.style.borderColor = 'rgba(255,179,71,.3)';

        }

      }, 50);

    }



  } else if (CS.bookingType === 'instant') {

    // Instant: spec + pincode match, sorted by rating (highest first)

    const candidates = SERVICEMEN.filter(sm =>

      sm.spec === svc.spec && sm.pincs.includes(CS.pincode)

    ).sort((a, b) => (b.rating || 0) - (a.rating || 0));

    match = candidates[0] || null;

    if (match) {

      document.getElementById('done-sub').textContent =

        `ÃƒÂ¢Ã…Â¡Ã‚Â¡ Your service has been broadcast to ${match.name} and nearby professionals.`;

    }

    CS._auditLog = match

      ? [{ sm: match.name, smId: match.id, result: 'SELECTED', reason: 'Highest rated match for Instant broadcast' }]

      : [{ sm: 'ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â', smId: null, result: 'NO_MATCH', reason: 'No serviceman with matching spec and pincode found' }];



  } else {

    // ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ SMART STANDARD ASSIGNMENT ENGINE (5-tier) ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬ÃƒÂ¢Ã¢â‚¬ÂÃ¢â€šÂ¬



    // STEP 1: Base pool ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â spec + pincode + timeslot match

    let pool = SERVICEMEN.filter(sm =>

      sm.status === 'active' &&

      sm.spec === svc.spec &&

      sm.pincs.includes(CS.pincode) &&

      sm.slots.includes(CS.timeSlot)

    );



    const auditLog = []; // Full reasoning log per candidate



    if (!pool.length) {

      match = null;

      CS._auditLog = [{ sm: 'ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â', smId: null, result: 'NO_MATCH', reason: 'No serviceman matched Specialization + Pincode + Time Slot' }];

    } else {

      // STEP 2: Fetch live pending jobs per SM to count standard jobs in panel

      let ordersData = [];

      try {

        if (typeof NSStore !== 'undefined') {

          ordersData = await NSStore.getOrders(); // returns array directly

        }

      } catch { ordersData = []; }



      // Build per-SM stats from live orders

      const smStats = {};

      for (const sm of pool) {

        const smOrders = ordersData.filter(o => o.smId === sm.id);

        const stdActive = smOrders.filter(o =>

          (o.type || '').includes('Standard') &&

          ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)

        ).length;

        const completedCount = smOrders.filter(o => o.status === 'completed').length;

        const instantPrioActive = smOrders.filter(o =>

          (o.type || '').includes('Instant') || (o.type || '').includes('Priority') ||

          (o.type || '').includes('ÃƒÂ¢Ã…Â¡Ã‚Â¡') || (o.type || '').includes('ÃƒÂ¢Ã‚Â­Ã‚Â')

        ).filter(o => ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)).length;



        smStats[sm.id] = { stdActive, completedCount, instantPrioActive };

      }



      // STEP 2 filter: exclude SMs with ÃƒÂ¢Ã¢â‚¬Â°Ã‚Â¥2 Standard jobs in panel (for Standard bookings)

      const eligible = pool.filter(sm => (smStats[sm.id]?.stdActive || 0) < 2);



      if (!eligible.length) {

        match = null;

        auditLog.push({ sm: '(all)', smId: null, result: 'PANEL_FULL', reason: 'All matching servicemen already have 2 Standard jobs in panel ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â cannot assign' });

        CS._auditLog = auditLog;

      } else {

        // STEP 3: Sort by fewest completed jobs

        const sorted = [...eligible].sort((a, b) => {

          const cA = smStats[a.id]?.completedCount || 0;

          const cB = smStats[b.id]?.completedCount || 0;

          if (cA !== cB) return cA - cB; // fewer completed = higher priority



          // STEP 4: Tiebreak by fewest instant+priority active jobs

          const ipA = smStats[a.id]?.instantPrioActive || 0;

          const ipB = smStats[b.id]?.instantPrioActive || 0;

          if (ipA !== ipB) return ipA - ipB; // fewer = higher priority



          // STEP 5: Tiebreak by highest rating

          return (b.rating || 0) - (a.rating || 0);

        });



        // Build audit trail for each candidate

        pool.forEach(sm => {

          const stats = smStats[sm.id] || {};

          let result = 'SKIPPED';

          let reason = '';



          if (stats.stdActive >= 2) {

            result = 'PANEL_FULL';

            reason = `Panel full ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â already has ${stats.stdActive} Standard jobs`;

          } else if (sm.id === sorted[0].id) {

            result = 'SELECTED';

            reason = `Fewest completed jobs (${stats.completedCount}), Instant+Priority load: ${stats.instantPrioActive}, Rating: ${sm.rating || 0}`;

          } else {

            const winner = smStats[sorted[0].id];

            const wc = winner?.completedCount || 0;

            const sc = stats.completedCount || 0;

            if (sc > wc) {

              reason = `More completed jobs (${sc}) than winner (${wc})`;

            } else {

              const wip = winner?.instantPrioActive || 0;

              const sip = stats.instantPrioActive || 0;

              if (sip > wip) {

                reason = `Higher Instant+Priority load (${sip}) than winner (${wip})`;

              } else {

                reason = `Lower rating (${sm.rating || 0}) than winner (${sorted[0].rating || 0})`;

                // Notify lower-rated serviceman

                if (typeof NSStore !== 'undefined' && NSStore.pushSmNotification) {

                  NSStore.pushSmNotification(sm.id,

                    `ÃƒÂ¢Ã…Â¡Ã‚Â ÃƒÂ¯Ã‚Â¸Ã‚Â A new ${svc?.name} request in pincode ${CS.pincode} was assigned to another serviceman because their rating is higher than yours (${sm.rating || 0}). Deliver better service to improve your rating!`

                  );

                }

              }

            }

          }

          auditLog.push({ sm: sm.name, smId: sm.id, result, reason, completed: stats.completedCount || 0, instantPrio: stats.instantPrioActive || 0, rating: sm.rating || 0 });

        });



        match = sorted[0];

        CS._auditLog = auditLog;

        document.getElementById('done-sub').textContent = 'Your request has been sent to an available professional in your area.';

      }

    }

  } // end Standard block



  /* Populate confirmation card ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â hide SM identity until they accept */

  if (match) {

    document.getElementById('assigned-sm-card').style.display = 'block';

    

    // (The HTML already contains the static "Waiting for Acceptance" layout we created earlier)

    

  } else {

    document.getElementById('assigned-sm-card').style.display = 'none';

  }



  /* Booking ID ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â generate and show */

  const bId = 'NS-' + Math.random().toString(36).substr(2,4).toUpperCase() + '-' + Math.floor(100 + Math.random() * 900);

  document.getElementById('booking-id-text').textContent = bId;



  /* Persist booking to NSStore */

  const currentUser = NSStore.getCurrentCustomer();

  const typeLabel = CS.bookingType === 'instant' ? 'ÃƒÂ¢Ã…Â¡Ã‚Â¡ Instant' :

                    CS.bookingType === 'preferred' ? 'ÃƒÂ¢Ã‚Â­Ã‚Â Preferred' : 'ÃƒÂ°Ã…Â¸Ã¢â‚¬Å“Ã¢â‚¬Â¹ Standard';

  const finalPrice = CS.bookingType === 'instant' ? CS.price + 10 : CS.price;



  // Also keep localStorage copy for backward-compat with dashboard

  const jobs = JSON.parse(localStorage.getItem('ns_active_jobs') || '[]');

  jobs.push({

    id:      bId,

    type:    typeLabel,

    service: `${CS.serviceName} - ${CS.issueName || 'General'}`,

    date:    `Apr ${CS.date}, 2026 Ãƒâ€šÃ‚Â· ${CS.timeSlot}`,

    status:  match ? 'Assigned' : 'Pending',

    pro:     match ? match.name : 'AllocatingÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦',

    price:   finalPrice,

  });

  localStorage.setItem('ns_active_jobs', JSON.stringify(jobs));



  // Persist to NSStore for cross-page visibility

  try {

    if (typeof NSStore !== 'undefined') {

      const custPhone = currentUser?.phone || CS.user.phone || '';

      await NSStore.createBooking({

        id:            bId,

        customerId:    currentUser?.id   || null,

        customerName:  currentUser ? `${currentUser.firstName} ${currentUser.lastName}`.trim() : (CS.user.fname + ' ' + CS.user.lname).trim(),

        customerPhone: custPhone,

        smId:          match?.id   || null,

        smName:        match?.name || 'Pending',

        service:       svc?.name   || CS.serviceName,

        issue:         CS.issueName || 'General',

        icon:          svc?.icon   || 'ÃƒÂ°Ã…Â¸Ã‚ÂÃ‚Â ',

        type:          typeLabel,

        date:          `Apr ${CS.date}, 2026`,

        time:          CS.timeSlot || 'ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â',

        pincode:       CS.pincode,

        area:          CS.area,

        address:       CS.address,

        dropPincode:   CS.dropPincode || '',
        
        dropCity:      CS.dropCity || '',
        
        dropState:     CS.dropState || '',
        
        dropAddress:   CS.dropAddress || '',

        amount:        finalPrice,

      });

    }

  } catch(e) {

    // Log silently ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â booking UI has already shown success to user

    console.error('NSStore.createBooking failed:', e);

  }

}



/* ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â

   UTILITIES

ÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚ÂÃƒÂ¢Ã¢â‚¬Â¢Ã‚Â */

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }



/* Show/hide password */

document.querySelectorAll('.pass-eye-bk').forEach(btn => {

  btn.addEventListener('click', () => {

    const input = document.getElementById(btn.dataset.target);

    if (!input) return;

    input.type = input.type === 'password' ? 'text' : 'password';

    btn.style.color = input.type === 'text' ? 'var(--cyan)' : 'var(--text-m)';

  });

});



/* Toast */

function showToast(msg, type = 'info') {

  const t = document.getElementById('bk-toast');

  t.textContent = msg;

  t.className = `bk-toast ${type}`;

  setTimeout(() => t.classList.add('show'), 10);

  setTimeout(() => t.classList.remove('show'), 3200);

}



/* Initialise step 5 (details) UI when navigating to it */

document.getElementById('s3-next')?.addEventListener('click', () => {

  setTimeout(updateDetailsStep, 50); // after goToStep renders

});



/* Auto-Select Service from URL Parameter */

document.addEventListener('DOMContentLoaded', () => {

  const urlParams = new URLSearchParams(window.location.search);

  const serviceParam = urlParams.get('service');

  if (serviceParam) {

    const card = document.querySelector(`.svc-card[data-sid="${serviceParam}"]`);

    if (card) {

      // Expand the category

      card.querySelector('.svc-card-inner')?.click();

      

      // Scroll to the card slightly to ensure it's in view

      setTimeout(() => {

        card.scrollIntoView({ behavior: 'smooth', block: 'center' });

      }, 300);

    }

  }

});







