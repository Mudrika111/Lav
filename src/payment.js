// Payment in three modes:
//   demo  no key set: nothing is charged and no gateway is contacted
//   test  rzp_test_ key: Razorpay's own test checkout
//   live  rzp_live_ key: needs your backend, which sets the amount and verifies the result
const KEY = import.meta.env.VITE_RAZORPAY_KEY_ID || ''
const API = (import.meta.env.VITE_PAYMENT_API || '').replace(/\/$/, '')
export const paymentMode = !KEY ? 'demo' : KEY.startsWith('rzp_live_') ? 'live' : 'test'

export class PaymentCancelled extends Error {}

let loading
function loadRazorpay() {
  loading ||= new Promise((ok, fail) => {
    const s = document.createElement('script')
    s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.onload = ok
    s.onerror = () => { loading = null; s.remove(); fail(new Error('Could not reach the payment gateway. Check your connection and try again.')) }
    document.head.append(s)
  })
  return loading
}

async function post(path, body) {
  const r = await fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  if (!r.ok) throw new Error('The payment server did not accept the request. Please try again.')
  return r.json()
}

export async function pay({ booking, amount, method }) {
  if (paymentMode === 'demo') {
    await new Promise(r => setTimeout(r, 900))
    return { id: 'DEMO-' + Date.now().toString(36).toUpperCase(), mode: 'demo' }
  }
  if (paymentMode === 'live' && !API) throw new Error('Live payments need VITE_PAYMENT_API. See the README.')
  await loadRazorpay()
  // The server works out the price from these choices; it must never trust an amount sent by the browser.
  const order = API ? await post('/orders', { packageId: booking.packageId, stay: booking.stay, people: booking.people, plan: booking.plan, date: booking.date }) : null
  const result = await new Promise((ok, fail) => {
    const rz = new window.Razorpay({
      key: KEY, currency: 'INR', amount: order ? order.amount : amount * 100, order_id: order?.id,
      name: 'Buransh Travels', description: booking.packageName,
      prefill: { name: booking.name, email: booking.email, contact: booking.phone, method },
      theme: { color: '#1d3a9c' }, handler: ok,
      modal: { ondismiss: () => fail(new PaymentCancelled('Payment was not completed. Your details are still here.')) },
    })
    rz.open()
  })
  if (API) {
    try { await post('/verify', result) }
    catch { throw new Error(`Your payment (${result.razorpay_payment_id}) went through but we could not confirm it. Do not pay again: contact us with this ID.`) }
  }
  return { id: result.razorpay_payment_id, mode: paymentMode }
}
