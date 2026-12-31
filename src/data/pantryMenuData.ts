export type BeverageCategory =
  | 'Specialty Pour-Over & Espresso'
  | 'Herbal & Ayurvedic Infusions'
  | 'Collagen & Radiance Elixirs'
  | 'Champagne & Sparkling Spritz (Complimentary VIP)';

export interface PantryBeverageItem {
  id: string;
  name: string; // e.g. "Kashmiri Saffron Kahwa with Almond Slivers"
  category: BeverageCategory;
  description: string;
  ingredients: string[];
  dietaryTags: ('Vegan' | 'Keto' | 'Caffeine-Free' | 'Dairy-Free' | 'Contains Tree Nuts')[];
  brewTimeMinutes: number;
  isComplimentaryForVIP: boolean;
  standardPriceINR: number; // 0 for complimentary or menu tariff
}

export interface BaristaOrderTicket {
  id: string;
  ticketNumber: string; // e.g. "BAR-084"
  customerName: string;
  deliveryLocation: string; // e.g. "Master Styling Chair #3", "Alma Soprano Laser Suite", "Nail Bar #1"
  items: {
    beverageName: string;
    customization: string; // e.g. "Oat milk, zero sugar", "Extra saffron strands"
    quantity: number;
  }[];
  orderedAt: string;
  status: 'brewing' | 'dispatched_to_chair' | 'delivered';
  baristaName: string;
}

export const SANCTUARY_BEVERAGE_MENU: PantryBeverageItem[] = [
  {
    id: 'bev-01',
    name: 'Kashmiri Saffron Kahwa with Crushed Green Almonds',
    category: 'Herbal & Ayurvedic Infusions',
    description: 'Slow-brewed green tea infused with real Kashmiri Mongra saffron, cinnamon bark, cardamom, and toasted almond flakes.',
    ingredients: ['Kashmiri Mongra Saffron', 'Green Tea Leaves', 'Green Cardamom', 'Cinnamon Stick', 'Mamra Almond Slivers'],
    dietaryTags: ['Vegan', 'Keto', 'Contains Tree Nuts'],
    brewTimeMinutes: 5,
    isComplimentaryForVIP: true,
    standardPriceINR: 450,
  },
  {
    id: 'bev-02',
    name: 'Blue Tokai Single-Origin Arabica Pour-Over (Attikan Estate)',
    category: 'Specialty Pour-Over & Espresso',
    description: 'Manual V60 pour-over showcasing notes of dark chocolate, fig, and roasted hazelnut. Brewed with 93°C reverse osmosis water.',
    ingredients: ['Attikan Estate Specialty Arabica', 'Artisanal Mineral Water'],
    dietaryTags: ['Vegan', 'Keto', 'Dairy-Free'],
    brewTimeMinutes: 4,
    isComplimentaryForVIP: true,
    standardPriceINR: 380,
  },
  {
    id: 'bev-03',
    name: 'Marine Collagen & Butterfly Pea Flower Radiance Elixir',
    category: 'Collagen & Radiance Elixirs',
    description: 'Vibrant indigo cold-pressed tonic with hydrolyzed marine collagen peptides (5000mg), butterfly pea flowers, and fresh Meyer lemon juice.',
    ingredients: ['Hydrolyzed Marine Collagen Peptides', 'Organic Butterfly Pea Flower Tea', 'Meyer Lemon', 'Agave Nectar'],
    dietaryTags: ['Dairy-Free', 'Keto'],
    brewTimeMinutes: 3,
    isComplimentaryForVIP: true,
    standardPriceINR: 650,
  },
  {
    id: 'bev-04',
    name: 'Organic Moroccan Peppermint & Chamomile Bloom',
    category: 'Herbal & Ayurvedic Infusions',
    description: 'Whole dried Roman chamomile flowers blended with aromatic spearmint leaves for deep parasympathetic calm.',
    ingredients: ['Moroccan Mint', 'Roman Chamomile Blossoms'],
    dietaryTags: ['Vegan', 'Caffeine-Free', 'Keto', 'Dairy-Free'],
    brewTimeMinutes: 4,
    isComplimentaryForVIP: true,
    standardPriceINR: 350,
  },
  {
    id: 'bev-05',
    name: 'Moët & Chandon Brut Imperial Champagne Flute (VIP Exclusive)',
    category: 'Champagne & Sparkling Spritz (Complimentary VIP)',
    description: 'Chilled French vintage champagne poured in crystal stemware for Platinum Royale and Imperial Diamond Circle guests.',
    ingredients: ['French Champagne (Pinot Noir, Chardonnay, Pinot Meunier)'],
    dietaryTags: ['Vegan', 'Dairy-Free'],
    brewTimeMinutes: 1,
    isComplimentaryForVIP: true,
    standardPriceINR: 1200,
  },
];

export const SAMPLE_BARISTA_TICKETS: BaristaOrderTicket[] = [
  {
    id: 'bar-01',
    ticketNumber: 'BAR-084',
    customerName: 'Ananya Reddy',
    deliveryLocation: 'Master Styling Chair #3 (Balayage)',
    items: [
      {
        beverageName: 'Kashmiri Saffron Kahwa with Crushed Green Almonds',
        customization: 'Extra saffron threads, light raw honey on the side',
        quantity: 1,
      },
    ],
    orderedAt: '2026-09-03T11:15:00Z',
    status: 'brewing',
    baristaName: 'Arjun Som (Head Barista)',
  },
  {
    id: 'bar-02',
    ticketNumber: 'BAR-085',
    customerName: 'Meera Kapoor',
    deliveryLocation: 'Ayurvedic Shirodhara Suite #4',
    items: [
      {
        beverageName: 'Organic Moroccan Peppermint & Chamomile Bloom',
        customization: 'Steeped for 5 minutes, lukewarm service',
        quantity: 1,
      },
    ],
    orderedAt: '2026-09-03T11:20:00Z',
    status: 'dispatched_to_chair',
    baristaName: 'Arjun Som (Head Barista)',
  },
];
