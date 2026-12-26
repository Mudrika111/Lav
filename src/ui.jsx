import { Link } from 'react-router-dom'
import photos from './data/photos.json'
import { KINDS } from './data/packages.js'
import { MONTHS, duration, rupees } from './lib.js'

export function Photo({ name, eager, ...rest }) {
  const p = photos[name]
  return <img src={`${import.meta.env.BASE_URL}photos/${name}.jpg`} alt={p.alt} width={p.width} height={p.height} loading={eager ? 'eager' : 'lazy'} {...rest} />
}

export function Season({ months }) {
  return (
    <div className="season" role="img" aria-label={'Runs in ' + months.map(m => MONTHS[m - 1]).join(', ')}>
      {MONTHS.map((m, i) => <span key={m} className={months.includes(i + 1) ? 'on' : ''}>{m[0]}</span>)}
    </div>
  )
}

export function Card({ pkg }) {
  return (
    <article className="card">
      <Photo name={pkg.photo} />
      <div className="card-body">
        <p className="meta">{KINDS.find(k => k.id === pkg.kind).name} · {duration(pkg)}</p>
        <h3><Link to={`/package/${pkg.id}`}>{pkg.name}</Link></h3>
        <p>{pkg.about}</p>
        <Season months={pkg.months} />
        <p className="price"><strong>{rupees(pkg.price)}</strong> per person</p>
      </div>
    </article>
  )
}
