const price = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

const day = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const time = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' })

export const formatPrice = (cents) => price.format(cents / 100)

export const formatDate = (iso) => day.format(new Date(iso))

export const formatDateTime = (iso) => `${formatDate(iso)} · ${time.format(new Date(iso))}`

export const formatPeriod = (startsAt, endsAt) =>
  `${formatDateTime(startsAt)} → ${time.format(new Date(endsAt))}`

export const formatAddress = ({ street, postalCode, city }) => `${street}, ${postalCode} ${city}`
