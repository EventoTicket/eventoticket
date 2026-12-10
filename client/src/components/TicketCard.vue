<template>
  <router-link :to="`/tickets/${ticket.id}`">
    <q-card flat bordered class="ticket-card">
      <q-card-section class="row items-center no-wrap q-gutter-x-md">
        <div class="ticket-card__icon">
          <q-icon name="confirmation_number" size="28px" />
        </div>
        <div class="col" style="min-width: 0">
          <div class="eyebrow text-primary">{{ formatDateTime(ticket.event.startsAt) }}</div>
          <div class="text-h6 text-ellipsis">{{ ticket.event.title }}</div>
          <div class="text-muted text-ellipsis">
            {{ ticket.event.venue }} · {{ ticket.event.address.city }}
          </div>
        </div>
        <q-icon name="chevron_right" size="24px" class="text-muted" />
      </q-card-section>
    </q-card>
  </router-link>
</template>

<script setup>
import { formatDateTime } from '@/utils/format.js'

defineProps({
  ticket: { type: Object, required: true },
})
</script>

<style scoped lang="scss">
.ticket-card {
  transition: border-color 0.2s ease;

  &:hover {
    border-color: $primary-text;
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    border-radius: $generic-border-radius;
    background: rgba($primary, 0.24);
    color: $primary-text;
  }
}
</style>
