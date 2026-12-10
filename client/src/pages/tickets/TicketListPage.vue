<template>
  <q-page>
    <div class="container" style="max-width: 760px">
      <h1 class="text-h3 q-mb-lg">Mes billets</h1>

      <error-banner :problem="problem" />

      <q-tabs v-model="period" align="left" no-caps active-color="primary" indicator-color="primary" @update:model-value="onPeriodChange">
        <q-tab name="upcoming" label="À venir" />
        <q-tab name="past" label="Passés" />
      </q-tabs>
      <q-separator class="q-mb-lg" />

      <div v-if="loading" class="row justify-center q-pa-xl">
        <q-spinner color="primary" size="48px" />
      </div>
      <empty-state v-else-if="!tickets[period].length" icon="confirmation_number" message="Aucun billet ici pour le moment.">
        <q-btn unelevated color="primary" label="Explorer les événements" to="/events" />
      </empty-state>
      <div v-else class="column q-gutter-y-md">
        <ticket-card v-for="ticket in tickets[period]" :key="ticket.id" :ticket="ticket" />

        <div class="row justify-center">
          <q-pagination v-model="page" :max="meta.totalPages" direction-links unelevated @update:model-value="onPageChange" />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import EmptyState from '@/components/EmptyState.vue'
import ErrorBanner from '@/components/ErrorBanner.vue'
import TicketCard from '@/components/TicketCard.vue'
import { demoMeta, demoTickets } from '@/demo/data.js'

// À brancher : les billets (GET /users/me/tickets?period=…)
const tickets = demoTickets
const meta = demoMeta
const loading = false
const problem = null

const period = ref('upcoming')
const page = ref(1)

function onPeriodChange() {
  // À écrire
}

function onPageChange() {
  // À écrire
}
</script>
