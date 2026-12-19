import { test } from 'vitest'
import assert from 'node:assert/strict'
import { checks, filterEvents, draft, pending } from '../src/review.ts'

const policy = { minimumClosingCash: 100, minimumDebtServiceCoverage: 1.2, maximumCollectionDelayDays: 60 }
const view = { minimumClosingCash: 100, minimumDebtServiceCoverage: 1.2, collectionDelayDays: 60,
  scenarioLabel: 'Stress', gate: 'BLOCKED', reasons: ['Shortfall'], nextActions: ['Review'] }

test('equality meets both floors and ceilings', () => {
  assert.ok(checks(view, policy).every(row => row.status === 'Within limit'))
})
test('separates exceptions from unavailable evidence', () => {
  const result = checks({...view, minimumClosingCash: -1, minimumDebtServiceCoverage: null, collectionDelayDays: 61}, policy)
  assert.deepEqual(result.map(r => r.status), ['Outside limit', 'Unavailable', 'Outside limit'])
  assert.equal(checks(view, {})[2].status, 'Unavailable')
})
test('filtering and reversing preserve the original newest-first log', () => {
  const events = [['12:00','Gate'],['11:00','Task'],['10:00','Gate']]
  assert.deepEqual(filterEvents(events,'Gate',true), [events[2],events[0]])
  assert.equal(filterEvents(events,'All',false)[0][0], '12:00')
})
test('both draft types preserve pending decisions and outstanding evidence', () => {
  const docs = [{name:'Valuation', verified:false, source:'Demo'}]
  for (const register of [true,false]) {
    const output = draft(view, docs, register)
    assert.ok(output.startsWith(pending))
    assert.match(output, /Outstanding evidence: Valuation/)
    assert.ok(output.includes('Stress') === !register)
  }
})
