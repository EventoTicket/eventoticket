import { expirePendingBookings } from './modules/booking/expire-pending-bookings.js'

const INTERVAL_MS = 30_000

// Une exécution à la fois ; une erreur n'arrête pas les suivantes.
export function startScheduler(intervalMs = INTERVAL_MS) {
  let running = false
  return setInterval(async () => {
    if (running) return
    running = true
    try {
      await expirePendingBookings()
    } catch (error) {
      console.error('Expiration des réservations :', error)
    } finally {
      running = false
    }
  }, intervalMs)
}
