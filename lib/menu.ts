export type MenuItem = {
  name: string
  description?: string
  note?: string
  price?: string
  veg?: boolean
  options?: string[]
}

export type MenuSection = {
  id: string
  title: string
  script: string
  filter: MenuFilter
  image: string
  imageAlt: string
  imageFit?: 'cover' | 'contain'
  imageAspect?: string
  imageBg?: string
  captionPlacement?: 'overlay' | 'header'
  note?: string
  items: MenuItem[]
}

export const menuFilters = ['All', 'Savouries', 'Burgers', 'Sweets', 'Drinks', 'Deals'] as const
export type MenuFilter = (typeof menuFilters)[number]

export const menuSections: MenuSection[] = [
  {
    id: 'snacks',
    title: 'Snacks to Share',
    script: 'Crispy & golden',
    filter: 'Savouries',
    image: '/images/optimized/loaded-fries.webp',
    imageAlt: 'Loaded fries topped with crispy chicken, sauce and herbs in a white tray',
    items: [
      { name: 'Classic Fries', description: 'Crispy golden fries, perfectly seasoned.', veg: true },
      { name: 'Peri-licious Fries', description: 'Peri peri seasoned fries, packed with bold flavour.', veg: true },
      { name: 'Loaded Fries', description: 'Piled high with an array of savoury toppings.' },
      { name: 'Crispy Potato Poppers', description: 'A bite-sized sensation.', veg: true },
    ],
  },
  {
    id: 'wings',
    title: "Wingin' It",
    script: 'Pick your sauce',
    filter: 'Savouries',
    image: '/images/optimized/wings.webp',
    imageAlt: 'Glazed chicken wings with sesame seeds in a takeaway tray',
    note: '4 pc / 6 pc',
    items: [
      { name: 'Crispy Wings', description: 'Crispy wings in your choice of sauce.', options: ['Peri-Peri', 'BBQ', 'Korean Glazed', 'Peanut Chilly'] },
    ],
  },
  {
    id: 'momo',
    title: 'Fried Momo',
    script: 'Tossed & saucy',
    filter: 'Savouries',
    image: '/images/optimized/fried-momo.webp',
    imageAlt: 'Fried momos tossed in hot garlic sauce with spring onions',
    note: 'Veg / Chicken',
    items: [
      { name: 'Fried Momo', description: 'Fried momo tossed in your choice of sauce.', options: ['Hot Garlic', 'BBQ'] },
    ],
  },
  {
    id: 'burma',
    title: 'All the Way from Burma',
    script: 'Our favourite bowl',
    filter: 'Savouries',
    image: '/images/optimized/khao-suey.webp',
    imageAlt: 'A bowl of Khao Suey noodles lifted with chopsticks',
    note: 'Veg / Chicken',
    items: [
      { name: 'Khao Suey', description: 'A flavourful Burmese noodle dish adorned with a vibrant array of toppings.' },
      { name: 'Add-on: Fried Egg' },
    ],
  },
  {
    id: 'burgers',
    title: 'Gourmet Burgers',
    script: 'Stacked & juicy',
    filter: 'Burgers',
    image: '/images/optimized/chicken-burger.webp',
    imageAlt: 'A crispy chicken burger held in hand',
    note: 'Small / Large',
    items: [
      { name: 'Classic Veg', veg: true },
      { name: 'Crispy Potato', veg: true },
      { name: 'Crispy Chicken' },
      { name: 'Korean Fried Chicken' },
      { name: 'Indian Fried Chicken' },
    ],
  },
  {
    id: 'combos',
    title: 'Combos',
    script: 'The full meal',
    filter: 'Burgers',
    image: '/images/optimized/storefront-night.webp',
    imageAlt: 'The Fried and Frossted kiosk glowing at night',
    items: [
      { name: 'Combo Veg', veg: true, description: 'Classic slider burger, fries, mint sparkler and a cookie (red velvet / brookie).' },
      { name: 'Combo Non-Veg', description: 'Crispy chicken slider, fries, mint sparkler and a cookie (red velvet / brookie).' },
    ],
  },
  {
    id: 'sweets',
    title: 'Sweet Endings',
    script: 'Save room',
    filter: 'Sweets',
    image: '/images/optimized/cookie-sundae.webp',
    imageAlt: 'Red velvet cookie sundae with melting vanilla ice cream',
    items: [
      { name: 'White Chocolate Cake Tub', veg: true },
      { name: 'Mango Bango', veg: true, description: 'Our much-loved mango dessert in a cup.' },
      { name: 'Cookie Sundae', veg: true, description: 'A delightful collision of warm, gooey cookies and creamy ice cream.', options: ['Red Velvet', 'Brookie'] },
    ],
  },
  {
    id: 'drinks',
    title: 'Quench Your Thirst',
    script: 'Cold & creamy',
    filter: 'Drinks',
    image: '/images/optimized/og-cold-coffee.webp',
    imageAlt: 'The OG cold coffee with ice in a clear cup',
    imageFit: 'contain',
    imageAspect: 'aspect-[451/403]',
    imageBg: 'bg-[#151311]',
    captionPlacement: 'header',
    items: [
      { name: 'The OG Cold Coffee', veg: true },
      { name: 'Hazelnut Cold Coffee', veg: true },
      { name: 'Vanilla Hazelnut Milkshake', veg: true },
      { name: 'Watermelon Sparkler', veg: true },
      { name: 'Mint Sparkler', veg: true },
      { name: 'Chia Rosemilk', veg: true },
      { name: 'Cold Lassi', veg: true },
    ],
  },
  {
    id: 'deals',
    title: 'Fantastic Froasted Deals',
    script: 'Bucket up',
    filter: 'Deals',
    image: '/images/optimized/froasted-deals.webp',
    imageAlt: 'Fantastic Froasted Deals poster with fried chicken buckets',
    imageFit: 'contain',
    imageAspect: 'aspect-[457/600]',
    imageBg: 'bg-[#fff7ec]',
    captionPlacement: 'header',
    items: [
      { name: '2 Piece Chicken', price: '₹99' },
      { name: '3 Piece Chicken', price: '₹159' },
      { name: '5 Piece Chicken', price: '₹279' },
      { name: '8 Piece Chicken', price: '₹379' },
      { name: '11 Piece Chicken', price: '₹499' },
      { name: '2 Piece Chicken Meal', description: '+ 1 bun + 1 dip', price: '₹139' },
      { name: '4 Piece Chicken Meal', description: '+ 1 bun + 1 dip', price: '₹239' },
      { name: '6 Piece Chicken Meal', description: '+ 2 buns + 1 dip', price: '₹359' },
      { name: '9 Piece Chicken Meal', description: '+ 3 buns + 2 dips', price: '₹579' },
      { name: '12 Piece Chicken Meal', description: '+ 4 buns + 3 dips', price: '₹699' },
    ],
  },
]

export const highlights = [
  { title: 'Loaded Fries', image: '/images/optimized/loaded-fries.webp', alt: 'Loaded chicken fries', section: 'snacks' },
  { title: 'Burgers', image: '/images/optimized/chicken-burger.webp', alt: 'Crispy chicken burger', section: 'burgers' },
  { title: 'Khao Suey', image: '/images/optimized/khao-suey.webp', alt: 'Khao Suey noodle bowl', section: 'burma' },
  { title: 'Mango Bango', image: '/images/optimized/mango-bango.webp', alt: 'Mango Bango dessert cup', section: 'sweets' },
] as const
