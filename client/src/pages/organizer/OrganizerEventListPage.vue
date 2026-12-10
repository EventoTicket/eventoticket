<template>
  <q-page class="q-pa-lg">
    <div class="row items-center justify-between q-mb-lg q-gutter-sm">
      <h1 class="text-h3">Mes événements</h1>
      <q-btn unelevated color="primary" icon="add" label="Créer un événement" to="/organizer/events/new" />
    </div>

    <error-banner :problem="problem" />

    <div class="row q-col-gutter-md q-mb-lg">
      <div class="col-12 col-sm-4">
        <stat-card label="Événements" icon="event" :value="meta.total" caption="Brouillons compris" />
      </div>
      <div class="col-12 col-sm-4">
        <stat-card label="Places en vente" icon="chair" :value="totalCapacity" caption="Sur cette page" />
      </div>
      <div class="col-12 col-sm-4">
        <stat-card label="Places prises" icon="local_activity" :value="takenSeats" caption="Vendues ou réservées, sur cette page" />
      </div>
    </div>

    <div v-if="loading" class="row justify-center q-pa-xl">
      <q-spinner color="primary" size="48px" />
    </div>
    <q-card v-else-if="!events.length" flat bordered>
      <empty-state icon="event_busy" message="Vous n'avez pas encore d'événement." />
    </q-card>
    <template v-else>
      <q-markup-table flat bordered>
        <thead>
          <tr>
            <th class="text-left">Événement</th>
            <th class="text-left">Date</th>
            <th class="text-left">État</th>
            <th class="text-left">Places prises</th>
            <th class="text-right">Prix</th>
            <th class="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="event in events" :key="event.id">
            <td class="text-left">
              <div class="text-weight-bold">{{ event.title }}</div>
              <div class="text-muted">{{ event.venue }} · {{ event.address.city }}</div>
            </td>
            <td class="text-left">{{ formatDateTime(event.startsAt) }}</td>
            <td class="text-left">
              <q-badge
                :color="event.status === 'published' ? 'positive' : 'warning'"
                :label="event.status === 'published' ? 'Publié' : 'Brouillon'"
                text-color="black"
                class="q-pa-xs q-px-sm"
              />
            </td>
            <td class="text-left" style="min-width: 140px">
              <div>{{ event.capacity - event.availableSeats }} / {{ event.capacity }}</div>
              <q-linear-progress rounded :value="(event.capacity - event.availableSeats) / event.capacity" class="q-mt-xs" />
            </td>
            <td class="text-right">{{ formatPrice(event.priceInCents) }}</td>
            <td class="text-right">
              <q-btn
                v-if="event.status === 'draft'"
                flat
                no-caps
                dense
                color="primary"
                label="Publier"
                @click="onPublish(event)"
              />
              <q-btn v-else flat round dense icon="visibility" aria-label="Voir la page publique" :to="`/events/${event.id}`" />
              <q-btn flat round dense icon="edit" aria-label="Modifier" :to="`/organizer/events/${event.id}/edit`" />
            </td>
          </tr>
        </tbody>
      </q-markup-table>

      <div class="row justify-center q-mt-lg">
        <q-pagination v-model="page" :max="meta.totalPages" direction-links unelevated @update:model-value="onPageChange" />
      </div>
    </template>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import EmptyState from '@/components/EmptyState.vue'
import ErrorBanner from '@/components/ErrorBanner.vue'
import StatCard from '@/components/StatCard.vue'
import { demoMeta, demoOrganizerEvents } from '@/demo/data.js'
import { formatDateTime, formatPrice } from '@/utils/format.js'

// À brancher : mes événements (GET /users/me/events)
const events = demoOrganizerEvents
const meta = demoMeta
const loading = false
const problem = null

const totalCapacity = computed(() => events.reduce((total, event) => total + event.capacity, 0))
const takenSeats = computed(() =>
  events.reduce((total, event) => total + event.capacity - event.availableSeats, 0),
)

const page = ref(1)

function onPublish(event) {
  // À écrire : PATCH /events/:id avec { status: 'published' }
}

function onPageChange() {
  // À écrire
}
</script>
