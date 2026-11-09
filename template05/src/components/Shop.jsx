import { useState } from 'react'
import { Clothing, Icon } from './icons.jsx'
import { Reveal, SplitText } from './motion.jsx'

const palette = {
  purple: { bg: '#EFE6FF', fill: '#B68CF0' },
  mint: { bg: '#DDF6EF', fill: '#74D6BE' },
  coral: { bg: '#FFE4DC', fill: '#F48A6C' },
  yellow: { bg: '#FFF2CF', fill: '#F6CB57' },
}

const products = [
  { id: 1, name: 'Giggle Tee', cat: 'Tops', icon: 'tee', color: 'yellow', age: '2–8 yrs', price: 18, note: 'Back in stock' },
  { id: 2, name: 'Cloud Hoodie', cat: 'Tops', icon: 'hoodie', color: 'purple', age: '3–10 yrs', price: 34 },
  { id: 3, name: 'Twirl Dress', cat: 'Dresses', icon: 'dress', color: 'coral', age: '2–8 yrs', price: 29 },
  { id: 4, name: 'Puddle Overalls', cat: 'Bottoms', icon: 'overalls', color: 'mint', age: '1–6 yrs', price: 32 },
  { id: 5, name: 'Bounce Sneakers', cat: 'Shoes', icon: 'sneaker', color: 'coral', age: 'EU 20–32', price: 39 },
  { id: 6, name: 'Snuggle Beanie', cat: 'Accessories', icon: 'beanie', color: 'mint', age: 'One size', price: 14 },
  { id: 7, name: 'Dreamy PJ Set', cat: 'Sleepwear', icon: 'pajama', color: 'purple', age: '1–8 yrs', price: 26, note: 'Just in' },
  { id: 8, name: 'Smiley Bib Duo', cat: 'Accessories', icon: 'bib', color: 'yellow', age: '0–2 yrs', price: 12 },
]

const cats = ['All', 'Tops', 'Bottoms', 'Dresses', 'Sleepwear', 'Shoes', 'Accessories']

export default function Shop({ onAdd }) {
  const [active, setActive] = useState('All')
  const [added, setAdded] = useState({})

  const list = active === 'All' ? products : products.filter((p) => p.cat === active)

  const add = (p) => {
    onAdd()
    setAdded((a) => ({ ...a, [p.id]: true }))
    setTimeout(() => setAdded((a) => ({ ...a, [p.id]: false })), 1400)
  }

  return (
    <section className="section section--tint" id="shop">
      <div className="container">
        <div className="head">
          <SplitText text="The autumn drop." />
          <Reveal as="p" delay={0.2}>
            Eight pieces, four colours, all of them washable at 40°. Mix freely — they’re designed to go together.
          </Reveal>
        </div>

        <Reveal className="tabs" role="tablist" aria-label="Filter by category">
          {cats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              className={`tab ${active === c ? 'is-active' : ''}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <div className="shop__grid">
          {list.map((p, i) => {
            const c = palette[p.color]
            return (
              <Reveal
                as="article"
                key={`${active}-${p.id}`}
                delay={(i % 4) * 0.08}
                className="product"
                style={{ '--pbg': c.bg, '--fill': c.fill }}
              >
                <div className="product__media">
                  {p.note && <span className="product__note">{p.note}</span>}
                  <span className="product__halo" />
                  <div className="product__icon">{Clothing[p.icon](c.fill)}</div>
                </div>
                <div className="product__body">
                  <div>
                    <h3>{p.name}</h3>
                    <span className="product__cat">{p.age}</span>
                  </div>
                  <div className="product__foot">
                    <strong>${p.price}</strong>
                    <button
                      className={`add ${added[p.id] ? 'is-added' : ''}`}
                      onClick={() => add(p)}
                      aria-label={`Add ${p.name} to bag`}
                    >
                      {added[p.id] ? <Icon.check width="18" height="18" /> : <Icon.plus width="18" height="18" />}
                    </button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
