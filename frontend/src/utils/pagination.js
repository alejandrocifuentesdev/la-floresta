export const PAGE_SIZE = 12

export function pagination(total, rawPage, pageSize = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const requested = /^[1-9]\d*$/.test(rawPage || '') ? Number(rawPage) : 1
  const page = Math.min(requested, pageCount)
  const start = (page - 1) * pageSize
  const firstButton = Math.max(1, Math.min(page - 2, pageCount - 4))
  return {
    page, pageCount, start, end: Math.min(start + pageSize, total),
    pages: Array.from({ length: Math.min(5, pageCount) }, (_, i) => firstButton + i),
  }
}
