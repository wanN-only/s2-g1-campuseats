import { getShopStatus } from '../utils/shopStatus.js'

function ShopStatusBadge({ vendor, now }) {
  const { isOpenNow } = getShopStatus(vendor, now)
  return (
    <span className={isOpenNow ? 'status open' : 'status closed'}>
      {isOpenNow ? 'Open Now' : 'Closed Now'}
    </span>
  )
}

export default ShopStatusBadge
