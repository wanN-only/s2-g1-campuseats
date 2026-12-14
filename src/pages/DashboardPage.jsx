import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { useNow } from '../hooks/useNow.js'
import { subscribeToMyVendor, setVendorOpen } from '../services/vendors.js'
import { getShopStatus } from '../utils/shopStatus.js'
import VendorOrders from '../components/VendorOrders.jsx'
import MenuManager from '../components/MenuManager.jsx'
import ShopStatusBadge from '../components/ShopStatusBadge.jsx'
import { Loading } from '../components/Status.jsx'
import PromotionsManager from '../features/promotions/PromotionsManager.jsx'
import SurplusManager from '../features/surplus/SurplusManager.jsx'

function DashboardPage() {
  const { user } = useAuth()
  const { data: vendor, loading } = useSubscription(subscribeToMyVendor, [user?.uid])
  const now = useNow()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (loading) return <Loading />
  if (!vendor) return <p className="muted">You do not own a shop yet. <Link to="/become-vendor">Apply</Link>.</p>

  const status = getShopStatus(vendor, now)

  async function handleToggle(event) {
    const nextOpen = !event.target.checked
    if (nextOpen && !status.withinOpeningHours) return

    setBusy(true)
    setError('')
    try {
      await setVendorOpen(vendor.id, nextOpen)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section>
      <h2 className="section-title">{vendor.name} dashboard</h2>
      <div className="card">
        <p><strong>Status:</strong> <ShopStatusBadge vendor={vendor} now={now} /></p>
        <p className="muted">Opening hours: {vendor.openHours || 'Not set'}</p>
        <label>
          <input
            type="checkbox"
            checked={status.isManuallyClosed}
            disabled={busy || (!status.withinOpeningHours && status.isManuallyClosed)}
            onChange={handleToggle}
          /> Close shop manually
        </label>
        {!status.hasValidOpeningHours ? (
          <p className="field-error">Opening hours are missing or invalid, so the shop must stay closed. Update the opening hours first.</p>
        ) : !status.withinOpeningHours ? (
          <p className="muted">The shop cannot be opened outside its configured opening hours ({vendor.openHours}). It can be opened again during the next opening window. You can still mark it as manually closed.</p>
        ) : status.isManuallyClosed ? (
          <p className="muted">You have manually closed the shop. Uncheck to reopen it now while it is within opening hours.</p>
        ) : (
          <p className="muted">Your shop is open. Check this box to close it manually at any time.</p>
        )}
        {error && <p className="field-error" role="alert">{error}</p>}
      </div>
      <VendorOrders ownerUid={user.uid} />
      <MenuManager vendorId={vendor.id} />
      <PromotionsManager vendorId={vendor.id} ownerUid={user.uid} />
      <SurplusManager vendor={vendor} ownerUid={user.uid} />
    </section>
  )
}

export default DashboardPage
