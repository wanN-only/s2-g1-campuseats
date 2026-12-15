// Feature: surplus · owner 2419671
// Section on a vendor page showing that shop's live surplus deals.
// Renders nothing when the shop has no deals.

import { useSubscription } from '../../hooks/useSubscription.js'
import { subscribeToShopSurplus, isLive } from './surplus.js'
import SurplusDeals from './SurplusDeals.jsx'

function ShopSurplus({ shopId }) {
  const { data: deals } = useSubscription(subscribeToShopSurplus, [shopId], [])
  const live = deals.filter((d) => isLive(d))

  if (live.length === 0) return null

  return (
    <>
      <h3 className="section-title">Surplus deals</h3>
      <SurplusDeals deals={live} />
    </>
  )
}

export default ShopSurplus
