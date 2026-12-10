<template>
  <q-page>
    <div class="container">
      <q-breadcrumbs class="q-mb-md text-muted" active-color="grey-5">
        <q-breadcrumbs-el label="Accueil" to="/" />
        <q-breadcrumbs-el label="Événements" to="/events" />
        <q-breadcrumbs-el :label="event.title" />
      </q-breadcrumbs>

      <error-banner :problem="problem" />

      <h1 class="text-h2 q-mb-lg">{{ event.title }}</h1>

      <div class="row q-col-gutter-lg">
        <div class="col-12 col-md-8">
          <event-cover :image-url="event.imageUrl" :category="event.category" :title="event.title" />

          <q-card flat bordered class="q-mt-lg">
            <q-card-section class="q-pa-lg">
              <h2 class="text-h5 q-mb-md">Description</h2>
              <div style="white-space: pre-line">{{ event.description }}</div>
            </q-card-section>
          </q-card>
        </div>

        <div class="col-12 col-md-4">
          <div class="column q-gutter-y-md">
            <q-banner v-if="pendingBooking" class="pending-banner">
              <div class="text-weight-bold">Une réservation vous attend</div>
              <div class="text-muted">
                {{ pendingBooking.quantity }} place(s), encore
                <countdown-timer :expires-at="pendingBooking.expiresAt" />
              </div>
              <template #action>
                <q-btn flat no-caps color="primary" label="Reprendre" :to="`/bookings/${pendingBooking.id}`" />
              </template>
            </q-banner>

            <q-card flat bordered>
              <q-card-section class="q-pa-lg">
                <div class="eyebrow">Prix par place</div>
                <div class="text-h3">{{ formatPrice(event.priceInCents) }}</div>
                <div class="text-muted q-mb-md">{{ event.availableSeats }} places restantes</div>

                <div class="row items-center justify-between q-mb-md">
                  <quantity-stepper v-model="quantity" :max="Math.min(10, event.availableSeats)" />
                  <div class="text-h6">{{ formatPrice(quantity * event.priceInCents) }}</div>
                </div>

                <q-btn
                  unelevated
                  color="primary"
                  size="lg"
                  class="full-width"
                  :label="event.availableSeats ? 'Réserver' : 'Complet'"
                  :disable="!event.availableSeats"
                  :loading="loading"
                  @click="onBook"
                />
                <div class="text-muted text-caption text-center q-mt-sm">
                  Places gardées 10 minutes, le temps de payer.
                </div>
              </q-card-section>
            </q-card>

            <q-card flat bordered>
              <q-card-section class="q-pa-lg column q-gutter-y-md">
                <div>
                  <div class="eyebrow">Lieu</div>
                  <div class="text-weight-bold">{{ event.venue }}</div>
                  <div class="text-muted">{{ formatAddress(event.address) }}</div>
                </div>
                <div>
                  <div class="eyebrow">Date</div>
                  <div>{{ formatPeriod(event.startsAt, event.endsAt) }}</div>
                </div>
                <div>
                  <div class="eyebrow">Organisé par</div>
                  <div>{{ event.organizationName }}</div>
                </div>
                <div>
                  <q-chip color="secondary" :label="categoryLabel(event.category)" class="q-ma-none" />
                </div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import CountdownTimer from '@/components/CountdownTimer.vue'
import ErrorBanner from '@/components/ErrorBanner.vue'
import EventCover from '@/components/EventCover.vue'
import QuantityStepper from '@/components/QuantityStepper.vue'
import { demoBooking, demoEvents } from '@/demo/data.js'
import { categoryLabel } from '@/utils/categories.js'
import { formatAddress, formatPeriod, formatPrice } from '@/utils/format.js'

const route = useRoute()

// À brancher : l'événement (GET /events/:id)
const event = demoEvents.find((item) => item.id === route.params.id) ?? demoEvents[0]
// À brancher : la réservation en attente de l'acheteur connecté, ou null
const pendingBooking = demoBooking
const loading = false
const problem = null

const quantity = ref(1)

function onBook() {
  // À écrire : POST /events/:id/bookings
}
</script>

<style scoped lang="scss">
.pending-banner {
  background: rgba($primary, 0.14);
  border: 1px solid rgba($primary, 0.5);
  border-radius: $radius-lg;
}
</style>
