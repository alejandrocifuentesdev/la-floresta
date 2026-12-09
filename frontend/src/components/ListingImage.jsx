import { useState } from 'react'

function ImageFrame({ src, alt, priority }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [portrait, setPortrait] = useState(false)

  return (
    <div className={`listing-image-frame${loaded ? ' is-loaded' : ''}${portrait ? ' is-portrait' : ''}`}>
      {src && !failed ? (
        <img
          className="listing-image"
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={({ currentTarget }) => {
            setPortrait(currentTarget.naturalHeight > currentTarget.naturalWidth)
            setLoaded(true)
          }}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="listing-image-fallback" role="img" aria-label={alt}>
          Imatge no disponible
        </span>
      )}
    </div>
  )
}

export default function ListingImage(props) {
  return <ImageFrame key={props.src || 'no-image'} {...props} />
}
