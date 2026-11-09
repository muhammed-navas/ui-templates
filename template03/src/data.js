// Central content + image registry. Swap paths in /public/images for your own assets.
export const img = (name) => `/images/${name}.jpg`

export const products = [
  { id: 'collagen', name: 'Marine Collagen', price: 58, badge: 'Best Seller', tone: 'amber', blurb: 'Firming peptides for supple, resilient skin.' },
  { id: 'gummies', name: 'Glow Gummies', price: 42, badge: 'Fan Favorite', tone: 'sage', blurb: 'Botanical glow complex in a daily chew.' },
  { id: 'hyaluronic', name: 'Hyaluronic Beauty', price: 54, badge: 'New', tone: 'slate', blurb: 'Deep hydration that works from within.' },
  { id: 'renewal', name: 'Skin Renewal', price: 62, badge: 'Best Seller', tone: 'rose', blurb: 'Antioxidant blend for overnight renewal.' },
]

export const categories = [
  { title: 'Glow & Radiance', image: img('cat-glow'), pos: '50% 30%' },
  { title: 'Deep Hydration', image: img('cat-hydration'), pos: '50% 50%' },
  { title: 'Daily Wellness', image: img('cat-wellness'), pos: '50% 35%' },
  { title: 'Healthy Aging', image: img('cat-aging'), pos: '50% 30%' },
]

export const steps = [
  { n: '01', title: 'Discover Your Needs', image: img('step-1'), pos: '50% 45%' },
  { n: '02', title: 'Get Your Formula', image: img('step-2'), pos: '50% 42%', text: 'Receive supplement recommendations tailored specifically to your profile.' },
  { n: '03', title: 'Glow Every Day', image: img('step-3'), pos: '50% 45%' },
]

export const ingredients = [
  { title: 'Zinc', text: 'Contributes to normal skin health maintenance.', image: img('ing-zinc') },
  { title: 'Biotin', text: 'Supports healthy skin, hair, and nails.', image: img('ing-biotin') },
  { title: 'Vitamin C', text: 'Supports collagen formation and antioxidant protection.', image: img('ing-vitc') },
  { title: 'Deep Hydration', text: 'Helps maintain healthy moisture levels.', image: img('ing-hydration') },
]

export const navLinks = [
  { label: 'Shop', href: '/#shop' },
  { label: 'Collection', href: '/#shop' },
  { label: 'Our Philosophy', href: '/our-philosophy/', page: 'philosophy' },
  { label: 'Learn', href: '/our-philosophy/#approach' },
]
