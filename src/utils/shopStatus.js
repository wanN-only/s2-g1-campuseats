function parseTime(value) {
  const match = value.trim().match(/^(\d{1,2}):(\d{2})\s*(am|pm)$/i)
  if (!match) return null

  const hour = Number(match[1])
  const minute = Number(match[2])
  if (hour < 1 || hour > 12 || minute > 59) return null

  let hours = hour % 12
  if (match[3].toLowerCase() === 'pm') hours += 12
  return hours * 60 + minute
}

export function getShopStatus(vendor, now = new Date()) {
  const hours = vendor?.openHours?.match(/^\s*(\d{1,2}:\d{2}\s*(?:am|pm))\s*-\s*(\d{1,2}:\d{2}\s*(?:am|pm))\s*$/i)
  const opensAt = hours ? parseTime(hours[1]) : null
  const closesAt = hours ? parseTime(hours[2]) : null
  const hasValidOpeningHours = opensAt !== null && closesAt !== null && opensAt !== closesAt

  let withinOpeningHours = false
  if (hasValidOpeningHours) {
    const currentMinutes = now.getHours() * 60 + now.getMinutes()
    withinOpeningHours = opensAt < closesAt
      ? currentMinutes >= opensAt && currentMinutes < closesAt
      : currentMinutes >= opensAt || currentMinutes < closesAt
  }

  const isManuallyClosed = !vendor?.isOpen
  return {
    hasValidOpeningHours,
    withinOpeningHours,
    isManuallyClosed,
    isOpenNow: Boolean(vendor?.isOpen && hasValidOpeningHours && withinOpeningHours),
  }
}
