// Dates are written in the Studio in Eastern time, so read them back the same way.
const timeZone = 'America/New_York'

const valid = (iso?: string | null) => {
  if (!iso) return null
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? null : date
}

export const monthYear = (iso?: string | null) => {
  const date = valid(iso)
  return date
    ? new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone }).format(date)
    : ''
}

export const year = (iso?: string | null) => {
  const date = valid(iso)
  return date ? new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone }).format(date) : ''
}
