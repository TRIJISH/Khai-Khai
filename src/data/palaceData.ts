import type { MenuDish } from '../utils/menuFilter';

export const PALACE_IMAGES = {
  palaceDining: '/src/assets/images/hero_palace_dining_1795887373456.jpg',
  weddingBanquet: '/src/assets/images/royal_wedding_banquet_1795887374109.jpg',
  bengaliFeast: '/src/assets/images/bengali_royal_feast_1795887374883.jpg',
  colonialBar: '/src/assets/images/colonial_royal_bar_1795887375667.jpg',
  jaminiRoyArt: '/src/assets/images/jamini_roy_art_panel_1795887376889.jpg',
  buffetClub: '/src/assets/images/royal_buffet_club_1795887376223.jpg',
} as const;

export interface FloorHotspot {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  detail: string;
}

export interface FloorInfo {
  slug: 'reception' | 'restaurant' | 'bar' | 'wedding-hall' | 'club-buffet';
  path: string;
  floorLevel: string;
  name: string;
  bengaliTitle: string;
  headline: string;
  subtitle: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  capacityLabel: string;
  hoursLabel: string;
  highlights: string[];
  hotspots: FloorHotspot[];
}

export const FLOORS: FloorInfo[] = [
  {
    slug: 'reception',
    path: '/reception',
    floorLevel: 'Ground Floor',
    name: 'Reception',
    bengaliTitle: 'অভ্যর্থনা কক্ষ',
    headline: 'A Royal Bengali Palace Entrance',
    subtitle: 'Hand-drawn rice-paste alpona, antique Burma teak, and Zamindari warmth.',
    description:
      'Step beneath the grand crystal chandelier into a foyer shaped after Kolkata’s historic rajbaris. Freshly drawn courtyard alponas welcome every guest alongside our carved teak concierge desk, brass urulis, and an intimate waiting parlour framed by Jamini Roy folk-modernist works.',
    heroImage: PALACE_IMAGES.palaceDining,
    heroAlt: 'KHAI KHAI Ground Floor palace reception foyer with carved teak pillars and chandelier',
    capacityLabel: '28 Lounge Seats',
    hoursLabel: '08:00 AM – 11:30 PM',
    highlights: [
      'Hand-carved Burma teak reception & concierge desk',
      'Fresh daily rice-paste Alpona threshold patterns',
      'Crystal chandelier & heritage brass uruli foyer',
      'Private waiting parlour with welcome Darjeeling brew',
      'Dedicated table, banquet & valet assistance',
      'Original Jamini Roy-tradition welcome gallery',
    ],
    hotspots: [
      {
        id: 'rec-chandelier',
        label: 'Grand Chandelier Foyer',
        xPercent: 50,
        yPercent: 24,
        detail: 'Cut-crystal tiered chandelier illuminating the central Zamindari colonnade.',
      },
      {
        id: 'rec-concierge',
        label: 'Teak Concierge Desk',
        xPercent: 26,
        yPercent: 64,
        detail: 'Dedicated hospitality hosts managing dining, bar, and private banquet arrivals.',
      },
      {
        id: 'rec-alpona',
        label: 'Alpona Threshold',
        xPercent: 72,
        yPercent: 78,
        detail: 'Ceremonial white rice-paste lotus and shankha floor motifs refreshed every morning.',
      },
    ],
  },
  {
    slug: 'restaurant',
    path: '/restaurant',
    floorLevel: 'First Floor',
    name: 'Royal Restaurant',
    bengaliTitle: 'রাজকীয় ভোজনশালা',
    headline: 'Authentic Bengali Fine Dining',
    subtitle: 'Kansa thalis, riverine hilsa, and heirloom recipes of North Kolkata and East Bengal.',
    description:
      'Our flagship dining hall celebrates Bengal’s dual culinary soul—the refined spice restraint of North Kolkata’s old bonedi houses and the bold mustard-and-riverine mastery of East Bengal. Every course is presented on hand-hammered kansa brassware amid crimson velvet and warm candlelight.',
    heroImage: PALACE_IMAGES.bengaliFeast,
    heroAlt: 'Royal Bengali kansa thali with Shorshe Ilish, Kosha Mangsho, Daab Chingri, and Mishti Doi',
    capacityLabel: '140 Dining Covers · 3 Private Rooms',
    hoursLabel: '12:00 PM – 11:30 PM',
    highlights: [
      'Hammered kansa thali service for families & couples',
      'Private Zamindar Dining Chambers for 8 to 20 guests',
      'North Kolkata & East Bengal regional kitchens',
      'Live seasonal hilsa & winter nolen gur specials',
      'Dedicated Bengali mishti & artisanal dessert trolley',
      'Curated Jamini Roy tempera panels lining the colonnade',
    ],
    hotspots: [
      {
        id: 'res-thali',
        label: 'Kansa Thali Table',
        xPercent: 48,
        yPercent: 56,
        detail: 'Traditional hand-hammered brassware holding steamed hilsa, kosha mangsho, and luchi.',
      },
      {
        id: 'res-daab',
        label: 'Daab Chingri Vessel',
        xPercent: 28,
        yPercent: 36,
        detail: 'King prawns slow-steamed in tender green coconut with mustard and malai.',
      },
      {
        id: 'res-mishti',
        label: 'Earthen Mishti Doi',
        xPercent: 75,
        yPercent: 76,
        detail: 'Slow-caramelised sweet yoghurt set overnight in porous terracotta pots.',
      },
    ],
  },
  {
    slug: 'bar',
    path: '/bar',
    floorLevel: 'Second Floor',
    name: 'The Royal Bar',
    bengaliTitle: 'সাহেবি পানশালা',
    headline: 'Colonial Bengal, After Dark',
    subtitle: 'Polished mahogany, antique brass, oxblood leather, and botanical elixirs.',
    description:
      'Inspired by the storied gentlemen’s clubs and drawing rooms of nineteenth-century Calcutta, the Second Floor pairs dark carved mahogany arches with amber table lamps, tufted crimson leather armchairs, and a bespoke menu of botanical mocktails, heritage pours, and Bengali bar plates.',
    heroImage: PALACE_IMAGES.colonialBar,
    heroAlt: 'KHAI KHAI Second Floor colonial Bengal luxury bar with mahogany counter and crimson leather armchairs',
    capacityLabel: '64 Lounge Seats · 2 Alcoves',
    hoursLabel: '05:00 PM – 01:00 AM',
    highlights: [
      'Backlit mahogany apothecary bar with brass footrail',
      'Signature Gondhoraj & Aam Pora zero-proof botanicals',
      'Tufted oxblood leather club chairs & marble tables',
      'Private veiled alcoves for unhurried conversation',
      'Artisanal Bengali small plates & cutlet pairings',
      'Guests of legal drinking age only · Responsible service',
    ],
    hotspots: [
      {
        id: 'bar-counter',
        label: 'Mahogany Bar Counter',
        xPercent: 25,
        yPercent: 44,
        detail: 'Hand-rubbed Burma teak and brass counter featuring small-batch infusions and crystalware.',
      },
      {
        id: 'bar-alcove',
        label: 'Leather Club Parlour',
        xPercent: 62,
        yPercent: 68,
        detail: 'Deep crimson tufted leather seating beneath carved colonial archways.',
      },
      {
        id: 'bar-arch',
        label: 'Carved Drawing Room',
        xPercent: 56,
        yPercent: 28,
        detail: 'Intimate rear parlour overlooking the heritage street lamps below.',
      },
    ],
  },
  {
    slug: 'wedding-hall',
    path: '/wedding-hall',
    floorLevel: 'Third Floor',
    name: 'Wedding & Banquet Hall',
    bengaliTitle: 'বিবাহ ও উৎসব মহল',
    headline: 'A Royal Bengali Wedding Destination',
    subtitle: 'Chandeliered splendour for Biye, Bou Bhat, receptions, and landmark celebrations.',
    description:
      'Designed around the ceremonial grandeur of a traditional Bengali wedding, our Third Floor banquet hall combines soaring arched colonnades, tiered crystal chandeliers, custom bridal mandap stages, and full-palace hospitality for weddings, engagements, anniversaries, and corporate galas.',
    heroImage: PALACE_IMAGES.weddingBanquet,
    heroAlt: 'KHAI KHAI Third Floor royal Bengali wedding banquet hall with floral mandap and crystal chandeliers',
    capacityLabel: '450 Seated · 700 Floating Guests',
    hoursLabel: 'Custom Ceremonial & Event Slots',
    highlights: [
      'Grand arched hall with tiered crystal chandeliers',
      'Custom Bengali Biye, Bor-Konay & Bou Bhat stage design',
      'Dedicated bridal & groom green rooms with private access',
      'Live shehnai balcony & acoustic stage engineering',
      'Full royal Bengali banquet kitchen on-floor',
      'Flexible configurations for corporate & milestone galas',
    ],
    hotspots: [
      {
        id: 'wed-mandap',
        label: 'Ceremonial Mandap Stage',
        xPercent: 50,
        yPercent: 48,
        detail: 'Hand-draped ivory silk and deep red velvet stage crowned with fresh marigold garlands.',
      },
      {
        id: 'wed-chandeliers',
        label: 'Crystal Canopy',
        xPercent: 50,
        yPercent: 18,
        detail: 'Twin heritage chandeliers casting warm golden light across the ceremonial aisle.',
      },
      {
        id: 'wed-dining',
        label: 'Banquet Tables',
        xPercent: 24,
        yPercent: 78,
        detail: 'Seated candlelit round dining tables dressed with brass candelabras and floral centrepieces.',
      },
    ],
  },
  {
    slug: 'club-buffet',
    path: '/club-buffet',
    floorLevel: 'Fourth Floor',
    name: 'Club & Buffet',
    bengaliTitle: 'রাজকীয় বুফে ও প্রাইভেট ক্লাব',
    headline: 'Royal Buffet & Exclusive Club',
    subtitle: 'Lavish copper-handi Bengali buffets by day; a private cultural sanctuary by night.',
    description:
      'Spanning the crown of the palace, the Fourth Floor houses two complementary worlds: the Royal Buffet Pavilion with gleaming brass handis, live luchi and pitha stations, and seasonal food festivals, alongside the Exclusive Club—an intimate sanctuary of carved jali screens, live classical evenings, and member privileges.',
    heroImage: PALACE_IMAGES.buffetClub,
    heroAlt: 'KHAI KHAI Fourth Floor royal Bengali buffet counter with brass handis, alpona floor art, and club lounge',
    capacityLabel: '160 Buffet Covers · 55 Club Seats',
    hoursLabel: 'Buffet 08:00 AM – 10:30 PM · Club until Midnight',
    highlights: [
      'Breakfast, Lunch, Dinner & Weekend Bengali Heritage Buffets',
      'Live Luchi, Telebhaja, Roll & Winter Pitha counters',
      'Hand-drawn white Alpona courtyard walkways',
      'Carved wooden jali screens dividing the Private Club',
      'Weekly Rabindra Sangeet, Baul & Sitar acoustic evenings',
      'Private membership & exclusive salon bookings',
    ],
    hotspots: [
      {
        id: 'club-handi',
        label: 'Copper Handi Gallery',
        xPercent: 72,
        yPercent: 62,
        detail: 'Marble service counter lined with slow-simmering hammered brass and copper handis.',
      },
      {
        id: 'club-alpona',
        label: 'Alpona Promenade',
        xPercent: 32,
        yPercent: 80,
        detail: 'Hand-painted traditional rice-paste border guiding guests from the buffet to the club.',
      },
      {
        id: 'club-lounge',
        label: 'Jali Private Club',
        xPercent: 22,
        yPercent: 52,
        detail: 'Screened crimson and ochre velvet lounge reserved for club members and private salons.',
      },
    ],
  },
];

export const BENGALI_MENU: MenuDish[] = [
  {
    id: 'maharaja-thali',
    name: 'Maharaja Zamindari Thali',
    bengaliName: 'মহারাজা জমিদারি থালি',
    category: 'Traditional Thali',
    secondaryCategories: ['Chef Specials'],
    dietary: 'Non-Veg',
    priceLabel: '₹ 2,450',
    description:
      'A royal progression on hammered kansa: Luchi, Cholar Dal, Shukto, Jhuri Aloo Bhaja, Shorshe Ilish, Kosha Mangsho, Chingri Malai Curry, Kancha Aamer Chutney, and Mishti Doi.',
    heritageNote: 'Served in 11 traditional brass bowls',
    isChefSpecial: true,
  },
  {
    id: 'shakahari-thali',
    name: 'Shakahari Rajbarir Thali',
    bengaliName: 'শাকাহারি রাজবাড়ির থালি',
    category: 'Traditional Thali',
    secondaryCategories: ['Vegetarian'],
    dietary: 'Veg',
    priceLabel: '₹ 1,650',
    description:
      'Pure vegetarian royal feast: Gondhoraj Lebu, Shukto, Bhaja Muger Dal, Begun Bhaja, Chanar Dalna, Dhokar Dalna, Aloo Posto, Basanti Pulao, and Nolen Gurer Payesh.',
    heritageNote: 'Prepared in separate heirloom kitchen',
  },
  {
    id: 'shorshe-ilish',
    name: 'Shorshe Ilish Bhapa',
    bengaliName: 'সর্ষে ইলিশ ভাপা',
    category: 'East Bengal',
    secondaryCategories: ['Fish & Seafood', 'Chef Specials'],
    dietary: 'Non-Veg',
    priceLabel: '₹ 1,550',
    description:
      'Silver Padma-style hilsa steaks marinated in black-and-yellow stone-ground mustard, cold-pressed mustard oil, and green chillies, steamed inside tender banana leaf.',
    heritageNote: 'East Bengal riverine masterpiece',
    isChefSpecial: true,
  },
  {
    id: 'kosha-mangsho',
    name: 'North Kolkata Kosha Mangsho',
    bengaliName: 'কষা মাংস',
    category: 'North Kolkata',
    secondaryCategories: ['Mutton & Chicken', 'Chef Specials'],
    dietary: 'Non-Veg',
    priceLabel: '₹ 1,280',
    description:
      'Bone-in Bengal goat slow-bhuna for four hours in caramelised onions, garlic, yoghurt, and whole garam masala until glossy and deeply aromatic.',
    heritageNote: 'Paired with hand-rolled Luchi or Radhaballavi',
    isChefSpecial: true,
  },
  {
    id: 'daab-chingri',
    name: 'Daab Chingri',
    bengaliName: 'ডাব চিংড়ি',
    category: 'Fish & Seafood',
    secondaryCategories: ['Chef Specials'],
    dietary: 'Non-Veg',
    priceLabel: '₹ 1,420',
    description:
      'Jumbo freshwater bagda prawns gently poached inside a whole tender green coconut with fresh coconut cream, kasundi mustard, and aromatic spices.',
    heritageNote: 'Signature table-side coconut presentation',
    isChefSpecial: true,
  },
  {
    id: 'bhetki-paturi',
    name: 'Kolkatar Bhetki Paturi',
    bengaliName: 'ভেটকি পাতুরি',
    category: 'North Kolkata',
    secondaryCategories: ['Fish & Seafood'],
    dietary: 'Non-Veg',
    priceLabel: '₹ 1,180',
    description:
      'Wild-caught Calcutta bhetki fillet coated in freshly grated coconut, mustard paste, and raw mustard oil, wrapped in fire-singed banana leaf.',
    heritageNote: 'Classic bonedi barir banquet starter',
  },
  {
    id: 'chitol-muitha',
    name: 'Chitol Macher Muitha',
    bengaliName: 'চিতল মাছের মুইঠ্যা',
    category: 'East Bengal',
    secondaryCategories: ['Fish & Seafood'],
    dietary: 'Non-Veg',
    priceLabel: '₹ 1,320',
    description:
      'Hand-whipped featherback fish dumplings simmered in a rich roasted tomato, ginger, and ghee-finished shahi gravy.',
    heritageNote: 'Dhaka & Faridpur family heirloom',
  },
  {
    id: 'ilish-pulao',
    name: 'Shahi Ilish Pulao',
    bengaliName: 'শাহী ইলিশ পোলাও',
    category: 'Chef Specials',
    secondaryCategories: ['East Bengal', 'Fish & Seafood'],
    dietary: 'Non-Veg',
    priceLabel: '₹ 1,680',
    description:
      'Aged Gobindobhog rice infused with hilsa drippings, rosewater, crispy birista shallots, and whole mace, cradling gently braised hilsa fillets.',
    heritageNote: 'Available across lunch and dinner',
    isChefSpecial: true,
  },
  {
    id: 'dakbungalow-chicken',
    name: 'Chicken Dakbungalow',
    bengaliName: 'চিকেন ডাকবাংলো',
    category: 'Mutton & Chicken',
    secondaryCategories: ['North Kolkata'],
    dietary: 'Non-Veg',
    priceLabel: '₹ 980',
    description:
      'Country chicken simmered with crisp-fried heritage potatoes, boiled farm egg, freshly pounded pepper, and caramelised onion jus.',
    heritageNote: 'Colonial-era Bengal circuit house classic',
  },
  {
    id: 'kochi-pathar-jhol',
    name: 'Kochi Pathar Jhol',
    bengaliName: 'কচি পাঁঠার ঝোল',
    category: 'Mutton & Chicken',
    dietary: 'Non-Veg',
    priceLabel: '₹ 1,190',
    description:
      'Sunday afternoon light mutton curry with golden-fried Chandramukhi potatoes, whole black cardamom, and fragrant ghee.',
    heritageNote: 'Best enjoyed with steamed Gobindobhog rice',
  },
  {
    id: 'kabiraji-cutlet',
    name: 'Mutton Kabiraji Cutlet',
    bengaliName: 'মাটন কবিরাজি কাটলেট',
    category: 'North Kolkata',
    secondaryCategories: ['Mutton & Chicken'],
    dietary: 'Non-Veg',
    priceLabel: '₹ 780',
    description:
      'Spiced minced mutton steak veiled in a lacy, crisp-fried beaten egg net, served alongside house kasundi and pickled radish.',
    heritageNote: 'Iconic North Kolkata cabin heritage',
  },
  {
    id: 'aloo-posto',
    name: 'Biuili Dal & Jhinge Aloo Posto',
    bengaliName: 'বিউলির ডাল ও আলু পোস্ত',
    category: 'Vegetarian',
    dietary: 'Veg',
    priceLabel: '₹ 640',
    description:
      'Velvety poppy-seed curry of potato and ridge gourd, paired with fennel-scented biuli dal and raw mustard oil.',
    heritageNote: 'Timeless Bankura & Birbhum comfort',
  },
  {
    id: 'mochar-ghonto',
    name: 'Niramish Mochar Ghonto',
    bengaliName: 'নিরামিষ মোচার ঘণ্ট',
    category: 'Vegetarian',
    secondaryCategories: ['North Kolkata'],
    dietary: 'Veg',
    priceLabel: '₹ 690',
    description:
      'Hand-cleaned banana blossoms slow-cooked with roasted Bengal gram, toasted coconut slivers, and fragrant bhaja moshla.',
    heritageNote: 'Prepared through three hours of hand prep',
  },
  {
    id: 'chanar-dalna',
    name: 'Niramish Chanar Dalna',
    bengaliName: 'নিরামিষ ছানার ডালনা',
    category: 'Vegetarian',
    dietary: 'Veg',
    priceLabel: '₹ 720',
    description:
      'House-churned cottage cheese dumplings pan-seared in ghee and folded into a ginger-cumin tomato gravy with sweet green peas.',
    heritageNote: 'Traditional no-onion no-garlic preparation',
  },
  {
    id: 'cholar-dal-radhaballavi',
    name: 'Narkel Diye Cholar Dal & Radhaballavi',
    bengaliName: 'নারকেল দিয়ে ছোলার ডাল ও রাধাবল্লভী',
    category: 'North Kolkata',
    secondaryCategories: ['Vegetarian'],
    dietary: 'Veg',
    priceLabel: '₹ 580',
    description:
      'Split Bengal gram studded with fried coconut shards and golden raisins, accompanied by three spiced urad-dal stuffed puris.',
    heritageNote: 'Festive Zamindari breakfast & evening classic',
  },
  {
    id: 'mishti-doi',
    name: 'Nolen Gurer Mishti Doi',
    bengaliName: 'নলেন গুড়ের মিষ্টি দই',
    category: 'Desserts & Mishti',
    dietary: 'Veg',
    priceLabel: '₹ 380',
    description:
      'Reduced buffalo milk sweetened with smoky winter date-palm jaggery and cultured in hand-thrown earthen bhanrs.',
    heritageNote: 'Set fresh every morning',
  },
  {
    id: 'baked-rasogolla',
    name: 'Kesar Baked Rasogolla',
    bengaliName: 'বেকড রসগোল্লা',
    category: 'Desserts & Mishti',
    secondaryCategories: ['Chef Specials'],
    dietary: 'Veg',
    priceLabel: '₹ 440',
    description:
      'Feather-light chana spheres baked under saffron-cardamom khoya cream until blistered golden at the rim.',
    heritageNote: 'Served warm in copper ramekins',
    isChefSpecial: true,
  },
  {
    id: 'patishapta-platter',
    name: 'Patishapta & Jolbhora Sandesh',
    bengaliName: 'পাটিসাপটা ও জলভরা সন্দেশ',
    category: 'Desserts & Mishti',
    dietary: 'Veg',
    priceLabel: '₹ 520',
    description:
      'Delicate rice-flour crepes filled with coconut-kheer fudge alongside rosewater-filled Chandannagar Jolbhora sandesh.',
    heritageNote: 'Seasonal winter harvest tribute',
  },
];

export interface BeverageItem {
  id: string;
  name: string;
  bengaliName: string;
  type: 'Signature Mocktail' | 'Non-Alcoholic Infusion' | 'Heritage Reserve' | 'Bar Pairing';
  priceLabel: string;
  description: string;
  pairingNote: string;
}

export const BAR_BEVERAGES: BeverageItem[] = [
  {
    id: 'gondhoraj-fizz',
    name: 'Gondhoraj & Smoked Ginger Fizz',
    bengaliName: 'গন্ধরাজ আদা ফিজ',
    type: 'Signature Mocktail',
    priceLabel: '₹ 420',
    description: 'Freshly zested Bengal Gondhoraj lime, charred ginger cordial, wildflower honey, and chilled sparkling water.',
    pairingNote: 'Pairs with Mutton Kabiraji Cutlet',
  },
  {
    id: 'aam-pora-royale',
    name: 'Aam Pora Shorbot Royale',
    bengaliName: 'আম পোড়া সরবত',
    type: 'Signature Mocktail',
    priceLabel: '₹ 390',
    description: 'Wood-roasted raw green mango pulp whisked with toasted cumin, black salt, mint leaf, and crushed ice.',
    pairingNote: 'Pairs with Bhetki Fingers',
  },
  {
    id: 'darjeeling-mist',
    name: 'Darjeeling First Flush Cold Mist',
    bengaliName: 'দার্জিলিং ফার্স্ট ফ্লাশ',
    type: 'Non-Alcoholic Infusion',
    priceLabel: '₹ 460',
    description: '24-hour cold-steeped Margaret’s Hope estate tea layered with cardamom blossom and white peach essence.',
    pairingNote: 'Pairs with Kaju Posto Crisp',
  },
  {
    id: 'tamarind-cooler',
    name: 'Kacha Lanka & Tetul Elixir',
    bengaliName: 'কাঁচা লঙ্কা তেঁতুল',
    type: 'Signature Mocktail',
    priceLabel: '₹ 410',
    description: 'Sun-aged Bengal tamarind reduction balanced with crushed green bird’s eye chilli and palm jaggery rim.',
    pairingNote: 'Pairs with Chitol Cutlet Skewers',
  },
  {
    id: 'colonial-single-malt',
    name: 'Zamindar’s Cask & Heritage Spirits',
    bengaliName: 'জমিদারি রিজার্ভ',
    type: 'Heritage Reserve',
    priceLabel: 'Menu on Request',
    description: 'Curated single malts, small-batch botanical gins, and vintage reserve pours served over hand-cut crystal ice.',
    pairingNote: 'Served strictly to guests of legal drinking age',
  },
  {
    id: 'bar-bites-platter',
    name: 'Royal Lounge Tasting Board',
    bengaliName: 'পানশালার সান্ধ্য ভোজ',
    type: 'Bar Pairing',
    priceLabel: '₹ 1,350',
    description: 'Bhetki fish fingers with house kasundi, slow-spiced mutton galouti on miniature luchi, and roasted cashew-posto crisps.',
    pairingNote: 'Designed for two lounge guests',
  },
];

export interface WeddingSetup {
  id: string;
  title: string;
  bengaliTitle: string;
  capacity: string;
  configuration: string;
  description: string;
  highlights: string[];
}

export const WEDDING_SETUPS: WeddingSetup[] = [
  {
    id: 'grand-biye',
    title: 'The Grand Bengali Biye & Mandap',
    bengaliTitle: 'শুভ বিবাহ ও ছাঁদনাতলা',
    capacity: 'Up to 450 Seated · 700 Floating',
    configuration: 'Elevated Bridal Mandap + Banquet Dining Aisles',
    description:
      'A classic Zamindari courtyard hall dressed in warm ivory silk, deep red velvet drapes, marigold torans, and traditional courtyard alpona beneath twin crystal chandeliers.',
    highlights: [
      'Traditional Chadnatola canopy & Shankha-Uludhwani acoustic framing',
      'Custom floral choreography in marigold, rajnigandha, and crimson rose',
      'Dedicated Bor-Konay green suites with private elevator access',
    ],
  },
  {
    id: 'bou-bhat',
    title: 'Bou Bhat & Royal Reception',
    bengaliTitle: 'বৌভাত ও প্রীতিভোজ',
    capacity: 'Up to 500 Banquet · 700 Cocktail Flow',
    configuration: 'Royal Stage + Multi-Station Feast Hall',
    description:
      'Sweeping candlelit round banquet tables paired with a grand arched reception stage and continuous silver-and-kansa feast service by our First Floor master chefs.',
    highlights: [
      'Bespoke multi-course sit-down or copper-handi royal buffet service',
      'Live Mishti & Paan-e-Banaras heritage welcome counters',
      'Architectural chandelier dimming & warm spotlight staging',
    ],
  },
  {
    id: 'intimate-milestones',
    title: 'Ashirbad, Engagements & Corporate Galas',
    bengaliTitle: 'আশীর্বাদ ও রাজকীয় অনুষ্ঠান',
    capacity: '80 to 220 Seated Guests',
    configuration: 'Partitioned Salon or Theatre-Style Plenary',
    description:
      'Acoustic teak dividers transform the hall for intimate Ashirbad blessings, milestone anniversaries, birthdays, and executive board dinners with tailored hospitality.',
    highlights: [
      'Empty architectural hall option for bespoke wedding planners',
      'Concealed heritage projection & ambient classical sound system',
      'Dedicated banquet captain and valet courtyard coordination',
    ],
  },
];

export interface BuffetSession {
  id: string;
  name: string;
  bengaliName: string;
  timing: string;
  price: string;
  highlights: string;
}

export const BUFFET_SESSIONS: BuffetSession[] = [
  {
    id: 'breakfast',
    name: 'Morning Rajbari Breakfast',
    bengaliName: 'প্রাতরাশ',
    timing: '08:00 AM – 10:30 AM',
    price: '₹ 850 per guest',
    highlights: 'Live Luchi & Cholar Dal, Kochuri, Hing-er Aloor Dum, Fresh Mishti, and Darjeeling First Flush.',
  },
  {
    id: 'lunch',
    name: 'Royal Midday Buffet',
    bengaliName: 'মধ্যাহ্নভোজ',
    timing: '12:30 PM – 03:30 PM',
    price: '₹ 1,490 per guest',
    highlights: '18 traditional Bengali courses, live river-fish tawa counter, bhaja bar, and earthen-pot desserts.',
  },
  {
    id: 'dinner',
    name: 'Grand Evening Feast',
    bengaliName: 'নৈশভোজ',
    timing: '07:00 PM – 10:30 PM',
    price: '₹ 1,690 per guest',
    highlights: 'Shahi biryanis, slow-cooked Kosha Mangsho, live pitha & chaat stations, and warm Baked Rasogolla.',
  },
  {
    id: 'weekend-festival',
    name: 'Weekend Bengali Festival Spread',
    bengaliName: 'উৎসবের মহাভোজ',
    timing: 'Sat & Sun · 12:30 PM – 10:30 PM',
    price: '₹ 1,890 per guest',
    highlights: 'Seasonal Hilsa, Crab, or Nolen Gur festival stations curated with live folk acoustic recitals.',
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Weddings' | 'Restaurant & Cuisine' | 'Palace & Bar' | 'Art & Alpona';
  src?: string;
  artworkVariant?: 'pujarinis' | 'baul' | 'bankura-horse';
  caption: string;
  floorTag: string;
  aspect: 'wide' | 'tall' | 'square';
}

export const GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: 'gal-wedding-main',
    title: 'Grand Ceremonial Mandap & Chandeliers',
    category: 'Weddings',
    src: PALACE_IMAGES.weddingBanquet,
    caption: 'Third Floor Wedding Hall prepared for a traditional Bengali Biye beneath twin tiered crystal chandeliers.',
    floorTag: 'Third Floor · Wedding Hall',
    aspect: 'wide',
  },
  {
    id: 'gal-palace-dining',
    title: 'The Zamindari Dining Colonnade',
    category: 'Restaurant & Cuisine',
    src: PALACE_IMAGES.palaceDining,
    caption: 'Carved Burma teak pillars, crimson velvet seating, and hammered brass place settings bathed in evening candlelight.',
    floorTag: 'First Floor · Royal Restaurant',
    aspect: 'wide',
  },
  {
    id: 'gal-bengali-feast',
    title: 'Maharaja Kansa Thali Spread',
    category: 'Restaurant & Cuisine',
    src: PALACE_IMAGES.bengaliFeast,
    caption: 'Shorshe Ilish on banana leaf, Daab Chingri, Kosha Mangsho, golden Luchi, and terracotta Mishti Doi.',
    floorTag: 'First Floor · Royal Restaurant',
    aspect: 'square',
  },
  {
    id: 'gal-jamini-tempera',
    title: 'Kalighat & Bankura Dancers (Tempera)',
    category: 'Art & Alpona',
    src: PALACE_IMAGES.jaminiRoyArt,
    caption: 'Museum-framed folk-modernist tempera on hand-woven ivory cloth in the Jamini Roy tradition, hung in our heritage corridor.',
    floorTag: 'Ground & First Floor Galleries',
    aspect: 'square',
  },
  {
    id: 'gal-colonial-bar',
    title: 'The Royal Bar at Dusk',
    category: 'Palace & Bar',
    src: PALACE_IMAGES.colonialBar,
    caption: 'Polished mahogany bar counter, brass footrails, and oxblood leather club chairs inspired by historic Calcutta.',
    floorTag: 'Second Floor · The Royal Bar',
    aspect: 'wide',
  },
  {
    id: 'gal-buffet-alpona',
    title: 'Copper Handis & Courtyard Alpona',
    category: 'Palace & Bar',
    src: PALACE_IMAGES.buffetClub,
    caption: 'Hand-drawn white rice-paste Alpona floor borders leading from our brass buffet vessels to the jali-screened Private Club.',
    floorTag: 'Fourth Floor · Club & Buffet',
    aspect: 'wide',
  },
  {
    id: 'gal-svg-pujarinis',
    title: 'Three Pujarinis in Crimson & Ochre',
    category: 'Art & Alpona',
    artworkVariant: 'pujarinis',
    caption: 'Bold calligraphic lamp-black line work with flat earth crimson and yellow ochre pigments celebrating Bengali devotional grace.',
    floorTag: 'Reception Heritage Alcove',
    aspect: 'tall',
  },
  {
    id: 'gal-svg-baul',
    title: 'Baul Minstrel with Ektara',
    category: 'Art & Alpona',
    artworkVariant: 'baul',
    caption: 'Folk-modernist tribute to Bengal’s wandering mystic singers, echoing the evening acoustics of our Fourth Floor Club.',
    floorTag: 'Fourth Floor · Exclusive Club',
    aspect: 'tall',
  },
  {
    id: 'gal-svg-bankura',
    title: 'Sacred Bankura Steed & Lotus',
    category: 'Art & Alpona',
    artworkVariant: 'bankura-horse',
    caption: 'Terracotta Bishnupur silhouette paired with traditional conch and lotus motifs from Bengal’s folk craft heritage.',
    floorTag: 'Third Floor · Wedding Foyer',
    aspect: 'tall',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Hosting our daughter’s Biye and Bou Bhat on the Third Floor felt like welcoming five hundred relatives into an ancestral Sovabazar rajbari—every kansa thali arrived piping hot, and the floral mandap left everyone speechless.',
    author: 'Subhankar & Nandini Sen',
    occasion: 'Royal Wedding & Reception · 420 Guests',
  },
  {
    id: 't2',
    quote:
      'From the rice-paste alpona at the Reception to the Shorshe Ilish upstairs and a quiet Gondhoraj fizz in the Second Floor leather lounge, Khai Khai treats Bengali hospitality as high art.',
    author: 'Dr. Debashish Roychowdhury',
    occasion: 'Private Dining & Club Member',
  },
  {
    id: 't3',
    quote:
      'Rarely do you find a restaurant that honours Jamini Roy’s painterly restraint alongside genuine East Bengal and North Kolkata heirloom dishes without cutting a single corner.',
    author: 'Meenakshi Chatterjee',
    occasion: 'Cultural Patron & Sunday Feast Guest',
  },
];
