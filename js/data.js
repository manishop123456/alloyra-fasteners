/* Alloyra Fasteners — catalogue data.
   Product families, types, materials, finishes, threads and grades come from the company profile.
   SIZE RANGES are standard industry ranges added for the website — confirm with the client before launch. */
window.ALY = {
  contact: {
    email: 'pnfastners99@gmail.com',
    phone: '+91 72085 40862',
    phoneRaw: '917208540862',
    address: ['Gala No. 7, Sector 1, Gorai Pada', 'Vasai Taluka Industrial Estate', 'Vasai East, Dist. Thane, Maharashtra'],
    map: 'https://www.google.com/maps/search/?api=1&query=Vasai+Taluka+Industrial+Estate+Gorai+Pada+Vasai+East'
  },

  materials: [
    { k: 'MS', n: 'Mild steel', note: 'Economical general-purpose steel. Takes zinc, black and nickel finishes well.', sw: 'linear-gradient(135deg,#7d848c,#b9c0c7 45%,#6c737b)' },
    { k: 'SS', n: 'Stainless steel', note: 'Corrosion resistant for outdoor, food, pharma and marine-adjacent use.', sw: 'linear-gradient(135deg,#c9d0d6,#f4f6f8 45%,#a9b2ba)' },
    { k: 'Brass', n: 'Brass', note: 'Good conductivity, non-sparking and naturally decorative.', sw: 'linear-gradient(135deg,#a8842c,#e9cf7a 45%,#8f6e1f)' },
    { k: 'Copper', n: 'Copper', note: 'Highest electrical conductivity, for contacts and electrical rivets.', sw: 'linear-gradient(135deg,#9a4f2c,#e4a27c 45%,#7f3e20)' },
    { k: 'Aluminium', n: 'Aluminium', note: 'Lightweight and corrosion resistant. Easy to set.', sw: 'linear-gradient(135deg,#aab4bd,#e8edf1 45%,#9aa4ad)' },
    { k: 'Alloy Steel', n: 'Alloy steel', note: 'Heat-treatable for high-tensile property classes such as 8.8, 10.9 and 12.9.', sw: 'linear-gradient(135deg,#3b4148,#7b838c 45%,#2c3137)' }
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
      id: 'rivets', code: 'RVT', name: 'Rivets', one: 'rivet', short: 'Semi-hollow, hollow, solid and special-profile rivets',
      intro: 'Our core expertise. Cold-headed rivets with consistent head geometry and clean tail ends for manual and automatic riveting machines.',
      sizeKind: 'Ø', dim: 'Shank Ø',
      types: [
        { k: 'semi-hollow', n: 'Semi-hollow', g: 'Body', d: 'Partial bore at the tail. Rolls over with low setting force, which suits automatic riveting.' },
        { k: 'hollow', n: 'Hollow (tubular)', g: 'Body', d: 'Through-bore body for light assemblies, pivots, electrical and leather work.' },
        { k: 'solid', n: 'Solid', g: 'Body', d: 'Full solid shank for the highest shear strength in permanent joints.' },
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
      dias: [1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8],
      lens: [3, 4, 5, 6, 8, 10, 12, 14, 16, 20, 25, 30, 35, 40],
      apps: ['Brake and clutch linings', 'Electrical contacts and switchgear', 'Hinges and pivot joints', 'Bags, leather goods and textiles', 'Appliance and auto assemblies']
    },
    {
      id: 'screws', code: 'SCR', name: 'Screws', one: 'screw', short: 'Machine screws in every head and drive style',
      intro: 'Machine screws in metric and imperial threads, with a choice of head shapes and drive types for both assembly-line and field use.',
      sizeKind: 'M', dim: 'Thread',
      types: [
        { k: 'pan', n: 'Pan head', g: 'Head', d: 'Low rounded head with a large bearing surface. The most common machine screw.' },
        { k: 'flat', n: 'Flat (CSK) head', g: 'Head', d: '90° countersunk head that finishes flush.' },
        { k: 'round', n: 'Round head', g: 'Head', d: 'High domed head for decorative and traditional fittings.' },
        { k: 'cheese', n: 'Cheese head', g: 'Head', d: 'Tall cylindrical head with a deep slot. Suits counterbored holes.' },
        { k: 'slotted', n: 'Slotted', g: 'Drive', d: 'Single slot drive. Simple and tamper-tolerant.' },
        { k: 'phillips', n: 'Phillips', g: 'Drive', d: 'Cross recess that self-centres. Fast with power tools.' },
        { k: 'allen', n: 'Allen (socket cap)', g: 'Drive', d: 'Cylindrical head with hex socket for high torque.' },
        { k: 'hexsocket', n: 'Hex socket set (grub)', g: 'Drive', d: 'Headless screw with hex socket, for locking collars and pulleys.' },
        { k: 'spl', n: 'Special purpose', g: 'Special', d: 'Self-tapping, shoulder, captive and other made-to-drawing screws.' }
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
      intro: 'Bolts in standard property classes, from general fixing grade 4.6 up to high-tensile 12.9, finished for indoor, outdoor and structural duty.',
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
        { l: 'Grades', v: ['4.6', '5.6', '8.8', '10.9', '12.9'] },
        { l: 'Finish', v: ['Zinc', 'HDG', 'Black', 'Natural'] },
        { l: 'Materials', v: ['MS', 'SS', 'Alloy Steel'] }
      ],
      sel: { a: 'Grades', b: 'Finish' },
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
  ],

  custom: [
    { n: 'Drawing-based', d: 'Send a drawing or a sample. We study it, suggest the material and process, and quote.' },
    { n: 'Prototypes', d: 'Small trial batches so you can validate fit and function before volume orders.' },
    { n: 'High-tolerance', d: 'Critical dimensions held and checked at every stage of production.' },
    { n: 'OEM components', d: 'Repeatable batch supply for original equipment manufacturers.' }
  ]
};
