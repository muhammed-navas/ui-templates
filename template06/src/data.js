const u = (id, w = 1200, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}${h ? `&h=${h}` : ''}`

export const IMG = {
  clouds: u('1499346030926-9a72daac6c63', 2400),
  plane: '/images/plane-side.png', // side-view airliner (transparent PNG)
  overview: u('1474302770737-173ee21bab63', 1100, 1100), // jet on the tarmac at sunset
  student: u('1544717305-2782549b5136', 700, 760),
  wing: u('1500835556837-99ac94a94552', 900, 600),
}

/* ---------------------------------------------------------------- */
/* Navigation                                                       */
/* ---------------------------------------------------------------- */

export const NAV_LEFT = [
  { id: 'top', label: 'Home' },
  { id: 'search', label: 'Booking' },
  { id: 'partners', label: 'Partnership' },
]
export const NAV_RIGHT = [
  { id: 'offers', label: 'Deals' },
  { id: 'faq', label: 'FAQ' },
]

/* ---------------------------------------------------------------- */
/* Flight search                                                    */
/* ---------------------------------------------------------------- */

export const TRIP_TYPES = ['One Way', 'Multicity', 'Round Trip']
export const CABINS = ['Economy', 'Premium Economy', 'Business', 'First', 'Private Jet']
export const PASSENGERS = ['1 Adult', '2 Adults', '2 Adults, 1 Child', '2 Adults, 2 Children', 'Group (5+)']

/* ---------------------------------------------------------------- */
/* Partners — fictional airlines, so no real brand marks are used   */
/* ---------------------------------------------------------------- */

export const PARTNERS = [
  { name: 'SKYNOVA', style: 'nova' },
  { name: 'Aerolume', tag: 'FLY BRIGHTER', style: 'lume' },
  { name: 'CIRRUS AIR', style: 'cirrus' },
  { name: 'ALTURA', tag: 'AIRWAYS', style: 'altura' },
  { name: 'HORIZONTE', style: 'horiz' },
  { name: 'Nimbus', tag: 'JETS', style: 'nimbus' },
]

/* ---------------------------------------------------------------- */
/* Destinations                                                     */
/* ---------------------------------------------------------------- */

export const DESTINATIONS = [
  { city: 'Tokyo', dates: '24 Dec 2026 – 07 Jan 2027', price: 450, img: u('1540959733332-eab4deabeeaf', 800, 880) },
  { city: 'New York', dates: '24 Dec 2026 – 07 Jan 2027', price: 249, img: u('1546436836-07a91091f160', 800, 880) },
  { city: 'Dubai', dates: '24 Dec 2026 – 07 Jan 2027', price: 310, img: u('1512453979798-5ea266f8880c', 800, 880) },
  { city: 'Santorini', dates: '10 Jan 2027 – 18 Jan 2027', price: 289, img: u('1570077188670-e3a8d69ac5ff', 800, 880) },
  { city: 'Maldives', dates: '02 Feb 2027 – 12 Feb 2027', price: 689, img: u('1514282401047-d79a71a590e8', 800, 880) },
  { city: 'Paris', dates: '14 Feb 2027 – 20 Feb 2027', price: 129, img: u('1502602898657-3e91760cbb34', 800, 880) },
]

/* ---------------------------------------------------------------- */
/* Special offers (misty, staggered cards)                          */
/* ---------------------------------------------------------------- */

export const OFFERS = [
  { city: 'Paris', deal: 'from $129', img: u('1570939274717-7eda259b50ed', 700, 820) },
  { city: 'Dubai', deal: 'from $310', img: u('1512453979798-5ea266f8880c', 700, 820) },
  { city: 'Shanghai', deal: 'from $540', img: u('1474181487882-5abf3f0ba6c2', 700, 820) },
  { city: 'Cappadocia', deal: 'from $265', img: u('1507608616759-54f48f0af0ee', 700, 820) },
]

/* ---------------------------------------------------------------- */
/* Experience                                                       */
/* ---------------------------------------------------------------- */

export const FEATURES = [
  { title: 'Flexible Booking', text: 'Change dates or cancel up to 24 hours before departure, free.' },
  { title: 'Price-Drop Protection', text: 'If your fare drops after you book, we refund the difference.' },
  { title: '24/7 Travel Concierge', text: 'A real person in every time zone, from delays to lost luggage.' },
]

/* ---------------------------------------------------------------- */
/* Memberships                                                      */
/* ---------------------------------------------------------------- */

export const PLANS = [
  {
    name: 'Explorer',
    desc: 'For occasional travellers who want better fares',
    monthly: 19,
    annual: 15,
    features: [
      'Member fares up to 10% off',
      'Free standard seat selection',
      '1 free date change per trip',
      '24-hour fare lock',
      'Fare-drop alerts',
      'Mobile boarding passes',
      'Email support',
    ],
  },
  {
    name: 'Voyager',
    desc: 'For frequent flyers travelling every month',
    monthly: 39,
    annual: 31,
    featured: true,
    features: [
      'Member fares up to 20% off',
      'Priority check-in & boarding',
      '4 lounge passes per year',
      'Free extra checked bag',
      'Unlimited date changes',
      'Price-drop refunds',
      '24/7 chat support',
    ],
  },
  {
    name: 'Elite',
    desc: 'For business travel and private jet charters',
    monthly: 79,
    annual: 63,
    features: [
      'Everything in Voyager',
      'Unlimited lounge access',
      'Private jet charter quotes',
      'Upgrades when available',
      'Dedicated travel concierge',
      'Airport chauffeur transfers',
      'Priority rebooking on delays',
    ],
  },
]

/* ---------------------------------------------------------------- */
/* FAQ                                                              */
/* ---------------------------------------------------------------- */

export const FAQS = [
  {
    q: 'How do I change or cancel my booking?',
    a: 'Open My Trips, choose the booking and tap Change or Cancel. Flexible fares can be changed for free up to 24 hours before departure; other fares follow the airline’s rules, which we show before you pay.',
  },
  {
    q: 'What baggage is included in my ticket?',
    a: 'Every result shows the cabin and checked baggage allowance before you book. You can add extra bags during checkout or later from My Trips, usually cheaper than at the airport.',
  },
  {
    q: 'When does online check-in open?',
    a: 'Most airlines open online check-in 24–48 hours before departure. We send a reminder the moment it opens, and your boarding pass goes straight to the app.',
  },
  {
    q: 'Do you offer student discounts?',
    a: 'Yes. Verify your student status once and you get up to 25% off selected routes, plus an extra checked bag on most partner airlines.',
  },
  {
    q: 'Can I book a private jet charter?',
    a: 'Yes. Search your route and pick the Private Jet option in the class menu, and we return quotes from vetted operators within minutes.',
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'All major credit and debit cards, Apple Pay, Google Pay and PayPal. You can also split the cost between several cards for group bookings.',
  },
]
