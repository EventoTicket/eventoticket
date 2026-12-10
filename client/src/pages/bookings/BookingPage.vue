<template>
  <q-page>
    <div class="container">
      <h1 class="text-h3 q-mb-lg">Votre réservation</h1>

      <error-banner :problem="problem" />

      <div class="row q-col-gutter-lg reverse-wrap">
        <div class="col-12 col-md-8">
          <template v-if="booking.status === 'pending'">
            <q-banner class="timer-banner q-mb-md">
              <template #avatar><q-icon name="timer" color="primary" /></template>
              Vos places sont gardées encore
              <countdown-timer :expires-at="booking.expiresAt" class="text-h6" @expired="onExpired" />
            </q-banner>

            <q-banner v-if="paymentRefused" class="refused-banner q-mb-md" role="alert">
              <template #avatar><q-icon name="credit_card_off" color="negative" /></template>
              Paiement refusé. Vos places restent réservées : vous pouvez réessayer.
            </q-banner>

            <payment-form :amount-in-cents="booking.totalInCents" :loading="loading" @submit="onPay" />
          </template>

          <q-card v-else flat bordered>
            <empty-state :icon="states[booking.status].icon" :message="states[booking.status].message">
              <q-btn
                unelevated
                color="primary"
                :label="states[booking.status].action"
                :to="booking.status === 'paid' ? '/tickets' : `/events/${booking.event.id}`"
              />
            </empty-state>
          </q-card>
        </div>

        <div class="col-12 col-md-4">
          <q-card flat bordered>
            <q-card-section class="q-pa-lg">
              <div class="eyebrow">Résumé de la commande</div>
              <div class="text-h5 q-mt-sm">{{ booking.event.title }}</div>
              <div class="text-muted">{{ formatPeriod(booking.event.startsAt, booking.event.endsAt) }}</div>
              <div class="text-muted">{{ booking.event.venue }}, {{ formatAddress(booking.event.address) }}</div>

              <q-separator class="q-my-md" />

              <div class="row justify-between">
                <span>{{ booking.quantity }} × {{ formatPrice(booking.unitPriceInCents) }}</span>
                <span class="text-h6">{{ formatPrice(booking.totalInCents) }}</span>
              </div>
            </q-card-section>

            <q-card-actions v-if="booking.status === 'pending'" class="q-px-lg q-pb-lg">
              <q-btn flat no-caps color="negative" class="full-width" label="Abandonner la réservation" @click="onRelease" />
            </q-card-actions>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import CountdownTimer from '@/components/CountdownTimer.vue'
import EmptyState from '@/components/EmptyState.vue'
import ErrorBanner from '@/components/ErrorBanner.vue'
import PaymentForm from '@/components/form/PaymentForm.vue'
import { demoBooking } from '@/demo/data.js'
import { formatAddress, formatPeriod, formatPrice } from '@/utils/format.js'

// À brancher : la réservation (GET /bookings/:id)
const booking = demoBooking
const paymentRefused = false
const loading = false
const problem = null

const states = {
  paid: { icon: 'check_circle', message: 'Paiement accepté, vos billets sont prêts.', action: 'Voir mes billets' },
  released: { icon: 'undo', message: 'Réservation abandonnée, les places ont été rendues.', action: "Revoir l'événement" },
  expired: { icon: 'timer_off', message: 'Délai dépassé, les places ont été rendues.', action: "Revoir l'événement" },
}

function onPay(payment) {
  // À écrire : POST /bookings/:id/payments avec `payment`
}

function onRelease() {
  // À écrire : DELETE /bookings/:id
}

function onExpired() {
  // À écrire
}
</script>

<style scoped lang="scss">
.timer-banner {
  background: rgba($primary, 0.14);
  border: 1px solid rgba($primary, 0.5);
  border-radius: $generic-border-radius;
}

.refused-banner {
  background: rgba($negative, 0.12);
  border: 1px solid rgba($negative, 0.4);
  border-radius: $generic-border-radius;
}
</style>
