export type VideoReview = {
  id: string
  src: string
  title: string
  meta: string
  width: number
  height: number
}

export const videoReviews: VideoReview[] = [
  {
    id: 'customer-burger-milo',
    src: '/videos/review-1.mp4',
    title: 'Burger & Cold Milo review',
    meta: 'Customer review · R.S. Puram',
    width: 336,
    height: 556,
  },
  {
    id: 'loaded-fries-wings',
    src: '/videos/review-5.mp4',
    title: 'Loaded Fries & Fried Chicken',
    meta: 'R.S. Puram · Fresh bites',
    width: 340,
    height: 560,
  },
  {
    id: 'family-khao-suey-fries',
    src: '/videos/review-4.mp4',
    title: 'Loaded Fries, Khao Suey & Hot Choc',
    meta: '@loveevertravel · Family favourite',
    width: 340,
    height: 560,
  },
  {
    id: 'friends-hangout',
    src: '/videos/review-2.mp4',
    title: 'Hangout & staff review',
    meta: 'Customer reel · Good vibes',
    width: 338,
    height: 556,
  },
  {
    id: 'rams-review',
    src: '/videos/review-3.mp4',
    title: 'Wings, Fries & Mango Bango',
    meta: '@rams.review · Instagram',
    width: 466,
    height: 576,
  },
]

export type Review = {
  author: string
  meta: string
  quote: string
  favourite?: string
}

export const reviews: Review[] = [
  {
    author: 'Badhrieaswari Rajagopal',
    meta: 'Local Guide',
    quote:
      'The Mango Bango was absolutely amazing! Perfectly balanced flavors, beautifully presented. It’s a must-try for anyone visiting FAF. Tried Khao Suey and it became our favourite.',
    favourite: 'Mango Bango',
  },
  {
    author: 'Kani SK',
    meta: 'Google review',
    quote:
      'I am so much in love with this place and the people over there. They are so sweet and giving the best foods. My fav is the OG Mango Bango. Must try!! So much love for F&F.',
    favourite: 'OG Mango Bango',
  },
  {
    author: 'Justthetwoofus',
    meta: 'Google review',
    quote:
      'Got their loaded chicken fries and it was really filling and tasty! Loved the way they greet and handle the customers. Overall a 100/10. Can’t wait to try out the other dishes too.',
    favourite: 'Loaded Chicken Fries',
  },
  {
    author: 'Niha Mashood',
    meta: 'Google review',
    quote:
      'I came across this cute little kiosk through Instagram. Three young chefs are running this place. I have tried their BBQ wings, it was amazing, and the Korean fried burger was delicious.',
    favourite: 'BBQ Wings',
  },
  {
    author: 'Kartik Srinivas',
    meta: 'Dine in · Dinner',
    quote:
      'Absolutely fantastic experience at this kiosk! The food is fresh, flavorful, and served piping hot. The variety offered caters to every craving, and the portions are generous for the price.',
  },
  {
    author: 'Roshin Raj',
    meta: 'Google review',
    quote:
      'Tried out Fried and Frossted and honestly had a really good experience overall. My absolute favorite was the Loaded Chicken Fries. Loved the sauce, the crisp.',
    favourite: 'Loaded Chicken Fries',
  },
  {
    author: 'Intunemind Careclinic',
    meta: 'Google review',
    quote: 'Delicious hot chocolate, one of the best. And very courteous and warm service! Must try!',
  },
  {
    author: 'Nithiya D',
    meta: 'Google review',
    quote:
      'The staff was super friendly and helpful. You could tell they really care about quality. I’ll definitely be coming back — and recommending this spot to friends too!',
  },
]
