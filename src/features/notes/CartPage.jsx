
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'

function CartPage() {
  const { cart, total, changeQty, removeFromCart, clearCart, changeNote } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  // Identify whether the cart contains items from one vendor.
  const vendorIds = [...new Set(cart.map((line) => line.item.vendorId))]
  const promoVendorId = vendorIds.length === 1 ? vendorIds[0] : null

  async function handlePlaceOrder(details) {
    setError('')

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

          <CheckoutForm
            onPlaceOrder={handlePlaceOrder}
            vendorId={promoVendorId}
            subtotal={total}
          />
        </div>
      </div>
    </section>
  )
}

export default CartPage
