# Buransh Travels

React + Vite travel site for Uttarakhand: Char Dham, Kedarnath, treks, camps and hotels.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # static site in dist/

Change packages and prices in `src/data/packages.js`, the business name in `src/App.jsx`, `index.html` and `src/payment.js`,
photos in `public/photos` with credits in `src/data/photos.json`. Keep the credits page: the photo licences require it.

## Payments (Razorpay)

With no key, checkout is a demo and charges nothing.

1. Copy `.env.example` to `.env.local` and set `VITE_RAZORPAY_KEY_ID` to a `rzp_test_` key. Restart the dev server.
2. For live payments, build a small backend and set `VITE_PAYMENT_API` to its URL. The site refuses live keys without it.
   - `POST /orders` gets `{packageId, stay, people, plan, date}`. Work out the price on the server, create a Razorpay order, save the booking and return `{id, amount}` (amount in paise).
   - `POST /verify` gets `{razorpay_order_id, razorpay_payment_id, razorpay_signature}`. Check the signature with your key secret, mark the booking paid and return JSON. Return an error status if it does not match.

Never put the Razorpay key secret in this project. Bookings are kept only in the visitor's browser until you add that backend.
