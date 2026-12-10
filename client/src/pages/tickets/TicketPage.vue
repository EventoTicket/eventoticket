<template>
  <q-page>
    <div class="container container--narrow">
      <q-btn flat no-caps icon="arrow_back" label="Mes billets" to="/tickets" class="q-mb-md" />

      <error-banner :problem="problem" />

      <q-card flat bordered class="ticket">
        <q-card-section class="q-pa-lg">
          <div class="eyebrow text-primary">{{ formatPeriod(ticket.event.startsAt, ticket.event.endsAt) }}</div>
          <h1 class="text-h4 q-mt-sm">{{ ticket.event.title }}</h1>
          <div class="q-mt-md text-weight-bold">{{ ticket.event.venue }}</div>
          <div class="text-muted">{{ formatAddress(ticket.event.address) }}</div>
        </q-card-section>

        <div class="ticket__cut" />

        <q-card-section class="q-pa-lg text-center">
          <div class="eyebrow">Titulaire</div>
          <div class="text-h6 q-mb-md">{{ ticket.holder.firstName }} {{ ticket.holder.lastName }}</div>
          <div class="eyebrow q-mb-sm">Code à présenter à l'entrée</div>
          <div class="ticket__code">{{ ticket.code }}</div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { useRoute } from 'vue-router'
import ErrorBanner from '@/components/ErrorBanner.vue'
import { demoTickets } from '@/demo/data.js'
import { formatAddress, formatPeriod } from '@/utils/format.js'

const route = useRoute()

// À brancher : le billet (GET /users/me/tickets/:id)
const all = [...demoTickets.upcoming, ...demoTickets.past]
const ticket = all.find((item) => item.id === route.params.id) ?? all[0]
const problem = null
</script>

<style scoped lang="scss">
.ticket {
  &__cut {
    border-top: 2px dashed $line-strong;
    margin: 0 20px;
  }

  &__code {
    padding: 16px;
    border-radius: $generic-border-radius;
    background: white;
    color: #111;
    font-family: ui-monospace, 'SF Mono', Menlo, monospace;
    font-size: 1.05rem;
    font-weight: 700;
    word-break: break-all;
  }
}
</style>
