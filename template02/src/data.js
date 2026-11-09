// All photography lives in /public/images (real interior & product photos,
// warm-graded in CSS so the set reads as one shoot).
const img = (name) => `/images/${name}.jpg`

export const hero = {
  living: img('hero-living'),
  decor: img('hero-decor'),
  lighting: img('hero-lighting'),
}

export const picks = {
  living: img('pick-living'),
  books: img('pick-books'),
  diffuser: img('pick-diffuser'),
  bed: img('pick-bed'),
  vase: img('pick-vase'),
  basket: img('pick-basket'),
}

export const arrivals = [
  {
    name: 'Accent Armchair',
    variants: [
      { label: 'Ivory', color: '#ece6da' },
      { label: 'Olive', color: '#5a6a22' },
      { label: 'Sand', color: '#c9bba3' },
    ],
    price: 299.99,
    was: 349.99,
    img: img('arr-armchair'),
  },
  {
    name: 'Table Lamp',
    variants: [
      { label: 'Natural', color: '#d6c3a1' },
      { label: 'Olive', color: '#5a6a22' },
      { label: 'Stone', color: '#b9b2a6' },
    ],
    price: 89.99,
    was: 129.99,
    img: img('arr-lamp'),
  },
  {
    name: 'Ceramic Vase',
    variants: [
      { label: 'Walnut', color: '#9a6d45' },
      { label: 'Cream', color: '#efe8da' },
      { label: 'Olive', color: '#5a6a22' },
    ],
    price: 49.99,
    was: 69.99,
    img: img('arr-vase'),
  },
  {
    name: 'Reed Diffuser',
    variants: [
      { label: 'Fig & Cedar', color: '#efe9df' },
      { label: 'Olive Grove', color: '#5a6a22' },
      { label: 'Amber', color: '#b8874c' },
    ],
    price: 34.99,
    was: 44.99,
    img: img('arr-diffuser'),
  },
  {
    name: 'Scented Candle',
    variants: [
      { label: 'Amber', color: '#a8743f' },
      { label: 'Linen', color: '#e8e1d4' },
      { label: 'Sage', color: '#8f9b6c' },
    ],
    price: 24.99,
    was: 32.99,
    img: img('arr-candle'),
  },
  {
    name: 'Lounge Chair',
    variants: [
      { label: 'Grey', color: '#a8a39a' },
      { label: 'Olive', color: '#5a6a22' },
      { label: 'Oat', color: '#d9cdb7' },
    ],
    price: 259.99,
    was: 319.99,
    img: img('line-chair'),
  },
]

export const lineup = [
  { name: 'Accent Armchair', img: img('line-chair') },
  { name: 'Coffee Table', img: img('line-table') },
  { name: 'Side Table', img: img('line-side') },
  { name: 'Wall Shelf', img: img('line-shelf') },
]

export const banners = {
  home: img('banner-home'),
  light: img('banner-light'),
  space: img('banner-space'),
}
