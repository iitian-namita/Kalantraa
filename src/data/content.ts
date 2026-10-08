import { Founder, Experience, Service, Hamper, Testimonial } from '../types';

export const BRAND = {
  name: 'Kalaantara',
  tagline: 'Where celebrations become art.',
  devanagari: 'कलान्तरा',
  established: 'Est. 2018 · Jaipur & New Delhi',
  manifestoLead: 'In an era of mass-produced celebrations and sterile banquet ballrooms, Kalaantara returns ritual to its rightful lineage: an act of living Indian art.',
  manifestoBody: 'We marry the architectural stillness of Rajputana courtyards with the vibrant audacity of Desi Maximalism—where hand-blocked botanical silks, raw brass urlis, native tuberoses, and heirloom calligraphy converge into bespoke sensorial universes. We do not manufacture events; we curate enduring cultural memories.',
};

export const FOUNDERS: Founder[] = [
  {
    id: 'shubhi-upadhyay',
    name: 'Shubhi Upadhyay',
    role: 'Co-Founder & Creative Director',
    discipline: 'Creative Direction, Hand-Painted Art & Visual Identity',
    yearJoined: 'Mumbai & Pan-India',
    portrait: '/src/assets/images/founder_shubhi.jpg',
    bio: 'Leads the creative & artistic direction — the hands behind Kalaantara’s hand-painted pieces and visual identity.',
    handwrittenNote: '“Every hand-painted stroke carries the warmth of real intent.”',
  },
  {
    id: 'aastha-shah',
    name: 'Aastha Shah',
    role: 'Co-Founder · Finance & Operations',
    discipline: 'Financial Strategy, Accounts & Studio Operations',
    yearJoined: 'Mumbai Atelier',
    portrait: '/src/assets/images/founder_aastha.jpg',
    bio: 'Manages accounting, money and day-to-day operations — making sure every order and engagement runs smoothly.',
    handwrittenNote: '“Flawless execution is what allows creative dreams to flourish.”',
  },
  {
    id: 'yuvika-dhamne',
    name: 'Yuvika Dhamne',
    role: 'Co-Founder · Logistics & Planning',
    discipline: 'Pan-India Logistics, Gifting & Event Scenography',
    yearJoined: 'Mumbai & National Delivery',
    portrait: '/src/assets/images/founder_yuvika.jpg',
    bio: 'Owns logistics and planning — the reason a Kalaantara hamper or experience reaches you anywhere in India, on time.',
    handwrittenNote: '“Distance dissolves when art arrives precisely when it was promised.”',
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'starlit-darbar',
    title: 'The Starlit Darbar Baithak',
    subtitle: 'Candlelit Rajasthani Courtyard Immersion',
    category: 'Intimate Baithaks',
    description: 'An evening of unhurried royal grandeur under open desert constellations. Hundreds of brass urlis flicker with raw sesame oil diyas, floating red rose petals, and hand-loomed indigo diwans, serenaded by acoustic Sarangi virtuosos.',
    image: '/src/assets/images/experience_royal_darbar_1790863915748.jpg',
    location: 'Amer Haveli, Jaipur',
    atmosphere: 'Intimate, reverent, jewel-toned and starlit',
    elements: [
      'Over 600 hand-cast brass oil diyas',
      'Hand-blocked vegetable dye indigo cushions',
      'Fragrant desi gulab and khus misting',
      'Curated acoustic baithak without electric amplification',
    ],
  },
  {
    id: 'botanical-mehendi',
    title: 'The Fragrant Mehendi Atelier',
    subtitle: 'Living Botanicals & Artisanal Henna',
    category: 'Afternoon Celebrations',
    description: 'A sun-dappled courtyard screened with woven vetiver (khus) mats cooled with rosewater fountains. Guests recline on raw raw-silk mattresses while Master henna artists apply heirloom motifs with bespoke cold-pressed eucalyptus paste.',
    image: '/src/assets/images/hero_kalaantara_editorial_1790863862429.jpg',
    location: 'Neemrana Orchard Courtyard',
    atmosphere: 'Warm, fragrant, celebratory, and tactile',
    elements: [
      'Woven vetiver fragrance screens',
      'Fresh orange marigold canopies woven by local women artisans',
      'Live botanical herbal tea station with dried rose and saffron',
      'Personalized calligraphy palm-leaf fans for guests',
    ],
  },
  {
    id: 'heirloom-sangeet',
    title: 'Heirloom Sangeet Scenography',
    subtitle: 'Audacious Maximalist Stage & Kinetic Florals',
    category: 'Musical Evenings',
    description: 'A vibrant explosion of Desi Maximalism: deep rani pink velvet drapes, antique silver chandeliers, kinetic floral garlands, and mirrored Rajasthani mosaic backdrops designed to echo rhythm and joy.',
    image: '/src/assets/images/hero_kalaantara_editorial_1790863862429.jpg',
    location: 'Udaipur Lakeside Pavilion',
    atmosphere: 'Electric, opulent, rhythmic, and unforgettable',
    elements: [
      'Suspended floral chandeliers with 10,000 fresh tuberoses',
      'Hand-hammered brass percussion stage',
      'Custom Mughal arched entry tunnel',
      'Jewel-toned velvet seating with silver zardozi embroidery',
    ],
  },
];

export const SERVICES: Service[] = [
  {
    id: 'scenography',
    number: '01',
    title: 'Bespoke Celebration Scenography',
    subtitle: 'Spatial Architecture & Light Direction',
    description: 'We conceive and construct entire architectural worlds for weddings and milestone celebrations. From scale haveli transformations to temporary pavilion design, we choreograph every sightline, textile drape, and candlelit reflection.',
    deliverables: [
      'Spatial masterplan & 3D atmospheric maquettes',
      'Custom architectural arches, pavilions & diwan layouts',
      'Full lighting choreography (oil flames, brass lamps & warm optics)',
      'On-site artistic supervision by our studio principals',
    ],
    visualTag: 'Architectural Heritage',
  },
  {
    id: 'stationery',
    number: '02',
    title: 'Heirloom Stationery & Calligraphy',
    subtitle: 'Handmade Rag Paper & 24k Leaf Detailing',
    description: 'Every invitation is treated as a museum artifact. We craft deckle-edged invitations using 100% recycled cotton rag paper, illuminated with miniature Mughal borders, hand-penned Devanagari and Latin calligraphy, and sealed with custom brass wax stamps.',
    deliverables: [
      'Bespoke family monogram & heraldic motifs',
      'Deckle-edge handmade cotton paper with botanical infusions',
      'Hand-lettered calligraphy with customized ink formulations',
      'Handmade silk ribbons & engraved brass wax seals',
    ],
    visualTag: 'Artisanal Paper & Calligraphy',
  },
  {
    id: 'floral-art',
    number: '03',
    title: 'Living Botanical Art Direction',
    subtitle: 'Zero Floral Foam, 100% Native Blooms',
    description: 'We categorically reject synthetic floral foam and imported stiff carnations. Kalaantara sources only live, fragrant native flowers: night-blooming rajnigandha (tuberose), Champa, Desi Gulab, and country marigolds woven with sugarcane and banana palms.',
    deliverables: [
      'Seasonal native floral sourcing from ethical grower collectives',
      'Sculptural hanging chandeliers and woven botanical walls',
      'Heritage urli styling with essential petal compositions',
      'Full post-celebration floral composting and sacred recycling',
    ],
    visualTag: 'Native Botanicals',
  },
  {
    id: 'curated-gifting',
    number: '04',
    title: 'Artisan Caskets & Trousseau Curation',
    subtitle: 'Bespoke Luxury Hampers & Collectibles',
    description: 'We curate gifts that feel personal and treasured. Hand-hammered brass trunks, raw silk pouchings, single-origin Kashmiri saffron, and cold-pressed botanical fragrances tailored to each couple’s family heritage.',
    deliverables: [
      'Custom brass, teakwood, or lacquer trousseau boxes',
      'Single-origin certified GI-tagged artisanal treasures',
      'Hand-signed provenance scroll for every recipient',
      'Bespoke packaging with silk tassels and stamped envelopes',
    ],
    visualTag: 'Artisanal Keepsakes',
  },
];

export const HAMPERS: Hamper[] = [
  {
    id: 'marigold-brass',
    name: 'The Marigold & Brass Trunk',
    edition: 'Festive Edition · Limited Run of 75',
    price: '₹18,500',
    description: 'A hand-hammered pure brass trunk lined with raw tussar silk, designed to become a generational jewelry casket long after the festivities conclude.',
    contents: [
      'Pampore Grade-A Kashmiri Mongra Saffron (5g vial)',
      'Hand-dipped marigold & beeswax pillar candles (Set of 2)',
      'Cold-pressed Nilgiri botanical body oil in antique glass flacon',
      'Cast brass peacock diya pair with hand-rolled cotton wicks',
      'Deckle-edge personalized handwritten provenance note',
    ],
    materials: 'Hammered Brass, Raw Tussar Silk, Hand-blown Glass',
    availability: 'Made to Order · 14 Days Lead Time',
    image: '/src/assets/images/hamper_marigold_brass_luxury_1790863902630.jpg',
  },
  {
    id: 'oud-silk',
    name: 'The Oud & Chanderi Keepsake',
    edition: 'Royal Atelier Collection',
    price: '₹24,000',
    description: 'Encased in hand-carved Sheesham wood and wrapped in vintage gold-zari Chanderi silk, this ensemble pays homage to ancient Awadhi fragrance traditions.',
    contents: [
      'Aged Assam wild agarwood attar in hand-engraved brass decanter',
      'Pure silver-washed cardamom and saffron spice box',
      'Woven vintage Chanderi stole with hand-tied tassels',
      'Raw sandalwood beads with brass prayer counter',
      'Custom wax-sealed calligraphed letter on handmade paper',
    ],
    materials: 'Sheesham Wood, Chanderi Silk, Solid Brass, Silver Wash',
    availability: 'Limited Edition · 50 Pieces Annually',
    image: '/src/assets/images/hamper_marigold_brass_luxury_1790863902630.jpg',
  },
  {
    id: 'saffron-terracotta',
    name: 'The Saffron & Terracotta Casket',
    edition: 'Harvest Edition',
    price: '₹14,200',
    description: 'Celebrating the earth of Rajasthan and Kashmir, combining unglazed red terracotta with etched brass filigree and organic culinary delights.',
    contents: [
      'Sun-dried Kashmiri walnuts in hand-painted terracotta jar',
      'Wild forest multi-flora honey from Corbett reserves',
      'Handmade brass honey dipper and tea strainer',
      'First-flush organic Darjeeling white tea in airtight brass tin',
      'Miniature block-print bookmark with natural madder dye',
    ],
    materials: 'Unglazed Terracotta, Etched Brass, Natural Jute',
    availability: 'In Stock · Dispatches in 48 Hours',
    image: '/src/assets/images/hamper_marigold_brass_luxury_1790863902630.jpg',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'singhania',
    quote: 'Kalaantara did not merely design our wedding; they built a temporary kingdom that felt intimate, poetic, and steeped in our grandparents’ living traditions. The absence of plastic and synthetic flowers made the air smell of real earth, tuberose, and rain.',
    client: 'Radhika & Dev Singhania',
    location: 'Udaipur Palace Celebration',
    year: 'Winter 2025',
    event: 'Three-Day Wedding Immersion',
  },
  {
    id: 'varma',
    quote: 'Their refusal to use standard cookie-cutter stage setups turned our Sangeet into something out of an avant-garde Indian art retrospective. Kalaantara’s lighting and hand-crafted scenography made every corner feel like a classical painting.',
    client: 'Mira & Kabir Varma',
    location: 'Jaipur Haveli Soirée',
    year: 'Spring 2026',
    event: 'Courtyard Musical Baithak',
  },
  {
    id: 'mehta',
    quote: 'The wedding hampers and handmade calligraphy invites were so exquisite that our guests kept the brass boxes as family heirlooms. Kalaantara represents the finest modern Indian aesthetic consciousness.',
    client: 'Dr. Alistair & Sanjana Mehta',
    location: 'Delhi Farmstead Gathering',
    year: 'Autumn 2025',
    event: 'Intimate Ceremony & Gifting Suite',
  },
];

export const FAQS = [
  {
    question: 'How far in advance should we commission Kalaantara for a celebration?',
    answer: 'Given our principal-led bespoke approach and hand-curated craft guilds, we accept only 12 full celebration commissions per calendar year. We recommend initiating conversations 6 to 12 months in advance.',
  },
  {
    question: 'Do you work internationally outside of India?',
    answer: 'Yes. While our primary ateliers are in Jaipur and New Delhi, our creative principals frequently design celebrations across Lake Como, Muscat, Dubai, London, and Kenya, dispatching our artisan guilds and textiles globally.',
  },
  {
    question: 'What is your sustainability and zero-waste philosophy?',
    answer: 'We operate with a strict Zero-Floral-Foam mandate. All floral installations use native blooms composted with local agricultural partners after events. Packaging uses recycled rag cotton, reusable brass caskets, and organic vegetable dyes.',
  },
  {
    question: 'Can hampers be customized for corporate or personal gifting?',
    answer: 'Each hamper collection can be tailored with bespoke family monograms, custom fragrance formulations, and specific artisanal pairings for orders of 25 pieces or more.',
  },
];
