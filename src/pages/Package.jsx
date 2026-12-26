import { Link, useParams } from 'react-router-dom'
import { PACKAGES, STAYS } from '../data/packages.js'
import { duration, quote, rupees } from '../lib.js'
import { Card, Photo, Season } from '../ui.jsx'
import { Missing } from '../App.jsx'

export default function Package() {
  const { id } = useParams()
  const p = PACKAGES.find(x => x.id === id)
  if (!p) return <Missing />
  const more = PACKAGES.filter(x => x.id !== id && x.kind === p.kind).slice(0, 3)
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>{p.name}</h1>
          <p>{p.about}</p>
          <p className="price"><strong>{rupees(p.price)}</strong> per person</p>
          <Link className="button" to={`/book/${p.id}`}>Book this trip</Link>
        </div>
        <Photo name={p.photo} eager />
      </section>
      <section className="band blue facts">
        <dl>
          <div><dt>Length</dt><dd>{duration(p)}</dd></div>
          <div><dt>Starts from</dt><dd>{p.start}</dd></div>
          <div><dt>Effort</dt><dd>{p.level}</dd></div>
          <div><dt>Highest point</dt><dd>about {p.high.toLocaleString('en-IN')} m</dd></div>
          <div><dt>Runs in</dt><dd><Season months={p.months} /></dd></div>
        </dl>
      </section>
      <section className="band split">
        <div>
          <h2>Day by day</h2>
          <ol className="days">{p.days.map((d, i) => <li key={i}><strong>Day {i + 1}</strong><span>{d}</span></li>)}</ol>
        </div>
        <div>
          <h2>What you get</h2>
          <h3>Included</h3>
          <ul>{p.includes.map(x => <li key={x}>{x}</li>)}</ul>
          <h3>Not included</h3>
          <ul>{p.excludes.map(x => <li key={x}>{x}</li>)}</ul>
          <h3>Choose your stay</h3>
          <ul className="stays">
            {STAYS.map(s => <li key={s.id}><Link to={`/book/${p.id}?stay=${s.id}`}>{s.name}</Link><span>{s.note}</span><strong>{rupees(quote(p, s.id, 1, 'full').perPerson)}</strong></li>)}
          </ul>
        </div>
      </section>
      <section className="band gallery" aria-label="Photos of the area">{p.gallery.map(g => <Photo key={g} name={g} />)}</section>
      {more.length > 0 && <section className="band"><h2>Similar trips</h2><div className="cards">{more.map(x => <Card key={x.id} pkg={x} />)}</div></section>}
    </>
  )
}
