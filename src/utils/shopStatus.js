const MALAYSIA_OFFSET_MINUTES = 8 * 60

function parseTime(value) {
  const match = value.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(?:([ap])\.?m\.?)?$/)
  if (!match) return null

  let hour = Number(match[1])
  const minute = match[2] ? Number(match[2]) : 0
  const meridiem = match[3]

  if (minute < 0 || minute > 59) return null

  if (meridiem) {
    if (hour < 1 || hour > 12) return null
    if (hour === 12) hour = 0
    if (meridiem === 'p') hour += 12
  } else if (hour < 0 || hour > 24) {
    return null
  }

  if (hour === 24 && minute !== 0) return null
  return hour * 60 + minute
}

export function parseOpeningHours(openHours) {
  if (typeof openHours !== 'string') return null

  const normalized = openHours
    .trim()
    .toLowerCase()
    .replace(/[–—]/g, '-')
    .replace(/\s+to\s+/g, ' - ')

  const parts = normalized.split('-')
  if (parts.length !== 2) return null

  const open = parseTime(parts[0])
  const close = parseTime(parts[1])

  if (open == null || close == null || open === close) return null
  return { open, close }
}

export function getMalaysiaMinutes(now = new Date()) {
  const malaysia = new Date(now.getTime() + MALAYSIA_OFFSET_MINUTES * 60000)
  return malaysia.getUTCHours() * 60 + malaysia.getUTCMinutes()
}

function isWithinParsedHours({ open, close }, minutes) {
  if (open < close) return minutes >= open && minutes < close
  return minutes >= open || minutes < close
}

export function getShopStatus(vendor, now = new Date()) {
  const parsed = parseOpeningHours(vendor?.openHours)
  const withinOpeningHours = parsed
    ? isWithinParsedHours(parsed, getMalaysiaMinutes(now))
    : false
  const isManuallyClosed = vendor?.isOpen === false
  const isOpenNow = withinOpeningHours && !isManuallyClosed

  return {
    withinOpeningHours,
    isManuallyClosed,
    isOpenNow,
    hasValidOpeningHours: Boolean(parsed),
  }
}
