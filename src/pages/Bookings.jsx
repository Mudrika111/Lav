import { Link, useLocation } from 'react-router-dom'
import { STAYS } from '../data/packages.js'
import { getBookings, niceDate, rupees } from '../lib.js'

export default function Bookings() {
  const done = useLocation().state?.done
  const list = getBookings()
  const latest = list.find(b => b.ref === done)
  return (
    <section className="band narrow">
      <h1>{latest ? (latest.mode === 'live' ? 'Your trip is booked' : 'Demo booking complete') : 'My bookings'}</h1>
      {latest && <p className="lead" role="status">{latest.mode === 'live' ? `We received ${rupees(latest.paid)}.` : 'This was a practice run. No money was taken and no trip is reserved.'}</p>}
      {list.length === 0 && <p className="lead">Nothing booked yet. <Link to="/" state={{ to: 'packages' }}>Choose a trip</Link></p>}
      {list.map(b => (
        <article className="ticket" key={b.ref}>
          <div>
            <h2>{b.packageName}</h2>
            <p>{niceDate(b.date)}, {b.people} {b.people === 1 ? 'traveller' : 'travellers'}, {STAYS.find(s => s.id === b.stay)?.name} stay</p>
            <p>{b.name}</p>
            <p>Reference {b.ref}</p>
          </div>
          <dl>
            <div><dt>{b.mode === 'live' ? 'Paid' : 'Paid (demo)'}</dt><dd>{rupees(b.paid)}</dd></div>
            <div><dt>Still to pay</dt><dd>{rupees(b.later)}</dd></div>
          </dl>
        </article>
      ))}
      {list.length > 0 && <p>Saved in this browser only.</p>}
    </section>
  )
}
