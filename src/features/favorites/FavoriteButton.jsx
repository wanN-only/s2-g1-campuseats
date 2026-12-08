// Feature: favorites
// Owner: 2419091 (Aznil)
// Button component to bookmark/unbookmark a menu item for signed in users

import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth.js'

function FavoriteButton({ item, isFavorite, onToggle }) {
  const { user } = useAuth()
  const [busy, setBusy] = useState(false)

  if (!user) return null

  const active = isFavorite(item.id)

  async function handleClick() {
    setBusy(true)
    try {
      await onToggle(item)
    } finally {
      setBusy(false)
    }
  }

  return (
    <button
      type="button"
      className="btn"
      disabled={busy}
      onClick={handleClick}
      aria-pressed={active}
      style={{
        marginTop: '0.5rem',
        backgroundColor: active ? '#dc2626' : 'transparent',
        color: active ? '#ffffff' : 'inherit',
        border: '1px solid currentColor',
      }}
    >
      {active ? '♥ Saved' : '♡ Favorite'}
    </button>
  )
}

export default FavoriteButton