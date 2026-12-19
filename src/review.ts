import type { CashflowDecisionView, CashflowPolicy } from './nexus/cashflow-intelligence'

export const pending = 'SYNTHETIC - decision pending'

export function checks(view: CashflowDecisionView, policy: CashflowPolicy) {
  const rows = [
    { label: 'Closing cash', value: view.minimumClosingCash, limit: policy.minimumClosingCash, minimum: true, unit: 'RM' },
    { label: 'Debt coverage', value: view.minimumDebtServiceCoverage, limit: policy.minimumDebtServiceCoverage, minimum: true, unit: '×' },
    { label: 'Collection delay', value: view.collectionDelayDays, limit: policy.maximumCollectionDelayDays, minimum: false, unit: 'days' },
  ]
  return rows.map(row => {
    const { value, limit, minimum } = row
    const status = value == null || limit == null ? 'Unavailable'
      : (minimum ? value >= limit : value <= limit) ? 'Within limit' : 'Outside limit'
    return { ...row, status }
  })
}

export function filterEvents(events: string[][], category: string, oldestFirst: boolean) {
  const matches = events.filter(([, type]) => category === 'All' || type === category)
  return oldestFirst ? matches.reverse() : matches
}

export type DocumentItem = { name: string; source: string; verified: boolean; freshness: string }

export function draft(view: CashflowDecisionView, docs: DocumentItem[], register: boolean) {
  return [
    pending, 'ORION DEMO SDN BHD · Internal simulation',
    register ? 'Evidence register' : 'Credit summary',
    ...(register ? docs.map(d => d.name + ' · ' + d.source + ' · ' + (d.verified ? d.freshness : 'Pending'))
      : [view.scenarioLabel + ' · Cashflow gate: ' + view.gate, ...view.reasons, ...view.nextActions]),
    'Outstanding evidence: ' + (docs.filter(d => !d.verified).map(d => d.name).join(', ') || 'None'),
    'Identity, approval authority and system of record: ' + pending,
  ].join('\n')
}
