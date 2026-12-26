import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { PACKAGES, STAYS } from '../data/packages.js'
import { addBooking, checkBooking, duration, firstOpenDate, getDraft, maxDate, minDate, niceDate, quote, rupees, saveDraft } from '../lib.js'
import { pay, paymentMode } from '../payment.js'
import { Photo, Season } from '../ui.jsx'
import { Missing } from '../App.jsx'

const METHODS = [
  { id: 'upi', name: 'UPI', note: 'Any UPI app' },
  { id: 'card', name: 'Card', note: 'Debit or credit' },
  { id: 'netbanking', name: 'Net banking', note: 'Indian banks' },
]

export default function Checkout() {
  const { id } = useParams()
  const pkg = PACKAGES.find(p => p.id === id)
  return pkg ? <Form key={id} pkg={pkg} /> : <Missing />
}

function Form({ pkg }) {
  const [params] = useSearchParams()
  const go = useNavigate()
  const formRef = useRef(null)
  const paying = useRef(false)
  const [f, setF] = useState(() => {
    const base = { date: firstOpenDate(pkg), people: 2, stay: 'standard', plan: 'advance', method: 'upi', name: '', email: '', phone: '', ...getDraft(pkg.id) }
    if (STAYS.some(s => s.id === params.get('stay'))) base.stay = params.get('stay')
    return base
  })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  useEffect(() => saveDraft(pkg.id, f), [pkg.id, f])

  const set = (k, v) => { setF(o => ({ ...o, [k]: v })); setErrors(({ [k]: _, ...rest }) => rest) }
  const q = quote(pkg, f.stay, f.people, f.plan)

  async function submit(e) {
    e.preventDefault()
    if (paying.current) return
    const bad = checkBooking(f, pkg)
    setErrors(bad); setProblem('')
    const first = ['date', 'people', 'name', 'email', 'phone'].find(k => bad[k])
    if (first) { formRef.current.elements[first].focus(); return }
    paying.current = true; setBusy(true)
    try {
      const booking = { ...f, packageId: pkg.id, packageName: pkg.name }
      const receipt = await pay({ booking, amount: q.payNow, method: f.method })
      addBooking({ ...booking, ref: receipt.id, mode: receipt.mode, total: q.total, paid: q.payNow, later: q.later })
      saveDraft(pkg.id, null)
      go('/bookings', { state: { done: receipt.id } })
    } catch (err) { setProblem(err.message) }
    finally { paying.current = false; setBusy(false) }
  }

  const field = (key, label, props) => (
    <label htmlFor={key}>{label}
      <input id={key} name={key} value={f[key]} onChange={e => set(key, e.target.value)} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? key + '-error' : undefined} {...props} />
      {errors[key] && <span className="error" id={key + '-error'}>{errors[key]}</span>}
    </label>
  )
  const choices = (key, list) => list.map(o => (
    <label className="choice" key={o.id}>
      <input type="radio" name={key} id={`${key}-${o.id}`} checked={f[key] === o.id} onChange={() => set(key, o.id)} />
      <span><strong>{o.name}</strong> {o.note}</span>
    </label>
  ))

  return (
    <section className="band checkout">
      <form ref={formRef} onSubmit={submit} noValidate>
        <h1>Book {pkg.name}</h1>
        <fieldset disabled={busy}>
          <legend>Trip</legend>
          <div className="pair">
            {field('date', 'Start date', { type: 'date', min: minDate(), max: maxDate() })}
            <label htmlFor="people">Travellers
              <select id="people" name="people" value={f.people} onChange={e => set('people', +e.target.value)}>
                {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
              </select>
            </label>
          </div>
          <Season months={pkg.months} />
        </fieldset>
        <fieldset disabled={busy}><legend>Stay</legend><div className="choices">{choices('stay', STAYS)}</div></fieldset>
        <fieldset disabled={busy}>
          <legend>Lead traveller</legend>
          {field('name', 'Full name, as on photo ID', { autoComplete: 'name' })}
          <div className="pair">
            {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
            {field('phone', 'Mobile number', { type: 'tel', autoComplete: 'tel' })}
          </div>
        </fieldset>
        <fieldset disabled={busy}>
          <legend>Payment</legend>
          <div className="choices">
            {choices('plan', [
              { id: 'advance', name: 'Pay 25% now', note: `${rupees(quote(pkg, f.stay, f.people, 'advance').payNow)} today, the rest before the trip` },
              { id: 'full', name: 'Pay in full', note: `${rupees(q.total)} today` },
            ])}
          </div>
          <div className="choices three">{choices('method', METHODS)}</div>
          {paymentMode === 'demo' && <p className="notice"><strong>Demo checkout.</strong> No money is taken and no trip is reserved. We never ask for card or UPI details on this page.</p>}
          {paymentMode === 'test' && <p className="notice"><strong>Test mode.</strong> Razorpay will open with test payments only.</p>}
          {paymentMode === 'live' && <p className="notice">You will enter payment details in Razorpay’s secure window.</p>}
        </fieldset>
        {problem && <p className="error" role="alert">{problem}</p>}
        <button className="button pay" disabled={busy}>{busy ? 'Processing…' : `${paymentMode === 'demo' ? 'Try demo payment of' : 'Pay'} ${rupees(q.payNow)}`}</button>
      </form>
      <aside aria-label="Price summary">
        <Photo name={pkg.photo} eager />
        <h2>{pkg.name}</h2>
        <p>{duration(pkg)} from {pkg.start}{f.date && `, starting ${niceDate(f.date)}`}</p>
        <dl>
          <div><dt>{rupees(q.perPerson)} × {f.people}</dt><dd>{rupees(q.total)}</dd></div>
          <div className="now"><dt>Pay now</dt><dd>{rupees(q.payNow)}</dd></div>
          {q.later > 0 && <div><dt>Pay later</dt><dd>{rupees(q.later)}</dd></div>}
        </dl>
        <Link to={`/package/${pkg.id}`}>Back to the plan</Link>
      </aside>
    </section>
  )
}
