// Feature: surplus · owner 2419671
// Grid of live surplus deals with "Add to cart". Shared by the /surplus page
// (all shops) and the vendor page (one shop).

import { Link } from 'react-router'
import { useCart } from '../../hooks/useCart.js'

const timeOf = (deal) =>
  deal.availableUntil?.toDate?.().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

function SurplusDeals({ deals, showShop = false }) {
  const { addToCart } = useCart()

  function handleAdd(deal) {
    // Same shape as a menu item, so the cart and placeOrders() work unchanged.
    addToCart({
      id: `surplus-${deal.id}`,
      name: `${deal.itemName} (Surplus)`,
      price: deal.surplusPrice,
      category: 'Surplus',
      available: true,
      vendorId: deal.shopId,
      shopId: deal.shopId,
      vendorName: deal.shopName,
      vendorOwnerUid: deal.ownerUid ?? null,
    })
  }

  return (
    <div className="grid">
      {deals.map((deal) => {
        const off = Math.round((1 - deal.surplusPrice / deal.originalPrice) * 100)
        return (
          <article key={deal.id} className="card menu-card">
            {deal.photoUrl && (
              <img src={deal.photoUrl} alt={deal.itemName} loading="lazy"
                style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8 }} />
            )}
            <p className="tag">Surplus · {off}% off</p>
            {showShop && (
              <p className="muted">
                <Link to={`/vendor/${deal.shopId}`}>{deal.shopName}</Link>
              </p>
            )}
            <h3>{deal.itemName}</h3>
            <p className="price">
              RM {Number(deal.surplusPrice).toFixed(2)}{' '}
              <s className="muted">RM {Number(deal.originalPrice).toFixed(2)}</s>
            </p>
            <p className="muted">
              {deal.quantity} left · pick up by {timeOf(deal) ?? 'closing'}
            </p>
            <button className="btn" onClick={() => handleAdd(deal)}>
              Add to cart
            </button>
          </article>
        )
      })}
    </div>
  )
}

export default SurplusDeals
