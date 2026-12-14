import { getShopStatus } from '../utils/shopStatus.js'

function ShopStatusBadge({ vendor, now }) {
  const isOpen = getShopStatus(vendor, now).isOpenNow
  return <span className={isOpen ? 'status open' : 'status closed'}>{isOpen ? 'Open now' : 'Closed'}</span>
}

export default ShopStatusBadge
