// Feature: favorites
// Owner: 2419091 (Aznil)
// Page displaying all saved menu items across shops for the logged-in user.

import { Link } from 'react-router'
import { useFavorites } from './useFavorites.js'
import { useCart } from '../../hooks/useCart.js'
import { Loading } from '../../components/Status.jsx'

function FavoritesPage() {
  const { favorites, loading, toggleFavorite } = useFavorites()
  const { addToCart } = useCart()

  if (loading) return <Loading />

  return (
    <section>
      <h2 className="section-title">My Favorites</h2>
      {favorites.length === 0 ? (
        <p className="muted">
          You have no saved items yet. Browse <Link to="/">vendors</Link> and click Favorite on any dish.
        </p>
      ) : (
        <div className="grid">
          {favorites.map((fav) => (
            <article key={fav.id} className="card menu-card">
              <div className="thumb" aria-hidden="true">
                {fav.itemName.charAt(0)}
              </div>
              <p className="tag">
                <Link to={`/vendor/${fav.shopId}`}>{fav.shopName || fav.shopId}</Link>
              </p>
              <h3>{fav.itemName}</h3>
              <p className="muted">{fav.description}</p>
              <p className="price">RM {Number(fav.price).toFixed(2)}</p>
              <button
                className="btn"
                disabled={!fav.available}
                onClick={() =>
                  addToCart({
                    id: fav.itemId,
                    name: fav.itemName,
                    price: fav.price,
                    category: fav.category,
                    description: fav.description,
                    available: fav.available,
                    vendorId: fav.vendorId || fav.shopId,
                    vendorName: fav.shopName,
                    vendorOwnerUid: fav.vendorOwnerUid ?? null,
                    shopId: fav.shopId,
                  })
                }
              >
                {fav.available ? 'Add to cart' : 'Sold out'}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => toggleFavorite({ id: fav.itemId })}
                style={{
                  marginTop: '0.5rem',
                  backgroundColor: 'transparent',
                  color: 'inherit',
                  border: '1px solid currentColor',
                }}
              >
                Remove
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default FavoritesPage