import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pagination } from './pagination.js'

test('49 courses appear exactly once across five pages, in order', () => {
  const items = Array.from({ length: 49 }, (_, i) => i)
  const seen = []
  for (let page = 1; page <= 5; page++) {
    const result = pagination(items.length, String(page))
    assert.equal(result.pageCount, 5)
    seen.push(...items.slice(result.start, result.end))
  }
  assert.deepEqual(seen, items)
  assert.equal(pagination(49, '5').end - pagination(49, '5').start, 1)
})

test('invalid links and pages beyond the end remain usable', () => {
  for (const raw of [null, '', '0', '-1', '1.5', 'abc', 'Infinity']) {
    assert.equal(pagination(49, raw).page, 1)
  }
  assert.equal(pagination(49, '999').page, 5)
  assert.equal(pagination(0, '999').pageCount, 1)
  assert.equal(pagination(12, '2').page, 1)
})

test('large catalogues show only five page links around the current page', () => {
  assert.deepEqual(pagination(1200, '1').pages, [1, 2, 3, 4, 5])
  assert.deepEqual(pagination(1200, '50').pages, [48, 49, 50, 51, 52])
  assert.deepEqual(pagination(1200, '100').pages, [96, 97, 98, 99, 100])
})
