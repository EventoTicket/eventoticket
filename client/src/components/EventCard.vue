<template>
  <router-link :to="`/events/${event.id}`" class="event-card">
    <event-cover :image-url="event.imageUrl" :category="event.category" :title="event.title">
      <q-badge class="event-card__badge" color="dark" :label="categoryLabel(event.category)" />
      <q-badge
        v-if="event.availableSeats === 0"
        class="event-card__badge event-card__badge--right"
        color="negative"
        label="Complet"
      />
    </event-cover>

    <div class="q-pt-md">
      <div class="eyebrow text-primary">{{ formatDateTime(event.startsAt) }}</div>
      <h3 class="event-card__title">{{ event.title }}</h3>
      <div class="text-muted text-ellipsis">{{ event.venue }} · {{ event.address.city }}</div>
      <div class="text-weight-bold q-mt-xs">{{ formatPrice(event.priceInCents) }}</div>
    </div>
  </router-link>
</template>

<script setup>
import EventCover from './EventCover.vue'
import { categoryLabel } from '@/utils/categories.js'
import { formatDateTime, formatPrice } from '@/utils/format.js'

defineProps({
  event: { type: Object, required: true },
})
</script>

<style scoped lang="scss">
.event-card {
  display: block;
  min-width: 0;

  .event-cover {
    transition: transform 0.2s ease;
  }

  &:hover .event-cover {
    transform: translateY(-4px);
  }

  &__badge {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 6px 10px;

    &--right {
      left: auto;
      right: 12px;
    }
  }

  &__title {
    font-size: 1.05rem;
    line-height: 1.5rem;
    margin: 4px 0;
  }
}
</style>
