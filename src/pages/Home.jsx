







import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { DHAMS, KINDS, PACKAGES } from '../data/packages.js'
import { MONTHS } from '../lib.js'
import { Card, Photo } from '../ui.jsx'

const SORTS = {
  picked: ['Our order', () => 0],
  low: ['Price: low to high', (a, b) => a.price - b.price],
  high: ['Price: high to low', (a, b) => b.price - a.price],
  short: ['Shortest first', (a, b) => a.days.length - b.days.length],
}

export default function Home() {
  const [kind, setKind] = useState('all')
  const [month, setMonth] = useState(0)
  const [sort, setSort] = useState('picked')
  const list = useMemo(() => PACKAGES
    .filter(p => (kind === 'all' || p.kind === kind) && (!month || p.months.includes(month)))
    .sort(SORTS[sort][1]), [kind, month, sort])
  const show = k => { setKind(k); setMonth(0); document.getElementById('packages').scrollIntoView() }

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Uttarakhand, from the four dhams to the snow line</h1>
          <p>Yatra, treks, camps and hotel stays. Pick a trip, see every day of the plan, and book it with a 25% advance.</p>
          <div className="kinds">
            {KINDS.map(k => <button key={k.id} onClick={() => show(k.id)}>{k.name}</button>)}
          </div>
        </div>
        <Photo name="kedarnath" eager fetchPriority="high" />
      </section>

      <section className="band blue" id="char-dham">
        <h2>The Char Dham</h2>
        <p className="lead">Four temples, visited from west to east. They usually open in late April or May and close around Diwali. The temple committees announce the dates each year.</p>
        <ol className="dhams">
          {DHAMS.map(d => (
            <li key={d.name}>
              <Photo name={d.photo} />
              <h3><Link to={`/package/${d.pkg}`}>{d.name}</Link></h3>
              <p>{d.deity}, {d.height}</p>
              <p>{d.reach}</p>
            </li>
          ))}
        </ol>
        <Link className="button" to="/package/char-dham-classic">See the 10-day Char Dham Yatra</Link>
      </section>

      <section className="band" id="packages">
        <h2>Packages</h2>
        <div className="filters">
          <div className="tabs" role="group" aria-label="Type of trip">
            {[{ id: 'all', name: 'All' }, ...KINDS].map(k => (
              <button key={k.id} aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>{k.name}</button>
            ))}
          </div>
          <label>Travel month
            <select id="month" value={month} onChange={e => setMonth(+e.target.value)}>
              <option value={0}>Any month</option>
              {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
          </label>
          <label>Sort by
            <select id="sort" value={sort} onChange={e => setSort(e.target.value)}>
              {Object.entries(SORTS).map(([id, [name]]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
        </div>
        <p className="count" aria-live="polite">{list.length} {list.length === 1 ? 'trip' : 'trips'}. Prices are per person on twin sharing.</p>
        {list.length
          ? <div className="cards">{list.map(p => <Card key={p.id} pkg={p} />)}</div>
          : <p className="empty">No trips of this type run in {MONTHS[month - 1]}. <button className="link" onClick={() => setMonth(0)}>Show any month</button></p>}
      </section>

      <section className="band marigold" id="questions">
        <h2>Before you go</h2>
        <div className="answers">
          <div><h3>Register for the yatra</h3><p>Every Char Dham pilgrim must register with the Uttarakhand government before travelling. Carry the same photo ID you register with.</p></div>
          <div><h3>Take the height seriously</h3><p>Kedarnath is above 3,500 m. Walk slowly, drink water, and see a doctor first if you have a heart or lung condition, or are pregnant.</p></div>
          <div><h3>Leave a spare day</h3><p>Rain and landslides can close mountain roads, mostly from July to mid-September. Don’t book a tight train or flight home.</p></div>
          <div><h3>Pack for cold nights</h3><p>Even in June, nights at the temples are cold. Bring a warm jacket, rain cover, worn-in shoes and a torch.</p></div>
        </div>
      </section>
    </>
  )
}
