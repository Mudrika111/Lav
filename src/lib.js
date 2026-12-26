import { STAYS, YATRA_WINDOW } from './data/packages.js'

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const rupees = n => '₹' + Math.round(n).toLocaleString('en-IN')
export const duration = p => (p.days.length === 1 ? '1 day' : `${p.days.length} days, ${p.days.length - 1} night${p.days.length > 2 ? 's' : ''}`)

const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
export const niceDate = s => parse(s).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
export function minDate(now = new Date()) { return iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7)) }
export function maxDate(now = new Date()) { return iso(new Date(now.getFullYear() + 1, now.getMonth(), now.getDate())) }

const isYatra = pkg => pkg.kind === 'chardham' || pkg.kind === 'kedarnath'
const templesOpen = (pkg, date) => !isYatra(pkg) || (date.slice(5) >= YATRA_WINDOW.from && date.slice(5) <= YATRA_WINDOW.to)

export function firstOpenDate(pkg, now = new Date()) {
  const d = parse(minDate(now))
  while (!pkg.months.includes(d.getMonth() + 1) || !templesOpen(pkg, iso(d))) d.setDate(d.getDate() + 1)
  return iso(d)
}

export function quote(pkg, stayId, people, plan) {
  const stay = STAYS.find(s => s.id === stayId) || STAYS[0]
  const perPerson = Math.round(pkg.price * (1 + stay.add) / 10) * 10
  const total = perPerson * people
  const payNow = plan === 'advance' ? Math.round(total * 0.25) : total
  return { stay, perPerson, total, payNow, later: total - payNow }
}

export function checkBooking(f, pkg, now = new Date()) {
  const e = {}
  if (!f.date) e.date = 'Choose a start date.'
  else if (f.date < minDate(now)) e.date = 'Choose a date at least 7 days from today.'
  else if (f.date > maxDate(now)) e.date = 'Choose a date within the next year.'
  else if (!pkg.months.includes(parse(f.date).getMonth() + 1)) e.date = `This trip runs in ${pkg.months.map(m => MONTHS[m - 1]).join(', ')}.`
  else if (!templesOpen(pkg, f.date)) e.date = `We take temple bookings for ${YATRA_WINDOW.text}, when the temples are normally open.`
  if (!(Number.isInteger(f.people) && f.people >= 1 && f.people <= 12)) e.people = 'Choose 1 to 12 travellers.'
  if (f.name.trim().length < 2) e.name = 'Enter the lead traveller’s name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Enter an email like name@example.com.'
  if (!/^(\+?91|0)?[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a 10-digit Indian mobile number.'
  return e
}

const read = (store, key, fallback) => { try { return JSON.parse(store().getItem(key)) ?? fallback } catch { return fallback } }
const write = (store, key, v) => { try { store().setItem(key, JSON.stringify(v)) } catch { /* storage blocked: carry on without it */ } }
const local = () => localStorage, session = () => sessionStorage
// Fallback for browsers that block storage: keeps this visit's bookings in memory.
let memory = []
export const getBookings = () => { const b = read(local, 'buransh.bookings', null); return Array.isArray(b) && b.length >= memory.length ? b : memory }
export const addBooking = b => { memory = [b, ...getBookings()]; write(local, 'buransh.bookings', memory) }
export const getDraft = id => read(session, 'buransh.draft.' + id, null)
export const saveDraft = (id, v) => write(session, 'buransh.draft.' + id, v)
