// Feature: surplus · owner 2419671
// Vendor dashboard panel: post a surplus deal for your own shop, change how
// many portions are left, or remove a deal.

import { useState } from 'react'
import { useSubscription } from '../../hooks/useSubscription.js'
import {
  subscribeToShopSurplus,
  createSurplus,
  setSurplusQuantity,
  deleteSurplus,
  isLive,
  todayAt,
} from './surplus.js'

const EMPTY = {
  itemName: '', originalPrice: '', surplusPrice: '', quantity: '', pickupUntil: '', photoUrl: '',
}

function SurplusManager({ vendor, ownerUid }) {
  const { data: deals } = useSubscription(subscribeToShopSurplus, [vendor.id], [])
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const handleChange = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    const original = Number(values.originalPrice)
    const surplus = Number(values.surplusPrice)
    const qty = Number(values.quantity)

    if (!values.itemName.trim()) return setError('Enter the dish name.')
    if (!(original > 0) || !(surplus > 0)) return setError('Prices must be above 0.')
    if (surplus >= original) return setError('Surplus price must be lower than the normal price.')
    if (!Number.isInteger(qty) || qty < 1) return setError('Portions must be a whole number, at least 1.')
    if (!values.pickupUntil) return setError('Choose a pick-up time.')
    if (todayAt(values.pickupUntil) <= new Date()) return setError('Pick-up time must be later today.')
    if (values.photoUrl.trim() && !values.photoUrl.trim().startsWith('https://')) {
      return setError('Photo link must start with https://')
    }

    try {
      await createSurplus(vendor, ownerUid, values)
      setValues(EMPTY)
      setMessage('Surplus deal posted.')
    } catch (err) {
      setError(err.message)
    }
  }

  async function run(action) {
    setError('')
    try {
      await action()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="card form">
      <h3>Surplus food</h3>
      <p className="muted">Sell leftover portions cheaper before closing, instead of throwing them away.</p>

      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="surplus-name">Dish</label>
        <input id="surplus-name" name="itemName" value={values.itemName} onChange={handleChange}
          placeholder="e.g. Nasi Lemak" />

        <label htmlFor="surplus-original">Normal price (RM)</label>
        <input id="surplus-original" name="originalPrice" type="number" min="0.01" step="0.01"
          value={values.originalPrice} onChange={handleChange} />

        <label htmlFor="surplus-price">Surplus price (RM)</label>
        <input id="surplus-price" name="surplusPrice" type="number" min="0.01" step="0.01"
          value={values.surplusPrice} onChange={handleChange} />

        <label htmlFor="surplus-qty">Portions left</label>
        <input id="surplus-qty" name="quantity" type="number" min="1" step="1"
          value={values.quantity} onChange={handleChange} />

        <label htmlFor="surplus-until">Pick up by (today)</label>
        <input id="surplus-until" name="pickupUntil" type="time"
          value={values.pickupUntil} onChange={handleChange} />

        <label htmlFor="surplus-photo">Photo link (optional)</label>
        <input id="surplus-photo" name="photoUrl" type="url" placeholder="https://..."
          value={values.photoUrl} onChange={handleChange} />

        {error && <p className="field-error" role="alert">{error}</p>}
        {message && <p className="success">{message}</p>}
        <button type="submit" className="btn">Post deal</button>
      </form>

      <h3>Your surplus deals</h3>
      {deals.length === 0 && <p className="muted">No surplus deals yet.</p>}
      <ul className="cart-list">
        {deals.map((deal) => (
          <li key={deal.id} className="cart-line">
            <div>
              <p className="cart-name">{deal.itemName}</p>
              <p className="muted">
                RM {Number(deal.surplusPrice).toFixed(2)} · {isLive(deal) ? 'live' : 'ended'}
              </p>
            </div>
            <div className="qty">
              <button type="button" aria-label="One less"
                onClick={() => run(() => setSurplusQuantity(deal.id, deal.quantity - 1))}>−</button>
              <span>{deal.quantity}</span>
              <button type="button" aria-label="One more"
                onClick={() => run(() => setSurplusQuantity(deal.id, deal.quantity + 1))}>+</button>
            </div>
            <span />
            <button type="button" className="link danger"
              onClick={() => window.confirm('Remove this deal?') && run(() => deleteSurplus(deal.id))}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default SurplusManager
