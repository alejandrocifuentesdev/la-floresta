import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { pagination } from '../utils/pagination.js'

export default function PaginatedCards({ items, renderItem }) {
  const [params] = useSearchParams()
  const { page, pageCount, start, end, pages } = pagination(items.length, params.get('pagina'))
  const summary = useRef(null)
  const previousPage = useRef(page)

  useEffect(() => {
    if (previousPage.current !== page) {
      summary.current?.focus({ preventScroll: true })
      summary.current?.scrollIntoView({ block: 'start' })
      previousPage.current = page
    }
  }, [page])

  function pageUrl(value) {
    const next = new URLSearchParams(params)
    if (value === 1) next.delete('pagina')
    else next.set('pagina', String(value))
    return { search: next.toString() ? `?${next}` : '' }
  }

  return (
    <>
      <p className="listing-summary" ref={summary} tabIndex={-1} aria-live="polite" aria-atomic="true">
        Mostrant {start + 1}–{end} de {items.length} · Pàgina {page} de {pageCount}
      </p>
      <div className="card-grid events-grid">
        {items.slice(start, end).map((item, index) => renderItem(item, index))}
      </div>
      {pageCount > 1 && (
        <nav className="listing-pagination" aria-label="Paginació">
          {page > 1 ? <Link to={pageUrl(page - 1)} rel="prev">Anterior</Link> : <span aria-disabled="true">Anterior</span>}
          {pages.map((value) => (
            <Link key={value} to={pageUrl(value)} aria-label={`Pàgina ${value}`} aria-current={page === value ? 'page' : undefined}>
              {value}
            </Link>
          ))}
          {page < pageCount ? <Link to={pageUrl(page + 1)} rel="next">Següent</Link> : <span aria-disabled="true">Següent</span>}
        </nav>
      )}
    </>
  )
}
