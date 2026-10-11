/**
 * NeonServe — Professional Service & Trust Pages Engine
 * Comprehensive data, guarantees, workflows, FAQs, and reviews.
 */

const serviceData = {
  'electrical': {
    name: 'Electrical Services',
    title: 'Certified Electrical Services',
    subtitle: 'Government-certified electricians for wiring, MCB tripping, fan repairs, switchboards, and safety diagnostics.',
    icon: 'electrical.png',
    bookingId: 'elec',
    startingPrice: '₹199',
    rating: '4.8',
    reviewsCount: '18,400+',
    issues: [
      { icon: '🔌', title: 'Switchboard Repair & Socket Fitting' },
      { icon: '💡', title: 'Ceiling Light & Chandelier Setup' },
      { icon: '⚡', title: 'MCB Tripping & Short Circuit Fix' },
      { icon: '🔋', title: 'Inverter & Battery Wiring' },
      { icon: '🪭', title: 'Ceiling Fan Repair & Regulator Fix' },
      { icon: '🏠', title: 'Full House Wiring & Safety Audit' },
      { icon: '🔔', title: 'Smart Doorbell & Sensor Setup' },
      { icon: '⚡', title: 'High-Load Appliance Point Setup' }
    ],
    features: [
      {
        icon: '🛡️',
        title: 'Safety-Certified Electricians',
        desc: 'All technicians hold verified electrical certifications and strictly comply with national electrical safety codes.',
        badge: '100% Certified'
      },
      {
        icon: '⚡',
        title: '30-Minute Priority Response',
        desc: 'Electrical shorts and sudden power outages cannot wait. We assign the closest vetted pro for fast dispatch.',
        badge: 'Rapid ETA'
      },
      {
        icon: '💰',
        title: 'Transparent Rate Card',
        desc: 'Standardized upfront rates. You approve the transparent price quote before our technician begins any work.',
        badge: 'Zero Hidden Fees'
      },
      {
        icon: '🔬',
        title: 'Genuine OEM Components',
        desc: 'We install only ISI-marked wires, Schneider/Havells MCBs, and brand-approved sockets with manufacturer warranties.',
        badge: 'Genuine Spares'
      },
      {
        icon: '📱',
        title: 'Live ETA & Background Verification',
        desc: 'Track your technician in real-time. Full police and identity verification visible directly on your booking screen.',
        badge: 'KYC Verified'
      },
      {
        icon: '🤝',
        title: 'Zero Upfront Payment',
        desc: 'Inspect the completed work thoroughly, test the circuit safety, and only pay after complete satisfaction.',
        badge: 'Post-Service Pay'
      }
    ],
    reviews: [
      {
        name: 'Arjun Mehta',
        location: 'Bandra, Mumbai',
        rating: 5,
        text: 'Had an emergency MCB tripping issue on a Sunday evening. The NeonServe electrician arrived within 25 minutes, diagnosed a burnt wire behind the switchboard, and replaced it cleanly. Extremely professional!'
      },
      {
        name: 'Pooja Verma',
        location: 'Indiranagar, Bengaluru',
        rating: 5,
        text: 'Got all ceiling fans and smart switchboards installed in our new apartment. Fair, transparent pricing and zero mess left behind. Truly trustworthy service.'
      },
      {
        name: 'Rohit Kulkarni',
        location: 'Kothrud, Pune',
        rating: 5,
        text: 'The upfront estimate was exact with no extra surprise charges. Plus, knowing there is a repair warranty gives great peace of mind.'
      }
    ],
    faqs: [
      {
        q: 'How fast can an electrician arrive at my doorstep?',
        a: 'In most metropolitan areas, our certified electricians arrive within 30 to 45 minutes of booking confirmation. You can also schedule for any convenient future time slot.'
      },
      {
        q: 'Do I have to pay anything upfront before the service?',
        a: 'No. NeonServe does not charge any advance payment. You only pay after the job is completely finished, tested, and approved by you.'
      },
      {
        q: 'What does the repair warranty cover?',
        a: 'If the exact same issue reoccurs or the replaced component shows any fault within the warranty period, we will send an expert to inspect and repair it free of cost.'
      },
      {
        q: 'Are the electrical spare parts included in the booking fee?',
        a: 'The visit charge covers diagnosis and standard labor. Any replacement materials (wires, switches, MCBs) are quoted from our transparent rate card before installation.'
      }
    ]
  },

  'plumbing': {
    name: 'Plumbing Solutions',
    title: 'Expert Plumbing Solutions',
    subtitle: 'Fast, reliable, and leak-free plumbing repairs, fixture installations, and motor maintenance at transparent prices.',
    icon: 'plumbing.png',
    bookingId: 'plum',
    startingPrice: '₹199',
    rating: '4.8',
    reviewsCount: '15,200+',
    issues: [
      { icon: '💧', title: 'Tap & Faucet Leakage Fix' },
      { icon: '🚽', title: 'Toilet Flush, Jet Spray & Cistern Fix' },
      { icon: '🚰', title: 'Pipe Blockage & Drain Unclogging' },
      { icon: '🔧', title: 'Water Pump & Motor Installation' },
      { icon: '🚿', title: 'Shower Diverter & Mixer Replacement' },
      { icon: '🌊', title: 'Overhead Water Tank Cleaning' },
      { icon: '🪣', title: 'Concealed Pipeline Seepage Detection' },
      { icon: '🧼', title: 'Kitchen Sink & Basin Trap Cleaning' }
    ],
    features: [
      {
        icon: '🏆',
        title: 'Licensed Master Plumbers',
        desc: 'Skilled plumbers with extensive experience in CPVC, UPVC, and concealed plumbing systems.',
        badge: 'Expert Mechanics'
      },
      {
        icon: '💧',
        title: 'Zero Leakage Guarantee',
        desc: 'Pressure-tested repairs with high-grade teflon and brass fittings to prevent recurring leaks.',
        badge: 'Pressure Tested'
      },
      {
        icon: '💰',
        title: 'Transparent Pricing',
        desc: 'Clear rate cards with zero hidden visit charges. Inspect first, quote upfront, work with your approval.',
        badge: 'No Surprises'
      },
      {
        icon: '⚡',
        title: 'Emergency Flood Prevention',
        desc: 'Rapid dispatch for burst pipes, overflowing tanks, and critical drainage blockages.',
        badge: '24/7 Available'
      },
      {
        icon: '🔬',
        title: 'Heavy-Duty Hardware',
        desc: 'Only branded brass fittings, anti-corrosion seals, and ISI-certified pipes installed.',
        badge: 'OEM Spares'
      },
      {
        icon: '🤝',
        title: 'Satisfaction Guaranteed',
        desc: 'Pay only after you test the water pressure and inspect the fittings yourself.',
        badge: 'Post-Service Pay'
      }
    ],
    reviews: [
      {
        name: 'Vikas Sharma',
        location: 'Saket, New Delhi',
        rating: 5,
        text: 'Had a persistent pipe leak inside the bathroom wall that two local plumbers failed to fix. NeonServe pro found the exact joint using acoustic detection and fixed it neatly.'
      },
      {
        name: 'Sneha Patel',
        location: 'Satellite, Ahmedabad',
        rating: 5,
        text: 'Prompt arrival and very clean work. The plumber replaced our kitchen mixer tap and cleaned up every drop of water before leaving.'
      },
      {
        name: 'Rajesh Nair',
        location: 'Kakkanad, Kochi',
        rating: 5,
        text: 'Booked motor pump connection and overhead tank pipe replacement. The estimate was provided beforehand and the bill matched it to the rupee.'
      }
    ],
    faqs: [
      {
        q: 'Can the plumber fix concealed wall leakages without breaking tiles unnecessarily?',
        a: 'Yes. Our plumbers use pressure testing and modern inspection tools to pinpoint the exact leak location, minimizing wall or tile disruption.'
      },
      {
        q: 'Do I need to arrange my own plumbing tools or parts?',
        a: 'No. Our plumbers carry all specialized pipe cutters, threading tools, and common sealants. Standard fittings can be provided at fair retail prices.'
      },
      {
        q: 'How does the warranty work for plumbing repairs?',
        a: 'Every repair is backed by our warranty. If the joint or fixture we repaired leaks again within the warranty window, we will re-fix it without any service fee.'
      }
    ]
  },

  'cleaning': {
    name: 'Deep Cleaning Services',
    title: 'Professional Deep Cleaning',
    subtitle: 'Hospital-grade sanitization, eco-friendly detergents, and single/full home deep cleaning by vetted specialists.',
    icon: 'deep-cleaning.png',
    bookingId: 'clean',
    startingPrice: '₹499',
    rating: '4.9',
    reviewsCount: '22,100+',
    issues: [
      { icon: '🏠', title: 'Complete Full Home Deep Cleaning' },
      { icon: '🍳', title: 'Kitchen Degreasing & Chimney Scrub' },
      { icon: '🚿', title: 'Bathroom Descaling & Hard Water Stain' },
      { icon: '🛋️', title: 'Sofa & Upholstery Shampooing' },
      { icon: '🪟', title: 'Window Track & Balcony Washing' },
      { icon: '🧹', title: 'Floor Buffing & Single Machine Scrub' },
      { icon: '🪞', title: 'Post-Renovation Paint Dust Removal' },
      { icon: '🚪', title: 'Wardrobe & Cabinet Interior Sanitizing' }
    ],
    features: [
      {
        icon: '🏆',
        title: 'Spotless 24h Reclean Guarantee',
        desc: 'If you spot any missed area within 24 hours of service, we will send our team to reclean it completely free.',
        badge: 'Reclean Guarantee'
      },
      {
        icon: '🌿',
        title: 'Safe, Eco-Friendly Chemicals',
        desc: 'Child-safe, pet-safe non-toxic disinfectants from Diversey and Taski. Zero harsh chemical fumes.',
        badge: 'Pet & Kid Safe'
      },
      {
        icon: '👷',
        title: 'Uniformed & Verified Cleaners',
        desc: 'Trained staff with verified identities, industrial single-disc scrubbing machines, and microfiber gear.',
        badge: 'Background Vetted'
      },
      {
        icon: '💰',
        title: 'Fixed All-Inclusive Quotes',
        desc: 'Transparent pricing based on BHK or room count. All cleaning materials and machinery included.',
        badge: 'All-Inclusive'
      },
      {
        icon: '✨',
        title: 'Industrial Heavy Equipment',
        desc: 'High-pressure steam extractors, heavy vacuum scrubbers, and specialized descaling tools.',
        badge: 'Pro Equipment'
      },
      {
        icon: '🤝',
        title: 'Pay Upon Inspection',
        desc: 'Conduct a walk-through inspection with our team lead before releasing payment.',
        badge: 'Post-Service Pay'
      }
    ],
    reviews: [
      {
        name: 'Neha Kapoor',
        location: 'Cyber City, Gurugram',
        rating: 5,
        text: 'Booked full 3BHK deep cleaning before moving in. The team of 4 worked tirelessly for 6 hours. The kitchen tiles and bathroom fittings look brand new!'
      },
      {
        name: 'Karthik Raman',
        location: 'Anna Nagar, Chennai',
        rating: 5,
        text: 'Sofa and mattress shampooing was top tier. Removed tough coffee stains and pet odors completely without soaking the furniture wet.'
      },
      {
        name: 'Simran Ahuja',
        location: 'HSR Layout, Bengaluru',
        rating: 5,
        text: 'The cleaners were polite, wore clean shoe covers, and used safe Diversey products. Worth every single rupee.'
      }
    ],
    faqs: [
      {
        q: 'Do I need to provide buckets, mops, or cleaning detergents?',
        a: 'No. Our team carries all industrial machinery, vacuum cleaners, Diversey chemicals, microfiber cloths, and sponges.'
      },
      {
        q: 'How long does a full home deep cleaning take?',
        a: 'A 2BHK typically takes 4 to 5 hours, while a 3BHK or larger takes 6 to 7 hours with a dedicated crew of 3 to 4 professionals.'
      },
      {
        q: 'Are your cleaning products safe for pets and infants?',
        a: 'Yes, absolutely. We use eco-friendly, biodegradable, low-VOC cleaning agents that leave zero harsh or toxic chemical residues.'
      }
    ]
  },

  'painting': {
    name: 'Painting Services',
    title: 'Premium Painting Services',
    subtitle: 'Flawless interior and exterior finishes, laser measurement, dampness diagnosis, and zero-mess masking.',
    icon: 'painting.png',
    bookingId: 'paint',
    startingPrice: '₹299',
    rating: '4.9',
    reviewsCount: '9,800+',
    issues: [
      { icon: '🖌️', title: 'Touch-up & Patchwork Painting' },
      { icon: '🏠', title: 'Full Interior Home Painting' },
      { icon: '🧱', title: 'Exterior Weatherproof Shield' },
      { icon: '🚪', title: 'Door, Grill & Enamel Painting' },
      { icon: '💧', title: 'Wall Seepage & Dampness Treatment' },
      { icon: '✨', title: 'Designer Texture & Accent Walls' },
      { icon: '🪵', title: 'Wood Polish & Melamine Finishing' },
      { icon: '🏢', title: 'Rental Move-out Fresh Coating' }
    ],
    features: [
      {
        icon: '✨',
        title: 'Zero-Mess Masking Promise',
        desc: 'Floors, furniture, switchboards, and windows are covered with protective sheeting before a single drop of paint touches the brush.',
        badge: '100% Protected'
      },
      {
        icon: '🎨',
        title: '100% Genuine Branded Paints',
        desc: 'Unopened sealed cans from Asian Paints, Berger, or Dulux delivered directly to your doorstep.',
        badge: 'Original Paint'
      },
      {
        icon: '💡',
        title: 'Free Color Consultation',
        desc: 'Expert color visualizers and physical swatch cards to help you choose the ideal shade for your lighting.',
        badge: 'Free Shade Card'
      },
      {
        icon: '👷',
        title: 'Dedicated Site Supervisor',
        desc: 'Every project is managed by an experienced site supervisor who monitors surface preparation and coat thickness.',
        badge: 'Site Supervised'
      },
      {
        icon: '💰',
        title: 'Laser-Accurate Quotations',
        desc: 'Laser-measured square footage guarantees you never pay for an extra inch of wall area.',
        badge: 'Laser Metered'
      },
      {
        icon: '🤝',
        title: 'Milestone Payments',
        desc: 'Pay in stages as work milestones are inspected and approved by you.',
        badge: 'Milestone Based'
      }
    ],
    reviews: [
      {
        name: 'Manoj Pillai',
        location: 'Whitefield, Bengaluru',
        rating: 5,
        text: 'The masking was incredible. They wrapped every piece of furniture and our hardwood floor with plastic sheets. Completed the full 3BHK in 4 days with zero paint splatters!'
      },
      {
        name: 'Divya Sen',
        location: 'Salt Lake, Kolkata',
        rating: 5,
        text: 'Got an accent texture wall created in our living room. The color recommendation and smooth velvet finish exceeded our expectations.'
      }
    ],
    faqs: [
      {
        q: 'Who covers and protects my furniture during painting?',
        a: 'Our painting team takes care of moving and wrapping all furniture, electronics, and floor areas with specialized masking film.'
      },
      {
        q: 'How do you calculate the painting quotation?',
        a: 'We use laser distance meters during our initial visit to measure exact wall areas, subtracting doors and windows for complete transparency.'
      }
    ]
  },

  'carpentry': {
    name: 'Carpentry & Woodwork',
    title: 'Custom Carpentry & Repairs',
    subtitle: 'Precision woodwork, furniture assembly, modular fittings, lock replacements, and general drilling fixes.',
    icon: 'carpentry.png',
    bookingId: 'carp',
    startingPrice: '₹199',
    rating: '4.8',
    reviewsCount: '11,600+',
    issues: [
      { icon: '🚪', title: 'Door Alignment, Lock & Latch Fitting' },
      { icon: '🪑', title: 'Furniture Assembly (IKEA, Urban Ladder)' },
      { icon: '🗄️', title: 'Modular Kitchen Drawer & Channel Fix' },
      { icon: '🛏️', title: 'Bed Hydraulic & Hinge Replacement' },
      { icon: '🖼️', title: 'Wall Drilling, TV Mount & Curtain Rods' },
      { icon: '🛋️', title: 'Sofa Frame, Spring & Cushion Rebuilding' },
      { icon: '🪟', title: 'Wooden Window & Mesh Screen Fix' },
      { icon: '📐', title: 'Custom Cabinet & Shelf Crafting' }
    ],
    features: [
      {
        icon: '📏',
        title: 'Master Craftsmen',
        desc: 'Experienced carpenters adept at handling hardwood, engineered plywood, laminates, and modern modular fittings.',
        badge: 'Vetted Carpenters'
      },
      {
        icon: '🪵',
        title: 'Durable Branded Hardware',
        desc: 'Soft-close hinges, heavy-duty telescopic channels, and Godrej/Yale locks sourced directly.',
        badge: 'Quality Hardware'
      },
      {
        icon: '⚡',
        title: 'Same-Day Urgent Fixes',
        desc: 'Fast resolution for jammed doors, broken locks, and sagging drawer channels.',
        badge: 'Fast Dispatch'
      },
      {
        icon: '✨',
        title: 'Sawdust-Free Cleanups',
        desc: 'Our carpenters vacuum and wipe down the workspace after completing the woodwork.',
        badge: 'Clean Workspace'
      },
      {
        icon: '💰',
        title: 'Standard Rate Cards',
        desc: 'Clear itemized quotes for labor and hardware before any drilling begins.',
        badge: 'Clear Pricing'
      },
      {
        icon: '🤝',
        title: 'Satisfaction Guaranteed',
        desc: 'Inspect door movement, alignment, and stability before paying.',
        badge: 'Post-Service Pay'
      }
    ],
    reviews: [
      {
        name: 'Tarun Joshi',
        location: 'Noida Sector 62',
        rating: 5,
        text: 'Assembled a 4-door wardrobe and king size storage bed in under 3 hours. Perfect alignment and very polite carpenter.'
      },
      {
        name: 'Ananya Roy',
        location: 'Park Street, Kolkata',
        rating: 5,
        text: 'Replaced jammed kitchen drawer sliders with smooth soft-close channels. Works like brand new!'
      }
    ],
    faqs: [
      {
        q: 'Do your carpenters carry drilling machines and heavy tools?',
        a: 'Yes. All our carpenters come equipped with cordless drills, precision saws, levelers, and hardware kits.'
      },
      {
        q: 'Can you assemble flat-pack furniture from IKEA or Pepperfry?',
        a: 'Yes, our team specializes in assembling flat-pack wardrobes, desks, dining sets, and beds following manufacturer schematics.'
      }
    ]
  },

  'ac': {
    name: 'AC Servicing & Repair',
    title: 'AC Servicing & Diagnostics',
    subtitle: 'Jet pump deep cleaning, compressor diagnostics, refrigerant gas refills, and PCB repairs across all AC brands.',
    icon: 'ac-service.png',
    bookingId: 'ac',
    startingPrice: '₹399',
    rating: '4.9',
    reviewsCount: '28,300+',
    issues: [
      { icon: '❄️', title: 'Less or No Cooling Diagnostics' },
      { icon: '🌬️', title: 'Refrigerant Gas Leakage & Refill' },
      { icon: '💦', title: 'Indoor Water Dripping & Drain Fix' },
      { icon: '🔊', title: 'Loud Outdoor Unit Vibration' },
      { icon: '🧼', title: 'High-Pressure Jet Foam Cleaning' },
      { icon: '⚙️', title: 'Inverter PCB & Capacitor Repair' },
      { icon: '🔌', title: 'AC Uninstallation & Relocation Setup' },
      { icon: '🎮', title: 'Remote Sensor & Display Glitch' }
    ],
    features: [
      {
        icon: '🏆',
        title: 'Brand-Certified HVAC Technicians',
        desc: 'Skilled in split and inverter systems from Daikin, Voltas, LG, Mitsubishi, Samsung, and Blue Star.',
        badge: 'All Brands'
      },
      {
        icon: '⚡',
        title: 'High-Pressure Foam Jet Clean',
        desc: 'Deep cleaning with waterproof jacket protection to eliminate 99% of dust, fungi, and coil clogs.',
        badge: 'Jet Cleaning'
      },
      {
        icon: '🔬',
        title: 'Pure Refrigerant Gas',
        desc: 'Only genuine cylinders of R32 and R410A filled with precision pressure testing and digital manifold gauges.',
        badge: 'Pure Gas'
      },
      {
        icon: '💰',
        title: 'Transparent Pricing',
        desc: 'Complete rate card approved before any gas charging or PCB replacement commences.',
        badge: 'Fixed Rates'
      },
      {
        icon: '📱',
        title: 'Pre & Post Temperature Test',
        desc: 'Technician measures and shows you the before and after grill temperature with a laser thermometer.',
        badge: 'Temp Proof'
      },
      {
        icon: '🤝',
        title: 'Zero Upfront Payment',
        desc: 'Feel the chilling air first, check the drain flow, and pay only when satisfied.',
        badge: 'Post-Service Pay'
      }
    ],
    reviews: [
      {
        name: 'Sameer Sheikh',
        location: 'Andheri West, Mumbai',
        rating: 5,
        text: 'The foam jet wash made a huge difference. Grill temperature dropped from 24°C to 16°C in 10 minutes. Clean and professional technician.'
      },
      {
        name: 'Harish Babu',
        location: 'Madhapur, Hyderabad',
        rating: 5,
        text: 'Detected a minute copper pipe pinhole leak that other technicians missed. Welded it, filled R32 gas, and provided a warranty.'
      }
    ],
    faqs: [
      {
        q: 'How does foam jet cleaning differ from regular filter wash?',
        a: 'Regular cleaning only rinses the plastic mesh. Our foam jet cleaning deep-cleans the cooling coil, blower wheel, and outdoor condenser fins using high-pressure water.'
      },
      {
        q: 'Is gas refill backed by warranty?',
        a: 'Yes. Every gas charging includes nitrogen leak testing and comes with our warranty against recurring pressure drops.'
      }
    ]
  },

  'geyser': {
    name: 'Geyser Repair',
    title: 'Certified Geyser Repair',
    subtitle: 'Heating element replacements, thermostat calibrations, tank leakage repairs, and installation for all brands.',
    icon: 'geyser.png',
    bookingId: 'gey',
    startingPrice: '₹249',
    rating: '4.8',
    reviewsCount: '14,100+',
    issues: [
      { icon: '🔥', title: 'Water Not Heating / Slow Heating' },
      { icon: '💧', title: 'Water Dripping & Body Leakage' },
      { icon: '⚡', title: 'MCB / Circuit Tripping Upon Turning On' },
      { icon: '🔊', title: 'Loud Hissing & Vibration Noise' },
      { icon: '🚿', title: 'Low Hot Water Flow / Rust' },
      { icon: '🛠️', title: 'New Geyser Wall Mount & Plumbing Setup' },
      { icon: '🔌', title: 'Heating Element Replacement' },
      { icon: '🔧', title: 'Thermostat Calibration & Safety Valve Fix' }
    ],
    features: [
      {
        icon: '🏆',
        title: 'High-Voltage Safety Certified',
        desc: 'Trained to safely service high-voltage heating coils and high-pressure plumbing valves.',
        badge: 'Safety Certified'
      },
      {
        icon: '⚡',
        title: 'Same-Day Cold Shower Rescue',
        desc: 'Cold showers cannot wait. Fast same-day diagnostic visits across all pin codes.',
        badge: 'Fast Dispatch'
      },
      {
        icon: '🔬',
        title: 'Original OEM Elements',
        desc: 'Copper and glass-lined heating elements, thermostats, and magnesium anodes sourced from verified vendors.',
        badge: 'Original Spares'
      },
      {
        icon: '💰',
        title: 'Upfront Transparent Rates',
        desc: 'No hidden charges. Clear diagnostics and quotes before any part is replaced.',
        badge: 'Transparent Rates'
      },
      {
        icon: '📱',
        title: 'Pressure & Thermostat Testing',
        desc: 'Complete auto-cutoff test performed in front of you before concluding the service.',
        badge: 'Cutoff Tested'
      },
      {
        icon: '🤝',
        title: 'Pay After Testing',
        desc: 'Test hot water flow and auto-cutoff switch before completing your payment.',
        badge: 'Post-Service Pay'
      }
    ],
    reviews: [
      {
        name: 'Rohan Deshmukh',
        location: 'Viman Nagar, Pune',
        rating: 5,
        text: 'Geyser was tripping our house MCB instantly. The technician arrived with the right heating element, replaced it in 30 minutes, and checked the grounding.'
      },
      {
        name: 'Bhavna Chawla',
        location: 'Chandigarh Sector 35',
        rating: 5,
        text: 'Installed a new instant 15L geyser cleanly. Connected all inlet/outlet pipes with zero leakage.'
      }
    ],
    faqs: [
      {
        q: 'Why is my geyser tripping the MCB when switched on?',
        a: 'This usually occurs when the heating element coil develops a microscopic fracture and water comes into direct contact with the electric supply. It requires an immediate element replacement.'
      },
      {
        q: 'Do you service instant water heaters and storage geysers?',
        a: 'Yes, we service both instant (3L–5L) and storage geysers (10L–50L) from Havells, Bajaj, AO Smith, Racold, Venus, and Crompton.'
      }
    ]
  },

  'refrigerator': {
    name: 'Refrigerator Repair',
    title: 'Expert Refrigerator Repair',
    subtitle: 'Comprehensive diagnostics, compressor repair, R600a gas refilling, and thermostat replacement for all brands.',
    icon: 'refrigerator.png',
    bookingId: 'ref',
    startingPrice: '₹249',
    rating: '4.9',
    reviewsCount: '19,700+',
    issues: [
      { icon: '🌡️', title: 'Fridge Not Cooling / Defrost Failure' },
      { icon: '💨', title: 'Compressor Starting / Tripping Issue' },
      { icon: '🧊', title: 'Freezer Ice Jam & Excess Frosting' },
      { icon: '💦', title: 'Water Leaking on Floor / Tray Overflow' },
      { icon: '🔊', title: 'High Compressor Humming & Vibration' },
      { icon: '⚡', title: 'No Power / Digital Display Blinking' },
      { icon: '🌬️', title: 'R600a / R134a Gas Charging & Leak Weld' },
      { icon: '🚪', title: 'Magnetic Door Gasket & Seal Gap Fix' }
    ],
    features: [
      {
        icon: '🏆',
        title: 'Brand-Certified Specialists',
        desc: 'Extensive hands-on experience in single door, double door, and inverter side-by-side models.',
        badge: 'All Brands'
      },
      {
        icon: '⚡',
        title: 'Food Spoilage Emergency ETA',
        desc: 'Refrigerators preserve perishable groceries. We prioritize fridge cooling breakdowns with rapid dispatch.',
        badge: 'Priority ETA'
      },
      {
        icon: '🔬',
        title: 'OEM Relays & Compressors',
        desc: 'Only genuine PTC relays, capacitors, sensors, and original manufacturer spare parts used.',
        badge: 'OEM Spares'
      },
      {
        icon: '💰',
        title: 'Itemized Honest Pricing',
        desc: 'Technician explains the root fault and gives an itemized quotation before beginning repair.',
        badge: 'Itemized Bill'
      },
      {
        icon: '📱',
        title: 'Digital Invoicing & Warranty',
        desc: 'Receive digital invoice with linked warranty card directly on your phone.',
        badge: 'Digital Warranty'
      },
      {
        icon: '🤝',
        title: 'Pay Only After Cooling Confirmed',
        desc: 'Confirm cooling in the freezer and fresh food compartment before paying.',
        badge: 'Post-Service Pay'
      }
    ],
    reviews: [
      {
        name: 'Sunil Grover',
        location: 'Lajpat Nagar, New Delhi',
        rating: 5,
        text: 'Samsung double door fridge stopped cooling on a holiday. NeonServe technician diagnosed a faulty defrost sensor and fixed it on the spot.'
      },
      {
        name: 'Meera Nambiar',
        location: 'Indiranagar, Bengaluru',
        rating: 5,
        text: 'Gas refilled and filter drier replaced cleanly. The cooling is back to brand new level.'
      }
    ],
    faqs: [
      {
        q: 'How do I know if my refrigerator needs gas charging or compressor repair?',
        a: 'If the fan runs but the fridge stays warm and the compressor clicks repeatedly without humming continuously, our technician will test the line pressure and relay resistance.'
      },
      {
        q: 'Do you carry spare parts for inverter refrigerators?',
        a: 'Yes, our technicians carry inverter control boards, sensors, and compatible fan motors for Samsung, LG, Whirlpool, and Godrej.'
      }
    ]
  },

  'washing-machine': {
    name: 'Washing Machine Repair',
    title: 'Washing Machine Repair',
    subtitle: 'Front load, top load, and semi-automatic repairs with genuine OEM motors, drain pumps, and PCB components.',
    icon: 'washing-machine.png',
    bookingId: 'wash',
    startingPrice: '₹249',
    rating: '4.8',
    reviewsCount: '16,900+',
    issues: [
      { icon: '🌀', title: 'Drum Not Spinning / Belt Broken' },
      { icon: '🌊', title: 'Water Not Draining / Drain Pump Choked' },
      { icon: '🔊', title: 'Heavy Shaking & Banging During Spin' },
      { icon: '⚡', title: 'Power Dead / Error Code On Screen' },
      { icon: '👕', title: 'Clothes Coming Out Stained / Odor' },
      { icon: '🚿', title: 'Continuous Water Inflow / Inlet Valve' },
      { icon: '🚪', title: 'Door Lock Jam / Child Lock Glitch' },
      { icon: '⚙️', title: 'Motherboard PCB Micro-Soldering' }
    ],
    features: [
      {
        icon: '🏆',
        title: 'Brand Diagnostic Experts',
        desc: 'Certified repair specialists for Bosch, IFB, LG, Samsung, and Whirlpool machines.',
        badge: 'Top Brands'
      },
      {
        icon: '⚡',
        title: 'On-Spot Component Replacement',
        desc: 'Technicians carry genuine drain pumps, inlet valves, belts, and shock absorbers in their kit.',
        badge: 'Same-Day Fix'
      },
      {
        icon: '🔬',
        title: 'Original OEM Hardware',
        desc: 'Zero duplicate parts. Genuine drum spider brackets, carbon brushes, and PCB boards.',
        badge: '100% Genuine'
      },
      {
        icon: '💰',
        title: 'Transparent Pricing',
        desc: 'Diagnostic fee clearly stated, with itemized pricing on parts before any repair starts.',
        badge: 'Clear Pricing'
      },
      {
        icon: '📱',
        title: 'Full Spin & Drain Cycle Test',
        desc: 'We run a complete rinse and 1000+ RPM spin test with you before packing up.',
        badge: 'Full Cycle Test'
      },
      {
        icon: '🤝',
        title: 'Pay Upon Flawless Test',
        desc: 'Pay only after your machine completes a dry test run with zero vibrations or leaks.',
        badge: 'Post-Service Pay'
      }
    ],
    reviews: [
      {
        name: 'Gaurav Aggarwal',
        location: 'Gurugram Sector 48',
        rating: 5,
        text: 'Bosch front load machine was making violent banging sounds during spin. The technician replaced the worn out shock absorbers in 45 mins. Silent operation restored!'
      },
      {
        name: 'Kavita Menon',
        location: 'Panampilly Nagar, Kochi',
        rating: 5,
        text: 'IFB machine door lock was stuck with laundry inside. The technician reached within 30 minutes, unlocked it safely, and replaced the door latch switch.'
      }
    ],
    faqs: [
      {
        q: 'Can you fix error codes displayed on digital washing machines?',
        a: 'Yes, our technicians carry diagnostic charts and sensors for all error codes (e.g., dE, OE, IE, E18, E23) across Bosch, LG, IFB, and Samsung.'
      },
      {
        q: 'Do you carry replacement drain pumps and belts on the first visit?',
        a: 'Yes, technicians stock standard drain pumps, water inlet solenoids, and universal drive belts in their service bags.'
      }
    ]
  },

  'water-purifier': {
    name: 'Water Purifier Service',
    title: 'Certified RO Purifier Service',
    subtitle: 'Comprehensive TDS testing, genuine RO membrane replacement, 6-stage filter changes, and descaling.',
    icon: 'water-purifier.png',
    bookingId: 'ro',
    startingPrice: '₹199',
    rating: '4.9',
    reviewsCount: '17,800+',
    issues: [
      { icon: '💧', title: 'Filter Choked / Low Water Output' },
      { icon: '🚰', title: 'Water Leakage from Body / Connectors' },
      { icon: '🔄', title: 'Complete 6-Stage Filter & Carbon Change' },
      { icon: '🔊', title: 'RO Booster Pump Noise & Vibration' },
      { icon: '⚡', title: 'SMPS Adapter Failure / Dead Unit' },
      { icon: '🛠️', title: 'New RO Installation & Uninstallation' },
      { icon: '🧼', title: 'Bad Taste / Foul Odor / High TDS' },
      { icon: '🔋', title: 'UV Lamp & UF Membrane Replacement' }
    ],
    features: [
      {
        icon: '🏆',
        title: 'Digital TDS Level Testing',
        desc: 'We measure input water TDS and output pure water TDS in front of you with calibrated digital meters.',
        badge: 'TDS Verified'
      },
      {
        icon: '💧',
        title: '100% Genuine Filmtec / DOW Membranes',
        desc: 'Certified high-rejection RO membranes that eliminate heavy metals, lead, and dissolved impurities.',
        badge: 'Pure Membrane'
      },
      {
        icon: '🔬',
        title: 'Food-Grade Antibacterial Filters',
        desc: 'NSF-certified sediment and activated carbon filters that restore natural taste and mineral balance.',
        badge: 'Food-Grade'
      },
      {
        icon: '💰',
        title: 'Transparent Filter Pricing',
        desc: 'No overcharging on consumables. Transparent standard prices for every individual filter cartridge.',
        badge: 'Standard Spares'
      },
      {
        icon: '📱',
        title: 'Maintenance Log Tracking',
        desc: 'Receive digital service records with automated reminders for your next scheduled filter change.',
        badge: 'Digital Tracker'
      },
      {
        icon: '🤝',
        title: 'Pay After Taste & Purity Approval',
        desc: 'Taste the purified water and verify TDS levels personally before paying.',
        badge: 'Post-Service Pay'
      }
    ],
    reviews: [
      {
        name: 'Aakash Trivedi',
        location: 'Vastrapur, Ahmedabad',
        rating: 5,
        text: 'Input TDS was 950 and output came down to 85 after the membrane and carbon filter change. The technician showed the live readings on his meter.'
      },
      {
        name: 'Preeti Deshpande',
        location: 'Shivaji Nagar, Pune',
        rating: 5,
        text: 'Kent RO had a persistent bottom leak. Replaced cracked connector elbows in 15 minutes. Very polite pro.'
      }
    ],
    faqs: [
      {
        q: 'How frequently should RO water purifier filters be changed?',
        a: 'Pre-sediment filters should be changed every 3 to 6 months. Carbon and sediment filters should be replaced every 12 months, and RO membranes every 2 to 3 years depending on input TDS.'
      },
      {
        q: 'Do you service multi-brand purifiers like Kent, Aquaguard, Pureit, and Livpure?',
        a: 'Yes, we service all gravity, UV, UF, and multi-stage alkaline RO purifiers with brand-compatible genuine filters.'
      }
    ]
  },

  'water-pump': {
    name: 'Water Pump Repair',
    title: 'Water Pump & Motor Repair',
    subtitle: 'Diagnostic and repair services for monoblock, jet, and borewell submersible pumps with swift turnaround.',
    icon: 'pump.png',
    bookingId: 'pump',
    startingPrice: '₹249',
    rating: '4.8',
    reviewsCount: '8,900+',
    issues: [
      { icon: '📉', title: 'Low Water Lift / Weak Pressure' },
      { icon: '🔊', title: 'Bearing Screech & Motor Jam' },
      { icon: '🔄', title: 'Copper Winding Burnout & Rewinding' },
      { icon: '⚡', title: 'Starter Relay / Capacitor Panel Defect' },
      { icon: '🏠', title: 'Borewell Submersible Setup & Install' },
      { icon: '💧', title: 'Mechanical Seal Water Leakage' },
      { icon: '🔌', title: 'Switchboard Tripping When Pump Starts' },
      { icon: '🔧', title: 'Impeller Replacement & Shaft Alignment' }
    ],
    features: [
      {
        icon: '🏆',
        title: 'Heavy-Duty Motor Specialists',
        desc: 'Skilled technicians specialized in Kirloskar, Crompton, Texmo, and Havells pump systems.',
        badge: 'Motor Pros'
      },
      {
        icon: '⚡',
        title: 'Fast Water Supply Restoration',
        desc: 'Water is essential for any household. We prioritize dry tank emergency pump breakdowns.',
        badge: 'Urgent Dispatch'
      },
      {
        icon: '🔬',
        title: '100% Pure Copper Winding Wire',
        desc: 'Rewinding done with dual-coat electrolytic copper and vacuum varnish baking for maximum lifespan.',
        badge: 'Copper Wound'
      },
      {
        icon: '💰',
        title: 'Clear Estimates',
        desc: 'Diagnostic breakdown and estimate given before removing the pump or replacing capacitors.',
        badge: 'Transparent Cost'
      },
      {
        icon: '📱',
        title: 'Flow & Pressure Testing',
        desc: 'We verify head pressure and overhead tank filling flow before service wrap-up.',
        badge: 'Pressure Tested'
      },
      {
        icon: '🤝',
        title: 'Pay After Tank Fills',
        desc: 'Test your motor, ensure zero water leakage, and pay only after satisfaction.',
        badge: 'Post-Service Pay'
      }
    ],
    reviews: [
      {
        name: 'Muralidhar Rao',
        location: 'Jayanagar, Bengaluru',
        rating: 5,
        text: 'Borewell pump stopped lifting water. The technician checked the control panel, replaced a burnt run capacitor, and water was pumping within 40 minutes.'
      }
    ],
    faqs: [
      {
        q: 'Can you repair the pump on site, or does it have to be taken to a workshop?',
        a: 'Capacitors, starters, mechanical seals, and plumbing connections are fixed on site. For complete motor rewinding, we provide safe pick-up, bench testing, and reinstallation.'
      }
    ]
  },

  'solar': {
    name: 'Solar Panel Services',
    title: 'Certified Rooftop Solar Services',
    subtitle: 'MNRE-certified solar engineers for installation, inverter diagnostics, panel cleaning, and efficiency audits.',
    icon: 'solar.png',
    bookingId: 'solar',
    startingPrice: '₹499',
    rating: '4.9',
    reviewsCount: '6,400+',
    issues: [
      { icon: '🧼', title: 'Specialized De-ionized Panel Cleaning' },
      { icon: '🔋', title: 'Solar Tubular Battery Maintenance' },
      { icon: '🔄', title: 'Grid-Tie & Hybrid Inverter Repair' },
      { icon: '🔌', title: 'MC4 Connector & Cable Fault Tracing' },
      { icon: '🏠', title: 'Complete Rooftop Solar System Setup' },
      { icon: '📉', title: 'Drop in Daily Units Generated (Low Output)' },
      { icon: '⚡', title: 'Net Metering & Grid Synchronization' },
      { icon: '🔧', title: 'Heavy GI Structure Mounting & Rustproofing' }
    ],
    features: [
      {
        icon: '🏆',
        title: 'MNRE-Certified Solar Engineers',
        desc: 'Engineers certified under Ministry of New and Renewable Energy safety and grid protocols.',
        badge: 'MNRE Certified'
      },
      {
        icon: '⚡',
        title: '30% Efficiency Boost Cleaning',
        desc: 'Specialized soft-bristle rotary brushes and pure demineralized water to remove baked-on dust.',
        badge: 'Efficiency Boost'
      },
      {
        icon: '🔬',
        title: 'Thermal Drone & Infrared Audits',
        desc: 'Spot micro-cracks and hot spots in photovoltaic cells before they degrade your system.',
        badge: 'Thermal Audit'
      },
      {
        icon: '💰',
        title: 'Subsidy & ROI Guidance',
        desc: 'Full assistance with state discom net-metering approvals and central PM Surya Ghar subsidies.',
        badge: 'Subsidy Support'
      },
      {
        icon: '📱',
        title: 'Generation Yield Monitoring',
        desc: 'We configure and calibrate Wi-Fi dongles and cloud mobile monitoring apps for live generation stats.',
        badge: 'Live App Tracking'
      },
      {
        icon: '🤝',
        title: 'Warranty-Backed Service',
        desc: 'All installations and maintenance covered by official NeonServe service warranties.',
        badge: 'Service Warranty'
      }
    ],
    reviews: [
      {
        name: 'Dr. Sanjay Gupta',
        location: 'Jaipur, Rajasthan',
        rating: 5,
        text: 'Our 5kW rooftop solar generation dropped from 22 units to 14 units daily due to dust buildup. NeonServe cleaning brought it straight back to 23 units. Superb job.'
      }
    ],
    faqs: [
      {
        q: 'Why should I avoid using tap water to clean my solar panels?',
        a: 'Tap water contains hard mineral salts that dry into permanent white scaling on the glass surface, reducing generation by up to 20%. We use purified de-ionized water.'
      }
    ]
  },

  'relocation': {
    name: 'Relocation Services',
    title: 'Hassle-Free Relocation Services',
    subtitle: 'Multi-layer packaging, verified shifting crews, dedicated mini-trucks, and transit insurance protection.',
    icon: 'relocation.png',
    bookingId: 'move',
    startingPrice: '₹999',
    rating: '4.9',
    reviewsCount: '13,700+',
    issues: [
      { icon: '📦', title: '3-Layer Bubble & Corrugated Box Packing' },
      { icon: '🚚', title: 'Dedicated Mini Trucks (Tata Ace, Bolero)' },
      { icon: '🛋️', title: 'Furniture Dismantling & Reassembly' },
      { icon: '🏠', title: 'Complete Local Home Shifting (1/2/3 BHK)' },
      { icon: '🛣️', title: 'Intercity Shifting & Live GPS Tracking' },
      { icon: '🏢', title: 'Commercial Office & IT Equipment Shifting' },
      { icon: '🛡️', title: '100% Transit Goods Damage Insurance' },
      { icon: '🏍️', title: 'Two-Wheeler Door-to-Door Transport' }
    ],
    features: [
      {
        icon: '🏆',
        title: 'Zero-Damage Moving Guarantee',
        desc: 'Fragile glassware, crockery, and 65-inch LED TVs packed with reinforced foam, corner guards, and crates.',
        badge: 'Zero-Damage'
      },
      {
        icon: '👷',
        title: 'Police-Verified Shifting Crews',
        desc: 'Polite, experienced movers who take extreme care navigating narrow stairways and elevators.',
        badge: 'Verified Movers'
      },
      {
        icon: '💰',
        title: 'Fixed All-Inclusive Quotations',
        desc: 'What you see is what you pay. Zero extortionate demands for extra labor tips or fuel surcharges.',
        badge: 'Guaranteed Price'
      },
      {
        icon: '🛋️',
        title: 'Unpacking & Furniture Setup',
        desc: 'We don’t just drop boxes at your door. We place furniture and reassemble beds and tables.',
        badge: 'Complete Setup'
      },
      {
        icon: '📱',
        title: 'Live Truck GPS Tracking',
        desc: 'Track the exact location of your household belongings in real-time from your phone.',
        badge: 'GPS Tracking'
      },
      {
        icon: '🤝',
        title: 'Dedicated Move Coordinator',
        desc: 'A single point of contact oversees your entire shift from start to handover.',
        badge: 'Move Coordinator'
      }
    ],
    reviews: [
      {
        name: 'Amitabh Sengupta',
        location: 'Kolkata to Bengaluru',
        rating: 5,
        text: 'Shifted my 2BHK across cities. Not a single scratch on our dining glass or crockery. The move manager sent photo updates at every checkpoint.'
      }
    ],
    faqs: [
      {
        q: 'Do you provide the packing boxes and bubble wrap materials?',
        a: 'Yes, our team brings multi-ply corrugated cartons, bubble wraps, edge protectors, stretch film, and heavy-duty tape.'
      },
      {
        q: 'Can you shift large heavy items like double door refrigerators and king size beds?',
        a: 'Yes, our movers carry specialized lifting straps and tools to dismantle and safely pack large furniture and appliances.'
      }
    ]
  }
};

// Aliases for convenience
serviceData['clean'] = serviceData['cleaning'];
serviceData['plum'] = serviceData['plumbing'];
serviceData['elec'] = serviceData['electrical'];
serviceData['paint'] = serviceData['painting'];
serviceData['carp'] = serviceData['carpentry'];
serviceData['gey'] = serviceData['geyser'];
serviceData['ref'] = serviceData['refrigerator'];
serviceData['fridge'] = serviceData['refrigerator'];
serviceData['wash'] = serviceData['washing-machine'];
serviceData['washing'] = serviceData['washing-machine'];
serviceData['ro'] = serviceData['water-purifier'];
serviceData['purifier'] = serviceData['water-purifier'];
serviceData['pump'] = serviceData['water-pump'];
serviceData['move'] = serviceData['relocation'];

window.serviceData = serviceData;

// Main rendering engine
document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const path = window.location.pathname.toLowerCase();

  let defaultTypeFromPath = null;
  if (path.includes('geyser')) defaultTypeFromPath = 'geyser';
  else if (path.includes('refrigerator')) defaultTypeFromPath = 'refrigerator';
  else if (path.includes('washing-machine')) defaultTypeFromPath = 'washing-machine';
  else if (path.includes('water-purifier')) defaultTypeFromPath = 'water-purifier';
  else if (path.includes('water-pump')) defaultTypeFromPath = 'water-pump';
  else if (path.includes('solar')) defaultTypeFromPath = 'solar';
  else if (path.includes('relocation')) defaultTypeFromPath = 'relocation';

  const rawType = (
    window.PAGE_SERVICE_TYPE ||
    params.get('type') ||
    params.get('service') ||
    defaultTypeFromPath ||
    'electrical'
  ).toLowerCase().trim();
  
  const data = serviceData[rawType] || serviceData['electrical'];

  // Fetch dynamic warranty days from NSStore
  let warrantyDays = 90;
  try {
    if (typeof NSStore !== 'undefined' && NSStore.getWarrantyDays) {
      warrantyDays = await NSStore.getWarrantyDays();
    }
  } catch (err) {
    console.warn('Failed to load warranty days, using default', err);
  }

  // Update Page Title
  document.title = `${data.title} — NeonServe Verified`;

  const container = document.getElementById('dynamic-content');
  if (!container) return;

  const html = `
    <!-- Top Hero Section -->
    <section class="sp-hero">
      <div class="sp-hero-container">
        <!-- Breadcrumbs -->
        <nav class="sp-breadcrumbs" aria-label="Breadcrumb">
          <a href="index.html">Home</a>
          <span>›</span>
          <a href="index.html#services">Services</a>
          <span>›</span>
          <span class="active">${data.name}</span>
        </nav>

        <!-- Service Icon in Sleek Box -->
        <div class="sp-icon-box">
          <img src="assets/icons/${data.icon}" alt="${data.name}" loading="eager" />
        </div>

        <div class="sp-hero-tag">
          <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z" clip-rule="evenodd"/></svg>
          NeonServe Certified & Insured
        </div>

        <h1 class="sp-hero-title">
          <span class="gradient-text">${data.title}</span>
        </h1>

        <p class="sp-hero-subtitle">
          ${data.subtitle}
        </p>

        <!-- High-Impact Trust Pills -->
        <div class="sp-trust-pills">
          <div class="sp-trust-pill">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
            <span>Verified Technicians</span>
          </div>

          <div class="sp-trust-pill">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
            <span><strong>${warrantyDays}-Day</strong> Free Rework Warranty</span>
          </div>

          <div class="sp-trust-pill">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
            <span>Upfront Fixed Pricing</span>
          </div>

          <div class="sp-trust-pill">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
            <span>⭐ ${data.rating} / 5 (${data.reviewsCount} reviews)</span>
          </div>
        </div>

        <!-- Action CTAs -->
        <div class="sp-hero-cta-group">
          <a href="booking.html?service=${data.bookingId}" class="sp-btn-primary">
            Book Service Now
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
          </a>

          <a href="tel:+916356352818" class="sp-btn-outline">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Call Helpline: 6356352818
          </a>
        </div>
      </div>
    </section>

    <!-- 4 Core Guarantees Strip -->
    <div class="sp-guarantees-strip">
      <div class="sp-guarantees-grid">
        <div class="sp-guarantee-col">
          <div class="sp-guarantee-icon">🛡️</div>
          <div class="sp-guarantee-info">
            <h4>Police & KYC Verified</h4>
            <p>Every technician undergoes government ID & criminal background verification.</p>
          </div>
        </div>

        <div class="sp-guarantee-col">
          <div class="sp-guarantee-icon">💰</div>
          <div class="sp-guarantee-info">
            <h4>Upfront Rate Card</h4>
            <p>Standard transparent quotes. No surprise visit fees or arbitrary charges.</p>
          </div>
        </div>

        <div class="sp-guarantee-col">
          <div class="sp-guarantee-icon">✨</div>
          <div class="sp-guarantee-info">
            <h4>${warrantyDays}-Day Warranty</h4>
            <p>If the same problem repeats within ${warrantyDays} days, we fix it 100% free.</p>
          </div>
        </div>

        <div class="sp-guarantee-col">
          <div class="sp-guarantee-icon">🤝</div>
          <div class="sp-guarantee-info">
            <h4>Pay Post Service</h4>
            <p>Zero advance payment. Inspect and approve the repair before paying.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Common Issues We Fix Section -->
    <section class="sp-section" id="issues">
      <div class="sp-section-header">
        <span class="sp-section-badge">Fast Diagnostics</span>
        <h2 class="sp-section-title">Common Issues We Fix</h2>
        <p class="sp-section-desc">Select your issue for instant technician dispatch and transparent rate estimates.</p>
      </div>

      <div class="sp-issues-grid">
        ${data.issues.map(i => `
          <a href="booking.html?service=${data.bookingId}" class="sp-issue-card" title="Book ${i.title}">
            <div class="sp-issue-left">
              <div class="sp-issue-icon">${i.icon}</div>
              <p class="sp-issue-name">${i.title}</p>
            </div>
            <div class="sp-issue-arrow">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/></svg>
            </div>
          </a>
        `).join('')}
      </div>
    </section>

    <!-- Why Trust NeonServe Section -->
    <section class="sp-trust-section" id="trust">
      <div class="sp-section-header">
        <span class="sp-section-badge">The NeonServe Standard</span>
        <h2 class="sp-section-title">Why Trust NeonServe for ${data.name}?</h2>
        <p class="sp-section-desc">Over 50,000 households rely on NeonServe for certified skills, prompt turnaround, and complete peace of mind.</p>
      </div>

      <div class="sp-trust-grid">
        ${data.features.map(f => `
          <div class="sp-trust-card">
            <div class="sp-trust-icon-wrap">${f.icon}</div>
            <h3>${f.title}</h3>
            <p>${f.desc}</p>
            <div class="sp-trust-badge">
              <svg width="12" height="12" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
              ${f.badge}
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- 4-Step Process Section -->
    <section class="sp-section" id="how-it-works">
      <div class="sp-section-header">
        <span class="sp-section-badge">Simple & Seamless</span>
        <h2 class="sp-section-title">How It Works in 4 Steps</h2>
        <p class="sp-section-desc">From booking to completion in under an hour.</p>
      </div>

      <div class="sp-steps-grid">
        <div class="sp-step-card">
          <span class="sp-step-num">01</span>
          <div class="sp-step-icon">📱</div>
          <h3>Book Online</h3>
          <p>Choose your service, describe your issue, and pick an immediate or preferred time slot.</p>
        </div>

        <div class="sp-step-card">
          <span class="sp-step-num">02</span>
          <div class="sp-step-icon">👷</div>
          <h3>Expert Assigned</h3>
          <p>A background-verified professional is dispatched with live GPS tracking directly to your doorstep.</p>
        </div>

        <div class="sp-step-card">
          <span class="sp-step-num">03</span>
          <div class="sp-step-icon">🔍</div>
          <h3>Upfront Quote</h3>
          <p>Technician inspects the fault, explains the exact fix, and shares the standard rate for your approval.</p>
        </div>

        <div class="sp-step-card">
          <span class="sp-step-num">04</span>
          <div class="sp-step-icon">✅</div>
          <h3>Pay Post-Service</h3>
          <p>Inspect the completed work, receive your ${warrantyDays}-day digital warranty, and pay safely.</p>
        </div>
      </div>
    </section>

    <!-- Verified Customer Reviews Section -->
    ${data.reviews && data.reviews.length ? `
    <section class="sp-section" style="background: var(--sp-surface); border-top: 1px solid var(--sp-card-border); max-width: 100%; padding: 72px 24px;">
      <div style="max-width: 1140px; margin: 0 auto;">
        <div class="sp-section-header">
          <span class="sp-section-badge">Verified Customer Feedback</span>
          <h2 class="sp-section-title">Trusted by Thousands Across India</h2>
          <p class="sp-section-desc">See what homeowners say about our ${data.name.toLowerCase()} service.</p>
        </div>

        <div class="sp-reviews-grid">
          ${data.reviews.map(r => `
            <div class="sp-review-card">
              <div class="sp-review-stars">★★★★★</div>
              <p class="sp-review-text">"${r.text}"</p>
              <div class="sp-review-author">
                <div class="sp-author-info">
                  <h4>${r.name}</h4>
                  <span>${r.location}</span>
                </div>
                <div class="sp-verified-badge">
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
                  Verified User
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- FAQ Accordion Section -->
    ${data.faqs && data.faqs.length ? `
    <section class="sp-section" id="faqs">
      <div class="sp-section-header">
        <span class="sp-section-badge">Got Questions?</span>
        <h2 class="sp-section-title">Frequently Asked Questions</h2>
        <p class="sp-section-desc">Everything you need to know about booking, guarantees, and pricing.</p>
      </div>

      <div class="sp-faq-container">
        ${data.faqs.map((f, idx) => `
          <div class="sp-faq-item ${idx === 0 ? 'active' : ''}">
            <button class="sp-faq-question" type="button" aria-expanded="${idx === 0}">
              <span>${f.q}</span>
              <svg class="sp-faq-chevron" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
            </button>
            <div class="sp-faq-answer">
              <p>${f.a}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
    ` : ''}

    <!-- Bottom High-Converting CTA Box -->
    <section class="sp-bottom-cta">
      <div class="sp-bottom-cta-box">
        <h2>Ready for Professional ${data.name}?</h2>
        <p>Get a vetted, background-verified technician at your doorstep with transparent pricing and a ${warrantyDays}-day warranty guarantee.</p>

        <div style="display: flex; justify-content: center; gap: 16px; flex-wrap: wrap;">
          <a href="booking.html?service=${data.bookingId}" class="sp-btn-primary" style="padding: 16px 40px; font-size: 1.15rem;">
            Book Service Now
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
          </a>

          <a href="tel:+916356352818" class="sp-btn-outline" style="padding: 15px 32px;">
            📞 Call Support: 6356352818
          </a>
        </div>
      </div>
    </section>

    <!-- Mobile Sticky Quick Action Bar -->
    <div class="sp-sticky-bar" aria-label="Quick Booking Bar">
      <div class="sp-sticky-inner">
        <div class="sp-sticky-left">
          <p class="sp-sticky-title">${data.name}</p>
          <span class="sp-sticky-warranty">🛡️ ${warrantyDays}-Day Warranty</span>
        </div>
        <a href="booking.html?service=${data.bookingId}" class="sp-sticky-btn">Book Now →</a>
      </div>
    </div>
  `;

  container.innerHTML = html;

  // Render cross-platform identical emojis using Twemoji
  const renderIdenticalEmojis = () => {
    if (window.twemoji) {
      try {
        window.twemoji.parse(container, {
          folder: 'svg',
          ext: '.svg'
        });
      } catch (e) {
        console.warn('Twemoji parse notice:', e);
      }
    }
  };

  if (!window.twemoji) {
    const twScript = document.createElement('script');
    twScript.src = 'https://cdn.jsdelivr.net/npm/@twemoji/api@latest/dist/twemoji.min.js';
    twScript.crossOrigin = 'anonymous';
    twScript.onload = renderIdenticalEmojis;
    document.head.appendChild(twScript);
  } else {
    renderIdenticalEmojis();
  }

  // Initialize FAQ Accordion listeners
  document.querySelectorAll('.sp-faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.sp-faq-item');
      const isActive = item.classList.contains('active');
      
      // Close all other FAQ items for clean accordion behavior
      document.querySelectorAll('.sp-faq-item').forEach(i => {
        i.classList.remove('active');
        i.querySelector('.sp-faq-question')?.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
});

