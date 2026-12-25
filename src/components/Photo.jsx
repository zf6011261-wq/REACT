import { useState } from 'react'
import { photoSrcSet, photoUrl } from '../data/photos.js'
import Icon from './Icon.jsx'

/** Адаптивное фото с плавным появлением и заглушкой на случай ошибки загрузки. */
export default function Photo({ id, alt = '', sizes = '100vw', eager = false, className = '', style }) {
  const [status, setStatus] = useState({ id, state: 'loading' })
  const state = status.id === id ? status.state : 'loading'

  return (
    <span className={`photo ${className}`} data-state={state} style={style}>
      {state === 'error' ? (
        <span className="photo-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined}>
          <Icon name="home" size={40} />
        </span>
      ) : (
        <img
          key={id}
          src={photoUrl(id)}
          srcSet={photoSrcSet(id)}
          sizes={sizes}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          onLoad={() => setStatus({ id, state: 'ready' })}
          onError={() => setStatus({ id, state: 'error' })}
        />
      )}
    </span>
  )
}
