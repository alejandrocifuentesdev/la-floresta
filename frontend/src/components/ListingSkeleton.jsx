export default function ListingSkeleton() {
  return (
    <div role="status" aria-label="Carregant...">
      <div className="card-grid events-grid" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <div className="listing-skeleton" key={index}>
            <div className="listing-image-frame" />
            <div className="skeleton-line" />
            <div className="skeleton-line skeleton-line-title" />
            <div className="skeleton-line" />
          </div>
        ))}
      </div>
    </div>
  )
}
