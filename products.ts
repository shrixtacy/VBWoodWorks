export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  images: string[];
  qty: number;
  shortSpec: string;
  specs: string;
  specTable: { label: string; value: string }[];
  highlights: string[];
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'physics-laboratory-table',
    name: 'Physics Laboratory Table',
    category: 'Educational',
    image: '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
    images: [
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
    ],
    qty: 5,
    shortSpec: '96"×48"×30" | Granite Top | Steel Frame',
    specs: 'Size: 96"(L) × 48"(W) × 30"(H). Table Top: 16–17mm Granite with 30mm molded edges. 2" square steel pipe legs (16 gauge) & 1" square steel pipe support frame.',
    specTable: [
      { label: 'Length', value: '96 inches' },
      { label: 'Width', value: '48 inches' },
      { label: 'Height', value: '30 inches' },
      { label: 'Table Top', value: '16–17mm Granite, 30mm molded edges' },
      { label: 'Leg Material', value: '2" square steel pipe, 16 gauge' },
      { label: 'Support Frame', value: '1" square steel pipe' },
      { label: 'Available Qty', value: '5 units' },
    ],
    highlights: [
      'Heavy-duty granite top resistant to chemicals and heat',
      'Robust 16-gauge steel frame for long-term durability',
      'Molded edge finish for safety and aesthetics',
      'Ideal for physics experiments and demonstrations',
    ],
    description:
      'The Physics Laboratory Table is engineered for rigorous academic environments. Its 16–17mm granite top with precision-molded 30mm edges provides a stable, chemical-resistant surface for all physics experiments. The heavy-duty 16-gauge steel frame ensures structural integrity even under demanding daily use, making it the ideal centerpiece for any modern physics lab.',
  },
  {
    id: 'chemistry-laboratory-table',
    name: 'Chemistry Laboratory Table',
    category: 'Educational',
    image: '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
    images: [
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
    ],
    qty: 5,
    shortSpec: '96"×48"×30" | 4 Drawers | Ceramic Sink',
    specs: 'Size: 96"(L) × 48"(W) × 30"(H) with 4 drawers & 4 storage cabinets (17mm MDF). Granite top, beaker stands, ceramic sink (snow white) & SS tap (290mm pillar).',
    specTable: [
      { label: 'Length', value: '96 inches' },
      { label: 'Width', value: '48 inches' },
      { label: 'Height', value: '30 inches' },
      { label: 'Storage', value: '4 drawers + 4 cabinet doors (17mm MDF)' },
      { label: 'Table Top', value: '16–17mm Granite, 30mm molded edges' },
      { label: 'Sink', value: 'Ceramic, snow white colour' },
      { label: 'Tap', value: 'SS tap, 290mm pillar height' },
      { label: 'Accessories', value: 'Beaker stands included' },
      { label: 'Available Qty', value: '5 units' },
    ],
    highlights: [
      'Integrated ceramic sink with SS tap for lab use',
      'Beaker stands included as standard',
      '4 drawers + 4 cabinet doors for organised storage',
      'Granite top resistant to chemical spills',
    ],
    description:
      'Designed specifically for chemistry labs, this table combines a durable granite work surface with practical integrated storage and plumbing. The snow-white ceramic sink and stainless steel tap (290mm pillar) are built in for seamless lab workflows. Four drawers and four cabinet doors crafted from 17mm MDF keep reagents and equipment neatly organised, while included beaker stands add immediate utility.',
  },
  {
    id: 'computer-workstation-10-seater',
    name: 'Computer Workstation (10-Seater)',
    category: 'Educational',
    image: '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
    images: [
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
    ],
    qty: 8,
    shortSpec: "20'L × 4'H × 2'D | 18mm MDF | Keyboard Tray",
    specs: "10-seater workstation. Size: 20'L × 4'H × 2'D. 18mm MDF with keyboard tray & footrest. 2.0mm/0.8mm PVC edge banding with hot melt glue.",
    specTable: [
      { label: 'Configuration', value: '10 seaters' },
      { label: 'Length', value: "20 feet" },
      { label: 'Height', value: "4 feet" },
      { label: 'Depth', value: "2 feet" },
      { label: 'Material', value: '18mm MDF' },
      { label: 'Edge Banding', value: '2.0mm / 0.8mm PVC with hot melt glue' },
      { label: 'Accessories', value: 'Keyboard tray & footrest per seat' },
      { label: 'Available Qty', value: '8 units' },
    ],
    highlights: [
      '10-seater configuration for computer labs',
      'Individual keyboard tray and footrest per seat',
      'Premium PVC edge banding on all edges',
      '18mm MDF construction for rigidity',
    ],
    description:
      'This 10-seater computer workstation is purpose-built for school and college computer labs. Constructed from 18mm MDF with 2.0mm/0.8mm PVC edge banding applied with hot melt glue, it offers a clean, durable finish. Each seat comes with a dedicated keyboard tray and footrest, ensuring ergonomic comfort during extended sessions.',
  },
  {
    id: 'conference-table',
    name: 'Conference Table',
    category: 'Office',
    image: '/office-furniture/WhatsApp Image 2026-04-04 at 5.23.05 PM.jpeg',
    images: [
      '/office-furniture/WhatsApp Image 2026-04-04 at 5.23.05 PM.jpeg',
    ],
    qty: 8,
    shortSpec: '4800×1200mm | 25mm MDF Top | PVC Edge',
    specs: 'Size: 4800mm × 1200mm. 25mm thick MDF top, 18mm MDF understructure. 2.0mm/0.8mm PVC edge banding with hot melt glue.',
    specTable: [
      { label: 'Length', value: '4800mm' },
      { label: 'Width', value: '1200mm' },
      { label: 'Top Thickness', value: '25mm MDF' },
      { label: 'Understructure', value: '18mm MDF' },
      { label: 'Edge Banding', value: '2.0mm / 0.8mm PVC with hot melt glue' },
      { label: 'Available Qty', value: '8 units' },
    ],
    highlights: [
      'Commanding 4800mm length for large boardrooms',
      '25mm thick MDF top for a solid, premium feel',
      'Seamless PVC edge banding on all sides',
      'Robust 18mm MDF understructure',
    ],
    description:
      'A statement conference table built to command attention in any boardroom. At 4800mm × 1200mm, it comfortably seats large teams while the 25mm MDF top delivers a solid, premium surface. The 18mm MDF understructure provides lasting structural support, and precision PVC edge banding ensures a refined, professional finish throughout.',
  },
  {
    id: 'library-chair',
    name: 'Library Chair',
    category: 'Educational',
    image: '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
    images: [
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
    ],
    qty: 195,
    shortSpec: '40/20mm Capsule Pipe | 18" Seat Height',
    specs: 'Capsule pipe 40mm/20mm. Seat height 18". Powder coated frame.',
    specTable: [
      { label: 'Frame', value: 'Capsule pipe 40mm / 20mm' },
      { label: 'Seat Height', value: '18 inches' },
      { label: 'Finish', value: 'Powder coated' },
      { label: 'Available Qty', value: '195 units' },
    ],
    highlights: [
      'Lightweight capsule pipe frame',
      'Ergonomic 18" seat height for reading comfort',
      'Durable powder coated finish',
      'Stackable design for easy storage',
    ],
    description:
      'The Library Chair is designed for long reading sessions in libraries and study halls. Its capsule pipe frame (40mm/20mm) is both lightweight and strong, while the powder coated finish ensures lasting resistance to wear. At 18" seat height, it pairs perfectly with standard library tables.',
  },
  {
    id: 'laboratory-stool',
    name: 'Laboratory Stool',
    category: 'Educational',
    image: '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
    images: [
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
    ],
    qty: 100,
    shortSpec: '40/20mm Capsule Pipe | 24" Seat Height',
    specs: 'Capsule pipe 40mm/20mm. Seat height 24". Powder coated / painted frame.',
    specTable: [
      { label: 'Frame', value: 'Capsule pipe 40mm / 20mm' },
      { label: 'Seat Height', value: '24 inches' },
      { label: 'Finish', value: 'Powder coated / painted' },
      { label: 'Available Qty', value: '100 units' },
    ],
    highlights: [
      '24" height ideal for lab bench use',
      'Sturdy capsule pipe construction',
      'Powder coated or painted finish options',
      'Easy to clean for lab environments',
    ],
    description:
      'Built for laboratory environments, this stool features a 24" seat height that pairs perfectly with standard lab benches. The capsule pipe frame (40mm/20mm) is powder coated or painted for durability and easy maintenance in demanding lab conditions.',
  },
  {
    id: 'storage-cabinet-glass-door',
    name: 'Storage Cabinet (Glass Door)',
    category: 'Office',
    image: '/office-furniture/WhatsApp Image 2026-04-04 at 5.23.05 PM.jpeg',
    images: [
      '/office-furniture/WhatsApp Image 2026-04-04 at 5.23.05 PM.jpeg',
    ],
    qty: 11,
    shortSpec: '1980H×915W×480D mm | 4 Shelves | 5 Compartments',
    specs: 'Glass door almirah with 4 shelves & 5 compartments. Size: 1980H × 915W × 480D mm. Sheet thickness 0.8mm.',
    specTable: [
      { label: 'Height', value: '1980mm' },
      { label: 'Width', value: '915mm' },
      { label: 'Depth', value: '480mm' },
      { label: 'Shelves', value: '4 shelves' },
      { label: 'Compartments', value: '5 compartments' },
      { label: 'Sheet Thickness', value: '0.8mm' },
      { label: 'Door Type', value: 'Glass door' },
      { label: 'Available Qty', value: '11 units' },
    ],
    highlights: [
      'Full-height glass door for easy visibility',
      '4 adjustable shelves across 5 compartments',
      'Slim 0.8mm sheet construction',
      'Ideal for offices, labs, and libraries',
    ],
    description:
      'This full-height glass door storage cabinet offers excellent visibility and organised storage across 5 compartments and 4 shelves. At 1980mm tall, it maximises vertical space while the glass doors allow quick identification of stored items. The 0.8mm sheet construction keeps it lightweight without compromising on strength.',
  },
  {
    id: 'library-rack',
    name: 'Library Rack',
    category: 'Educational',
    image: '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
    images: [
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
    ],
    qty: 7,
    shortSpec: '1900×1200×375mm | MDF + MS Shelves',
    specs: 'Single-sided bookshelf with multilevel MS shelves (18mm MDF edge banded). Double slotted channels 1800mm with brackets. MDF outer structure with lamination. Size: 1900 × 1200 × 375mm.',
    specTable: [
      { label: 'Height', value: '1900mm' },
      { label: 'Width', value: '1200mm' },
      { label: 'Depth', value: '375mm' },
      { label: 'Shelves', value: 'Multilevel MS shelves, 18mm MDF edge banded' },
      { label: 'Channels', value: 'Double slotted, 1800mm with brackets' },
      { label: 'Outer Structure', value: 'MDF with lamination' },
      { label: 'Available Qty', value: '7 units' },
    ],
    highlights: [
      'Double slotted channels for adjustable shelf heights',
      'MS shelves with MDF edge banding for durability',
      'Laminated MDF outer structure for a clean finish',
      'Single-sided design for wall placement',
    ],
    description:
      'This single-sided library rack is built for high-capacity book storage in schools and public libraries. Double slotted channels (1800mm) with brackets allow flexible shelf height adjustment, while the 18mm MDF edge-banded MS shelves provide a robust, clean surface. The laminated MDF outer structure ensures a polished, professional appearance.',
  },
  {
    id: 'biology-laboratory-table',
    name: 'Biology Laboratory Table',
    category: 'Educational',
    image: '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
    images: [
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
    ],
    qty: 1,
    shortSpec: '96"×48"×30" | Granite Top | Ceramic Sink',
    specs: '96"(L) × 48"(W) × 30"(H) with 4 drawers & 4 storage cabinets (17mm MDF). Granite top, ceramic sink (snow white) & SS tap (290mm pillar).',
    specTable: [
      { label: 'Length', value: '96 inches' },
      { label: 'Width', value: '48 inches' },
      { label: 'Height', value: '30 inches' },
      { label: 'Storage', value: '4 drawers + 4 cabinet doors (17mm MDF)' },
      { label: 'Table Top', value: '16–17mm Granite, 30mm molded edges' },
      { label: 'Sink', value: 'Ceramic, snow white' },
      { label: 'Tap', value: 'SS tap, 290mm pillar height' },
      { label: 'Available Qty', value: '1 unit' },
    ],
    highlights: [
      'Granite top ideal for dissection and specimen work',
      'Integrated ceramic sink for specimen washing',
      '4 drawers + 4 cabinets for specimen and tool storage',
      'Heavy-duty steel frame construction',
    ],
    description:
      'The Biology Laboratory Table is tailored for life science labs where specimen work, dissection, and microscopy are routine. The granite top provides a hygienic, easy-to-clean surface, while the integrated ceramic sink and SS tap support specimen preparation. Four drawers and four cabinet doors offer ample storage for tools, slides, and specimens.',
  },
  {
    id: 'dual-desk',
    name: 'Dual Desk',
    category: 'Educational',
    image: '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
    images: [
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.09 PM.jpeg',
      '/Educational-furniture/WhatsApp Image 2026-04-04 at 5.23.03 PM.jpeg',
    ],
    qty: 631,
    shortSpec: '1050mm Length | 17mm MDF | Powder Coated',
    specs: 'CR sheet 0.8mm. Square tube 25×25mm (1mm wall). Rectangle tube 50×25mm (1mm wall). Round tube 25mm (1.2mm wall). Double square tube backrest. MS frame powder coated. 17mm prelam MDF top/seat/back with 2mm PVC edge banding. Length 1050mm, desk height 760mm, seat height 460mm.',
    specTable: [
      { label: 'Length', value: '1050mm' },
      { label: 'Top Width', value: '400mm' },
      { label: 'Seat Width', value: '300mm' },
      { label: 'Back Width', value: '150mm' },
      { label: 'Desk Height', value: '760mm' },
      { label: 'Seat Height', value: '460mm' },
      { label: 'Frame', value: 'MS powder coated, CR sheet 0.8mm' },
      { label: 'Tubes', value: '25×25mm square (1mm), 50×25mm rect (1mm), 25mm round (1.2mm)' },
      { label: 'Top / Seat / Back', value: '17mm prelam MDF, 2mm PVC edge banding' },
      { label: 'Available Qty', value: '631 units' },
    ],
    highlights: [
      'Dual-seat design maximises classroom space',
      'Powder coated MS frame for long-term durability',
      '17mm prelam MDF surfaces with 2mm PVC edge banding',
      'Ergonomic seat and desk heights for students',
    ],
    description:
      'The Dual Desk is the backbone of any modern classroom, designed to seat two students comfortably while maximising floor space. The powder coated MS frame uses a combination of square, rectangular, and round tubes for structural rigidity. Surfaces are 17mm prelam MDF with 2mm PVC edge banding on all sides, ensuring a clean, durable finish that withstands years of student use.',
  },
  {
    id: 'panel-encloser-lower-box',
    name: 'Panel Encloser with Lower Box',
    category: 'Office',
    image: '/office-furniture/WhatsApp Image 2026-04-04 at 5.23.05 PM.jpeg',
    images: [
      '/office-furniture/WhatsApp Image 2026-04-04 at 5.23.05 PM.jpeg',
    ],
    qty: 19,
    shortSpec: '3600mm Frame | 4 Boards | Green/White Surface',
    specs: 'Outer frame min 3600mm, thickness 210mm. 4 boards (915×1215mm) — 2 fixed, 2 movable with lock & key. XPS/EPS base (14mm). Front metal sheet min 0.26mm. Green resin/ceramic or white resin writing surface. Back metal sheet colour coated min 0.26mm. MDF understructure with 8 doors (Godrej soft-close hinges). Size: 4200×750×400mm.',
    specTable: [
      { label: 'Outer Frame Length', value: 'Minimum 3600mm' },
      { label: 'Frame Thickness', value: '210mm' },
      { label: 'Board Size', value: '915mm × 1215mm (4 boards)' },
      { label: 'Board Configuration', value: '2 fixed + 2 movable with lock & key' },
      { label: 'Base Material', value: 'XPS / High Density EPS, 14mm' },
      { label: 'Front Sheet', value: 'Min 0.26mm metal sheet' },
      { label: 'Writing Surface', value: 'Green resin / Green ceramic / White resin' },
      { label: 'Back Sheet', value: 'Colour coated, min 0.26mm' },
      { label: 'Lower Box', value: 'MDF, 8 doors with Godrej soft-close hinges' },
      { label: 'Overall Size', value: '4200mm × 750mm × 400mm' },
      { label: 'Available Qty', value: '19 units' },
    ],
    highlights: [
      'Dual writing surface options: green resin or white resin',
      '2 movable boards with lock & key for flexibility',
      'Godrej soft-close hinges on all lower box doors',
      'XPS/EPS core for lightweight yet rigid boards',
    ],
    description:
      'This Panel Encloser with Lower Box is a comprehensive classroom solution combining a large writing board system with integrated storage. The 4-board configuration (2 fixed, 2 movable with lock & key) spans a minimum 3600mm frame, offering ample writing space. The XPS/EPS core boards are faced with your choice of green resin, green ceramic, or white resin writing surface. The lower MDF box features 8 doors with premium Godrej soft-close hinges for quiet, reliable access to storage.',
  },
  {
    id: 'home-furniture-set',
    name: 'Home Furniture Set',
    category: 'Home',
    image: '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.02 PM.jpeg',
    images: [
      '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.02 PM.jpeg',
      '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.07 PM.jpeg',
    ],
    qty: 10,
    shortSpec: 'Custom Sizes | Premium MDF | Laminated Finish',
    specs: 'Bespoke home furniture crafted from premium MDF with laminated finish. Available in custom sizes and configurations.',
    specTable: [
      { label: 'Material', value: 'Premium MDF' },
      { label: 'Finish', value: 'Laminated' },
      { label: 'Sizes', value: 'Custom to order' },
      { label: 'Available Qty', value: '10 sets' },
    ],
    highlights: [
      'Fully customisable to your space',
      'Premium MDF with laminated finish',
      'Wide range of colour and texture options',
      'Crafted for lasting everyday use',
    ],
    description:
      'Our Home Furniture Set is crafted from premium MDF with a high-quality laminated finish, available in custom sizes and configurations to perfectly suit your living space. Each piece is built to order, ensuring a tailored fit and finish that complements your interior.',
  },
  {
    id: 'bedroom-suite',
    name: 'Bedroom Suite',
    category: 'Home',
    image: '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.07 PM.jpeg',
    images: [
      '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.07 PM.jpeg',
      '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.10 PM.jpeg',
    ],
    qty: 5,
    shortSpec: 'Bed Frame + Dresser + Nightstands',
    specs: 'Complete bedroom suite including bed frame, dresser, and nightstands. Crafted from solid wood with premium finish.',
    specTable: [
      { label: 'Includes', value: 'Bed frame, dresser, 2× nightstands' },
      { label: 'Material', value: 'Solid wood' },
      { label: 'Finish', value: 'Premium natural oil / lacquer' },
      { label: 'Available Qty', value: '5 sets' },
    ],
    highlights: [
      'Complete matching bedroom set',
      'Solid wood construction for heirloom quality',
      'Premium natural oil or lacquer finish',
      'Timeless design that ages beautifully',
    ],
    description:
      'A complete bedroom suite crafted from solid wood, including a bed frame, dresser, and two nightstands. Each piece is finished with a premium natural oil or lacquer coat that enhances the wood grain and ensures lasting beauty. Designed to be passed down through generations.',
  },
  {
    id: 'dining-collection',
    name: 'Dining Collection',
    category: 'Home',
    image: '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.10 PM.jpeg',
    images: [
      '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.10 PM.jpeg',
      '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.11 PM.jpeg',
    ],
    qty: 8,
    shortSpec: 'Dining Table + 6 Chairs | Solid Wood',
    specs: 'Handcrafted dining table with 6 matching chairs. Solid wood construction with natural oil finish.',
    specTable: [
      { label: 'Includes', value: 'Dining table + 6 chairs' },
      { label: 'Material', value: 'Solid wood' },
      { label: 'Finish', value: 'Natural oil' },
      { label: 'Available Qty', value: '8 sets' },
    ],
    highlights: [
      'Handcrafted solid wood dining table',
      '6 matching chairs included',
      'Natural oil finish for warmth and protection',
      'Built for family gatherings and daily use',
    ],
    description:
      'This handcrafted dining collection brings warmth and character to any dining room. The solid wood table and six matching chairs are finished with natural oil, enhancing the grain and providing lasting protection. Built for both everyday meals and special occasions.',
  },
  {
    id: 'living-room-set',
    name: 'Living Room Set',
    category: 'Home',
    image: '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.11 PM.jpeg',
    images: [
      '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.11 PM.jpeg',
      '/home-furnitutre/WhatsApp Image 2026-04-04 at 5.23.02 PM.jpeg',
    ],
    qty: 6,
    shortSpec: 'Coffee Table + Media Unit + Accent Chairs',
    specs: 'Complete living room set including coffee table, media unit, and accent chairs in rich wood finish.',
    specTable: [
      { label: 'Includes', value: 'Coffee table, media unit, accent chairs' },
      { label: 'Material', value: 'Solid wood + MDF' },
      { label: 'Finish', value: 'Rich wood stain' },
      { label: 'Available Qty', value: '6 sets' },
    ],
    highlights: [
      'Cohesive living room collection',
      'Rich wood stain finish',
      'Media unit with cable management',
      'Accent chairs with solid wood frames',
    ],
    description:
      'Transform your living room with this cohesive set featuring a coffee table, media unit, and accent chairs, all finished in a rich wood stain. The media unit includes thoughtful cable management, while the accent chairs combine solid wood frames with comfortable upholstery for a refined, welcoming space.',
  },
];
