import { useRef, useState } from 'react'
import Icon from './Icon.jsx'
import Photo from './Photo.jsx'

export default function Gallery({ photos, title }) {
  const [index, setIndex] = useState(0)
  const dialog = useRef(null)
  const touchX = useRef(null)
  const count = photos.length
  const move = (step) => setIndex((i) => (i + step + count) % count)

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }
  const swipe = {
    onTouchStart: (event) => {
      touchX.current = event.touches.length === 1 ? event.touches[0].clientX : null
    },
    onTouchEnd: (event) => {
      if (touchX.current === null) return
      const delta = event.changedTouches[0].clientX - touchX.current
      if (Math.abs(delta) > 45) move(delta > 0 ? -1 : 1)
      touchX.current = null
    },
  }

  const controls = (
    <>
      <button type="button" className="icon-button gallery-prev" onClick={() => move(-1)} aria-label="Предыдущее фото">
        <Icon name="left" />
      </button>
      <button type="button" className="icon-button gallery-next" onClick={() => move(1)} aria-label="Следующее фото">
        <Icon name="right" />
      </button>
      <span className="gallery-count" aria-live="polite">{index + 1} / {count}</span>
    </>
  )
  const alt = `${title}, фото ${index + 1} из ${count}`

  return (
    <section className="gallery" aria-label="Галерея фотографий" onKeyDown={onKeyDown}>
      <div className="gallery-main" {...swipe}>
        <Photo id={photos[index]} alt={alt} eager className="gallery-photo" style={{ viewTransitionName: 'property-photo' }} />
        <button
          type="button"
          className="icon-button gallery-expand"
          onClick={() => dialog.current.showModal()}
          aria-label="Открыть на весь экран"
        >
          <Icon name="expand" />
        </button>
        {controls}
      </div>

      <div className="gallery-thumbs">
        {photos.map((id, i) => (
          <button
            key={id}
            type="button"
            aria-label={`Показать фото ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
          >
            <Photo id={id} sizes="160px" />
          </button>
        ))}
      </div>

      <dialog ref={dialog} className="lightbox" aria-label={`Фотографии: ${title}`} {...swipe}>
        <Photo id={photos[index]} alt={alt} />
        <button type="button" className="icon-button gallery-expand" onClick={() => dialog.current.close()} aria-label="Закрыть">
          <Icon name="close" />
        </button>
        {controls}
      </dialog>
    </section>
  )
}
