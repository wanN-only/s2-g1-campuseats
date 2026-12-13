import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendors.js'
import { useNow } from '../hooks/useNow.js'
import { getShopStatus } from '../utils/shopStatus.js'
import MenuList from '../components/MenuList.jsx'
import ShopStatusBadge from '../components/ShopStatusBadge.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import ShopSurplus from '../features/surplus/ShopSurplus.jsx'

// The :id part of /vendor/:id arrives through useParams().
function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)
  const now = useNow()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">There is no vendor called “{id}”. <Link to="/">Back to vendors</Link></p>
      </section>
    )
  }

  const { isOpenNow, hasValidOpeningHours } = getShopStatus(vendor, now)

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <ShopStatusBadge vendor={vendor} now={now} />
      {!hasValidOpeningHours && (
        <p className="field-error">
          This shop's opening hours are missing or invalid, so online ordering is unavailable.
        </p>
      )}
      {hasValidOpeningHours && !isOpenNow && (
        <p className="muted">
          This shop is currently closed. You can add items again during its opening hours.
        </p>
      )}
      <ShopSurplus shopId={id} />
      <MenuList
        orderingDisabled={!isOpenNow}
        items={menu.map((item) => ({
          ...item,
          shopId: id,
          vendorName: vendor.name,
          vendorOwnerUid: vendor.ownerUid ?? null,
        }))}
      />
    </section>
  )
}

export default VendorPage