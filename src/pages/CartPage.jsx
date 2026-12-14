import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { useVendors } from '../hooks/useVendors.js'
import { useNow } from '../hooks/useNow.js'
import { placeOrders } from '../services/orders.js'
import { getShopStatus } from '../utils/shopStatus.js'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'

function CartPage() {
  const { cart, total, changeQty, removeFromCart, clearCart, changeNote } = useCart()
  const { user } = useAuth()
  const { vendors, loading: vendorsLoading } = useVendors()
  const now = useNow()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  // Identify whether the cart contains items from one vendor.
  const vendorIds = [...new Set(cart.map((line) => line.item.vendorId))]
  const promoVendorId = vendorIds.length === 1 ? vendorIds[0] : null
  const vendorMap = new Map(vendors.map((vendor) => [vendor.id, vendor]))
  const closedVendorNames = vendorsLoading
    ? []
    : [...new Set(vendorIds.filter((vendorId) => {
        const vendor = vendorMap.get(vendorId)
        return !vendor || !getShopStatus(vendor, now).isOpenNow
      }).map((vendorId) => (
        vendorMap.get(vendorId)?.name ??
        cart.find((line) => line.item.vendorId === vendorId)?.item.vendorName ??
        'Unknown shop'
      )))]
  const orderingBlocked = !vendorsLoading && closedVendorNames.length > 0

  async function handlePlaceOrder(details) {
    setError('')

    if (vendorsLoading) {
      setError('Checking shop availability. Please try again in a moment.')
      return
    }

    const unavailable = vendorIds.filter((vendorId) => {
      const vendor = vendorMap.get(vendorId)
      return !vendor || !getShopStatus(vendor, now).isOpenNow
    })
    if (unavailable.length > 0) {
      setError('One or more shops in your cart are closed. Remove their items or order during opening hours.')
      return
    }

    try {
      await placeOrders(user, cart, details)
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(`Could not place the order: ${err.message}`)
    }
  }

  if (cart.length === 0) {
    return (
      <section>
        <h2 className="section-title">Your cart</h2>
        <p className="muted">Your cart is empty. Pick something from a menu first.</p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">Your cart</h2>

      <div className="cart-layout">
        <div className="card">
          <ul className="cart-list">
            {cart.map((line) => (
              <CartItem
                key={line.item.id}
                line={line}
                onChangeQty={changeQty}
                onRemove={removeFromCart}
                onChangeNote={changeNote}
              />
            ))}
          </ul>

          <p className="cart-total">Subtotal: RM {total.toFixed(2)}</p>
        </div>

        <div>
          {error && <p className="field-error" role="alert">{error}</p>}
          {orderingBlocked && (
            <p className="field-error" role="alert">
              Ordering is unavailable: {closedVendorNames.join(', ')} {closedVendorNames.length === 1 ? 'is' : 'are'} currently closed.
            </p>
          )}

          <CheckoutForm
            onPlaceOrder={handlePlaceOrder}
            vendorId={promoVendorId}
            subtotal={total}
            disabled={orderingBlocked || vendorsLoading}
          />
        </div>
      </div>
    </section>
  )
}

export default CartPage
