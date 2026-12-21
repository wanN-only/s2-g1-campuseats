// Feature: surplus · owner 2419671
// /surplus: every live surplus deal from every shop, cheapest first.
// Open to everyone; adding to cart and checkout still need a login.
// Offline: shows the deals saved on this device, with a friendly notice.

import { useEffect, useState } from 'react'
import { useSubscription } from '../../hooks/useSubscription.js'
import { Loading } from '../../components/Status.jsx'
import { subscribeToAllSurplus, isLive } from './surplus.js'
import SurplusDeals from './SurplusDeals.jsx'

// True while the browser has a network connection.
function useOnline() {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const update = () => setOnline(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])
  return online
}

function SurplusPage() {
  const { data: deals, loading, error } = useSubscription(subscribeToAllSurplus, [], [])
  const online = useOnline()

  if (loading) return <Loading />

  const live = deals.filter((d) => isLive(d)).sort((a, b) => a.surplusPrice - b.surplusPrice)

  return (
    <section>
      <h2 className="section-title">Surplus food deals</h2>
      <p className="muted">Leftover dishes at a lower price. Grab them before the shop closes.</p>
      {!online && (
        <p className="card" role="status">
          You are offline. These are the deals saved on this device; portions may have
          changed. Connect again to order.
        </p>
      )}
      {error && <p className="field-error" role="alert">Could not load deals: {error}</p>}
      {!error && live.length === 0 && (
        <p className="muted">
          {online
            ? 'No surplus deals right now. Check again near closing time.'
            : 'No saved deals on this device. Open this page once while online.'}
        </p>
      )}
      <SurplusDeals deals={live} showShop />
    </section>
  )
}

export default SurplusPage
