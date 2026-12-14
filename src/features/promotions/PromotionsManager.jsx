// Feature: Kik Foodie Promotions · 2329805

// Feature: Kik Foodie Promotions - 2329805
import { useState } from 'react'
import { useSubscription } from '../../hooks/useSubscription.js'
import {
  subscribeToPromos,
  createPromo,
  setPromoActive,
  deletePromo,
} from '../../services/promos.js'

const EMPTY = {
  code: '',
  discountType: 'percentage',
  discountValue: '',
  expiresAt: '',
}

function PromotionsManager({ vendorId, ownerUid }) {
  const { data: promos } = useSubscription(
  subscribeToPromos,
  [vendorId, ownerUid],
  []
)
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')

    const discount = Number(values.discountValue)

    if (!values.code.trim()) {
      return setError('Enter a promo code.')
    }

    if (!(discount > 0)) {
      return setError('Discount must be greater than 0.')
    }

    if (
      values.discountType === 'percentage' &&
      discount > 100
    ) {
      return setError('Percentage discount cannot exceed 100%.')
    }

    if (
      values.expiresAt &&
      new Date(`${values.expiresAt}T23:59:59`) < new Date()
    ) {
      return setError('Expiry date must be in the future.')
    }

    try {
      await createPromo(vendorId, ownerUid, values)
      setValues(EMPTY)
      setMessage('Promotion created successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleToggle(promo) {
    try {
      await setPromoActive(promo.id, !promo.active)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(promoId) {
    if (!window.confirm('Delete this promotion?')) return

    try {
      await deletePromo(promoId)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="card form">
      <h3>Promotions Manager</h3>

      <form onSubmit={handleSubmit}>
        <label htmlFor="promo-code">Promo code</label>
        <input
          id="promo-code"
          name="code"
          placeholder="e.g. KIK10"
          value={values.code}
          onChange={handleChange}
          required
        />

        <label htmlFor="discount-type">Discount type</label>
        <select
          id="discount-type"
          name="discountType"
          value={values.discountType}
          onChange={handleChange}
        >
          <option value="percentage">Percentage (%)</option>
          <option value="fixed">Fixed amount (RM)</option>
        </select>

        <label htmlFor="discount-value">Discount value</label>
        <input
          id="discount-value"
          name="discountValue"
          type="number"
          min="0.01"
          step="0.01"
          value={values.discountValue}
          onChange={handleChange}
          required
        />

        <label htmlFor="promo-expiry">Expiry date (optional)</label>
        <input
          id="promo-expiry"
          name="expiresAt"
          type="date"
          value={values.expiresAt}
          onChange={handleChange}
        />

        {error && <p className="field-error">{error}</p>}
        {message && <p className="success">{message}</p>}

        <button type="submit" className="btn">
          Create promotion
        </button>
      </form>

      <h3>Your promotions</h3>

      {promos.length === 0 && (
        <p className="muted">No promotions created yet.</p>
      )}

      <ul className="cart-list">
        {promos.map((promo) => (
          <li key={promo.id} className="cart-line">
            <div>
              <strong>{promo.code}</strong>
              <p className="muted">
                {promo.discountType === 'percentage'
                  ? `${promo.discountValue}% off`
                  : `RM ${promo.discountValue} off`}
              </p>
            </div>

            <label>
              <input
                type="checkbox"
                checked={promo.active}
                onChange={() => handleToggle(promo)}
              />
              Active
            </label>

            <button
              type="button"
              className="link danger"
              onClick={() => handleDelete(promo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default PromotionsManager
