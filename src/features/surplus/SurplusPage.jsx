// Feature: surplus · owner 2419671
// /surplus: every live surplus deal from every shop, cheapest first.
// Open to everyone; adding to cart and checkout still need a login.

import { useSubscription } from '../../hooks/useSubscription.js'
import { Loading } from '../../components/Status.jsx'
import { subscribeToAllSurplus, isLive } from './surplus.js'
import SurplusDeals from './SurplusDeals.jsx'

function SurplusPage() {
  const { data: deals, loading, error } = useSubscription(subscribeToAllSurplus, [], [])

  if (loading) return <Loading />

  const live = deals.filter((d) => isLive(d)).sort((a, b) => a.surplusPrice - b.surplusPrice)

  return (
    <section>
      <h2 className="section-title">Surplus food deals</h2>
      <p className="muted">Leftover dishes at a lower price. Grab them before the shop closes.</p>
      {error && <p className="field-error" role="alert">Could not load deals: {error}</p>}
      {!error && live.length === 0 && (
        <p className="muted">No surplus deals right now. Check again near closing time.</p>
      )}
      <SurplusDeals deals={live} showShop />
    </section>
  )
}

export default SurplusPage
