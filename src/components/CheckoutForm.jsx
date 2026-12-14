
import { useState } from 'react'
import { validatePromo, calculateDiscount } from '../services/promos.js'

const MAHALLAHS = ['Ali', 'Aminah', 'Faruq', 'Asiah', 'Bilal', 'Hafsa', 'Uthman', 'Zubair']

function validate(values) {
  const errors = {}

  if (values.name.trim().length < 3) errors.name = 'Enter your name (at least 3 characters).'
  if (!values.mahallah) errors.mahallah = 'Choose your mahallah.'

  if (!values.pickupTime) {
    errors.pickupTime = 'Choose a pickup time.'
  } else if (values.pickupTime < '07:00' || values.pickupTime > '22:00') {
    errors.pickupTime = 'Pickup must be between 7:00 am and 10:00 pm.'
  }

  return errors
}

function CheckoutForm({ onPlaceOrder, vendorId, subtotal, disabled = false }) {
  const [values, setValues] = useState({
    name: '',
    mahallah: '',
    pickupTime: '',
    promoCode: '',
  })

  const [errors, setErrors] = useState({})
  const [promo, setPromo] = useState(null)
  const [promoMessage, setPromoMessage] = useState('')
  const [checkingPromo, setCheckingPromo] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))

    if (name === 'promoCode') {
      setPromo(null)
      setPromoMessage('')
    }
  }

  async function handleApplyPromo() {
    if (!values.promoCode.trim()) {
      setPromoMessage('Enter a promo code first.')
      return
    }

    if (!vendorId) {
      setPromoMessage('A single-vendor cart is required for this promotion.')
      return
    }

    setCheckingPromo(true)
    setPromo(null)
    setPromoMessage('')

    try {
      const result = await validatePromo(vendorId, values.promoCode)

      if (!result.valid) {
        setPromoMessage(result.message)
        return
      }

      setPromo(result.promo)
      setPromoMessage('Promo code applied successfully!')
    } catch (error) {
      setPromoMessage(error.message)
    } finally {
      setCheckingPromo(false)
    }
  }

  const discount = promo
    ? calculateDiscount(subtotal, promo)
    : 0

  const finalTotal = Math.max(0, subtotal - discount)

  function handleSubmit(event) {
    event.preventDefault()
    if (disabled) return

    const found = validate(values)
    setErrors(found)

    if (Object.keys(found).length === 0) {
      onPlaceOrder({
        name: values.name,
        mahallah: values.mahallah,
        pickupTime: values.pickupTime,
        promo: promo
          ? {
              id: promo.id,
              code: promo.code,
              discount,
              vendorId,
            }
          : null,
      })
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h3>Checkout</h3>

      <label htmlFor="name">Name</label>
      <input id="name" name="name" value={values.name} onChange={handleChange} />
      {errors.name && <p className="field-error">{errors.name}</p>}

      <label htmlFor="mahallah">Mahallah</label>
      <select id="mahallah" name="mahallah" value={values.mahallah} onChange={handleChange}>
        <option value="">Select…</option>
        {MAHALLAHS.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>
      {errors.mahallah && <p className="field-error">{errors.mahallah}</p>}

      <label htmlFor="pickupTime">Pickup time</label>
      <input id="pickupTime" name="pickupTime" type="time" value={values.pickupTime} onChange={handleChange} />
      {errors.pickupTime && <p className="field-error">{errors.pickupTime}</p>}

      <hr />

      <h3>Promo code</h3>
      <label htmlFor="promoCode">Enter promo code</label>
      <input
        id="promoCode"
        name="promoCode"
        placeholder="e.g. KIK10"
        value={values.promoCode}
        onChange={handleChange}
      />

      <button
        type="button"
        className="btn"
        onClick={handleApplyPromo}
        disabled={checkingPromo}
      >
        {checkingPromo ? 'Checking...' : 'Apply promo'}
      </button>

      {promoMessage && <p>{promoMessage}</p>}

      <hr />

      <p>Subtotal: RM {subtotal.toFixed(2)}</p>
      <p>Discount: RM {discount.toFixed(2)}</p>
      <strong>Total: RM {finalTotal.toFixed(2)}</strong>

      <button type="submit" className="btn" disabled={disabled}>Place order</button>
    </form>
  )
}

export default CheckoutForm
