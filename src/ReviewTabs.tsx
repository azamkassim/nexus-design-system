import { useState } from 'react'
import type { CashflowDecisionView, CashflowPolicy } from './nexus/cashflow-intelligence'
import { checks, draft, filterEvents, pending, type DocumentItem } from './review'
import './review.css'

type Props = {
  tab: 'Credit' | 'Policy' | 'Documents' | 'Outputs' | 'Timeline'
  views: CashflowDecisionView[]
  policy: CashflowPolicy
  docs: DocumentItem[]
  events: string[][]
}

const titles = {
  Credit: 'Repayment capacity', Policy: 'Cashflow thresholds', Documents: 'Evidence register',
  Outputs: 'Draft builder', Timeline: 'Activity history',
}

export default function ReviewTabs({ tab, views, policy, docs, events }: Props) {
  const [index, select] = useState(0)
  const view = views[index]
  return <section className="panel review">
    <header>
      <div><div className="section-kicker">ORION DEMO / {tab.toUpperCase()}</div><h2>{titles[tab]}</h2></div>
      {tab !== 'Documents' && tab !== 'Timeline' &&
        <label>Scenario <select value={index} onChange={e => select(Number(e.target.value))}>
          {views.map((v,i) => <option key={v.scenarioId} value={i}>{v.scenarioLabel}</option>)}
        </select></label>}
    </header>
    {tab === 'Credit' && <Credit view={view} docs={docs} />}
    {tab === 'Policy' && <Policy view={view} policy={policy} />}
    {tab === 'Documents' && <Documents docs={docs} />}
    {tab === 'Outputs' && <Outputs view={view} docs={docs} />}
    {tab === 'Timeline' && <Timeline events={events} />}
    <footer>Identity, approval authority and system of record · <strong>{pending}</strong></footer>
  </section>
}

function Credit({ view, docs }: { view: CashflowDecisionView; docs: DocumentItem[] }) {
  return <div aria-live="polite">
    <div className="review-summary">
      <div>Cashflow gate<strong>{view.gate}</strong></div>
      <div>Minimum coverage<strong>{view.minimumDebtServiceCoverage == null ? 'Unavailable' : view.minimumDebtServiceCoverage.toFixed(2) + '×'}</strong></div>
      <div>Peak funding gap<strong>RM {view.peakFundingGap.toLocaleString('en-MY')}</strong></div>
    </div>
    <h3>Repayment source · Contract A collections</h3>
    {view.reasons.map((reason,i) => <div className="review-row" key={reason}>
      <div><strong>{reason}</strong><p>{view.nextActions[i]}</p></div>
    </div>)}
    <h3>Evidence still needed</h3>
    {docs.filter(d => !d.verified).map(d => <p key={d.name}>{d.name} · {d.source}</p>)}
    <p>Credit recommendation · {pending}</p>
  </div>
}

function Policy({ view, policy }: { view: CashflowDecisionView; policy: CashflowPolicy }) {
  const [exceptions, setExceptions] = useState(false)
  const rows = checks(view, policy).filter(r => !exceptions || r.status !== 'Within limit')
  return <>
    <label><input type="checkbox" checked={exceptions} onChange={e => setExceptions(e.target.checked)} /> Show exceptions and missing values only</label>
    <div aria-live="polite">
      {!rows.length && <p>All three sample thresholds are met.</p>}
      {rows.map(r => <div className="review-row" key={r.label}>
        <div><strong>{r.label}</strong><p>Observed {r.value?.toLocaleString('en-MY') ?? '—'} {r.unit} · {r.minimum ? 'Minimum' : 'Maximum'} {r.limit?.toLocaleString('en-MY') ?? '—'} {r.unit}</p></div>
        <span className={'pill ' + (r.status === 'Within limit' ? 'success' : 'warning')}>{r.status}</span>
      </div>)}
    </div>
    <p>These sample thresholds exclude the separate funding gap review. Official policy and exceptions · {pending}</p>
  </>
}

function Documents({ docs }: { docs: DocumentItem[] }) {
  const [missing, setMissing] = useState(false)
  const [queued, setQueued] = useState<string[]>([])
  return <>
    <label><input type="checkbox" checked={missing} onChange={e => setMissing(e.target.checked)} /> Outstanding only</label>
    {docs.filter(d => !missing || !d.verified).map(d => <div key={d.name} className="review-row">
      <div><strong>{d.name}</strong><p>{d.source} · {d.freshness}</p></div>
      {d.verified ? <span className="pill success">Verified in demo</span> :
        <button aria-pressed={queued.includes(d.name)} onClick={() => setQueued(list => list.includes(d.name)
          ? list.filter(name => name !== d.name) : [...list,d.name])}>
          {queued.includes(d.name) ? 'Remove from checklist' : 'Add to checklist'}
        </button>}
    </div>)}
    <p aria-live="polite">Local follow-up checklist · {queued.join(', ') || 'Empty'}. Nothing is sent. Leaving Documents clears this list.</p>
  </>
}

function Outputs({ view, docs }: { view: CashflowDecisionView; docs: DocumentItem[] }) {
  const [register, setRegister] = useState(false)
  const text = draft(view, docs, register)
  return <>
    <div className="review-row">
      <label>Template <select value={String(register)} onChange={e => setRegister(e.target.value === 'true')}>
        <option value="false">Credit summary</option><option value="true">Evidence register</option>
      </select></label>
      <a download="orion-synthetic-draft.txt" href={'data:text/plain;charset=utf-8,' + encodeURIComponent(text)}>Download draft (.txt)</a>
    </div>
    <pre aria-live="polite">{text}</pre>
  </>
}

function Timeline({ events }: { events: string[][] }) {
  const [category, setCategory] = useState('All')
  const [oldest, setOldest] = useState(false)
  return <>
    <div className="review-row">
      <label>Event type <select value={category} onChange={e => setCategory(e.target.value)}>
        {['All', ...new Set(events.map(row => row[1]))].map(type => <option key={type}>{type}</option>)}
      </select></label>
      <button onClick={() => setOldest(!oldest)}>{oldest ? 'Show newest first' : 'Show oldest first'}</button>
    </div>
    <ol aria-live="polite">
      {filterEvents(events,category,oldest).map(([time,type,detail]) =>
        <li className="review-row" key={time}><time>{time}</time><div><strong>{type}</strong><p>{detail}</p></div></li>)}
    </ol>
    <p>Fixed sample events only. Audit retention and integrity · {pending}</p>
  </>
}
