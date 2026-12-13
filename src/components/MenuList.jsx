import MenuItemCard from './MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'
import { useFavorites } from '../features/favorites/useFavorites.js'

// MenuList gets addToCart from context instead of an onAdd prop.
function MenuList({ items, orderingDisabled = false }) {
  const { addToCart } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()

  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
          onAdd={addToCart}
          orderingDisabled={orderingDisabled}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  )
}

export default MenuList