// Product bottle photo. Every tone is a recoloured cut-out of the same render,
// stored in /public/images/bottles/<tone>.webp (transparent background).
export const bottleTones = ['lilac', 'amber', 'sage', 'slate', 'rose', 'teal', 'graphite', 'frost']

export default function Bottle({ tone = 'lilac', className = '', style, alt = '' }) {
  const t = bottleTones.includes(tone) ? tone : 'lilac'
  return (
    <img
      className={`bottle ${className}`}
      style={style}
      src={`/images/bottles/${t}.webp`}
      alt={alt}
      draggable="false"
      decoding="async"
    />
  )
}
