import photos from '../data/photos.json'
import { Photo } from '../ui.jsx'

export default function Credits() {
  return (
    <section className="band">
      <h1>Photo credits</h1>
      <p className="lead">All photos are from Wikimedia Commons. We resized them, and pages may crop them to fit.</p>
      <ul className="credits">
        {Object.entries(photos).map(([id, p]) => (
          <li key={id}><Photo name={id} />
            <p><a href={p.source}>{p.title}</a> by {p.artist}, {p.licenseUrl ? <a href={p.licenseUrl}>{p.license}</a> : p.license}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
