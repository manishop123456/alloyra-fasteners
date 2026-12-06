/* Alloyra Fasteners — catalogue data.
   Product families, types, materials, finishes, threads and grades come from the company profile.
   SIZE RANGES are standard industry ranges added for the website — confirm with the client before launch. */
window.ALY = {
  contact: {
    email: 'alloyrafasteners@gmail.com',
    phone: '+91 88509 08154',
    phoneRaw: '918850908154',
    address: ['Gala No. 7, Sector 1, Gorai Pada', 'Vasai Taluka Industrial Estate', 'Vasai East, Thane, Maharashtra'],
    gst: '27QHZPS0491F1Z9'
  },

  /* g = grade chart shown inside each material card: [grade, typical use] */
  materials: [
    { k: 'SS', n: 'Stainless steel', note: 'Corrosion resistant for outdoor, food, pharma and marine-adjacent use.', sw: 'linear-gradient(135deg,#c9d0d6,#f4f6f8 45%,#a9b2ba)',
      g: [['SS 202', 'Economical, indoor use'], ['SS 304', 'Standard 18/8, general corrosion resistance'], ['SS 316', 'Molybdenum grade for marine and chemical duty'], ['SS 410', 'Hardenable, wear resistant'], ['SS 416', 'Free-machining, for turned parts']] },
    { k: 'MS', n: 'Mild steel / carbon steel', note: 'Economical general-purpose steel. Takes zinc, black and nickel finishes well.', sw: 'linear-gradient(135deg,#7d848c,#b9c0c7 45%,#6c737b)',
      g: [['Mild Steel IS 1367', 'Fastener-grade steel for general use'], ['EN8', 'Medium carbon, higher strength'], ['EN9', 'Higher carbon, good wear resistance'], ['EN24', 'Nickel-chrome-moly, high tensile']] },
    { k: 'Brass', n: 'Brass', note: 'Good conductivity, non-sparking and naturally decorative.', sw: 'linear-gradient(135deg,#a8842c,#e9cf7a 45%,#8f6e1f)',
      g: [['IS 319 Free Cutting Brass', 'Excellent machinability for turned and threaded parts']] },
    { k: 'Copper', n: 'Copper', note: 'Highest electrical conductivity, for contacts and electrical rivets.', sw: 'linear-gradient(135deg,#9a4f2c,#e4a27c 45%,#7f3e20)',
      g: [['ETP Copper', '99.9% Cu, best electrical conductivity'], ['Phosphor Bronze', 'Springy, wear and fatigue resistant']] },
    { k: 'Aluminium', n: 'Aluminium', note: 'Lightweight and corrosion resistant. Easy to set.', sw: 'linear-gradient(135deg,#aab4bd,#e8edf1 45%,#9aa4ad)',
      g: [['Al 6061', 'Structural, good corrosion resistance'], ['Al 2024', 'High strength-to-weight ratio']] },
    { k: 'Alloy Steel', n: 'Alloy steel', note: 'Heat-treated for high-tensile fasteners.', sw: 'linear-gradient(135deg,#3b4148,#7b838c 45%,#2c3137)',
      g: [['Grade 8.8', 'Min. tensile 800 MPa'], ['Grade 10.9', 'Min. tensile 1,000 MPa'], ['Grade 12.9', 'Min. tensile 1,200 MPa']] }
  ],

  finishes: [
    { k: 'Zinc', n: 'Zinc plated', note: 'Clear, blue or yellow passivation for everyday corrosion protection.', sw: 'linear-gradient(135deg,#b7c3cf,#eef3f8 50%,#a3b3c4)' },
    { k: 'Nickel', n: 'Nickel plated', note: 'Bright, hard-wearing surface for visible parts.', sw: 'linear-gradient(135deg,#c9ccd0,#fbfbfc 50%,#b2b6bb)' },
    { k: 'Black', n: 'Black finish', note: 'Black oxide or black zinc for a low-glare look.', sw: 'linear-gradient(135deg,#15181b,#4a4f55 50%,#101215)' },
    { k: 'Natural', n: 'Natural', note: 'Plain, as-manufactured finish, lightly oiled.', sw: 'linear-gradient(135deg,#8d949b,#c6ccd1 50%,#7c838a)' },
    { k: 'Passivated', n: 'Passivated', note: 'Chemical treatment that strengthens stainless steel\'s own corrosion resistance.', sw: 'linear-gradient(135deg,#d3d9de,#ffffff 50%,#bcc4cb)' },
    { k: 'HDG', n: 'Hot-dip galvanised', note: 'Thick zinc coat for structural and outdoor bolts.', sw: 'linear-gradient(135deg,#9ea7ae,#d5dade 30%,#8e979f 60%,#c4cacf)' }
  ],

  products: [
    {
      id: 'rivets', code: 'RVT', name: 'Rivets', one: 'rivet', short: 'Semi-hollow, hollow, solid, pop (blind) and special-profile rivets',
      intro: 'Our core expertise. Cold-headed rivets with consistent head geometry and clean tail ends for manual and automatic riveting machines.',
      sizeKind: 'Ø', dim: 'Shank Ø',
      types: [
        { k: 'semi-hollow', n: 'Semi-hollow', g: 'Body', d: 'Partial bore at the tail. Rolls over with low setting force, which suits automatic riveting.' },
        { k: 'hollow', n: 'Hollow (tubular)', g: 'Body', d: 'Through-bore body for light assemblies, pivots, electrical and leather work.' },
        { k: 'solid', n: 'Solid', g: 'Body', d: 'Full solid shank for the highest shear strength in permanent joints.' },
        { k: 'pop', n: 'Pop rivet', g: 'Body', d: 'Open-end blind rivet for sheet metal and panel joints — set from one side only.',
          sizeKind: 'Ø', dim: 'Diameter',
          dias: [2.4, 3.2, 4.0, 4.8, 6.4],
          lens: [6, 8, 10, 12, 16, 20, 25, 30],
          sizes: {
            caption: 'Blind (pop) rivet: standard sizes (mm)',
            head: ['Diameter (mm)', 'Drill hole (mm)', 'Typical length (mm)'],
            rows: [['2.4', '2.5', '6 – 10'], ['3.2', '3.3', '6 – 25'], ['4.0', '4.1', '6 – 30'], ['4.8', '4.9', '8 – 30'], ['6.4', '6.5', '10 – 30']]
          }
        },
        { k: 'stepped', n: 'Stepped', g: 'Body', d: 'Two shank diameters for locating holes and pivot assemblies.' },
        { k: 'shoulder', n: 'Shoulder', g: 'Body', d: 'Shoulder sets a fixed gap so joined parts can rotate freely.' },
        { k: 'flat', n: 'Flat head', g: 'Head', d: 'Low flat head for a clean finish and good bearing area.' },
        { k: 'round', n: 'Round head', g: 'Head', d: 'Domed button head, the classic general-purpose rivet.' },
        { k: 'csk', n: 'CSK (countersunk)', g: 'Head', d: 'Countersunk head that sits flush with the surface.' },
        { k: 'special', n: 'Special profile', g: 'Special', d: 'Grooved, knurled or profiled heads and shanks for specific assemblies.' },
        { k: 'custom', n: 'Custom rivets', g: 'Special', d: 'Any geometry made to your drawing or sample.' }
      ],
      specs: [
        { l: 'Materials', v: ['MS', 'SS', 'Brass', 'Copper', 'Aluminium'] },
        { l: 'Finish', v: ['Zinc', 'Nickel', 'Black', 'Natural', 'Passivated'] }
      ],
      sel: { a: 'Materials', b: 'Finish' },
      sizes: {
        caption: 'Standard rivet range (mm)',
        head: ['Shank Ø d', 'Round head Ø', 'Head height', 'Length L'],
        rows: [['1.5', '2.6', '0.9', '3 – 10'], ['2', '3.5', '1.2', '3 – 14'], ['2.5', '4.4', '1.5', '4 – 16'], ['3', '5.2', '1.8', '4 – 20'], ['3.5', '6.1', '2.1', '5 – 22'], ['4', '7.0', '2.4', '5 – 25'], ['5', '8.8', '3.0', '6 – 30'], ['6', '10.5', '3.6', '8 – 35'], ['8', '14.0', '4.8', '10 – 40']]
      },
      sizes2: {
        caption: 'Blind (pop) rivet: standard sizes (mm)',
        head: ['Diameter (mm)', 'Drill hole (mm)', 'Typical length (mm)'],
        rows: [['2.4', '2.5', '6 – 10'], ['3.2', '3.3', '6 – 25'], ['4.0', '4.1', '6 – 30'], ['4.8', '4.9', '8 – 30'], ['6.4', '6.5', '10 – 30']]
      },
      dias: [1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8],
      lens: [3, 4, 5, 6, 8, 10, 12, 14, 16, 20, 25, 30, 35, 40],
      apps: ['Brake and clutch linings', 'Electrical contacts and switchgear', 'Sheet-metal panels and enclosures (pop rivets)', 'Hinges and pivot joints', 'Bags, leather goods and textiles', 'Appliance and auto assemblies']
    },
    {
      id: 'screws', code: 'SCR', name: 'Screws', one: 'screw', short: 'Metal, wooden, machine and self-drilling (SDS) screws',
      intro: 'Metal (self-tapping), wooden, machine and self-drilling (SDS) screws in metric, imperial and gauge sizes.',
      sizeKind: 'M', dim: 'Thread', catTabs: true,
      categories: {
        'Metal screws': {
          sizeKind: 'ST', dim: 'Gauge size',
          dias: [2.9, 3.5, 4.2, 4.8, 5.5, 6.3],
          lens: [9.5, 13, 16, 19, 25, 32, 38, 50],
          sizes: {
            caption: 'Self-tapping metal screws (mm)',
            head: ['Size', 'Nominal Ø (mm)', 'Approx. gauge', 'Length L'],
            rows: [['ST2.9', '2.9', 'No. 4', '9.5 – 25'], ['ST3.5', '3.5', 'No. 6', '9.5 – 38'], ['ST4.2', '4.2', 'No. 8', '13 – 50'], ['ST4.8', '4.8', 'No. 10', '13 – 50'], ['ST5.5', '5.5', 'No. 12', '16 – 50'], ['ST6.3', '6.3', 'No. 14', '19 – 50']]
          }
        },
        'Wooden screws': {
          sizeKind: 'G', dim: 'Gauge size',
          dias: [2.9, 3.5, 4.2, 4.8, 5.5, 6.3],
          lens: [12, 16, 20, 25, 30, 38, 45, 50, 65, 75, 100],
          sizes: {
            caption: 'Wood screws: standard gauge sizes (mm)',
            head: ['Gauge', 'Shank Ø (mm)', 'Length L'],
            rows: [['No. 4', '2.9', '12 – 30'], ['No. 6', '3.5', '12 – 50'], ['No. 8', '4.2', '16 – 65'], ['No. 10', '4.8', '20 – 75'], ['No. 12', '5.5', '25 – 100'], ['No. 14', '6.3', '30 – 100']]
          }
        },
        'Machine screw': {},
        'SDS': {
          sizeKind: 'ST', dim: 'Diameter',
          dias: [4.2, 4.8, 5.5, 6.3],
          lens: [13, 16, 19, 25, 32, 38, 50, 65, 75],
          sizes: {
            caption: 'Self-drilling screws (SDS · DIN 7504) (mm)',
            head: ['Size', 'Nominal Ø (mm)', 'Max drill thickness', 'Length L'],
            rows: [['ST4.2', '4.2', '3.0', '13 – 38'], ['ST4.8', '4.8', '4.5', '16 – 50'], ['ST5.5', '5.5', '6.0', '19 – 65'], ['ST6.3', '6.3', '6.0', '25 – 75']]
          }
        }
      },
      types: [
        { k: 'selftap-pan', n: 'Self-tapping pan head', g: 'Metal screws', category: 'Metal screws', d: 'Pan-head sheet-metal screw (DIN 7981) that forms its own thread in pre-drilled holes.' },
        { k: 'selftap-csk', n: 'Self-tapping CSK', g: 'Metal screws', category: 'Metal screws', d: '90° countersunk sheet-metal screw (DIN 7982) for flush sheet-metal joints.' },
        { k: 'selftap-hex', n: 'Self-tapping hex', g: 'Metal screws', category: 'Metal screws', d: 'Hex-head sheet-metal screw (DIN 7976) for spanner or nut-driver fastening.' },
        { k: 'wood-csk', n: 'Wood screw (CSK)', g: 'Wooden screws', category: 'Wooden screws', d: 'Countersunk wood screw with coarse single thread and tapered point for timber joints.' },
        { k: 'wood-pan', n: 'Wood screw (pan)', g: 'Wooden screws', category: 'Wooden screws', d: 'Pan-head wood screw with coarse single thread for hinges, brackets and joinery.' },
        { k: 'pan', n: 'Pan head', g: 'Machine screw', category: 'Machine screw', d: 'Low rounded head with a large bearing surface. The most common machine screw.' },
        { k: 'flat', n: 'Flat (CSK) head', g: 'Machine screw', category: 'Machine screw', d: '90° countersunk head that finishes flush in tapped holes.' },
        { k: 'round', n: 'Round head', g: 'Machine screw', category: 'Machine screw', d: 'High domed head for decorative and traditional fittings.' },
        { k: 'cheese', n: 'Cheese head', g: 'Machine screw', category: 'Machine screw', d: 'Tall cylindrical head with a deep slot. Suits counterbored holes.' },
        { k: 'slotted', n: 'Slotted', g: 'Machine screw', category: 'Machine screw', d: 'Single slot drive. Simple and tamper-tolerant.' },
        { k: 'phillips', n: 'Phillips', g: 'Machine screw', category: 'Machine screw', d: 'Cross recess that self-centres. Fast with power tools.' },
        { k: 'allen', n: 'Allen (socket cap)', g: 'Machine screw', category: 'Machine screw', d: 'Cylindrical head with hex socket for high torque.' },
        { k: 'hexsocket', n: 'Hex socket set (grub)', g: 'Machine screw', category: 'Machine screw', d: 'Headless screw with hex socket, for locking collars and pulleys.' },
        { k: 'spl', n: 'Special purpose', g: 'Machine screw', category: 'Machine screw', d: 'Shoulder, captive and other made-to-drawing machine screws.' },
        { k: 'sds-hex', n: 'Hex head SDS (DIN 7504)', g: 'SDS', category: 'SDS', d: 'Self-drilling screw with fluted drill point and hex flange head — drills and taps steel in one pass.' },
        { k: 'sds-csk', n: 'Countersunk SDS', g: 'SDS', category: 'SDS', d: 'Countersunk self-drilling screw with drill point for flush metal-to-metal fixing.' }
      ],
      specs: [
        { l: 'Threads', v: ['Metric', 'BSW', 'BSF', 'UNC', 'UNF'] },
        { l: 'Materials', v: ['MS', 'SS', 'Brass', 'Alloy Steel'] }
      ],
      sel: { a: 'Materials', b: 'Threads' },
      sizes: {
        caption: 'Metric machine screws (mm)',
        head: ['Thread', 'Pitch', 'Pan head Ø', 'Length L'],
        rows: [['M2', '0.40', '4.0', '3 – 20'], ['M2.5', '0.45', '5.0', '3 – 25'], ['M3', '0.50', '5.6', '4 – 30'], ['M4', '0.70', '8.0', '5 – 40'], ['M5', '0.80', '9.5', '6 – 50'], ['M6', '1.00', '12.0', '8 – 60'], ['M8', '1.25', '16.0', '10 – 80'], ['M10', '1.50', '20.0', '12 – 100']]
      },
      sizes2: {
        caption: 'Imperial threads (threads per inch)',
        head: ['Size', 'BSW', 'BSF', 'UNC', 'UNF'],
        rows: [['3/16″', '24', '32', '24', '32'], ['1/4″', '20', '26', '20', '28'], ['5/16″', '18', '22', '18', '24'], ['3/8″', '16', '20', '16', '24'], ['7/16″', '14', '18', '14', '20'], ['1/2″', '12', '16', '13', '20']]
      },
      dias: [2, 2.5, 3, 4, 5, 6, 8, 10],
      lens: [3, 4, 5, 6, 8, 10, 12, 16, 20, 25, 30, 40, 50, 60, 80, 100],
      apps: ['Electrical panels and switchgear', 'Appliances and electronics', 'Machine guards and covers', 'Furniture and fixtures', 'Instrumentation']
    },
    {
      id: 'bolts', code: 'BLT', name: 'Bolts', one: 'bolt', short: 'Hex, socket, carriage, U, eye, stud and anchor bolts',
      intro: 'Hex, socket, carriage and special bolts in mild, stainless and alloy steel, finished for indoor, outdoor and structural duty.',
      sizeKind: 'M', dim: 'Thread',
      types: [
        { k: 'hex', n: 'Hex bolt', g: 'Head', d: 'Six-sided head for spanner tightening. The workhorse of structural fixing.' },
        { k: 'socket', n: 'Socket head', g: 'Head', d: 'Hex socket cap for tight spaces and high clamping force.' },
        { k: 'carriage', n: 'Carriage', g: 'Head', d: 'Smooth dome with square neck that locks into wood or square holes.' },
        { k: 'flange', n: 'Flange', g: 'Head', d: 'Hex head with built-in washer face that spreads the load.' },
        { k: 'ubolt', n: 'U-bolt', g: 'Special', d: 'U-shape with two threaded legs for clamping pipes and tubes.' },
        { k: 'eye', n: 'Eye bolt', g: 'Special', d: 'Forged eye for lifting points and anchoring.' },
        { k: 'stud', n: 'Stud', g: 'Special', d: 'Threaded both ends, for flanges and engine blocks.' },
        { k: 'anchor', n: 'Anchor bolt', g: 'Special', d: 'Expansion sleeve type for fixing into concrete.' },
        { k: 'custom', n: 'Custom bolts', g: 'Special', d: 'Special shanks, cross holes and lengths made to drawing.' }
      ],
      specs: [
        { l: 'Materials', v: ['MS', 'SS', 'Alloy Steel'] },
        { l: 'Finish', v: ['Zinc', 'HDG', 'Black', 'Natural'] }
      ],
      sel: { a: 'Materials', b: 'Finish' },
      sizes: {
        caption: 'Metric bolts (mm)',
        head: ['Thread', 'Pitch', 'Hex across flats', 'Length L'],
        rows: [['M5', '0.80', '8', '10 – 50'], ['M6', '1.00', '10', '12 – 80'], ['M8', '1.25', '13', '16 – 120'], ['M10', '1.50', '16', '20 – 150'], ['M12', '1.75', '18', '25 – 200'], ['M14', '2.00', '21', '30 – 200'], ['M16', '2.00', '24', '30 – 200'], ['M20', '2.50', '30', '40 – 200']]
      },
      dias: [5, 6, 8, 10, 12, 14, 16, 20],
      lens: [10, 12, 16, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200],
      apps: ['Structural steel and fabrication', 'Machinery and equipment', 'Pipe supports and clamping', 'Lifting and rigging points', 'Concrete fixing']
    },
    {
      id: 'nuts', code: 'NUT', name: 'Nuts', one: 'nut', short: 'Hex, nylon insert lock, flange and wing nuts, plus flat and spring washers',
      intro: 'Nuts to match every bolt and screw we make, with flat and spring washers to complete the joint.',
      sizeKind: 'M', dim: 'Thread', noLen: true,
      types: [
        { k: 'hex', n: 'Hex nut', g: 'Nuts', d: 'Six-sided nut for spanner tightening. The standard partner for hex bolts.' },
        { k: 'nylock', n: 'Nylon insert lock nut', g: 'Nuts', d: 'Nylon collar grips the thread to resist loosening under vibration.' },
        { k: 'flange', n: 'Flange nut', g: 'Nuts', d: 'Built-in washer face spreads the load and covers oversized holes.' },
        { k: 'wing', n: 'Wing nut', g: 'Nuts', d: 'Two wings for quick tightening by hand, without tools.' },
        { k: 'flatwasher', n: 'Flat washer', g: 'Washers', d: 'Plain washer that spreads clamping load and protects the surface.' },
        { k: 'springwasher', n: 'Spring washer', g: 'Washers', d: 'Split, helical washer that keeps tension in the joint.' }
      ],
      specs: [
        { l: 'Materials', v: ['MS', 'SS', 'Brass', 'Alloy Steel'] },
        { l: 'Finish', v: ['Zinc', 'HDG', 'Black', 'Natural', 'Nickel'] },
        { l: 'Threads', v: ['Metric', 'BSW', 'UNC', 'UNF'] }
      ],
      sel: { a: 'Materials', b: 'Finish' },
      sizes: {
        caption: 'Metric nuts and washers (mm)',
        head: ['Thread', 'Pitch', 'Across flats', 'Hex nut height', 'Lock nut height', 'Flat washer OD × t', 'Spring washer t'],
        rows: [['M3', '0.50', '5.5', '2.4', '4.0', '7 × 0.5', '0.8'], ['M4', '0.70', '7', '3.2', '5.0', '9 × 0.8', '0.9'], ['M5', '0.80', '8', '4.7', '5.0', '10 × 1.0', '1.2'], ['M6', '1.00', '10', '5.2', '6.0', '12 × 1.6', '1.6'], ['M8', '1.25', '13', '6.8', '8.0', '16 × 1.6', '2.0'], ['M10', '1.50', '16', '8.4', '10.0', '20 × 2.0', '2.2'], ['M12', '1.75', '18', '10.8', '12.0', '24 × 2.5', '2.5'], ['M16', '2.00', '24', '14.8', '16.0', '30 × 3.0', '3.5'], ['M20', '2.50', '30', '18.0', '20.0', '37 × 3.0', '4.0'], ['M24', '3.00', '36', '21.5', '24.0', '44 × 4.0', '5.0']]
      },
      sizes2: {
        caption: 'Imperial hex nuts (inches)',
        head: ['Size', 'UNC TPI', 'UNF TPI', 'Across flats', 'Height'],
        rows: [['1/4″', '20', '28', '7/16', '7/32'], ['5/16″', '18', '24', '1/2', '17/64'], ['3/8″', '16', '24', '9/16', '21/64'], ['1/2″', '13', '20', '3/4', '7/16'], ['5/8″', '11', '18', '15/16', '35/64'], ['3/4″', '10', '16', '1-1/8', '41/64']]
      },
      dias: [3, 4, 5, 6, 8, 10, 12, 16, 20, 24],
      lens: [],
      apps: ['Structural and fabrication joints', 'Machinery subject to vibration', 'Electrical panels and enclosures', 'Quick-release fixtures and jigs', 'Automotive and appliance assemblies']
    },
    {
      id: 'turned', code: 'TRN', name: 'Turned components', one: 'turned component', short: 'Bushes, spacers, shafts, pins, inserts and CNC parts',
      intro: 'Precision turned and CNC-machined parts made from bar stock to your drawing, with secondary operations done in-house.',
      sizeKind: 'Ø', dim: 'Outer Ø',
      types: [
        { k: 'bush', n: 'Bushes', g: 'Part', d: 'Plain and flanged bushes for bearings, guides and wear surfaces.' },
        { k: 'spacer', n: 'Spacers', g: 'Part', d: 'Tubular spacers cut and faced to exact length.' },
        { k: 'shaft', n: 'Shafts', g: 'Part', d: 'Stepped shafts with keyways, grooves and threaded ends.' },
        { k: 'pin', n: 'Pins', g: 'Part', d: 'Dowel, hinge and clevis pins with chamfers and cross holes.' },
        { k: 'insert', n: 'Inserts', g: 'Part', d: 'Knurled threaded inserts for plastic and soft metals.' },
        { k: 'tstud', n: 'Studs', g: 'Part', d: 'Turned studs with collars, threads and locating diameters.' },
        { k: 'connector', n: 'Connectors', g: 'Part', d: 'Brass and steel connectors, nipples and terminals.' },
        { k: 'cnc', n: 'CNC machined parts', g: 'Part', d: 'Complex multi-step profiles held to tight tolerances.' }
      ],
      specs: [
        { l: 'Operations', v: ['Turning', 'Drilling', 'Tapping', 'Threading', 'Knurling', 'Grooving'] },
        { l: 'Materials', v: ['MS', 'SS', 'Brass', 'Aluminium', 'Copper', 'Alloy Steel'] }
      ],
      sel: { a: 'Materials', b: 'Operations' },
      sizes: {
        caption: 'Turning capability (mm)',
        head: ['Parameter', 'Range', 'Notes'],
        rows: [['Bar Ø', '3 – 40', 'Round, hex and square bar'], ['Part length', 'up to 150', 'Longer parts on request'], ['Internal / external threads', 'M2 – M20', 'Metric, BSW, BSF, UNC, UNF'], ['Bore Ø', 'from 1', 'Drilled, reamed or bored'], ['Tolerance', 'As per drawing', 'High-tolerance work accepted']]
      },
      dias: [3, 4, 5, 6, 8, 10, 12, 16, 20, 25, 32, 40],
      lens: [5, 8, 10, 12, 16, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150],
      apps: ['Pumps and valves', 'Electrical connectors and terminals', 'Automotive sub-assemblies', 'Textile and packaging machinery', 'OEM replacement parts']
    }
  ]
};
