const mapsQuery = encodeURIComponent(
  'Fried and Frossted, Old Maruthi Theatre, 7 East Bashyakarlu Rd, R.S. Puram, Coimbatore 641002',
)

export const brand = {
  name: 'Fried and Frossted',
  tagline: 'Savour the flavour',
  city: 'Coimbatore',
  logo: '/images/logo.png',
  address: {
    line1: 'Old Maruthi Theatre, 7, East Bashyakarlu Rd',
    line2: 'R.S. Puram, Coimbatore, Tamil Nadu 641002',
  },
  phone: {
    display: '086674 38812',
    href: 'tel:+918667438812',
  },
  hours: {
    days: 'Monday – Sunday',
    time: '4:30 PM – 10:00 PM',
  },
  rating: {
    score: 4.5,
    count: 79,
  },
  instagramFollowers: '5,000+',
  instagramUrl: 'https://www.instagram.com/fried_and_frossted/',
  googleReviewsUrl: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
} as const

export const navItems = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/menu', label: 'Menu', icon: 'menu' },
  { href: '/our-story', label: 'Our Story', icon: 'story' },
  { href: '/reviews', label: 'Reviews', icon: 'reviews' },
  { href: '/visit-us', label: 'Visit Us', icon: 'visit' },
] as const
