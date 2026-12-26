import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Package from './pages/Package.jsx'
import Checkout from './pages/Checkout.jsx'
import Bookings from './pages/Bookings.jsx'
import Credits from './pages/Credits.jsx'

function ScrollToTop() {
  const { pathname, state } = useLocation()
  useEffect(() => {
    const target = state?.to && document.getElementById(state.to)
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, state])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <header className="top band">
        <Link to="/" className="logo">Buransh Travels</Link>
        <nav aria-label="Main">
          <Link to="/" state={{ to: 'char-dham' }}>Char Dham</Link>
          <Link to="/" state={{ to: 'packages' }}>Packages</Link>
          <Link to="/bookings">My bookings</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/package/:id" element={<Package />} />
          <Route path="/book/:id" element={<Checkout />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/credits" element={<Credits />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <footer className="band">
        <div>
          <p className="logo">Buransh Travels</p>
          <p>Named after the red rhododendron that flowers across Uttarakhand each spring.</p>
        </div>
        <div>
          <Link to="/" state={{ to: 'packages' }}>All packages</Link>
          <Link to="/" state={{ to: 'questions' }}>Before you go</Link>
          <Link to="/credits">Photo credits</Link>
        </div>
        <p className="sample">Sample site: the business name, prices and itineraries are examples.</p>
      </footer>
    </>
  )
}

export function Missing() {
  return <section className="band narrow"><h1>We can’t find that page</h1><p><Link to="/">See all packages</Link></p></section>
}
