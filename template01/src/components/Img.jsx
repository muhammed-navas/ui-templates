import { useState } from 'react'

/** Image that fades in once loaded and hides itself on error (the frame gradient shows instead). */
export default function Img({ src, alt = '', className = 'img-cover', style }) {
  const [state, setState] = useState('loading')
  if (state === 'error') return null
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      style={{ opacity: state === 'loaded' ? 1 : 0, transition: 'opacity .8s ease, transform 1.2s cubic-bezier(.22,1,.36,1)', ...style }}
      onLoad={() => setState('loaded')}
      onError={() => setState('error')}
    />
  )
}
