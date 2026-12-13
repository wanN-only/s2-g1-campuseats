import FavoriteButton from '../features/favorites/FavoriteButton.jsx'

// MenuItemCard gets one item through props and reports clicks upward through onAdd.
function MenuItemCard({ item, onAdd, orderingDisabled = false, isFavorite, onToggleFavorite }) {
  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">
        {item.name.charAt(0)}
      </div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      <button
        className="btn"
        disabled={!item.available || orderingDisabled}
        onClick={() => onAdd(item)}
      >
        {!item.available ? 'Sold out' : orderingDisabled ? 'Shop closed' : 'Add to cart'}
      </button>
      {isFavorite && onToggleFavorite && (
        <FavoriteButton
          item={item}
          isFavorite={isFavorite}
          onToggle={onToggleFavorite}
        />
      )}
    </article>
  )
}

export default MenuItemCard